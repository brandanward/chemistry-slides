(() => {
  "use strict";
  const mode = new URLSearchParams(location.search).get("mode");
  if (!["display", "present"].includes(mode)) return;
  const display = mode === "display";
  const byId = id => document.getElementById(id);
  const setup = byId("setup");
  const status = byId("status");
  const stage = byId("stage");
  const screen = byId("screen");
  const frame = byId("lesson-frame");
  const choice = byId("lesson-choice");
  const camera = byId("audience-camera");
  const photo = byId("audience-photo");
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const makeCode = length => Array.from(crypto.getRandomValues(new Uint8Array(length)),
    byte => alphabet[byte % alphabet.length]).join("");
  const hour = 60 * 60 * 1000;
  const storageKey = `ward-chemistry-pairing-${mode}`;
  const storageType = display ? "sessionStorage" : "localStorage";
  const isRoom = value => typeof value === "string" && value.length === 10 &&
    [...value].every(char => alphabet.includes(char));
  const isPair = value => isRoom(value?.room) && typeof value.proof === "string" &&
    value.proof.length === 26 && value.expires > Date.now();
  function readPair() {
    try {
      const value = JSON.parse(window[storageType].getItem(storageKey));
      return isPair(value) ? value : null;
    } catch {
      return null;
    }
  }
  let pairing = readPair();
  const validPair = () => isPair(pairing);
  const room = display ? pairing?.room || makeCode(10) : "";
  const prefix = "ward-chemistry-display-";

  byId("modes").hidden = true;
  byId("return").hidden = false;
  byId(display ? "display-setup" : "join").hidden = false;
  if (!window.Peer || !window.RTCPeerConnection) {
    status.textContent = "This browser could not load classroom pairing. Try the board’s Chrome browser.";
    return;
  }

  // The broker exchanges connection details only. Slides, ink and media use WebRTC.
  const options = { config: { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] } };
  let peer;
  let lastPong = 0;
  let retryAt = 0;
  let retryBrokerAt = 0;
  let requestedRoom;
  let pending;
  let connection;
  let waitTimer;
  let snapshot;
  let sent = "";
  let mediaCall;
  let localStream;
  let remoteStream;
  let photoSource = "";
  let photoData = "";
  let loadedIndex = -1;

  function fitStage() {
    const scale = Math.min(stage.clientWidth / 1280, stage.clientHeight / 720);
    screen.style.setProperty("--stage-scale", String(scale || 1));
  }
  new ResizeObserver(fitStage).observe(stage);
  addEventListener("resize", fitStage);

  for (const [index, deck] of lessonSync.decks.entries()) choice.add(new Option(deck.name, index));

  function fullscreen() {
    const root = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
    } else {
      const request = root.requestFullscreen || root.webkitRequestFullscreen;
      if (request) Promise.resolve(request.call(root)).catch(() => {});
    }
  }
  byId("display-zoom").onclick = byId("zoom").onclick = fullscreen;

  function openLesson(index, hash) {
    const lesson = lessonSync.decks[index];
    if (!lesson || loadedIndex === index) return;
    loadedIndex = index;
    choice.value = index;
    const url = new URL(lesson.url);
    if (hash) url.hash = hash;
    frame.src = url.href;
  }
  choice.onchange = () => openLesson(Number(choice.value));

  frame.addEventListener("load", () => {
    const doc = frame.contentDocument;
    if (!doc?.querySelector("#deck")) return;
    const style = doc.createElement("style");
    // Keep slide geometry the same on both devices.
    style.textContent = `
      .back-to-experiences, #fullscreen { visibility: hidden; }
      ${display ? ".top-actions, .transport, .timer-controls { visibility: hidden; }" : ""}
    `;
    doc.head.append(style);
    if (display) {
      requestAnimationFrame(applySnapshot);
    } else {
      sent = "";
    }
  });

  function savePair(value) {
    pairing = value;
    byId("forget-session").hidden = !value;
    try {
      if (value) window[storageType].setItem(storageKey, JSON.stringify(value));
      else window[storageType].removeItem(storageKey);
    } catch {
      // Automatic reconnect still works while this page stays open.
    }
  }

  function attach(link) {
    link.on("error", () => lostLink(link));
    link.on("close", () => lostLink(link));
    link.on("data", message => {
      if (!message || typeof message !== "object") return;
      if (link === connection && message.type === "end") {
        reset("Session ended. You can pair again.");
        return;
      }
      if (display) {
        if (link === connection) {
          if (message.type === "state") receiveState(message.state);
          if (message.type === "ping") link.send({ type: "pong" });
        } else if (link === pending && link.metadata?.resume && message.type === "resume") {
          if (!validPair() || message.proof !== pairing.proof) {
            refuse(link, "expired");
          } else {
            activate(link);
            link.send({ type: "paired", pairing });
          }
        }
        return;
      }
      if (link === connection && message.type === "pong") lastPong = Date.now();
      if (link !== pending) return;
      if (message.type === "check" && /^\d{4}$/.test(message.value)) {
        status.textContent = `Confirmation ${message.value}. Tap Pair iPad on the board when the numbers match.`;
      } else if (message.type === "paired" && isPair(message.pairing) && message.pairing.room === requestedRoom) {
        const position = pairing?.position;
        savePair({ ...message.pairing, position });
        activate(link);
        if (loadedIndex === -1) openLesson(position?.index ?? Number(choice.value), position?.hash);
      } else if (message.type === "expired") {
        reset("The saved pairing expired or ended. Enter the board’s code to pair again.");
      } else if (message.type === "declined" || message.type === "busy") {
        reset(message.type === "busy" ? "The board is already paired. End that session on the board to start a new one." :
          "Pairing was declined on the board. Try again when ready.");
      }
    });
  }

  function activate(link) {
    const previous = connection;
    connection = link;
    pending = null;
    clearTimeout(waitTimer);
    if (previous && previous !== link) {
      stopMedia();
      previous.close();
    }
    sent = "";
    lastPong = Date.now();
    setup.hidden = true;
    byId("confirm").hidden = true;
    stage.hidden = false;
    byId("board-status").hidden = true;
    byId("present-status").textContent = "Display paired";
    document.body.classList.add("session-active");
    stage.classList.toggle("display", display);
    byId("present-toolbar").hidden = display;
    byId("display-tools").hidden = !display;
    frame.tabIndex = display ? -1 : 0;
    if (display) frame.setAttribute("inert", "");
    fitStage();
  }

  function stopMedia() {
    const previous = mediaCall;
    mediaCall = null;
    previous?.close();
    localStream = remoteStream = null;
    camera.srcObject = null;
    camera.hidden = photo.hidden = true;
    photo.removeAttribute("src");
  }

  function resumeStatus() {
    if (display && !stage.hidden) {
      byId("board-status").textContent = "Waiting for iPad to reconnect";
      byId("board-status").hidden = false;
    } else if (!display && !stage.hidden) {
      byId("present-status").textContent = "Reconnecting to display…";
    } else {
      status.textContent = display ? "Waiting for the paired iPad to return." : "Looking for your paired display…";
    }
  }

  function lostLink(link) {
    const wasActive = connection === link;
    if (!wasActive && pending !== link) return;
    if (wasActive) {
      connection = null;
      stopMedia();
    }
    if (pending === link) {
      pending = null;
      clearTimeout(waitTimer);
      byId("confirm").hidden = true;
    }
    link.close();
    if (connection) return;
    if (validPair()) {
      resumeStatus();
    } else {
      reset(pairing ? "The one-hour pairing expired. Pair again to resume." :
        "Connection closed. Check both devices and try pairing again.");
    }
  }

  function reset(message, notify = false) {
    const active = connection;
    const trying = pending;
    connection = pending = null;
    clearTimeout(waitTimer);
    if (notify && active?.open) {
      active.send({ type: "end" });
      setTimeout(() => active.close(), 250);
    } else {
      active?.close();
    }
    if (trying !== active) trying?.close();
    stopMedia();
    savePair(null);
    frame.contentDocument?.querySelector("#camera-close")?.click();
    snapshot = null;
    sent = "";
    photoSource = photoData = "";
    loadedIndex = -1;
    frame.removeAttribute("src");
    stage.hidden = byId("present-toolbar").hidden = byId("display-tools").hidden = true;
    byId("board-status").hidden = true;
    document.body.classList.remove("session-active");
    setup.hidden = false;
    byId("confirm").hidden = true;
    byId("join-button").disabled = !peer?.open;
    status.textContent = message;
  }

  function refuse(link, type) {
    link.send({ type });
    if (pending === link) {
      pending = null;
      clearTimeout(waitTimer);
      byId("confirm").hidden = true;
    }
    setTimeout(() => link.close(), 250);
  }

  function incoming(link) {
    if (link.metadata?.app !== "ward-chemistry" || pending ||
        (!link.metadata.resume && (connection || validPair()))) {
      link.on("open", () => refuse(link, "busy"));
      return;
    }
    pending = link;
    attach(link);
    waitTimer = setTimeout(() => lostLink(link), link.metadata.resume ? 9000 : 45000);
    link.on("open", () => {
      if (pending !== link) return;
      if (link.metadata.resume) {
        if (!validPair()) refuse(link, "expired");
        return;
      }
      const value = String(crypto.getRandomValues(new Uint16Array(1))[0] % 10000).padStart(4, "0");
      byId("display-check").textContent = value;
      byId("confirm").hidden = false;
      status.textContent = "Confirm the connection on this display.";
      link.send({ type: "check", value });
    });
  }

  function incomingCamera(call) {
    if (!connection?.open || call.peer !== connection.peer) {
      call.close();
      return;
    }
    stopMedia();
    mediaCall = call;
    call.on("stream", stream => {
      if (mediaCall !== call) return;
      remoteStream = stream;
      camera.srcObject = stream;
      camera.play().catch(() => {});
      placeMedia();
    });
    call.on("close", () => {
      if (mediaCall === call) stopMedia();
    });
    call.answer();
  }

  function connect(code, resume) {
    if (!peer?.open || pending || connection) return;
    requestedRoom = code;
    const link = peer.connect(prefix + code, { reliable: true, metadata: { app: "ward-chemistry", resume } });
    if (!link) return;
    pending = link;
    retryAt = Date.now() + 2500;
    byId("join-button").disabled = true;
    attach(link);
    link.on("open", () => {
      if (resume && pending === link && validPair()) link.send({ type: "resume", proof: pairing.proof });
    });
    waitTimer = setTimeout(() => lostLink(link), resume ? 9000 : 45000);
  }

  function startPeer() {
    const current = display ? new Peer(prefix + room, options) : new Peer(options);
    peer = current;
    retryBrokerAt = Date.now() + 4500;
    current.on("open", () => {
      if (current !== peer) return;
      if (display) byId("room-code").textContent = `${room.slice(0, 5)} ${room.slice(5)}`;
      if (validPair() && !connection) {
        resumeStatus();
        maintainPairing();
      } else if (!connection && !pending) {
        if (!display) byId("join-button").disabled = false;
        status.textContent = display ? "Waiting for the iPad." : "Enter the code from the board.";
      }
    });
    current.on("error", error => {
      if (current !== peer) return;
      if (error.type === "peer-unavailable" && pending) {
        lostLink(pending);
        if (!pairing) status.textContent = "No display found with that code. Check the board and try again.";
      } else if (!connection && !pending && !validPair()) {
        status.textContent = "Pairing is unavailable on this network. Reconnecting…";
      }
    });
    if (display) {
      current.on("connection", incoming);
      current.on("call", incomingCamera);
    }
  }

  function maintainPairing() {
    if (!display && document.hidden) return;
    const now = Date.now();
    if (!peer || peer.destroyed) {
      if (now >= retryBrokerAt) startPeer();
    } else if (peer.disconnected && now >= retryBrokerAt) {
      retryBrokerAt = now + 4500;
      peer.reconnect();
    }
    if (connection && !display) {
      if (!connection.open || now - lastPong > 11000) lostLink(connection);
      else connection.send({ type: "ping" });
      return;
    }
    if (!connection && !pending && pairing && !validPair()) {
      reset("The one-hour pairing expired. Pair again to resume.");
    }
    if (!display && validPair() && !connection && !pending && now >= retryAt) connect(pairing.room, true);
  }

  if (display) {
    byId("accept").onclick = () => {
      if (!pending?.open || pending.metadata.resume) return;
      savePair({ room, proof: makeCode(26), expires: Date.now() + hour });
      const link = pending;
      activate(link);
      link.send({ type: "paired", pairing });
    };
    byId("reject").onclick = () => {
      if (pending?.open) refuse(pending, "declined");
      status.textContent = "Pairing declined. Waiting for the iPad.";
    };
  } else {
    byId("join").addEventListener("submit", event => {
      event.preventDefault();
      if (!peer?.open || pending || connection) return;
      const code = byId("join-code").value.replace(/[\s-]/g, "").toUpperCase();
      if (!isRoom(code)) {
        status.textContent = "Enter the ten characters shown on the board.";
        return;
      }
      savePair(null);
      status.textContent = "Connecting to the display…";
      connect(code, false);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return;
      // Give an existing data channel a few seconds to answer after wake.
      if (connection?.open) lastPong = Date.now() - 7000;
      maintainPairing();
    });
    addEventListener("pageshow", maintainPairing);
  }

  function cameraState() {
    const doc = frame.contentDocument;
    const video = doc.querySelector("#camera-video");
    const image = doc.querySelector("#camera-image");
    const stream = video && !video.hidden && video.srcObject?.active ? video.srcObject : null;
    if (stream !== localStream) {
      mediaCall?.close();
      mediaCall = stream ? peer.call(connection.peer, stream) : null;
      localStream = stream;
      byId("present-status").textContent = stream ? "Sharing camera with display" : "Display paired";
      mediaCall?.on("error", () => {
        byId("present-status").textContent = "Live camera could not reach the display. Try a photo.";
      });
    }
    if (stream) {
      const rect = video.getBoundingClientRect();
      return { type: "live", box: [rect.left, rect.top, rect.width] };
    }
    if (!image || image.hidden || !image.naturalWidth) {
      photoSource = photoData = "";
      return null;
    }
    if (image.src !== photoSource) {
      const canvas = doc.createElement("canvas");
      const scale = Math.min(1, 960 / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      photoData = canvas.toDataURL("image/jpeg", 0.69);
      photoSource = image.src;
    }
    const rect = image.getBoundingClientRect();
    return { type: "photo", uri: photoData, box: [rect.left, rect.top, rect.width] };
  }

  function placeMedia() {
    const media = snapshot?.media;
    camera.hidden = media?.type !== "live" || !remoteStream;
    photo.hidden = media?.type !== "photo" || !/^data:image\/jpeg;base64,/.test(media.uri);
    if (!photo.hidden && photo.src !== media.uri) photo.src = media.uri;
    if (photo.hidden) photo.removeAttribute("src");
    if (camera.hidden && photo.hidden) return;
    const [left, top, width] = media.box;
    const tile = media.type === "live" ? camera : photo;
    Object.assign(tile.style, { left: `${left}px`, top: `${top}px`, width: `${width}px` });
  }

  function receiveState(state) {
    if (!state || !lessonSync.decks[state.index] || typeof state.slide !== "string" ||
        !Array.isArray(state.ink) || !Array.isArray(state.details) ||
        !Array.isArray(state.fields) || !Array.isArray(state.reveals) || !Array.isArray(state.choices)) return;
    snapshot = state;
    openLesson(state.index);
    placeMedia();
    applySnapshot();
  }

  function applySnapshot() {
    if (display && snapshot && loadedIndex === snapshot.index) lessonSync.show(frame, snapshot);
  }

  if (display) {
    frame.addEventListener("load", () => frame.contentWindow.addEventListener("hashchange", () => {
      requestAnimationFrame(applySnapshot);
    }));
  } else {
    setInterval(() => {
      if (!connection?.open) return;
      const state = lessonSync.read(frame);
      if (!state) return;
      choice.value = loadedIndex = state.index;
      const hash = state.slide.slice("screen-".length);
      if (pairing && (pairing.position?.index !== state.index || pairing.position.hash !== hash)) {
        savePair({ ...pairing, position: { index: state.index, hash } });
      }
      state.media = cameraState();
      const serialized = JSON.stringify(state);
      if (serialized === sent) return;
      sent = serialized;
      // The iframe's ink arrays must use the sender's JavaScript realm for PeerJS.
      connection.send({ type: "state", state: JSON.parse(serialized) });
    }, 80);
  }

  byId("stop-session").onclick = byId("unpair").onclick =
    byId("forget-session").onclick = () => reset("Session ended. You can pair again.", true);
  savePair(pairing);
  startPeer();
  setInterval(maintainPairing, 2500);
  addEventListener("online", maintainPairing);
  addEventListener("pagehide", () => peer?.destroy());
})();
