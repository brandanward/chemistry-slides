// Set href to a relative presentation URL when an experience is ready.
const experiences = [
  { number: 1, title: "States of Matter", href: "experience-1.html?v=58cf0b43efae" },
  { number: 2, title: "Modeling Phase Changes", href: "experience-2.html?v=58cf0b43efae" },
  { number: 3, title: "Comparing Ionic and Molecular Compounds", href: "experience-3.html?v=58cf0b43efae" },
  { number: 4, title: "Comparing Metals and Nonmetals", href: "experience-4.html?v=58cf0b43efae" },
  { number: 5, title: "Water and Aqueous Systems", href: "experience-5.html?v=58cf0b43efae" },
  { number: 6, title: "Properties of Solutions", href: "experience-6.html?v=58cf0b43efae" },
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
