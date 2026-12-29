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
  const room = display ? makeCode(10) : "";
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
  const peer = display ? new Peer(prefix + room, options) : new Peer(options);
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

  function openLesson(index) {
    const lesson = lessonSync.decks[index];
    if (!lesson || loadedIndex === index) return;
    loadedIndex = index;
    choice.value = index;
    frame.src = lesson.url.href;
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

  function attach(link) {
    link.on("error", () => {
      if (pending === link) reset("The devices could not connect. Check both browsers and try again.");
    });
    link.on("close", () => {
      if (pending === link || connection === link) {
        reset(connection === link ? "Session ended. You can pair again." : "Pairing closed. Try the code again.");
      }
    });
    link.on("data", message => {
      if (!message || typeof message !== "object") return;
      if (display) {
        if (link === connection && message.type === "state") receiveState(message.state);
        return;
      }
      if (link !== pending) return;
      if (message.type === "check" && /^\d{4}$/.test(message.value)) {
        status.textContent = `Confirmation ${message.value}. Tap Pair iPad on the board when the numbers match.`;
      } else if (message.type === "paired") {
        connection = link;
        enterSession();
        openLesson(Number(choice.value));
      } else if (message.type === "declined") {
        reset("Pairing was declined on the board. Try again when ready.");
      }
    });
  }

  function enterSession() {
    clearTimeout(waitTimer);
    setup.hidden = true;
    stage.hidden = false;
    document.body.classList.add("session-active");
    stage.classList.toggle("display", display);
    byId("present-toolbar").hidden = display;
    byId("display-tools").hidden = !display;
    frame.tabIndex = display ? -1 : 0;
    if (display) frame.setAttribute("inert", "");
    fitStage();
  }

  function reset(message) {
    const active = connection;
    const trying = pending;
    connection = pending = null;
    clearTimeout(waitTimer);
    mediaCall?.close();
    mediaCall = null;
    localStream = remoteStream = null;
    camera.srcObject = null;
    camera.hidden = photo.hidden = true;
    photo.removeAttribute("src");
    frame.contentDocument?.querySelector("#camera-close")?.click();
    active?.close();
    if (trying !== active) trying?.close();
    snapshot = null;
    sent = "";
    photoSource = photoData = "";
    loadedIndex = -1;
    frame.removeAttribute("src");
    stage.hidden = byId("present-toolbar").hidden = byId("display-tools").hidden = true;
    document.body.classList.remove("session-active");
    setup.hidden = false;
    byId("confirm").hidden = true;
    byId("join-button").disabled = !peer.open;
    status.textContent = message;
  }

  peer.on("open", () => {
    if (display) {
      byId("room-code").textContent = `${room.slice(0, 5)} ${room.slice(5)}`;
      status.textContent = "Waiting for the iPad.";
    } else {
      byId("join-button").disabled = false;
      status.textContent = "Enter the code from the board.";
    }
  });
  peer.on("error", error => {
    if (error.type === "peer-unavailable") {
      reset("No display found with that code. Check the board and try again.");
    } else if (!connection) {
      reset("Pairing is unavailable on this network. Reload and try again.");
    }
  });

  if (display) {
    peer.on("connection", link => {
      if (pending || connection || link.metadata?.app !== "ward-chemistry") {
        link.on("open", () => link.close());
        return;
      }
      pending = link;
      attach(link);
      waitTimer = setTimeout(() => reset("Pairing expired. Ask the iPad to reconnect."), 45000);
      link.on("open", () => {
        if (pending !== link) return;
        const value = String(crypto.getRandomValues(new Uint16Array(1))[0] % 10000).padStart(4, "0");
        byId("display-check").textContent = value;
        byId("confirm").hidden = false;
        status.textContent = "Confirm the connection on this display.";
        link.send({ type: "check", value });
      });
    });
    byId("accept").onclick = () => {
      if (!pending?.open) return;
      connection = pending;
      enterSession();
      connection.send({ type: "paired" });
    };
    byId("reject").onclick = () => {
      if (pending?.open) pending.send({ type: "declined" });
      reset("Pairing declined. Waiting for the iPad.");
    };
    peer.on("call", call => {
      if (!connection?.open || call.peer !== connection.peer) {
        call.close();
        return;
      }
      mediaCall?.close();
      mediaCall = call;
      call.on("stream", stream => {
        if (mediaCall !== call) return;
        remoteStream = stream;
        camera.srcObject = stream;
        camera.play().catch(() => {});
        placeMedia();
      });
      call.on("close", () => {
        if (mediaCall !== call) return;
        mediaCall = null;
        remoteStream = null;
        camera.srcObject = null;
        camera.hidden = true;
      });
      call.answer();
    });
  } else {
    byId("join").addEventListener("submit", event => {
      event.preventDefault();
      if (!peer.open || pending || connection) return;
      const code = byId("join-code").value.replace(/[\s-]/g, "").toUpperCase();
      if (code.length !== 10 || [...code].some(char => !alphabet.includes(char))) {
        status.textContent = "Enter the ten characters shown on the board.";
        return;
      }
      status.textContent = "Connecting to the display…";
      byId("join-button").disabled = true;
      pending = peer.connect(prefix + code, { reliable: true, metadata: { app: "ward-chemistry" } });
      if (!pending) {
        reset("Pairing is not ready. Reload and try again.");
        return;
      }
      attach(pending);
      waitTimer = setTimeout(() => reset("Connection timed out. Check the code and both network connections."), 45000);
    });
  }

  function cameraState() {
    const doc = frame.contentDocument;
    const video = doc.querySelector("#camera-video");
    const image = doc.querySelector("#camera-image");
    const stream = video && !video.hidden && video.srcObject;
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
      state.media = cameraState();
      const serialized = JSON.stringify(state);
      if (serialized === sent) return;
      sent = serialized;
      // The iframe's ink arrays must use the sender's JavaScript realm for PeerJS.
      connection.send({ type: "state", state: JSON.parse(serialized) });
    }, 80);
  }

  byId("stop-session").onclick = byId("unpair").onclick = () => reset("Session ended. You can pair again.");
  addEventListener("pagehide", () => peer.destroy());
})();
