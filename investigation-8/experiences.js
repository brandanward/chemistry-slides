// Set href to a relative presentation URL when an experience is ready.
const experiences = [
  { number: 1, title: "The Mole Concept", href: "experience-1.html" },
  { number: 2, title: "Molar Relationships", href: "experience-2.html" },
  { number: 3, title: "Percent Composition", href: "experience-3.html" },
  { number: 4, title: "Molarity and Dilution", href: "experience-4.html" },
];

const experienceList = document.querySelector("#experience-list");

for (const experience of experiences) {
  const item = document.createElement("li");
  const card = document.createElement(experience.href ? "a" : "div");
  card.className = "experience-card";
  if (experience.href) card.href = experience.href;

  const number = document.createElement("span");
  number.className = "experience-number";
  number.textContent = `Experience ${experience.number}`;

  const title = document.createElement("h2");
  title.textContent = experience.title;

  const status = document.createElement("span");
  status.className = "experience-status";
  status.textContent = experience.href ? "Open presentation →" : "Coming soon";

  card.append(number, title, status);
  item.append(card);
  experienceList.append(item);
}
