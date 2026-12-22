// Interactive models use the rounded masses and Avogadro value in the lesson packet.
const quantityTools = (() => {
  "use strict";
  const avogadro = 6.02e23;
  const atomicMasses = {
    H: 1.01, He: 4.00, C: 12.01, N: 14.01, O: 16.00, Na: 22.99,
    Mg: 24.31, Al: 26.98, S: 32.06, Cl: 35.45, K: 39.10, Ca: 40.08,
    Br: 79.90, Cu: 63.55,
  };
  const compounds = {
    He: [{ He: 1 }, "atoms"], C: [{ C: 1 }, "atoms"], Cu: [{ Cu: 1 }, "atoms"],
    Mg: [{ Mg: 1 }, "atoms"], Ca: [{ Ca: 1 }, "atoms"], "O₂": [{ O: 2 }, "molecules"],
    "Cl₂": [{ Cl: 2 }, "molecules"], "H₂O": [{ H: 2, O: 1 }, "molecules"],
    "CO₂": [{ C: 1, O: 2 }, "molecules"], NaCl: [{ Na: 1, Cl: 1 }, "formula units"],
    KBr: [{ K: 1, Br: 1 }, "formula units"], "CH₄": [{ C: 1, H: 4 }, "molecules"],
    "NH₃": [{ N: 1, H: 3 }, "molecules"], MgO: [{ Mg: 1, O: 1 }, "formula units"],
    "Ca(OH)₂": [{ Ca: 1, O: 2, H: 2 }, "formula units"],
    "Mg(OH)₂": [{ Mg: 1, O: 2, H: 2 }, "formula units"],
    "Na₂CO₃": [{ Na: 2, C: 1, O: 3 }, "formula units"],
    "Ca(NO₃)₂": [{ Ca: 1, N: 2, O: 6 }, "formula units"],
    "Mg(NO₃)₂": [{ Mg: 1, N: 2, O: 6 }, "formula units"],
    "Al₂(SO₄)₃": [{ Al: 2, S: 3, O: 12 }, "formula units"],
    "Al(OH)₃": [{ Al: 1, O: 3, H: 3 }, "formula units"],
    "NH₄NO₃": [{ N: 2, H: 4, O: 3 }, "formula units"],
    "K₂SO₄": [{ K: 2, S: 1, O: 4 }, "formula units"],
    "CaCO₃": [{ Ca: 1, C: 1, O: 3 }, "formula units"],
    "C₁₂H₂₂O₁₁": [{ C: 12, H: 22, O: 11 }, "molecules"],
    KCl: [{ K: 1, Cl: 1 }, "formula units"],
  };

  function molarMass(formula) {
    return Object.entries(compounds[formula][0]).reduce(
      (total, [element, count]) => total + count * atomicMasses[element], 0);
  }

  function format(value) {
    if (value === 0) return "0";
    if (!Number.isFinite(value)) return "Outside the calculation range";
    if (Math.abs(value) >= 1e6 || Math.abs(value) < 0.001) {
      const [mantissa, exponent] = value.toExponential(3).split("e");
      const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";
      const power = String(Number(exponent)).replace(/[-0-9]/g,
        char => char === "-" ? "⁻" : superscripts[Number(char)]);
      return `${Number(mantissa)} × 10${power}`;
    }
    return String(Number(value.toPrecision(5)));
  }

  function render(section, slide, ui) {
    const { el, button, appendActivity } = ui;
    section.classList.add("quantity-slide");
    const content = el("div", "lesson-content");
    const model = el("div", "quantity-model");
    const fields = el("div", "quantity-fields");
    const display = el("div", "quantity-display");
    const result = el("div", "quantity-result");
    result.setAttribute("aria-live", "polite");
    result.hidden = true;
    let revealed = false;

    function clearResult() {
      revealed = false;
      result.hidden = true;
      reveal.textContent = "Reveal calculation";
      reveal.setAttribute("aria-expanded", "false");
    }

    let refresh = () => {};
    const reveal = button("Reveal calculation", "secondary", () => {
      if (revealed) {
        clearResult();
        refresh();
        return;
      }
      revealed = true;
      result.hidden = false;
      result.replaceChildren();
      refresh();
      reveal.textContent = "Hide calculation";
      reveal.setAttribute("aria-expanded", "true");
    });
    result.id = `calculation-${slide.id}`;
    reveal.setAttribute("aria-controls", result.id);
    reveal.setAttribute("aria-expanded", "false");

    function input(label, value, options = {}) {
      const wrapper = el("label", "quantity-field", label);
      const control = el("input");
      control.type = options.type || "number";
      control.min = options.min ?? 0;
      if (options.max !== undefined) control.max = options.max;
      control.step = options.step || "any";
      control.value = value;
      wrapper.append(control);
      fields.append(wrapper);
      control.addEventListener("input", () => { clearResult(); refresh(); });
      return control;
    }

    function select(label, choices, initial) {
      const wrapper = el("label", "quantity-field", label);
      const control = el("select");
      for (const [value, name] of choices) {
        const option = el("option", "", name);
        option.value = value;
        control.append(option);
      }
      control.value = initial;
      wrapper.append(control);
      fields.append(wrapper);
      control.addEventListener("change", () => { clearResult(); refresh(); });
      return control;
    }

    function formula(initial) {
      return select("Substance", Object.keys(compounds).map(name => [name, name]), initial);
    }

    function answer(message) {
      if (revealed) result.replaceChildren(el("p", "", message));
    }

    function number(control, positive = false) {
      const value = control.valueAsNumber;
      return control.checkValidity() && Number.isFinite(value) && (positive ? value > 0 : value >= 0)
        ? value : NaN;
    }

    function route(nodes) {
      const path = el("div", "quantity-route");
      nodes.forEach((node, index) => {
        if (index) path.append(el("span", "quantity-arrow", "→"));
        path.append(el("span", "quantity-node", node));
      });
      display.replaceChildren(path);
    }

    function makeTable(headers, rows) {
      const wrapper = el("div", "lesson-table-wrap");
      const table = el("table", "lesson-table quantity-table");
      const heading = table.createTHead().insertRow();
      for (const title of headers) {
        const th = el("th", "", title);
        th.scope = "col";
        heading.append(th);
      }
      const tbody = table.createTBody();
      for (const row of rows) {
        const tr = tbody.insertRow();
        row.forEach((value, index) => {
          const cell = el(index === 0 ? "th" : "td", "", String(value));
          if (index === 0) cell.scope = "row";
          tr.append(cell);
        });
      }
      wrapper.append(table);
      return wrapper;
    }

    function sampling() {
      const trials = [1, 2, 3].map(i => input(`Trial ${i} · objects / 10 mL`, "", { step: 1 }));
      refresh = () => {
        route(["10 mL sample", "Mean count", "100 mL estimate"]);
        const counts = trials.map(control => number(control));
        if (counts.some(value => !Number.isFinite(value))) {
          answer("Enter three whole-number counts (zero or more) to calculate the mean.");
          return;
        }
        const mean = counts.reduce((sum, value) => sum + value, 0) / 3;
        answer(`Mean = (${counts.join(" + ")}) / 3 = ${format(mean)} objects per 10 mL. Estimate = ${format(mean)} × 100/10 ≈ ${Math.round(mean * 10)} objects.`);
      };
    }

    function conversion() {
      const isParticle = slide.route === "particles";
      const substance = formula(isParticle ? "He" : "H₂O");
      const units = isParticle ? ["mol", "particles"] : slide.route === "mass" ? ["g", "mol"] : ["g", "mol", "particles"];
      const choices = units.map(value => [value, value === "particles" ? "Particles" : value]);
      const from = select("Given unit", choices, isParticle ? "mol" : "g");
      const amount = input("Given amount", isParticle ? 2 : 18.02);
      const to = select("Wanted unit", choices, isParticle || slide.route === "both" ? "particles" : "mol");
      refresh = () => {
        const mass = molarMass(substance.value);
        const entity = compounds[substance.value][1];
        const given = from.value;
        // Omit the redundant identity route and automatically select a valid destination.
        for (const option of to.options) option.disabled = option.value === given;
        if (to.value === given) to.value = units.find(unit => unit !== given);
        const wanted = to.value;
        const name = unit => unit === "particles" ? entity : unit;
        const path = given !== "mol" && wanted !== "mol" ? [given, "mol", wanted] : [given, wanted];
        route(path.map(name));
        display.append(el("p", "instruction", `${substance.value} · ${mass.toFixed(2)} g/mol · 6.02 × 10²³ ${entity}/mol`));
        const value = number(amount);
        if (!Number.isFinite(value)) {
          answer("Enter a valid, nonnegative amount (scientific notation is accepted, e.g. 3.01e23).");
          return;
        }
        const factors = {
          "g/mol": [1 / mass, `1 mol / ${mass.toFixed(2)} g`],
          "mol/g": [mass, `${mass.toFixed(2)} g / 1 mol`],
          "particles/mol": [1 / avogadro, `1 mol / (6.02 × 10²³ ${entity})`],
          "mol/particles": [avogadro, `6.02 × 10²³ ${entity} / 1 mol`],
        };
        let total = value;
        let expression = `${format(value)} ${name(given)}`;
        for (let i = 1; i < path.length; i++) {
          const [factor, text] = factors[`${path[i-1]}/${path[i]}`];
          total *= factor;
          expression += ` × (${text})`;
        }
        answer(`${expression} = ${format(total)} ${name(wanted)} ${substance.value}`);
      };
    }

    function contributions() {
      const percent = slide.model === "composition";
      const initial = slide.id === "d5-guided" ? "MgO" : percent ? "H₂O" : "Ca(OH)₂";
      const substance = formula(initial);
      refresh = () => {
        const entries = Object.entries(compounds[substance.value][0]);
        const total = molarMass(substance.value);
        display.replaceChildren(el("div", "quantity-formula", substance.value));
        display.append(el("p", "instruction", percent
          ? "Predict each element’s contribution to total mass."
          : "Predict the atom counts and total molar mass."));
        if (!revealed) return;
        const rows = entries.map(([element, count]) => {
          const contribution = count * atomicMasses[element];
          const row = [element, count, atomicMasses[element].toFixed(2), contribution.toFixed(2)];
          if (percent) row.push(`${(100 * contribution / total).toFixed(2)}%`);
          return row;
        });
        const headers = ["Element", "Count", "Atomic mass", "g/mol"];
        if (percent) headers.push("Mass %");
        rows.push(["Total", "", "", total.toFixed(2), ...(percent ? ["100%"] : [])]);
        result.replaceChildren(makeTable(headers, rows));
        if (percent) {
          const bar = el("div", "composition-bar");
          bar.setAttribute("aria-label", "Elemental mass portions");
          const colors = ["#b45f06", "#21695f", "#355f8f", "#86547e"];
          entries.forEach(([element, count], index) => {
            const fraction = 100 * count * atomicMasses[element] / total;
            const segment = el("span", "", fraction >= 12 ? `${element} ${fraction.toFixed(1)}%` : "");
            segment.style.flexBasis = `${fraction}%`;
            segment.style.background = colors[index % colors.length];
            segment.title = `${element}: ${fraction.toFixed(2)}%`;
            bar.append(segment);
          });
          result.append(bar);
        }
      };
    }

    // Equal-width vessels use liquid height to represent relative volume.
    // Dots are schematic solute portions and have no microscopic scale.
    function vessel(label, volume, maxVolume, dots, unit) {
      const figure = el("figure", "quantity-vessel");
      const container = el("div", "vessel-container");
      container.setAttribute("role", "img");
      container.setAttribute("aria-label", `${label}, ${format(volume)} ${unit}, ${dots} schematic solute dots`);
      const fill = el("div", "vessel-fill");
      fill.style.height = `${100 * volume / maxVolume}%`;
      const columns = dots <= 6 ? 3 : 6;
      const rows = Math.ceil(dots / columns);
      for (let i = 0; i < dots; i++) {
        const dot = el("span", "solute-dot");
        // Distribute the same six dots through the larger liquid in a dilution.
        dot.style.left = `${(i % columns + .5) * 100 / columns}%`;
        dot.style.top = `${(Math.floor(i / columns) + .5) * 100 / rows}%`;
        fill.append(dot);
      }
      container.append(fill);
      figure.append(container, el("figcaption", "", `${label} · ${format(volume)} ${unit}`));
      return figure;
    }

    function vessels(items, unit) {
      const pair = el("div", "quantity-vessels");
      const maxVolume = Math.max(...items.map(item => item[1]));
      for (const [label, volume, dots] of items) {
        pair.append(vessel(label, volume, maxVolume, dots, unit));
      }
      display.replaceChildren(pair);
      display.append(el("p", "instruction", "Schematic solute dots; liquid height represents relative final volume."));
    }

    function portion() {
      const amount = input("Portion taken (%)", 50, { type: "range", min: 25, max: 100, step: 25 });
      refresh = () => {
        const fraction = Number(amount.value) / 100;
        vessels([["Original", 200, 24], [`Portion (${amount.value}%)`, 200 * fraction, 24 * fraction]], "mL");
        answer(`Original: 0.20 mol / 0.200 L = 1.00 M. Portion: ${format(0.20 * fraction)} mol / ${format(0.200 * fraction)} L = 1.00 M. Amount and volume scale together.`);
      };
    }

    function molarity() {
      const solute = input("Solute (mol)", 0.30, { min: 0, max: 1 });
      const volume = input("Final solution (mL)", 100, { min: 25, max: 1000 });
      refresh = () => {
        const n = number(solute);
        const ml = number(volume, true);
        display.replaceChildren();
        if (!Number.isFinite(n) || !Number.isFinite(ml)) {
          answer("Enter a nonnegative solute amount and a final volume between 25 and 1000 mL.");
          return;
        }
        vessels([["Reference (0.10 mol)", 100, 2], [`Your sample (${format(n)} mol)`, ml, Math.round(n * 20)]], "mL");
        answer(`M = n/V = ${format(n)} mol / ${format(ml / 1000)} L = ${format(n / (ml / 1000))} M.`);
      };
    }

    function dilution() {
      const stock = input("Stock concentration (M)", slide.stock);
      const aliquot = input("Stock aliquot (mL)", slide.aliquot);
      const finalVolume = input("Final solution (mL)", slide.finalVolume);
      refresh = () => {
        const m = number(stock, true);
        const v1 = number(aliquot, true);
        const v2 = number(finalVolume, true);
        display.replaceChildren();
        if (![m, v1, v2].every(Number.isFinite) || v2 < v1) {
          display.append(el("p", "instruction", "Use positive inputs and a final volume at least as large as the aliquot."));
          answer("For a dilution with solvent only, final volume must be at least the stock volume.");
          return;
        }
        vessels([["Stock aliquot", v1, 6], ["Diluted solution", v2, 6]], "mL");
        answer(`n₁ = ${format(m)} M × ${format(v1 / 1000)} L = ${format(m * v1 / 1000)} mol. M₂ = M₁V₁/V₂ = ${format(m)} × ${format(v1)}/${format(v2)} = ${format(m * v1 / v2)} M. Solute moles remain ${format(m * v1 / 1000)} mol.`);
      };
    }

    const models = { sampling, conversion, formula: contributions, composition: contributions, portion, molarity, dilution };
    models[slide.model]();
    model.append(fields, display, reveal, result);
    content.append(model);
    appendActivity(section, content, slide);
    refresh();
  }

  return { render };
})();
