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
  const bridgeAccent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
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

  function water(ctx, x, y, scale = 1, label = true, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    const rotate = (x, y) => [x * cos - y * sin, x * sin + y * cos];
    for (const offset of [-38, 38]) {
      const position = rotate(33, offset);
      line(ctx, [0, 0], position, ink);
      atom(ctx, position, 12, hydrogen, label ? "H" : "");
      if (label) text(ctx, "δ+", ...rotate(55, offset + Math.sign(offset) * 8));
    }
    atom(ctx, [0, 0], 18, oxygen, label ? "O" : "");
    if (label) text(ctx, "δ−", ...rotate(-27, -22));
    ctx.restore();
  }

  function drawBalloon(ctx, x, y, charged) {
    ctx.fillStyle = "#eae2f5";
    ctx.strokeStyle = bridgeAccent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 47, 53, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    line(ctx, [x - 5, y + 58], [x + 5, y + 58], bridgeAccent, 3);
    if (charged) {
      for (const [dx, dy] of [[-17, -26], [16, -19], [-25, 0], [4, 8], [-15, 30], [22, 27]]) {
        text(ctx, "−", x + dx, y + dy, bridgeAccent, 23);
      }
    }
  }

  function drawNearCharge(ctx, showNeighbors = false) {
    drawBalloon(ctx, 390, 78, true);
    if (showNeighbors) {
      water(ctx, 102, 48, 0.69, true, 0.12);
      water(ctx, 150, 129, 0.69, true, -0.16);
      water(ctx, 250, 84, 0.98);
    } else {
      water(ctx, 205, 81);
      line(ctx, [267, 81], [323, 81], attraction, 3);
      line(ctx, [314, 74], [323, 81], attraction, 3);
      line(ctx, [314, 88], [323, 81], attraction, 3);
    }
  }

  function drawStream(ctx, bend, charged) {
    // The faucet, flow rate and balloon position are the same in both trials.
    ctx.fillStyle = "#5c6574";
    ctx.fillRect(88, 19, 90, 15);
    ctx.fillRect(160, 29, 18, 16);
    drawBalloon(ctx, 316, 101, charged);

    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(169, 46);
    ctx.bezierCurveTo(169, 90, 169 + bend * 32, 134, 169 + bend * 71, 181);
    ctx.lineWidth = 9;
    ctx.strokeStyle = "#24789b";
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#91d1e6";
    ctx.stroke();
    ctx.lineCap = "butt";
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
    const planar = [[198, 40], [282, 40]];
    const front = [188, 128];
    const back = [292, 128];
    for (const hydrogenPosition of planar) line(ctx, center, hydrogenPosition, ink, 3);

    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(...center);
    ctx.lineTo(front[0] - 8, front[1] - 8);
    ctx.lineTo(front[0] + 8, front[1] + 8);
    ctx.closePath();
    ctx.fill();

    for (const progress of [0.3, 0.42, 0.54, 0.66, 0.78, 0.9]) {
      const x = center[0] + (back[0] - center[0]) * progress;
      const y = center[1] + (back[1] - center[1]) * progress;
      const half = 9 * progress;
      line(ctx, [x - half, y + half], [x + half, y - half], ink, 2);
    }
    for (const position of [...planar, front, back]) atom(ctx, position, 13, hydrogen, "H");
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
    nearCharge: ["Water molecule next to a negatively charged balloon. Both hydrogens are δ+ and face the balloon. Oxygen is δ− and faces away.",
      ctx => drawNearCharge(ctx)],
    pair: ["Two water molecules. A dotted hydrogen bond runs from a hydrogen on one molecule to the oxygen of the other.",
      ctx => drawPair(ctx, 15)],
    methane: ["Tetrahedral methane. Two C–H bonds lie in the page. A solid wedge points toward the viewer and a hashed wedge points away.", drawMethane],
    dispersion: ["A temporary dipole induces a dipole in its neighbor. Opposite partial charges face each other.",
      drawDispersion],
    dipoles: ["Two HCl molecules. The negative chlorine end of one faces the positive hydrogen end of the other.",
      drawDipoles],
  };

  function compareStructures(section) {
    const compounds = [
      {
        name: "Dimethyl ether",
        atoms: [["C", 140, 94], ["O", 240, 60], ["C", 340, 94],
          ["H", 80, 105], ["H", 122, 40], ["H", 150, 149], ["H", 400, 105], ["H", 358, 40], ["H", 330, 149]],
        bonds: [[0, 1], [1, 2], [0, 3], [0, 4], [0, 5], [2, 6], [2, 7], [2, 8]],
        focus: [[0, 1], [1, 2]],
        label: "Dimethyl ether, CH₃OCH₃, with all atoms and single bonds shown.",
        explanation: "C–O–C. Both of oxygen’s bonds go to carbon.",
      },
      {
        name: "Ethanol",
        atoms: [["C", 118, 94], ["C", 220, 94], ["O", 306, 60], ["H", 366, 88],
          ["H", 62, 109], ["H", 105, 40], ["H", 135, 148], ["H", 211, 41], ["H", 222, 152]],
        bonds: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]],
        focus: [[2, 3]],
        label: "Ethanol, CH₃CH₂OH, with all atoms and single bonds shown.",
        explanation: "O–H. The hydrogen attached to oxygen can take part in hydrogen bonding.",
      },
    ];
    const answer = section.querySelector(".reveal-answer");
    const toggle = section.querySelector(".reveal-wrap button");
    const grid = element("div", "lesson-card-grid bridge-compounds");
    const gold = "#edb94f";

    for (const compound of compounds) {
      const figure = element("figure", "graph-card");
      const caption = element("p", "bridge-compound-caption", compound.explanation);
      const positions = compound.atoms.map(([, x, y]) => [x, y]);
      const draw = ctx => {
        if (!answer.hidden) {
          ctx.lineCap = "round";
          for (const [a, b] of compound.focus) line(ctx, positions[a], positions[b], gold, 16);
          for (const index of new Set(compound.focus.flat())) {
            const [x, y] = positions[index];
            ctx.beginPath();
            ctx.arc(x, y, compound.atoms[index][0] === "H" ? 18 : 25, 0, Math.PI * 2);
            ctx.fillStyle = gold;
            ctx.fill();
          }
          ctx.lineCap = "butt";
        }
        for (const [a, b] of compound.bonds) line(ctx, positions[a], positions[b], ink);
        for (const [index, [symbol]] of compound.atoms.entries()) {
          const fill = { C: "#463c56", O: oxygen, H: hydrogen }[symbol];
          atom(ctx, positions[index], symbol === "H" ? 12 : 18, fill, symbol);
        }
      };
      const { canvas, paint } = diagram(section, compound.label, 174, draw);
      const update = () => {
        caption.hidden = answer.hidden;
        canvas.setAttribute("aria-label", answer.hidden ? compound.label : `${compound.label} ${compound.explanation}`);
        paint();
      };
      figure.append(element("figcaption", "", compound.name), canvas, caption);
      grid.append(figure);
      toggle.addEventListener("click", update);
      update();
    }
    return grid;
  }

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

  function streamModel(section) {
    const details = element("details", "source-reference bridge-demo");
    const trials = element("fieldset", "bridge-stream-trials");
    trials.append(element("legend", "", "Compare both trials"));
    const options = ["Before charging (control)", "After rubbing with cloth (charged)"].map((name, index) => {
      const label = element("label", "check-option");
      const input = element("input");
      Object.assign(input, { type: "radio", name: `${section.id}-charge`, checked: index === 0 });
      label.append(input, document.createTextNode(name));
      trials.append(label);
      return input;
    });
    const result = element("p", "bridge-model-status");
    result.setAttribute("role", "status");
    const pane = element("div", "controls-card bridge-stream-panel");
    const controls = element("div", "bridge-stream-controls");
    let bend = 0;
    let frame = 0;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const { canvas, paint } = diagram(section, "", 195, ctx => drawStream(ctx, bend, options[1].checked));

    function update() {
      cancelAnimationFrame(frame);
      const charged = options[1].checked;
      const target = Number(charged);
      result.textContent = charged ? "Expected result: the stream bends toward the object." :
        "Expected result: little or no deflection.";
      canvas.setAttribute("aria-label", charged ?
        "A thin water stream bends toward the negatively charged balloon without touching it." :
        "A thin stream of water falls nearly straight beside the uncharged balloon.");

      if (section.hidden || canvas.hidden || document.hidden || !details.open || reducedMotion.matches || bend === target) {
        bend = target;
        paint();
        return;
      }

      const start = performance.now();
      const initial = bend;
      function animate(now) {
        const progress = Math.max(0, Math.min(1, (now - start) / 500));
        bend = initial + (target - initial) * progress;
        paint();
        if (progress < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    }

    const particles = element("figure", "bridge-demo-particles");
    particles.id = `${section.id}-particles`;
    const particleView = diagram(section,
      "Three intact water molecules near a negative balloon. Their δ+ hydrogen ends tend to face the balloon and their δ− oxygen ends tend to face away.",
      177, ctx => drawNearCharge(ctx, true));
    particles.append(particleView.canvas, element("figcaption", "instruction",
      "Charged trial at the particle level. The δ+ hydrogen ends tend to face the object across a gap. The δ− oxygen ends tend to face away. No new covalent bonds form."));

    function showParticles(show) {
      particles.hidden = !show;
      canvas.hidden = show;
      particleToggle.setAttribute("aria-expanded", String(show));
      particleToggle.textContent = show ? "Show water stream" : "Show charged particle view";
      if (show) particleView.paint();
    }
    const particleToggle = button("Show charged particle view", () => {
      const show = particles.hidden;
      if (show) options[1].checked = true;
      showParticles(show);
      update();
    });
    particleToggle.setAttribute("aria-controls", particles.id);
    showParticles(false);

    for (const option of options) option.addEventListener("change", () => {
      showParticles(false);
      update();
    });
    details.addEventListener("toggle", update);
    reducedMotion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    section.addEventListener("slidevisibility", () => {
      if (section.hidden) update();
    });
    controls.append(trials, result, particleToggle);
    pane.append(canvas, particles, controls);
    details.append(element("summary", "", "Open provided-result model after you predict"), pane,
      element("p", "instruction bridge-observation",
        "Both trials use the same object, stream and starting distance. Keep a gap between the object and the water."),
      element("p", "instruction bridge-observation",
        "Record what you actually saw if you watched the live demo. If you use this model instead, label both entries “provided result.”"));
    update();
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

    if (slide.demo) extra.append(streamModel(section));
    if (slide.table) extra.append(table(slide.table));
    if (slide.structureComparison) extra.append(compareStructures(section));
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
    const touch = event.touches.length === 1 && !interactive && !outline.open &&
      !deck.classList.contains("ink-enabled") ? event.changedTouches[0] : null;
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
