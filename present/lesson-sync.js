const lessonSync = (() => {
  "use strict";
  const decks = [
    ["Bridge · Day 1", "../semester-2-bridge/lesson.html?day=1"],
    ["Bridge · Day 2", "../semester-2-bridge/lesson.html?day=2"],
    ...["States of Matter", "Modeling Phase Changes", "Ionic and Molecular Compounds",
      "Metals and Nonmetals", "Water and Aqueous Systems", "Properties of Solutions"].map((title, i) =>
      [`Investigation 7 · ${title}`, `../investigation-7/experience-${i + 1}.html`]),
    ...["The Mole Concept", "Molar Relationships", "Percent Composition", "Molarity and Dilution"].map((title, i) =>
      [`Investigation 8 · ${title}`, `../investigation-8/experience-${i + 1}.html`]),
  ].map(([name, href]) => ({ name, url: new URL(href, location.href) }));

  const fieldSelector = "input:not([type=file]), select, textarea";
  const revealSelector = "button[aria-expanded]";
  const elements = (root, selector) => Array.from(root.querySelectorAll(selector));

  function read(frame) {
    const doc = frame.contentDocument;
    const current = new URL(doc.URL);
    const index = decks.findIndex(deck => deck.url.pathname === current.pathname &&
      deck.url.searchParams.get("day") === current.searchParams.get("day"));
    const slide = doc.querySelector(".slide:not([hidden])");
    if (index < 0 || !slide) return null;
    const timer = slide.querySelector(".slide-timer");
    return {
      index,
      slide: slide.id,
      scroll: Math.round(doc.scrollingElement.scrollTop),
      details: elements(slide, "details").map(el => el.open),
      fields: elements(slide, fieldSelector).map(el => [el.value, Boolean(el.checked)]),
      reveals: elements(slide, revealSelector).map(el => el.getAttribute("aria-expanded")),
      choices: elements(slide, ".bridge-question").map(el => elements(el, "button").findIndex(button =>
        button.getAttribute("aria-pressed") === "true")),
      ink: frame.contentWindow.wardInk?.read(slide) || [],
      timer: timer ? [timer.querySelector(".timer-display").textContent,
        timer.classList.contains("time-up"), timer.querySelector(".timer-status").textContent] : null,
    };
  }

  const lastInk = new WeakMap();
  function show(frame, state) {
    const doc = frame.contentDocument;
    const slide = doc.getElementById(state.slide);
    if (!slide) return;
    if (slide.hidden) {
      const hash = "#" + slide.id.slice("screen-".length);
      if (frame.contentWindow.location.hash !== hash) frame.contentWindow.location.hash = hash;
      return;
    }
    elements(slide, "details").forEach((el, i) => {
      if (el.open !== Boolean(state.details[i])) el.open = Boolean(state.details[i]);
    });
    elements(slide, fieldSelector).forEach((el, i) => {
      const field = state.fields[i];
      if (!field) return;
      const [value, checked] = field;
      if (el.value === value && Boolean(el.checked) === checked) return;
      el.value = value;
      if ("checked" in el) el.checked = checked;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
    elements(slide, revealSelector).forEach((el, i) => {
      if (state.reveals[i] && el.getAttribute("aria-expanded") !== state.reveals[i]) el.click();
    });
    elements(slide, ".bridge-question").forEach((el, i) => {
      const choice = el.querySelectorAll("button")[state.choices[i]];
      if (choice && choice.getAttribute("aria-pressed") !== "true") choice.click();
    });
    const timer = slide.querySelector(".slide-timer");
    if (timer && state.timer) {
      timer.querySelector(".timer-display").textContent = state.timer[0];
      timer.classList.toggle("time-up", state.timer[1]);
      timer.querySelector(".timer-status").textContent = state.timer[2];
    }
    const ink = JSON.stringify(state.ink);
    if (ink !== lastInk.get(slide) && frame.contentWindow.wardInk) {
      frame.contentWindow.wardInk.show(slide, state.ink);
      lastInk.set(slide, ink);
    }
    doc.scrollingElement.scrollTop = state.scroll;
  }

  return { decks, read, show };
})();
