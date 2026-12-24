(() => {
  "use strict";

  const deck = document.querySelector("#deck");
  const menu = document.querySelector("#outline-list");
  const outline = document.querySelector("#outline");
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const fullscreen = document.querySelector("#fullscreen");
  const screenStatus = document.querySelector("#screen-status");
  const presentation = document.querySelector(".presentation");
  const progressText = document.querySelector("#progress-text");
  const progressMeter = document.querySelector("#progress-meter");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storageKey = `ward-chemistry:${lesson.id}:v1`;

  document.querySelector("#course-lesson").textContent = lesson.unit;
  document.title = `${lesson.title} · Ward Chemistry`;
  progressMeter.max = lesson.slides.length;

  const fullElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  const expandedView = () => document.body.classList.contains("expanded-view");

  function updateFullscreen() {
    const isExpanded = Boolean(fullElement()) || expandedView();
    fullscreen.textContent = isExpanded ? "Exit full screen" : "Full screen";
    fullscreen.setAttribute("aria-pressed", String(isExpanded));
  }

  function useExpandedView() {
    document.body.classList.add("expanded-view");
    screenStatus.textContent = "Expanded view is on. Your browser may still show its controls.";
    screenStatus.hidden = false;
    updateFullscreen();
  }

  fullscreen.addEventListener("click", async () => {
    if (expandedView()) {
      document.body.classList.remove("expanded-view");
      screenStatus.hidden = true;
      updateFullscreen();
      return;
    }
    if (fullElement()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) await exit.call(document);
      return;
    }
    const root = document.documentElement;
    const enter = document.fullscreenEnabled && root.requestFullscreen
      ? root.requestFullscreen : (document.webkitFullscreenEnabled && root.webkitRequestFullscreen);
    if (!enter) {
      useExpandedView();
      return;
    }
    try {
      await enter.call(root);
    } catch {
      useExpandedView();
    }
  });
  document.addEventListener("fullscreenchange", updateFullscreen);
  document.addEventListener("webkitfullscreenchange", updateFullscreen);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(label, style, action) {
    const node = el("button", `button ${style}`, label);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  let objectivesDialog;
  if (lesson.objectives?.length) {
    objectivesDialog = el("dialog", "objectives-dialog");
    objectivesDialog.id = "learning-objectives";
    objectivesDialog.setAttribute("aria-labelledby", "objectives-title");

    const heading = el("h2", "", "Learning objectives");
    heading.id = "objectives-title";
    const close = button("Close", "secondary", () => objectivesDialog.close());
    close.autofocus = true;
    const header = el("header", "objectives-header");
    header.append(heading, close);
    objectivesDialog.append(header, el("p", "objectives-lesson", lesson.title));

    if (lesson.learningTargets?.length) {
      const targets = el("div", "objectives-targets");
      targets.append(el("h3", "", lesson.learningTargets.length === 1 ? "Lesson target" : "Lesson targets"));
      for (const target of lesson.learningTargets) targets.append(el("p", "", target));
      objectivesDialog.append(targets, el("h3", "", "Experience objectives"));
    }

    const list = el("ul");
    for (const objective of lesson.objectives) list.append(el("li", "", objective));
    objectivesDialog.append(list);
    presentation.append(objectivesDialog);

    const open = el("button", "top-button", "Learning objectives");
    open.type = "button";
    open.setAttribute("aria-haspopup", "dialog");
    open.setAttribute("aria-controls", objectivesDialog.id);
    open.addEventListener("click", () => {
      outline.open = false;
      objectivesDialog.showModal();
    });
    const back = document.querySelector(".back-to-experiences");
    if (back) back.after(open);
    else fullscreen.before(open);
    objectivesDialog.addEventListener("close", () => open.focus({ preventScroll: true }));
  }

  function frame(slide) {
    const section = el("section", "slide");
    section.id = `screen-${slide.id}`;
    section.hidden = true;
    const header = el("header", "slide-header");
    const heading = el("h1", "slide-title", slide.title);
    heading.id = `title-${slide.id}`;
    heading.tabIndex = -1;
    section.setAttribute("aria-labelledby", heading.id);
    header.append(el("span", "slide-label", slide.mode), heading);
    section.append(header);
    return section;
  }

  function appendReveal(parent, slide) {
    if (!slide.reveal) return;
    const reveal = el("div", "reveal-wrap");
    const answer = el("p", "reveal-answer", slide.reveal);
    answer.id = `answer-${slide.id}`;
    answer.hidden = true;
    const toggle = button("Reveal discussion", "secondary", () => {
      answer.hidden = !answer.hidden;
      toggle.textContent = answer.hidden ? "Reveal discussion" : "Hide discussion";
      toggle.setAttribute("aria-expanded", String(!answer.hidden));
    });
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", answer.id);
    reveal.append(toggle, answer);
    parent.append(reveal);
  }

  function promptPanel(slide) {
    const panel = el("div", "prompt-panel");
    panel.append(el("p", "prompt-text", slide.prompt), el("p", "instruction", slide.instruction));
    return panel;
  }

  function createTimer(section, seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return null;
    const initial = seconds * 1000;
    let remaining = initial;
    let deadline = 0;
    let interval = null;

    const timer = el("section", "slide-timer");
    timer.setAttribute("aria-label", "Countdown timer");
    const display = el("span", "timer-display");
    display.setAttribute("role", "timer");
    display.setAttribute("aria-live", "off");
    const status = el("span", "timer-status");
    status.setAttribute("role", "status");

    function render() {
      const secondsLeft = Math.ceil(remaining / 1000);
      display.textContent = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;
      start.textContent = interval === null ? "Start" : "Pause";
    }

    function tick() {
      remaining = Math.max(0, deadline - performance.now());
      if (remaining === 0) {
        clearInterval(interval);
        interval = null;
        timer.classList.add("time-up");
        status.textContent = "Time’s up";
      }
      render();
    }

    function pause() {
      if (interval === null) return;
      remaining = Math.max(0, deadline - performance.now());
      clearInterval(interval);
      interval = null;
      render();
    }

    const start = button("Start", "primary", () => {
      if (interval !== null) {
        pause();
        return;
      }
      if (remaining === 0) remaining = initial;
      deadline = performance.now() + remaining;
      interval = window.setInterval(tick, 200);
      timer.classList.remove("time-up");
      status.textContent = "";
      render();
    });
    const reset = button("Reset", "secondary", () => {
      pause();
      remaining = initial;
      timer.classList.remove("time-up");
      status.textContent = "";
      render();
    });
    const more = button("+1 min", "secondary", () => {
      if (interval !== null) deadline += 60000;
      remaining += 60000;
      timer.classList.remove("time-up");
      status.textContent = "";
      render();
    });
    more.setAttribute("aria-label", "Add one minute");
    section.addEventListener("slidevisibility", () => {
      if (section.hidden) pause();
    });
    const controls = el("div", "timer-controls");
    controls.append(start, reset, more);
    timer.append(display, controls, status);
    render();
    return timer;
  }

  function addPrompt(section, slide) {
    section.classList.add("prompt-slide");
    if (slide.kind === "opening") section.classList.add("opening");
    const content = el("div", "prompt-content");
    if (slide.image) {
      const illustrated = el("div", "prompt-with-image");
      if (slide.layout === "graph-practice") {
        section.classList.add("interactive", "graph-practice-slide");
        illustrated.classList.add("graph-practice");
      }
      illustrated.append(sourceFigure(slide.image), promptPanel(slide));
      content.append(illustrated);
    } else content.append(promptPanel(slide));
    if (slide.diagram) {
      section.classList.add("illustrated-prompt");
      const figure = el("figure", "graph-card prompt-diagram");
      const canvas = el("canvas", "graph");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", slide.diagramAlt);
      figure.append(canvas);
      content.prepend(figure);
      connectGraph(canvas, () => diagrams.draw(canvas, slide.diagram));
    }
    if (slide.highlightSegment !== undefined) {
      const figure = el("figure", "graph-card segment-figure");
      const canvas = el("canvas", "graph");
      const letter = String.fromCharCode(65 + slide.highlightSegment);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Model heating curve with segment ${letter} highlighted.`);
      figure.append(el("figcaption", "", "Model heating curve"), canvas);
      content.append(figure);
      connectGraph(canvas, () => graphs.drawHeating(canvas, {
        model: lesson.modelPoints,
        highlightSegment: slide.highlightSegment,
      }));
    }
    appendReveal(content, slide);
    const timer = createTimer(section, slide.timerSeconds);
    if (timer) {
      const layout = el("div", "timed-layout");
      layout.append(content, timer);
      section.append(layout);
    } else {
      section.append(content);
    }
  }

  function sourceFigure(image) {
    const figure = el("figure", "source-figure");
    const picture = el("img", "source-image");
    picture.src = image.src;
    picture.alt = image.alt;
    picture.loading = "lazy";
    figure.append(picture);
    if (image.caption) figure.append(el("figcaption", "instruction", image.caption));
    return figure;
  }

  function appendReference(section, reference) {
    if (!reference) return;
    const drawer = el("details", "source-reference");
    drawer.append(el("summary", "", reference.label), sourceFigure(reference));
    section.append(drawer);
  }

  function addVisual(section, slide) {
    section.classList.add("interactive", "visual-slide");
    const layout = el("div", "visual-layout");
    const discussion = el("div", "visual-discussion");
    discussion.append(promptPanel(slide));
    appendReveal(discussion, slide);
    layout.append(sourceFigure(slide.image), discussion);
    section.append(layout);
  }

  function toolLayout(section, title, label) {
    section.classList.add("interactive");
    const layout = el("div", "tool-layout");
    const figure = el("figure", "graph-card");
    const caption = el("figcaption", "", title);
    const canvas = el("canvas", "graph");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label);
    figure.append(caption, canvas);
    const controls = el("div", "controls-card");
    layout.append(figure, controls);
    section.append(layout);
    return { canvas, controls, figure };
  }

  function connectGraph(canvas, draw) {
    const repaint = () => {
      if (canvas.offsetWidth > 0) draw();
    };
    new ResizeObserver(repaint).observe(canvas);
    return repaint;
  }

  function addLive(section, slide) {
    const { canvas, controls } = toolLayout(section, "Class measurements", "Time versus temperature graph");
    controls.innerHTML = `
      <h2>Record a reading</h2>
      <div class="field">
        <label for="period">Class period</label>
        <select id="period"></select>
      </div>
      <form id="readings-form">
        <div class="fields">
          <div class="field">
            <label for="elapsed">Elapsed time (sec)</label>
            <input id="elapsed" type="number" inputmode="numeric" min="0" max="86400" step="1" required>
          </div>
          <div class="field">
            <label for="temp">Temperature (°C)</label>
            <input id="temp" type="number" inputmode="decimal" min="-273.15" max="1000" step="any" required>
          </div>
        </div>
        <button type="submit" class="button primary">Add point</button>
        <p class="error" role="alert" hidden></p>
      </form>
      <div class="control-row" id="reading-actions"></div>
      <label class="check-option"><input type="checkbox" id="model-overlay">Show reference curve</label>
      <p class="status" role="status"></p>
      <details class="data-table">
        <summary>View measurements</summary>
        <div class="data-scroll"><table>
          <thead><tr><th scope="col">Elapsed (sec)</th><th scope="col">Temperature (°C)</th></tr></thead>
          <tbody></tbody>
        </table></div>
      </details>
      <p class="instruction"></p>`;

    const period = controls.querySelector("#period");
    const form = controls.querySelector("form");
    const elapsed = controls.querySelector("#elapsed");
    const temp = controls.querySelector("#temp");
    const overlay = controls.querySelector("#model-overlay");
    const error = controls.querySelector(".error");
    const status = controls.querySelector(".status");
    const tableBody = controls.querySelector("tbody");
    const actions = controls.querySelector("#reading-actions");
    const data = Object.fromEntries(lesson.periods.map(name => [name, []]));
    const validPoint = p => Array.isArray(p) && p.length === 2 &&
      Number.isInteger(p[0]) && p[0] >= 0 && p[0] <= 86400 &&
      Number.isFinite(p[1]) && p[1] >= -273.15 && p[1] <= 1000;
    let canSave = true;

    for (const name of lesson.periods) {
      const option = el("option", "", name);
      option.value = name;
      period.append(option);
    }
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}") || {};
      for (const name of lesson.periods) {
        if (Array.isArray(saved.readings?.[name])) {
          data[name] = saved.readings[name].filter(validPoint);
        }
      }
      if (lesson.periods.includes(saved.period)) period.value = saved.period;
    } catch {
      // The lesson can still collect and export measurements when browser storage is unavailable.
    }

    function persist() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ readings: data, period: period.value }));
      } catch {
        canSave = false;
      }
    }

    const points = () => data[period.value];
    const ordered = () => [...points()].sort((a, b) => a[0] - b[0]);
    const draw = connectGraph(canvas, () => {
      graphs.drawHeating(canvas, {
        readings: ordered().map(([t, value]) => [t / 60, value]),
        model: overlay.checked ? lesson.modelPoints : [],
      });
    });

    function refresh(message) {
      const rows = ordered();
      tableBody.replaceChildren(...rows.map(([t, value]) => {
        const row = el("tr");
        row.append(el("td", "", String(t)), el("td", "", String(value)));
        return row;
      }));
      undo.disabled = rows.length === 0;
      download.disabled = rows.length === 0;
      const count = `${rows.length} ${rows.length === 1 ? "reading" : "readings"}`;
      status.textContent = [message, count, canSave ? "" : "Use CSV to keep these readings."].filter(Boolean).join(" · ");
      canvas.setAttribute("aria-label", `Time versus temperature graph. ${count} for ${period.value}.${overlay.checked ? " Includes a dashed reference curve." : ""}`);
      error.hidden = true;
      draw();
    }

    const undo = button("Undo last point", "secondary", () => {
      points().pop();
      persist();
      refresh("Last point removed");
    });
    const download = button("Download CSV", "quiet", () => {
      const body = ordered().map(row => row.join(",")).join("\n");
      const csv = new Blob([`elapsed_seconds,temperature_c\n${body}\n`], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(csv);
      const link = el("a");
      link.href = url;
      link.download = `heating-curve-${period.value.toLowerCase()}.csv`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 5000);
    });

    actions.append(undo, download);
    controls.querySelector(".instruction").textContent = slide.instruction;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const point = [elapsed.valueAsNumber, temp.valueAsNumber];
      if (!validPoint(point)) return;
      if (points().some(([time]) => time === point[0])) {
        error.textContent = "That elapsed time already has a reading. Edit the time or undo the last point.";
        error.hidden = false;
        elapsed.focus();
        return;
      }
      points().push(point);
      persist();
      refresh(`Added ${point[1]} °C at ${point[0]} sec`);
      elapsed.value = String(Math.min(86400, point[0] + 30));
      temp.value = "";
      temp.focus();
    });
    function setDefaultTime() {
      const last = ordered().at(-1);
      elapsed.value = last ? String(Math.min(86400, last[0] + 30)) : "0";
      temp.value = "";
    }
    period.addEventListener("change", () => {
      setDefaultTime();
      persist();
      refresh(`${period.value} data`);
    });
    overlay.addEventListener("change", () => refresh(""));
    setDefaultTime();
    refresh("");
  }

  function slider(id, labelText, min, max, value, suffix, step = 1) {
    const block = el("div", "slider-block");
    const label = el("label", "", labelText);
    label.htmlFor = id;
    const valueText = el("output", "", `${value}${suffix}`);
    valueText.setAttribute("for", id);
    label.append(valueText);
    const input = el("input");
    Object.assign(input, { id, type: "range", min, max, value, step });
    block.append(label, input);
    return { block, input, valueText };
  }

  function addParticlePanel(section, figure, controls, id) {
    const panel = el("section", "particle-panel");
    panel.id = `particle-panel-${id}`;
    panel.hidden = true;
    const header = el("h2", "", "Particle model");
    const canvas = el("canvas", "particle-canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Particle animation linked to the graph");
    const caption = el("p", "status");
    panel.append(header, canvas, caption);
    figure.append(panel);

    const simulation = particles.create(canvas);
    function sync() {
      simulation.show(!section.hidden && !panel.hidden);
    }
    section.addEventListener("slidevisibility", sync);
    const toggle = button("Show particles", "secondary", () => {
      panel.hidden = !panel.hidden;
      figure.classList.toggle("with-particles", !panel.hidden);
      toggle.textContent = panel.hidden ? "Show particles" : "Hide particles";
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
      sync();
    });
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", panel.id);
    const row = el("div", "control-row");
    row.append(toggle);
    controls.append(row);
    return (state, description) => {
      simulation.update(state);
      caption.textContent = description;
      canvas.setAttribute("aria-label", `Particle model. ${description}`);
    };
  }

  function addModel(section, slide) {
    const { canvas, controls, figure } = toolLayout(section, "Model heating curve", "Model heating curve with labeled segments");
    const range = slider("model-time", "Elapsed time", 0, lesson.modelPoints.at(-1)[0], 0, " min", 0.1);
    const extendLabel = el("label", "check-option");
    const extend = el("input");
    extend.type = "checkbox";
    extendLabel.append(extend, document.createTextNode("Extend through boiling"));
    let model = lesson.modelPoints;
    const callout = el("p", "callout");
    const title = el("strong");
    const meaning = el("span");
    callout.append(title, meaning);
    const reset = button("Back to start", "secondary", () => {
      range.input.value = "0";
      update();
    });
    const segments = [
      ["A · Warming solid", "Temperature and average kinetic energy rise.", "Closely packed particles vibrate in place."],
      ["B · Melting", "Average kinetic energy stays about the same while arrangement and interactions change.", "Solid and liquid coexist as the structure loosens."],
      ["C · Warming liquid", "Temperature and average kinetic energy rise again.", "Particles remain close and slide past their neighbors."],
      ["D · Boiling", "The temperature stays near 100°C while liquid becomes gas at standard pressure.", "Liquid and gas coexist while particles spread out."],
      ["E · Warming gas", "Temperature and average kinetic energy rise again.", "Particles travel through the container and bounce off its walls."],
    ];
    const draw = connectGraph(canvas, () => graphs.drawHeating(canvas, {
      model,
      marker: Number(range.input.value),
    }));
    controls.append(el("h2", "", "Explore the curve"), range.block, extendLabel,
      el("p", "instruction", slide.instruction), callout);
    const updateParticles = addParticlePanel(section, figure, controls, slide.id);
    controls.lastElementChild.append(reset);
    function update() {
      const time = Number(range.input.value);
      const { temperature, segment } = graphs.modelAt(model, time);
      const [name, explanation, description] = segments[segment];
      range.valueText.textContent = `${time.toFixed(1)} min`;
      range.input.setAttribute("aria-valuetext", `${time.toFixed(1)} minutes`);
      title.textContent = `${name} · ${temperature.toFixed(1)} °C`;
      meaning.textContent = explanation;
      canvas.setAttribute("aria-label", `Model heating curve. Marker at ${time.toFixed(1)} minutes, ${temperature.toFixed(1)} degrees Celsius. ${name}.`);
      const fraction = (time - model[segment][0]) / (model[segment + 1][0] - model[segment][0]);
      updateParticles({
        temperature,
        solid: segment === 0 ? 1 : segment === 1 ? 1 - fraction : 0,
        gas: segment === 4 ? 1 : segment === 3 ? fraction : 0,
      }, description);
      draw();
    }
    range.input.addEventListener("input", update);
    extend.addEventListener("change", () => {
      model = extend.checked ? lesson.extendedModelPoints : lesson.modelPoints;
      range.input.max = String(model.at(-1)[0]);
      update();
    });
    update();
  }

  function addPhase(section, slide) {
    const { canvas, controls, figure } = toolLayout(section, "Pressure–temperature phase diagram", "Diagram of pressure versus temperature");
    const { temperature, pressure, destination } = lesson.phaseDefaults;
    const t = slider("phase-temperature", "Temperature", 0, 120, temperature, " °C");
    const p = slider("phase-pressure", "Pressure", 0, 150, pressure, " kPa");
    const label = el("p", "callout", "Predict the phase before revealing.");
    let revealed = false;
    const reveal = button("Reveal phase", "primary", () => {
      revealed = !revealed;
      update();
    });
    reveal.setAttribute("aria-controls", "phase-result");
    label.id = "phase-result";
    label.setAttribute("aria-live", "polite");
    const reset = button("Reset to start", "secondary", () => {
      t.input.value = String(temperature);
      p.input.value = String(pressure);
      revealed = false;
      update();
    });
    const draw = connectGraph(canvas, () => graphs.drawPhase(canvas, {
      temperature: Number(t.input.value), pressure: Number(p.input.value), anchor: temperature, reveal: revealed,
    }));
    function update() {
      const temp = Number(t.input.value);
      const press = Number(p.input.value);
      const phase = graphs.phaseAt(temp, press);
      t.valueText.textContent = `${temp} °C`;
      p.valueText.textContent = `${press} kPa`;
      t.input.setAttribute("aria-valuetext", `${temp} degrees Celsius`);
      p.input.setAttribute("aria-valuetext", `${press} kilopascals`);
      label.textContent = revealed ? phase : "Predict the phase before revealing.";
      reveal.textContent = revealed ? "Hide phase" : "Reveal phase";
      reveal.setAttribute("aria-expanded", String(revealed));
      canvas.setAttribute("aria-label", `Pressure–temperature phase diagram. Marker at ${temp} degrees Celsius and ${press} kilopascals.${revealed ? ` ${phase}.` : ""}`);
      const solid = phase === "Solid" ? 1 : phase.startsWith("Triple") ? 1 / 3 : phase.startsWith("Solid–") ? .5 : 0;
      const gas = phase === "Gas" ? 1 : phase.startsWith("Triple") ? 1 / 3 : phase.includes("gas") ? .5 : 0;
      updateParticles({ temperature: temp, solid, gas },
        revealed ? `${phase} at ${temp} °C and ${press} kPa.` : "Watch the motion and spacing as you change the conditions.");
      draw();
    }
    const actions = el("div", "control-row");
    actions.append(reveal, reset);
    controls.append(el("h2", "", "Set the conditions"), t.block, p.block,
      el("p", "instruction", slide.instruction || `Explore the path to ${destination} °C.`), actions, label);
    const updateParticles = addParticlePanel(section, figure, controls, slide.id);
    [t.input, p.input].forEach(input => input.addEventListener("input", update));
    update();
  }

  function addSimulation(section, slide) {
    section.classList.add("interactive", "simulation");
    const shell = el("div", "simulation-shell");
    const fallback = el("div", "simulation-placeholder");
    fallback.append(el("p", "", lesson.phet.name));
    const launch = button("Load PhET in the lesson", "primary", () => {
      const iframe = el("iframe");
      iframe.src = lesson.phet.url;
      iframe.title = `PhET: ${lesson.phet.name}`;
      iframe.allow = "fullscreen";
      shell.replaceChildren(iframe);
      iframe.focus();
    });
    fallback.append(launch);
    shell.append(fallback);
    const actions = el("div", "simulation-actions");
    const external = el("a", "button secondary", "Open PhET in a new tab");
    external.href = lesson.phet.url;
    external.target = "_blank";
    external.rel = "noopener noreferrer";
    actions.append(external);
    const instructions = el("div", "simulation-instructions");
    instructions.append(el("p", "instruction", slide.instruction), actions);
    const timer = createTimer(section, slide.timerSeconds);
    if (timer) {
      const layout = el("div", "timed-layout simulation-layout");
      layout.append(instructions, timer);
      section.append(layout);
    } else section.append(instructions);
    section.append(shell);
  }

  function addVideo(section, slide) {
    section.classList.add("interactive");
    const driveUrl = `https://drive.google.com/file/d/${slide.driveVideoId}`;
    const player = el("div", "lesson-video-player");
    const actions = el("div", "lesson-video-actions");
    const launch = button("Load video", "primary", () => {
      const iframe = el("iframe");
      iframe.title = slide.title;
      iframe.src = `${driveUrl}/preview`;
      iframe.allow = "fullscreen";
      player.replaceChildren(iframe);
      launch.hidden = true;
      iframe.focus();
    });
    const external = el("a", "button secondary", "Open in Google Drive");
    external.href = `${driveUrl}/view`;
    external.target = "_blank";
    external.rel = "noopener noreferrer";
    actions.append(launch, external);
    section.append(el("p", "instruction", slide.instruction), actions, player);
    section.addEventListener("slidevisibility", () => {
      if (section.hidden && launch.hidden) {
        player.replaceChildren();
        launch.hidden = false;
      }
    });
  }

  function appendActivity(section, content, slide) {
    section.classList.add("interactive");
    if (slide.prompt) content.append(promptPanel(slide));
    else if (slide.instruction) content.append(el("p", "instruction", slide.instruction));
    appendReveal(content, slide);
    const timer = createTimer(section, slide.timerSeconds);
    if (timer) {
      const layout = el("div", "timed-layout");
      if (slide.kind === "table" && slide.image) layout.classList.add("table-activity-layout");
      layout.append(content, timer);
      section.append(layout);
    } else section.append(content);
  }

  function addCards(section, slide) {
    const content = el("div", "lesson-content");
    const grid = el("div", "lesson-card-grid");
    if (slide.layout === "states") {
      grid.classList.add("states-grid");
      content.classList.add("states-content");
    }
    for (const card of slide.cards) {
      const item = el("article", "lesson-card");
      item.append(el("h2", "", card.title));
      if (card.state || card.diagram) {
        const canvas = el("canvas", "lesson-diagram");
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", card.alt);
        item.append(canvas);
        if (card.state) {
          const simulation = particles.create(canvas);
          simulation.update(card.state);
          section.addEventListener("slidevisibility", () => simulation.show(!section.hidden));
        } else connectGraph(canvas, () => diagrams.draw(canvas, card.diagram));
      }
      if (card.image) item.append(sourceFigure(card.image));
      item.append(el("p", "card-text", card.text));
      grid.append(item);
    }
    content.append(grid);
    appendActivity(section, content, slide);
  }

  function addPressureFactors(section, slide) {
    const content = el("div", "lesson-content");
    const layout = el("div", "pressure-factor-layout");
    const grid = el("div", "pressure-factor-grid");
    for (const card of slide.cards) {
      const item = el("article", "pressure-factor-card");
      const description = el("div", "pressure-factor-description");
      description.append(el("h2", "", card.title), el("p", "", card.text));
      item.append(sourceFigure(card.image), description);
      grid.append(item);
    }
    const units = el("aside", "lesson-card pressure-units");
    const unitLayout = el("div", "pressure-unit-layout");
    const factors = el("ul", "pressure-factors-list");
    slide.units.factors.forEach(value => factors.append(el("li", "", value)));
    unitLayout.append(sourceFigure(slide.units.image), factors);
    units.append(el("h2", "", "Pressure conversions"), unitLayout, el("p", "instruction", slide.units.example));
    layout.append(grid, units);
    content.append(layout);
    appendActivity(section, content, slide);
  }

  function addVocabulary(section, slide) {
    const content = el("div", "lesson-content");
    const layout = el("div", "vocabulary-layout");
    if (slide.image) layout.append(sourceFigure(slide.image));
    else {
      const figure = el("figure", "graph-card vocabulary-figure");
      const canvas = el("canvas", "graph");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", slide.diagramAlt);
      figure.append(canvas);
      layout.append(figure);
      connectGraph(canvas, () => diagrams.draw(canvas, slide.diagram));
    }
    const notes = el("div", "vocabulary-notes");
    for (const detail of slide.details) {
      const card = el("article", "vocabulary-note");
      card.append(el("h2", "", detail.heading), el("p", "", detail.text));
      notes.append(card);
    }
    layout.append(notes);
    content.append(layout);
    appendActivity(section, content, slide);
  }

  function makeTable(columns) {
    const table = el("table", "lesson-table");
    const heading = table.createTHead().insertRow();
    for (const label of columns) {
      const cell = el("th", "", label);
      cell.scope = "col";
      heading.append(cell);
    }
    return { table, body: table.createTBody() };
  }

  function addTable(section, slide) {
    section.classList.add("table-slide");
    const content = el("div", "lesson-content");
    const wrapper = el("div", "lesson-table-wrap");
    const { table, body } = makeTable(slide.columns);
    table.setAttribute("aria-label", slide.title);
    for (const values of slide.rows) {
      const row = body.insertRow();
      row.append(...values.map((value, index) => {
        const cell = el(index === 0 ? "th" : "td", "", String(value));
        if (index === 0) cell.scope = "row";
        return cell;
      }));
    }
    wrapper.append(table);
    if (slide.image) {
      const layout = el("div", "table-figure-layout");
      layout.append(sourceFigure(slide.image), wrapper);
      content.append(layout);
    } else content.append(wrapper);
    appendActivity(section, content, slide);
  }

  function addCompression(section, slide) {
    const { canvas, controls } = toolLayout(section, "Gas particle models · constant temperature", "Eight equally sized particles in each gas chamber");
    const volume = slider("gas-volume", "Volume of box B", 15, 40, 15, " mL");
    const pressureField = el("div", "field");
    const pressureLabel = el("label", "", "Box A absolute pressure (kPa)");
    pressureLabel.htmlFor = "gas-pressure-a";
    const pressureInput = el("input");
    Object.assign(pressureInput, { id: "gas-pressure-a", type: "number", inputMode: "decimal", min: "0.01", step: "any", value: "100" });
    pressureField.append(pressureLabel, pressureInput);
    const pressure = el("p", "callout");
    pressure.hidden = true;
    pressure.setAttribute("aria-live", "polite");
    const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
    const toggle = button("Reveal pressure", "secondary", () => {
      pressure.hidden = !pressure.hidden;
      toggle.textContent = pressure.hidden ? "Reveal pressure" : "Hide pressure";
      toggle.setAttribute("aria-expanded", String(!pressure.hidden));
      update();
    });
    toggle.setAttribute("aria-expanded", "false");
    let pressures = null;
    const draw = connectGraph(canvas, () => diagrams.compression(canvas, Number(volume.input.value), pressures));
    function update() {
      const amount = Number(volume.input.value);
      const pressureA = pressureInput.valueAsNumber;
      const pressureB = pressureA * (30 / amount);
      const valid = pressureInput.validity.valid && Number.isFinite(pressureA) && Number.isFinite(pressureB);
      pressures = !pressure.hidden && valid ? [format.format(pressureA), format.format(pressureB)] : null;
      volume.valueText.textContent = `${amount} mL`;
      volume.input.setAttribute("aria-valuetext", `${amount} milliliters`);
      pressure.textContent = valid ? `Box A: ${format.format(pressureA)} kPa · Box B: ${format.format(pressureB)} kPa. B is ${(30 / amount).toFixed(2)} times A (P₁V₁ = P₂V₂).` : "Enter a positive absolute pressure for box A.";
      canvas.setAttribute("aria-label", `Gas boxes A at 30 mL and B at ${amount} mL. Both show eight same-sized particles and equal temperature.${pressures ? ` A: ${pressures[0]} kPa. B: ${pressures[1]} kPa.` : ""}`);
      draw();
    }
    controls.append(el("h2", "", "Change the pressure and volume"), pressureField, volume.block,
      el("p", "instruction", slide.instruction), toggle, pressure);
    volume.input.addEventListener("input", update);
    pressureInput.addEventListener("input", update);
    update();
  }

  function addTrials(section, slide) {
    const content = el("div", "lesson-content");
    const wrapper = el("div", "lesson-table-wrap");
    const { table, body } = makeTable(["Liquid", "Trial 1", "Trial 2", "Trial 3", "Average"]);
    table.setAttribute("aria-label", "Drops on a penny trial results");
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(`${storageKey}:trials`) || "[]"); } catch {}
    const groups = ["Plain water", "Water with detergent"].map((name, index) => {
      const row = body.insertRow();
      const label = el("th", "", name);
      label.scope = "row";
      row.append(label);
      const inputs = Array.from({ length: 3 }, (_, trial) => {
        const input = el("input", "trial-input");
        Object.assign(input, { type: "number", inputMode: "numeric", min: "0", step: "1" });
        input.setAttribute("aria-label", `${name}, trial ${trial + 1} drops`);
        input.value = saved?.[index]?.[trial] ?? "";
        row.insertCell().append(input);
        return input;
      });
      const average = row.insertCell();
      average.className = "trial-average";
      return { inputs, average };
    });
    function refresh() {
      for (const { inputs, average } of groups) {
        const complete = inputs.every(input => input.value !== "" && input.validity.valid);
        average.textContent = complete ? (inputs.reduce((sum, input) => sum + input.valueAsNumber, 0) / 3).toFixed(1) : "—";
      }
      try { localStorage.setItem(`${storageKey}:trials`, JSON.stringify(groups.map(group => group.inputs.map(input => input.value)))); } catch {}
    }
    groups.forEach(group => group.inputs.forEach(input => input.addEventListener("input", refresh)));
    wrapper.append(table);
    content.append(wrapper, el("p", "status", "Enter actual class data in drops before the first spill. Averages appear after all three valid trials."));
    appendActivity(section, content, slide);
    refresh();
  }

  function addSolubility(section, slide) {
    const { canvas, controls, figure } = toolLayout(section, "Solute R · 100 g water", "Student notebook solubility curve for Solute R");
    figure.append(el("p", "status", "Gold marker = mass added. The teal marker indicates the equilibrium limit when revealed."));
    const temperature = slider(`${slide.id}-temperature`, "Temperature", 10, 70, slide.temperature, " °C");
    const mass = slider(`${slide.id}-mass`, "Mass of R added", 10, 90, slide.mass, " g");
    const result = el("p", "callout");
    result.hidden = true;
    const reveal = button("Reveal limit", "primary", () => {
      result.hidden = !result.hidden;
      reveal.textContent = result.hidden ? "Reveal limit" : "Hide limit";
      reveal.setAttribute("aria-expanded", String(!result.hidden));
      update();
    });
    reveal.setAttribute("aria-expanded", "false");
    const draw = connectGraph(canvas, () => graphs.drawSolubility(canvas, {
      temperature: Number(temperature.input.value), mass: Number(mass.input.value), reveal: !result.hidden,
    }));
    function update() {
      const temp = Number(temperature.input.value);
      const amount = Number(mass.input.value);
      const limit = temp + 10;
      temperature.valueText.textContent = `${temp} °C`;
      mass.valueText.textContent = `${amount} g`;
      const dissolved = Math.min(amount, limit);
      const excess = Math.max(0, amount - limit);
      result.textContent = `Limit: ${limit} g R per 100 g water. At equilibrium, ${dissolved} g can stay dissolved${excess ? ` and ${excess} g remains undissolved or can crystallize.` : "."}`;
      canvas.setAttribute("aria-label", `Solubility graph. ${temp} °C, ${amount} g added.${result.hidden ? "" : ` ${result.textContent}`}`);
      draw();
    }
    controls.append(el("h2", "", "Read the limit"), temperature.block, mass.block,
      el("p", "instruction", slide.instruction), reveal, result);
    temperature.input.addEventListener("input", update);
    mass.input.addEventListener("input", update);
    update();
  }

  const constructors = {
    live: addLive, model: addModel, phase: addPhase, simulation: addSimulation, visual: addVisual,
    video: addVideo,
    cards: addCards, table: addTable, compression: addCompression, trials: addTrials, solubility: addSolubility,
    "pressure-factors": addPressureFactors, vocabulary: addVocabulary,
    quantity: (section, slide) => quantityTools.render(section, slide, { el, button, appendActivity }),
  };
  const menuButtons = [];
  const sections = lesson.slides.map((slide, index) => {
    const section = frame(slide);
    (constructors[slide.kind] || addPrompt)(section, slide);
    appendReference(section, slide.reference);
    deck.append(section);
    const shortcut = el("button", "", slide.label);
    shortcut.type = "button";
    shortcut.addEventListener("click", () => navigate(index));
    menu.append(shortcut);
    menuButtons.push(shortcut);
    return section;
  });

  function indexFromHash() {
    const id = window.location.hash.slice(1);
    return Math.max(0, lesson.slides.findIndex(slide => slide.id === id));
  }

  let current = -1;
  function show(index, focus) {
    current = index;
    sections.forEach((section, i) => {
      section.hidden = i !== index;
      section.dispatchEvent(new Event("slidevisibility"));
      if (i === index) menuButtons[i].setAttribute("aria-current", "step");
      else menuButtons[i].removeAttribute("aria-current");
    });
    previous.disabled = index === 0;
    next.disabled = index === sections.length - 1;
    progressText.textContent = `${index + 1} / ${sections.length} · ${lesson.slides[index].label}`;
    progressMeter.value = index + 1;
    outline.open = false;
    if (focus) {
      sections[index].querySelector("h1").focus({ preventScroll: true });
      if (expandedView()) presentation.scrollTop = 0;
      else window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "instant" });
    }
  }

  function navigate(index) {
    if (index < 0 || index >= sections.length || index === current) return;
    window.location.hash = lesson.slides[index].id;
    show(index, true);
  }

  previous.addEventListener("click", () => navigate(current - 1));
  next.addEventListener("click", () => navigate(current + 1));
  window.addEventListener("hashchange", () => {
    const index = indexFromHash();
    if (current !== index) show(index, true);
  });
  document.addEventListener("keydown", event => {
    if (objectivesDialog?.open) return;
    if (event.key === "Escape" && expandedView()) {
      document.body.classList.remove("expanded-view");
      screenStatus.hidden = true;
      updateFullscreen();
    }
    if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
        outline.open || (event.target instanceof Element &&
          event.target.closest("input, select, textarea, button, a, summary, iframe, [contenteditable]"))) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  show(indexFromHash(), false);
})();
