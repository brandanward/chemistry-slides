(() => {
  const deck = document.querySelector("#deck");
  const actions = document.querySelector(".top-actions");
  const presentation = document.querySelector(".presentation");
  const slides = [...deck.querySelectorAll(".slide")];
  const activeSlide = () => slides.find(slide => !slide.hidden);

  function topButton(id, label, panel) {
    const button = document.createElement("button");
    button.id = id;
    button.className = "top-button";
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-controls", panel);
    button.setAttribute("aria-expanded", "false");
    actions.insertBefore(button, actions.querySelector(".outline"));
    return button;
  }

  const inkButton = topButton("ink-toggle", "Ink", "ink-tools");
  const inkTools = document.createElement("div");
  inkTools.id = "ink-tools";
  inkTools.className = "ink-tools";
  inkTools.hidden = true;
  inkTools.setAttribute("role", "group");
  inkTools.setAttribute("aria-label", "Slide annotations");
  inkTools.innerHTML = `
    <label class="ink-color">Color <select id="ink-color" aria-label="Ink color">
      <option value="#c51e36">Red</option><option value="#145cbd">Blue</option>
      <option value="#aa6800">Gold</option><option value="#142b46">Dark</option>
    </select></label>
    <label class="ink-color">Width <select id="ink-width" aria-label="Ink width">
      <option value="3">Fine</option><option value="5" selected>Medium</option><option value="9">Thick</option>
    </select></label>
    <button type="button" class="button secondary" id="ink-finger" aria-pressed="false">Finger ink</button>
    <button type="button" class="button secondary" id="ink-undo" disabled>Undo</button>
    <button type="button" class="button secondary" id="ink-clear" disabled>Clear slide</button>
    <span class="ink-hint" id="ink-hint">Pencil draws · finger taps and scrolls</span>`;
  document.body.append(inkTools);
  const color = inkTools.querySelector("#ink-color");
  const width = inkTools.querySelector("#ink-width");
  const finger = inkTools.querySelector("#ink-finger");
  const undo = inkTools.querySelector("#ink-undo");
  const clear = inkTools.querySelector("#ink-clear");
  const hint = inkTools.querySelector("#ink-hint");
  const layers = new Map();
  let fingerInk = false;
  let drawing = null;
  let scrolling = null;

  function updateInkButtons() {
    const hasInk = Boolean(layers.get(activeSlide())?.strokes.length);
    undo.disabled = clear.disabled = !hasInk;
  }

  function paintStroke(context, stroke, w, offsetY, start = 0) {
    const points = stroke.points;
    context.strokeStyle = context.fillStyle = stroke.color;
    context.lineWidth = stroke.width;
    context.lineCap = context.lineJoin = "round";
    context.beginPath();
    if (points.length === 1) {
      context.arc(points[0].x * w, points[0].y * w + offsetY, stroke.width / 2, 0, Math.PI * 2);
      context.fill();
      return;
    }
    context.moveTo(points[start].x * w, points[start].y * w + offsetY);
    for (const point of points.slice(start + 1)) context.lineTo(point.x * w, point.y * w + offsetY);
    context.stroke();
  }

  function redraw(layer) {
    const rect = layer.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    layer.canvas.width = Math.round(rect.width * ratio);
    layer.canvas.height = Math.round(rect.height * ratio);
    layer.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const offsetY = layer.canvas.parentElement.querySelector(".slide-header").getBoundingClientRect().top - rect.top;
    layer.strokes.forEach(stroke => paintStroke(layer.context, stroke, rect.width, offsetY));
  }

  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const layer = layers.get(target);
      if (layer && !target.hidden) redraw(layer);
    }
  });

  function getLayer(slide) {
    if (layers.has(slide)) return layers.get(slide);
    const canvas = document.createElement("canvas");
    canvas.className = "annotation-layer";
    canvas.setAttribute("aria-hidden", "true");
    slide.append(canvas);
    const layer = { canvas, context: canvas.getContext("2d"), strokes: [] };
    layers.set(slide, layer);
    resize.observe(slide);
    redraw(layer);
    return layer;
  }

  // Share stroke coordinates with the same-origin classroom display.
  window.wardInk = {
    read(slide) {
      return layers.get(slide)?.strokes || [];
    },
    show(slide, strokes) {
      if (!strokes.length && !layers.has(slide)) return;
      const layer = getLayer(slide);
      layer.strokes = strokes;
      redraw(layer);
    },
  };

  function pointOnCanvas(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    const headerTop = canvas.parentElement.querySelector(".slide-header").getBoundingClientRect().top;
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - headerTop) / rect.width };
  }

  function finishDrawing() {
    if (!drawing) return;
    const { slide, pointerId, layer } = drawing;
    drawing = null;
    redraw(layer);
    if (slide.hasPointerCapture(pointerId)) slide.releasePointerCapture(pointerId);
    updateInkButtons();
  }

  function setInk(open) {
    finishDrawing();
    scrolling = null;
    inkTools.hidden = !open;
    inkButton.setAttribute("aria-expanded", String(open));
    deck.classList.toggle("ink-enabled", open);
    updateInkButtons();
  }

  inkButton.addEventListener("click", () => setInk(inkTools.hidden));
  finger.addEventListener("click", () => {
    fingerInk = !fingerInk;
    finger.setAttribute("aria-pressed", String(fingerInk));
    hint.textContent = fingerInk ? "Pencil, finger or mouse draws" : "Pencil draws · finger taps and scrolls";
  });
  undo.addEventListener("click", () => {
    const layer = layers.get(activeSlide());
    if (!layer) return;
    layer.strokes.pop();
    redraw(layer);
    updateInkButtons();
  });
  clear.addEventListener("click", () => {
    const layer = layers.get(activeSlide());
    if (!layer) return;
    layer.strokes.length = 0;
    redraw(layer);
    updateInkButtons();
  });
  slides.forEach(slide => slide.addEventListener("slidevisibility", () => {
    if (slide.hidden) {
      if (drawing?.slide === slide) finishDrawing();
      return;
    }
    const layer = layers.get(slide);
    if (layer) redraw(layer);
    updateInkButtons();
  }));

  // The drawing surface stays transparent to hit testing so a finger can use the
  // original slide controls. Ink mode disables native panning to reserve pen strokes.
  const controls = "button, a, input, textarea, select, label, summary, iframe, [contenteditable], [role=button]";
  deck.addEventListener("pointerdown", event => {
    if (inkTools.hidden || event.button !== 0 || drawing) return;
    const slide = event.target.closest(".slide");
    if (!slide || slide.hidden || event.target.closest(controls)) return;
    const isInk = event.pointerType === "pen" || fingerInk;
    if (!isInk) {
      if (event.pointerType === "touch" && !scrolling) {
        const container = event.target.closest(".data-scroll") ||
          (document.body.classList.contains("expanded-view") ? presentation : document.scrollingElement);
        scrolling = { pointerId: event.pointerId, slide, container, y: event.clientY, top: container.scrollTop, moved: false };
      }
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const layer = getLayer(slide);
    const stroke = { color: color.value, width: Number(width.value), points: [pointOnCanvas(event, layer.canvas)] };
    layer.strokes.push(stroke);
    drawing = { pointerId: event.pointerId, slide, layer, stroke };
    slide.setPointerCapture(event.pointerId);
    const rect = layer.canvas.getBoundingClientRect();
    paintStroke(layer.context, stroke, rect.width, slide.querySelector(".slide-header").getBoundingClientRect().top - rect.top);
    updateInkButtons();
  }, true);

  deck.addEventListener("pointermove", event => {
    if (drawing?.pointerId === event.pointerId) {
      event.preventDefault();
      const { layer, stroke } = drawing;
      const start = stroke.points.length - 1;
      const samples = event.getCoalescedEvents?.() || [];
      for (const sample of samples.length ? samples : [event]) stroke.points.push(pointOnCanvas(sample, layer.canvas));
      const rect = layer.canvas.getBoundingClientRect();
      paintStroke(layer.context, stroke, rect.width, drawing.slide.querySelector(".slide-header").getBoundingClientRect().top - rect.top, start);
    } else if (scrolling?.pointerId === event.pointerId) {
      const distance = scrolling.y - event.clientY;
      if (Math.abs(distance) > 8) scrolling.moved = true;
      if (scrolling.moved) {
        event.preventDefault();
        scrolling.container.scrollTop = scrolling.top + distance;
      }
    }
  }, true);

  function endPointer(event) {
    if (drawing?.pointerId === event.pointerId) {
      event.preventDefault();
      finishDrawing();
    }
    if (scrolling?.pointerId === event.pointerId) scrolling = null;
  }
  document.addEventListener("pointerup", endPointer, true);
  document.addEventListener("pointercancel", endPointer, true);
  deck.addEventListener("lostpointercapture", endPointer, true);

  const cameraButton = topButton("camera-toggle", "Camera / Photo", "camera-panel");
  const tile = document.createElement("aside");
  tile.id = "camera-panel";
  tile.className = "camera-panel";
  tile.hidden = true;
  tile.setAttribute("aria-label", "Camera and photo display");
  tile.innerHTML = `
    <div class="camera-header">
      <div class="camera-grip" aria-label="Drag to move camera window">Camera / Photo <span aria-hidden="true">⠿</span></div>
      <button type="button" id="camera-size" class="button secondary" aria-pressed="false">Large</button>
      <button type="button" id="camera-close" class="button secondary" aria-label="Close camera and photo">Close</button>
    </div>
    <video id="camera-video" autoplay muted playsinline hidden></video>
    <img id="camera-image" alt="Classroom demonstration photo" hidden>
    <p id="camera-status" class="camera-status" role="status">Start a live view, take a photo, or choose an existing image.</p>
    <div class="camera-actions">
      <button type="button" class="button primary" id="camera-start">Start rear camera</button>
      <button type="button" class="button secondary" id="camera-switch" hidden>Switch camera</button>
      <button type="button" class="button secondary" id="camera-stop" hidden>Stop camera</button>
      <button type="button" class="button secondary" id="camera-take">Take photo</button>
      <button type="button" class="button secondary" id="camera-choose">Choose photo</button>
    </div>
    <input type="file" id="camera-capture" accept="image/*" capture="environment" hidden>
    <input type="file" id="camera-picker" accept="image/*" hidden>`;
  document.body.append(tile);
  const video = tile.querySelector("video");
  const image = tile.querySelector("img");
  const status = tile.querySelector("#camera-status");
  const start = tile.querySelector("#camera-start");
  const switchCamera = tile.querySelector("#camera-switch");
  const stop = tile.querySelector("#camera-stop");
  const size = tile.querySelector("#camera-size");
  const capture = tile.querySelector("#camera-capture");
  const picker = tile.querySelector("#camera-picker");
  let stream = null;
  let photoUrl = null;
  let facing = "environment";
  let requestId = 0;

  function releaseCamera() {
    requestId++;
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
    video.srcObject = null;
    video.hidden = true;
    start.disabled = false;
    start.hidden = false;
    switchCamera.hidden = stop.hidden = true;
  }

  function releasePhoto() {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = null;
    image.removeAttribute("src");
    image.hidden = true;
  }

  function cameraBlocked() {
    const policy = document.permissionsPolicy || document.featurePolicy;
    return policy?.allowsFeature("camera") === false;
  }

  function cameraMessage() {
    if (cameraBlocked()) return "This hosted frame blocks live camera access. Take or choose a photo to display on your slide.";
    if (!navigator.mediaDevices?.getUserMedia) return "Live camera is unavailable in this browser. Take or choose a photo to display on your slide.";
    return "Start a live view, take a photo, or choose an existing image.";
  }

  function keepTileVisible() {
    if (tile.hidden || !tile.style.left) return;
    const rect = tile.getBoundingClientRect();
    tile.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - rect.width - 8))}px`;
    tile.style.top = `${Math.max(8, Math.min(rect.top, innerHeight - rect.height - 8))}px`;
  }

  function setCameraOpen(open) {
    tile.hidden = !open;
    cameraButton.setAttribute("aria-expanded", String(open));
    if (open) {
      status.textContent = cameraMessage();
      start.disabled = cameraBlocked() || !navigator.mediaDevices?.getUserMedia;
      keepTileVisible();
    } else {
      releaseCamera();
      releasePhoto();
    }
  }

  async function startCamera(nextFacing) {
    releaseCamera();
    const attempt = requestId;
    if (cameraBlocked() || !navigator.mediaDevices?.getUserMedia) {
      status.textContent = cameraMessage();
      return;
    }
    start.disabled = true;
    status.textContent = "Requesting camera access…";
    try {
      const nextStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: nextFacing } }, audio: false });
      if (attempt !== requestId || tile.hidden) {
        nextStream.getTracks().forEach(track => track.stop());
        return;
      }
      releasePhoto();
      stream = nextStream;
      facing = stream.getVideoTracks()[0]?.getSettings().facingMode || nextFacing;
      video.srcObject = stream;
      video.hidden = false;
      start.hidden = true;
      switchCamera.hidden = stop.hidden = false;
      switchCamera.textContent = facing === "environment" ? "Front camera" : "Rear camera";
      status.textContent = "Live camera · drag the title bar to move";
      stream.getVideoTracks().forEach(track => track.addEventListener("ended", () => {
        if (stream !== nextStream) return;
        releaseCamera();
        status.textContent = "Camera stopped. Start it again or display a photo.";
      }));
      await video.play();
      keepTileVisible();
    } catch (error) {
      if (attempt !== requestId) return;
      releaseCamera();
      status.textContent = error.name === "NotAllowedError" || error.name === "SecurityError"
        ? "Live camera access was denied or blocked by this page. Take or choose a photo instead."
        : "The live camera could not start. Take or choose a photo, or try again.";
    }
  }

  function showPhoto(input) {
    const file = input.files?.[0];
    input.value = "";
    if (!file || tile.hidden) return;
    releaseCamera();
    releasePhoto();
    photoUrl = URL.createObjectURL(file);
    const currentUrl = photoUrl;
    image.onload = () => {
      if (photoUrl !== currentUrl) return;
      image.hidden = false;
      keepTileVisible();
    };
    image.onerror = () => {
      if (photoUrl !== currentUrl) return;
      releasePhoto();
      status.textContent = "This image could not be displayed. Try another photo.";
    };
    image.src = photoUrl;
    start.disabled = cameraBlocked() || !navigator.mediaDevices?.getUserMedia;
    status.textContent = "Photo · drag the title bar to move";
  }

  cameraButton.addEventListener("click", () => setCameraOpen(tile.hidden));
  tile.querySelector("#camera-close").addEventListener("click", () => setCameraOpen(false));
  start.addEventListener("click", () => startCamera("environment"));
  switchCamera.addEventListener("click", () => startCamera(facing === "environment" ? "user" : "environment"));
  stop.addEventListener("click", () => {
    releaseCamera();
    status.textContent = cameraMessage();
  });
  tile.querySelector("#camera-take").addEventListener("click", () => capture.click());
  tile.querySelector("#camera-choose").addEventListener("click", () => picker.click());
  capture.addEventListener("change", () => showPhoto(capture));
  picker.addEventListener("change", () => showPhoto(picker));
  size.addEventListener("click", () => {
    const large = tile.classList.toggle("camera-large");
    size.textContent = large ? "Small" : "Large";
    size.setAttribute("aria-pressed", String(large));
    keepTileVisible();
  });
  const grip = tile.querySelector(".camera-grip");
  let drag = null;
  grip.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    const rect = tile.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX - rect.left, y: event.clientY - rect.top };
    grip.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  grip.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    tile.style.left = `${event.clientX - drag.x}px`;
    tile.style.top = `${event.clientY - drag.y}px`;
    tile.style.right = tile.style.bottom = "auto";
    keepTileVisible();
  });
  grip.addEventListener("lostpointercapture", () => { drag = null; });
  window.addEventListener("resize", keepTileVisible);
  document.querySelector(".back-to-experiences")?.addEventListener("click", () => setCameraOpen(false));
  window.addEventListener("pagehide", () => setCameraOpen(false));
})();
