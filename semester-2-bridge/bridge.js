(() => {
  "use strict";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(text, action) {
    const control = element("button", "button secondary", text);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  }

  function table({ headers, rows }) {
    const data = element("table", "bridge-table");
    const headings = data.createTHead().insertRow();
    for (const text of headers) {
      const cell = element("th", "", text);
      cell.scope = "col";
      headings.append(cell);
    }

    const body = data.createTBody();
    for (const [label, ...values] of rows) {
      const row = body.insertRow();
      const name = element("th", "", label);
      name.scope = "row";
      row.append(name);
      for (const value of values) row.insertCell().textContent = value;
    }
    return data;
  }

  function practice(question) {
    const card = element("fieldset", "lesson-card bridge-question");
    const options = element("div", "bridge-options");
    const feedback = element("p", "bridge-feedback", "Choose an answer.");
    feedback.setAttribute("role", "status");
    const controls = question.choices.map((choice, selected) => button(choice, () => {
      const correct = selected === question.correct;
      for (const [index, control] of controls.entries()) {
        control.setAttribute("aria-pressed", String(index === selected));
      }
      feedback.dataset.correct = String(correct);
      feedback.textContent = correct ? `Correct. ${question.feedback}` : `Try again. ${question.hints[selected]}`;
    }));
    for (const control of controls) control.setAttribute("aria-pressed", "false");
    options.append(...controls);
    card.append(element("legend", "", question.text), options, feedback);
    return card;
  }

  const ink = "#30242d";
  const bridgeAccent = "#741b47";
  const oxygen = "#a33c59";
  const hydrogen = "#f8efe9";
  const attraction = "#21695f";

  function line(ctx, start, end, color, width = 4, pattern = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(pattern);
    ctx.beginPath();
    ctx.moveTo(...start);
    ctx.lineTo(...end);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function text(ctx, value, x, y, color = ink, size = 15) {
    ctx.fillStyle = color;
    ctx.font = `700 ${size}px system-ui`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(value, x, y);
  }

  function atom(ctx, point, radius, fill, label) {
    ctx.beginPath();
    ctx.arc(...point, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    if (label) text(ctx, label, ...point, fill === hydrogen ? ink : "#fff");
  }

  function water(ctx, x, y, scale = 1, label = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    for (const offset of [-38, 38]) {
      line(ctx, [0, 0], [33, offset], ink);
      atom(ctx, [33, offset], 12, hydrogen, label ? "H" : "");
      if (label) text(ctx, "δ+", 55, offset + Math.sign(offset) * 8);
    }
    atom(ctx, [0, 0], 18, oxygen, label ? "O" : "");
    if (label) text(ctx, "δ−", -27, -22);
    ctx.restore();
  }

  function drawPair(ctx, distance) {
    const gap = 114 + distance * 1.82;
    const left = 223 - gap / 2;
    const right = 223 + gap / 2;
    ctx.save();
    ctx.globalAlpha = 1 - distance * 0.009;
    line(ctx, [left + 33, 65], [right, 65], attraction, 3, [4, 5]);
    ctx.restore();
    water(ctx, left, 103);
    water(ctx, right, 65);
  }

  function drawMethane(ctx) {
    const center = [240, 80];
    const positions = [[198, 40], [282, 40], [194, 125], [286, 125]];
    positions.forEach((position, index) => {
      const dash = index === 1 ? [3, 4] : [];
      line(ctx, center, position, ink, index === 2 ? 7 : 3, dash);
      atom(ctx, position, 13, hydrogen, "H");
    });
    atom(ctx, center, 19, "#463c56", "C");
  }

  function drawDispersion(ctx) {
    line(ctx, [164, 49], [316, 49], attraction, 3, [4, 5]);
    for (const [x, label] of [[129, "Temporary dipole"], [351, "Induced dipole"]]) {
      const cloud = ctx.createLinearGradient(x - 35, 0, x + 35, 0);
      cloud.addColorStop(0, "#f5ddcc");
      cloud.addColorStop(1, "#b9d9ea");
      ctx.beginPath();
      ctx.ellipse(x, 49, 35, 23, 0, 0, 2 * Math.PI);
      ctx.fillStyle = cloud;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.stroke();
      text(ctx, "δ+", x - 15, 49);
      text(ctx, "δ−", x + 15, 49);
      text(ctx, label, x, 91, ink, 20);
    }
  }

  function drawDipoles(ctx) {
    line(ctx, [177, 65], [294, 65], attraction, 3, [4, 5]);
    for (const x of [115, 310]) {
      line(ctx, [x, 65], [x + 43, 65], ink);
      atom(ctx, [x, 65], 14, hydrogen, "H");
      atom(ctx, [x + 43, 65], 19, "#336455", "Cl");
      text(ctx, "δ+", x, 33);
      text(ctx, "δ−", x + 43, 33);
    }
  }

  function diagram(section, label, height, draw) {
    const canvas = element("canvas", "bridge-canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label);
    canvas.style.aspectRatio = `480 / ${height}`;
    const ctx = canvas.getContext("2d");
    const paint = (time = 0) => {
      if (section.hidden || !ctx) return;
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio || 1, 2);
      const width = Math.round(box.width * scale);
      const pixelsHigh = Math.round(box.height * scale);
      if (!width || !pixelsHigh) return;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
      ctx.setTransform(width / 480, 0, 0, pixelsHigh / height, 0, 0);
      ctx.clearRect(0, 0, 480, height);
      draw(ctx, time);
    };
    const resize = new ResizeObserver(() => paint());
    resize.observe(canvas);
    section.addEventListener("slidevisibility", () => paint());
    return { canvas, paint };
  }

  const diagrams = {
    water: ["Bent water molecule. Two solid bonds join partially negative oxygen to partially positive hydrogens.",
      ctx => water(ctx, 215, 80)],
    pair: ["Two water molecules. A dotted hydrogen bond runs from a hydrogen on one molecule to the oxygen of the other.",
      ctx => drawPair(ctx, 15)],
    methane: ["One carbon with four covalently bonded hydrogens in a tetrahedral arrangement.", drawMethane],
    dispersion: ["A temporary dipole induces a dipole in its neighbor. Opposite partial charges face each other.",
      drawDispersion],
    dipoles: ["Two HCl molecules. The negative chlorine end of one faces the positive hydrogen end of the other.",
      drawDipoles],
  };

  function slider(section, name, initial) {
    const control = element("div", "slider-block");
    const id = `${section.id}-slider`;
    const label = element("label", "", name);
    const output = element("span", "bridge-value", initial.toString());
    const input = element("input");
    label.htmlFor = id;
    output.setAttribute("aria-hidden", "true");
    label.append(output);
    Object.assign(input, { id, type: "range", min: "0", max: "100", value: initial });
    control.append(label, input);
    return { control, input, output };
  }

  function distanceModel(section, content) {
    const card = element("div", "controls-card bridge-model");
    const { control, input, output } = slider(section, "Distance (relative)", 18);
    const note = element("p", "instruction", "The line fades to show a weaker attraction. This drawing uses relative distance.");
    const status = element("p", "bridge-model-status");
    const { canvas, paint } = diagram(section,
      "Two intact water molecules with a dotted line from hydrogen to the neighboring oxygen.", 162,
      ctx => drawPair(ctx, Number(input.value)));
    const update = () => {
      const value = Number(input.value);
      const description = value < 35 ? "Near · stronger attraction" :
        value < 70 ? "Farther · weaker attraction" : "Far · very weak attraction";
      input.setAttribute("aria-valuetext", `${value} of 100. ${description}`);
      output.textContent = input.value;
      status.textContent = description;
      paint();
    };
    input.addEventListener("input", update);
    card.append(canvas, control, status, note);
    content.append(card);
    update();
  }

  function drawEnergy(ctx, gas, time) {
    ctx.fillStyle = "#e7f1f5";
    ctx.fillRect(0, 92, 480, 108);
    line(ctx, [0, 92], [480, 92], "#7894a2", 2, [5, 4]);
    text(ctx, "Gas", 29, 22, bridgeAccent);
    text(ctx, "Liquid", 35, 111, bridgeAccent);

    const liquid = 16 - gas;
    for (let index = 0; index < liquid; index++) {
      const x = 86 + (index % 8) * 47 + (index > 7 ? 12 : 0);
      const y = 174 - Math.floor(index / 8) * 28;
      const sway = time ? Math.sin(time / 420 + index * 1.4) * 3 : 0;
      water(ctx, x + sway, y, 0.26, false);
    }
    for (let index = 0; index < gas; index++) {
      const x = 87 + (index % 5) * 80;
      const y = 64 - Math.floor(index / 5) * 35;
      const sway = time ? Math.sin(time / 320 + index) * 14 : 0;
      water(ctx, x + sway, y, 0.26, false);
    }
  }

  function energyModel(section, content) {
    const card = element("div", "controls-card bridge-model");
    const { control, input, output } = slider(section, "Energy input (relative)", 55);
    const modelOptions = element("fieldset", "bridge-strength");
    modelOptions.append(element("legend", "", "Attraction strength"));
    const options = ["Weaker", "Stronger"].map((text, index) => {
      const label = element("label", "check-option");
      const radio = element("input");
      Object.assign(radio, { type: "radio", name: `${section.id}-strength`, checked: index === 0 });
      label.append(radio, document.createTextNode(text));
      modelOptions.append(label);
      return radio;
    });
    const status = element("p", "bridge-model-status");
    status.setAttribute("role", "status");
    const note = element("p", "instruction", "This model uses relative energy. The counts illustrate a trend rather than a boiling point.");
    let gas = 0;
    let frame = 0;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reducedMotion.matches;
    const { canvas, paint } = diagram(section,
      "The same intact molecules are shown close together in the liquid region and farther apart in the gas region.", 200,
      (ctx, time) => drawEnergy(ctx, gas, time));

    function animate(time) {
      paint(time);
      frame = requestAnimationFrame(animate);
    }

    function syncMotion() {
      cancelAnimationFrame(frame);
      motion.textContent = paused ? "Play motion" : "Pause motion";
      if (!paused && !section.hidden && !document.hidden) frame = requestAnimationFrame(animate);
      else paint();
    }

    const motion = button("Pause motion", () => {
      paused = !paused;
      syncMotion();
    });

    function update() {
      const energy = Number(input.value);
      const threshold = options[1].checked ? 32 : 12;
      gas = Math.min(10, Math.max(0, Math.floor((energy - threshold) / 8)));
      output.textContent = input.value;
      status.textContent = `Molecules shown: ${gas} in gas, ${16 - gas} in liquid.`;
      paint();
    }

    for (const option of options) option.addEventListener("change", update);
    input.addEventListener("input", update);
    document.addEventListener("visibilitychange", syncMotion);
    section.addEventListener("slidevisibility", syncMotion);
    reducedMotion.addEventListener("change", event => {
      paused = event.matches;
      syncMotion();
    });
    card.append(canvas, control, modelOptions, status, note, motion);
    content.append(card);
    update();
    syncMotion();
  }

  function providedResults() {
    const details = element("details", "source-reference bridge-demo");
    details.append(element("summary", "", "Show provided results after you predict"));
    const grid = element("div", "lesson-card-grid");
    for (const [name, result, sinks] of [
      ["Clean water added (control)", "The clip usually stays at the surface.", false],
      ["Soap added", "The clip often moves or sinks.", true],
    ]) {
      const card = element("section", "lesson-card");
      const cup = element("div", sinks ? "bridge-cup sinks" : "bridge-cup");
      cup.setAttribute("aria-hidden", "true");
      cup.append(element("span", "bridge-paperclip"));
      card.append(element("h2", "", name), cup, element("p", "", result));
      grid.append(card);
    }
    details.append(grid, element("p", "instruction",
      "Label these as “provided results” in your notebook. If you saw the demo, record what actually happened."));
    return details;
  }

  const models = { distance: distanceModel, energy: energyModel };
  for (const slide of lesson.slides) {
    // Shared presentation code has built the prompt, reveal and optional timer.
    const section = document.getElementById(`screen-${slide.id}`);
    const content = section.querySelector(".prompt-content");
    const extra = element("div", "bridge-extra");
    content.querySelector(".reveal-wrap")?.before(extra);
    if (!extra.parentElement) content.append(extra);

    if (slide.cards) {
      if (slide.cards.length > 3) section.classList.add("bridge-vocabulary");
      const grid = element("div", "lesson-card-grid");
      for (const [title, description, model] of slide.cards) {
        const card = element("section", "lesson-card");
        card.append(element("h2", "", title));
        if (model) {
          const [label, draw] = diagrams[model];
          card.append(diagram(section, label, 108, draw).canvas);
        }
        card.append(element("p", "", description));
        grid.append(card);
      }
      extra.append(grid);
    }

    if (slide.diagrams) {
      const grid = element("div", "lesson-card-grid");
      for (const [title, key, description] of slide.diagrams) {
        const [label, draw] = diagrams[key];
        const figure = element("figure", "graph-card");
        figure.append(element("figcaption", "", title), diagram(section, label, 162, draw).canvas,
          element("p", "instruction", description));
        grid.append(figure);
      }
      extra.append(grid);
    }

    if (slide.demo) extra.append(providedResults());
    if (slide.table) extra.append(table(slide.table));
    if (slide.note) extra.append(element("p", "instruction", slide.note));
    if (slide.questions) {
      const checks = element("div", "bridge-checks");
      checks.append(...slide.questions.map(practice));
      extra.append(checks);
    }
    if (slide.model) {
      section.classList.add("bridge-model-slide");
      models[slide.model](section, extra);
    }
    if (slide.sources) {
      const sources = element("p", "bridge-sources", "NIST Chemistry WebBook");
      for (const [label, id] of [["Dimethyl ether", "C115106"], ["Ethanol", "C64175"]]) {
        const link = element("a", "", label);
        link.href = `https://webbook.nist.gov/cgi/cbook.cgi?ID=${id}&Type=TBOIL`;
        link.target = "_blank";
        link.rel = "noopener";
        sources.append(" · ", link);
      }
      extra.append(sources);
    }

    const answer = section.querySelector(".reveal-answer");
    if (answer) {
      const toggle = section.querySelector(".reveal-wrap button");
      const label = () => answer.hidden ? "Check after writing" : "Hide explanation";
      toggle.textContent = label();
      toggle.addEventListener("click", () => { toggle.textContent = label(); });
      if (slide.answerTable) {
        const results = table(slide.answerTable);
        results.id = `results-${slide.id}`;
        results.hidden = true;
        results.classList.add("bridge-results");
        answer.before(results);
        toggle.setAttribute("aria-controls", `${results.id} ${answer.id}`);
        toggle.addEventListener("click", () => { results.hidden = answer.hidden; });
      }
    }

    if (slide.next) {
      const [label, href] = slide.next;
      const next = element("a", "button secondary", label);
      next.href = href;
      extra.append(next);
    }
  }

  const outline = document.getElementById("outline");
  document.addEventListener("click", event => {
    if (outline.open && !outline.contains(event.target)) outline.open = false;
  });
  outline.addEventListener("keydown", event => {
    if (event.key === "Escape" && outline.open) {
      event.stopPropagation();
      outline.open = false;
      outline.querySelector("summary").focus();
    }
  });

  const deck = document.getElementById("deck");
  let touchStart;
  deck.addEventListener("touchstart", event => {
    const interactive = event.target.closest("button, a, summary, label, input, select, fieldset, canvas, table");
    const touch = event.touches.length === 1 && !interactive && !outline.open ? event.changedTouches[0] : null;
    touchStart = touch && { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  deck.addEventListener("touchcancel", () => { touchStart = null; }, { passive: true });
  deck.addEventListener("touchend", event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      document.getElementById(dx < 0 ? "next" : "previous").click();
    }
  }, { passive: true });
})();
