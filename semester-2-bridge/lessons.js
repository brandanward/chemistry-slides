/* Bridge notebook sequence and practice explanations. The exit tickets are written independently. */
const lesson = (() => {
  const routines = "Use Back, Next, or the Lesson outline. Write first, check your work, then revise in your own words. If you’re stuck, reread the previous slide, check your textbook, or jot down a question and keep going.";
  const day1 = [
    {
      title: "Welcome back to chemistry",
      mode: "Start · Notebook p. 1",
      prompt: "Today you’ll model what holds atoms together inside a molecule and what attracts separate molecules.",
      instruction: "Open your Semester 2 Bridge notebook to p. 1 and fill in the top line. Keep your work quiet and individual.",
      cards: [
        ["Work through the lesson", routines],
        ["Keep a record", "Put your sketches, answers and corrections in the notebook. Timers are optional. If you have another teacher-assigned task, start the bridge at the time your teacher gives you."],
      ],
    },
    {
      title: "Opening question",
      mode: "Essential question · Notebook p. 1",
      prompt: "How do attractions between molecules differ from the bonds within molecules?",
      instruction: "Copy the essential question. Then predict what holds the H and O atoms together in one water molecule and what might hold neighboring water molecules near each other.",
      reveal: "A covalent bond joins H and O within a water molecule. An intermolecular attraction helps keep separate water molecules near each other.",
    },
    {
      title: "Bending water with electrical attraction",
      mode: "Phenomenon · Notebook p. 1",
      prompt: "Predict how a thin stream of water will respond when a charged balloon or comb is brought near it without touching. Explain.",
      instruction: "Write your prediction first. Record both trials on p. 1: before charging (control) and after rubbing to charge. What does the result tell you about electrical attraction? Did a new covalent bond form?",
      demo: true,
      reveal: "Near a negative object, the δ+ hydrogen ends of water molecules tend to face it. The electric field is stronger closer to the object, so the pull on the nearer δ+ end can outweigh the push on the farther δ− end. The field can also shift electron clouds slightly, which is called polarization. This attraction acts across a gap, and no new covalent bonds form. Deflection alone cannot establish water’s polarity or demonstrate hydrogen bonding.",
    },
    {
      title: "Inside and between molecules",
      mode: "Particle model · Notebook p. 1",
      prompt: "Complete both drawing boxes on notebook p. 1.",
      instruction: "In the first box, sketch a water molecule near a negatively charged object. Label δ+ and δ− and show which end is attracted. In the second, draw two water molecules; use solid lines for O–H bonds and a dotted line for the attraction between them. Label both connections.",
      diagrams: [
        ["Water near a negative object (model)", "nearCharge", "The partially positive hydrogen end tends to face the negative object. The partially negative oxygen end faces away."],
        ["Two neighboring water molecules", "pair", "Solid lines are covalent O–H bonds. The dotted hydrogen bond runs from an H on one molecule to the O on the other."],
      ],
      reveal: "First box: mark each H as δ+ and O as δ−. The H end is attracted toward the object across a gap. Second box: show two solid O–H bonds within each molecule and one dotted line between an H on one molecule and O on the other.",
    },
    {
      title: "Polar and nonpolar molecules",
      mode: "Polarity · Notebook p. 1",
      prompt: "Compare the bonded atoms’ electronegativities on the Pauling scale, then look at the whole molecule’s shape.",
      instruction: "Explain the difference between a polar and a nonpolar molecule. Use the water and methane models here to check your answer on p. 1.",
      diagrams: [
        ["Polar water (H₂O)", "water", "O = 3.44, H = 2.20. The O–H difference is 1.24, so oxygen draws the shared electrons closer. The two bond dipoles do not cancel because water is bent."],
        ["Nonpolar methane (CH₄)", "methane", "C = 2.55, H = 2.20. The C–H difference is 0.35. Methane’s four small bond dipoles cancel because its shape is symmetrical. The solid wedge points toward you, and the hashed wedge points away."],
      ],
      reveal: "Polar molecules have a permanent overall separation of charge. Nonpolar molecules have no permanent overall dipole. Both can attract other molecules.",
    },
    {
      title: "Five terms for your notebook",
      mode: "Vocabulary · Notebook p. 2",
      prompt: "Molecules can have more than one type of intermolecular attraction.",
      instruction: "Write all five terms and define each in your own words. Include an example or identifying feature for each term. For more information, see textbook pp. 179–183 (Intermolecular Attractions).",
      timerSeconds: 720,
      cards: [
        ["Intermolecular attraction", "An electrical attraction between separate molecules, such as neighboring water molecules."],
        ["Polar molecule", "A molecule with a permanent overall separation of charge, such as H₂O."],
        ["London dispersion", "A temporary shift in one electron cloud can induce a shift in a nearby one. All atoms and molecules experience dispersion, including CH₄.", "dispersion"],
        ["Dipole–dipole attraction", "The partial positive region of a polar molecule attracts the partial negative region of another, as in HCl.", "dipoles"],
        ["Hydrogen bonding", "For the molecules in this lesson, an H bonded directly to N, O or F attracts a suitable lone pair on N, O or F of a neighbor. Water is an example."],
      ],
    },
    {
      title: "Move two water molecules apart",
      mode: "Distance model · Notebook p. 2",
      prompt: "Move the distance slider from near to far. The dotted line represents the attraction in this model.",
      instruction: "Sketch the same two water molecules when near and far. Show the solid bonds and the dotted attraction. Describe what changes and what stays the same.",
      model: "distance",
      reveal: "As the molecules move apart, the hydrogen-bond attraction weakens. The solid O–H bonds and the identity of each water molecule stay the same.",
    },
    {
      title: "Classify the attractions",
      mode: "Independent practice · Notebook p. 3",
      prompt: "D = London dispersion. P = dipole–dipole. H = hydrogen bonding, a special kind of dipole attraction.",
      instruction: "Use textbook pp. 179–183 (Intermolecular Attractions) to classify the six substances below. For each row on notebook p. 3, check every attraction present and write the most specific type. Explain why NH₃ can hydrogen bond with itself while pure CH₃Cl cannot.",
      timerSeconds: 720,
      table: {
        headers: ["Substance", "Structure / polarity"],
        rows: [["CH₄", "Nonpolar"], ["HCl", "Polar, H–Cl"], ["H₂O", "Polar, O–H"],
          ["CO₂", "Nonpolar"], ["NH₃", "Polar, N–H"], ["CH₃Cl", "Polar, C–H"]],
      },
      note: "Use H when hydrogen bonding is present, P for other polar molecules, and D when only dispersion is present. The most specific label doesn’t rank attraction strengths across different substances.",
      answerTable: {
        headers: ["Substance", "Types present", "Most specific"],
        rows: [["CH₄", "D", "D"], ["HCl", "D, P", "P"], ["H₂O", "D, P, H", "H"],
          ["CO₂", "D", "D"], ["NH₃", "D, P, H", "H"], ["CH₃Cl", "D, P", "P"]],
      },
      reveal: "NH₃ has N–H bonds and a lone pair on nitrogen. In CH₃Cl, every H is bonded to carbon, so the pure substance has no suitable hydrogen-bond donor in this model.",
    },
    {
      title: "Check and correct your thinking",
      mode: "Self-check · Notebook p. 3",
      prompt: "Try all three questions. Use the feedback to check your reasoning.",
      instruction: "In the self-check box, write one misconception you corrected and explain the correct idea in your own words.",
      questions: [
        {
          text: "Which statement is true?",
          choices: ["Only polar molecules attract.", "All molecules have London dispersion.", "Dispersion is a covalent bond."],
          correct: 1,
          hints: ["Think about temporary shifts in electron clouds.", "", "Think about an interaction between separate molecules."],
          feedback: "Temporary shifts in electron clouds occur in all molecules, including nonpolar ones.",
        },
        {
          text: "Which pure substance can form hydrogen bonds between its molecules?",
          choices: ["HCl", "CH₄", "NH₃"],
          correct: 2,
          hints: ["Check which atom is bonded directly to H.", "Check which atom is bonded directly to H.", ""],
          feedback: "NH₃ has N–H bonds and a lone pair on nitrogen.",
        },
        {
          text: "What becomes weaker as two intact water molecules move farther apart?",
          choices: ["The attraction between molecules", "Their O–H covalent bonds", "The charges of their atoms’ nuclei"],
          correct: 0,
          hints: ["", "Compare the solid and dotted lines in the distance model.", "Check which lines change in the distance model."],
          feedback: "The distance between the molecules changes the intermolecular attraction.",
        },
      ],
    },
    {
      title: "Exit ticket and homework",
      mode: "Finish · Notebook p. 3",
      prompt: "A student says, “When two water molecules pull apart, the O–H bonds break.” Explain why this is incorrect. Include a labeled sketch or two sentences.",
      instruction: "Complete the exit ticket independently on p. 3. Check that your notebook work is complete, then begin the homework below.",
      timerSeconds: 420,
      cards: [
        ["Homework", "Read and annotate textbook pp. 179–183. Make two annotations about important ideas and write one question. In your notebook or on paper, explain why pure NH₃ and CH₄ have different attractions. Bring the notes and explanation for the next completion stamp."],
        ["Optional extension", "Predict whether pure HF and pure CH₃F can form hydrogen bonds between their own molecules. Identify the atom bonded directly to H in each and justify your predictions."],
      ],
      next: ["Open Day 2", "lesson.html?day=2"],
    },
  ];

  const day2 = [
    {
      title: "Opening question",
      mode: "Essential question · Notebook p. 4",
      prompt: "How can the strength of attractions between molecules help us explain a substance’s physical properties?",
      instruction: "Fill in the top line and copy the essential question. Use your annotated textbook pages to explain why NH₃ can hydrogen bond with itself while CH₄ cannot. Which attraction occurs in both? Have your annotated pages ready for a completion stamp.",
      timerSeconds: 420,
      note: routines,
      reveal: "NH₃ has N–H bonds and a nitrogen lone pair. In CH₄, the hydrogen atoms are bonded to carbon. Both substances experience London dispersion.",
    },
    {
      title: "Same formula, different boiling points",
      mode: "Predict · Notebook p. 4",
      prompt: "Ethanol and dimethyl ether have the same molecular formula, C₂H₆O. Both are polar.",
      instruction: "Predict which will boil at a higher temperature at the same pressure. Explain your prediction before revealing the boiling points.",
      cards: [
        ["Ethanol · CH₃CH₂OH", "Its O–H group can donate a hydrogen bond to the O of a nearby ethanol molecule."],
        ["Dimethyl ether · CH₃OCH₃", "Its O can accept a hydrogen bond from a suitable molecule, but ether’s H atoms are all bonded to carbon. Pure dimethyl ether lacks suitable hydrogen-bond donors in this model."],
      ],
      reveal: "At 1 atm, ethanol boils at about 78°C and dimethyl ether at about −25°C. The same molecular formula gives the two substances the same molar mass. Their atoms are connected differently.",
    },
    {
      title: "Boiling point, volatility and cohesion",
      mode: "Vocabulary · Notebook p. 4",
      prompt: "During boiling, vapor bubbles form throughout a liquid. The molecules in the vapor spread out and stay intact.",
      instruction: "Write the three vocabulary terms and define each in your own words.",
      cards: [
        ["Boiling point", "The temperature at which a liquid’s vapor pressure equals the external pressure."],
        ["Volatility", "How readily a substance vaporizes. A more volatile liquid has a higher vapor pressure at the same temperature."],
        ["Cohesion", "Attraction between particles of the same substance."],
      ],
      note: "For comparable molecular substances at the same pressure, stronger attractions generally go with a higher boiling point.",
    },
    {
      title: "When molecules escape a liquid",
      mode: "Energy model · Notebook p. 4",
      prompt: "Set energy to 55. Keep that setting as you switch between weaker and stronger attractions. Then try changing the energy.",
      instruction: "Sketch the liquid and gas regions for both attraction settings at the same energy. Use the same kind of molecule in both. Explain how attraction strength affects escape and whether the molecules change identity.",
      model: "energy",
      reveal: "At the same energy setting, fewer molecules escape when attractions are stronger. Increasing energy allows more molecules to escape in this model. Each molecule keeps the same covalent bonds and identity.",
    },
    {
      title: "Compare boiling-point evidence",
      mode: "Data analysis · Notebook p. 5",
      prompt: "The table gives approximate normal boiling points at 1 atm. Both substances have the molecular formula C₂H₆O.",
      instruction: "Answer questions 1–3. Show the temperature difference, identify shared conditions and a structural difference, then make a claim about attraction strength using both values.",
      timerSeconds: 720,
      table: {
        headers: ["Substance", "Formula", "Boiling point"],
        rows: [["Dimethyl ether", "CH₃OCH₃", "−25°C"], ["Ethanol", "CH₃CH₂OH", "78°C"]],
      },
      structureComparison: true,
      sources: true,
      reveal: "1. 78 − (−25) = 103°C. 2. The formula, molar mass and pressure are the same. The highlights show an O–H bond in ethanol and two C–O bonds in dimethyl ether. Ethanol can donate a hydrogen bond to a neighboring ethanol molecule. Dimethyl ether’s oxygen can accept a hydrogen bond from a suitable partner, and every hydrogen in dimethyl ether is bonded to carbon. 3. The 78°C and −25°C values support the inference that ethanol has stronger overall attractions.",
    },
    {
      title: "Evaporation and cohesion",
      mode: "Transfer · Notebook p. 5",
      prompt: "Use the particle model to explain how cohesion affects evaporation.",
      instruction: "Answer questions 4 and 5 on p. 5 before checking your reasoning.",
      cards: [
        ["4. Compare evaporation", "Two comparable liquids are exposed to the same temperature and conditions. Which generally evaporates faster: the one with weaker or stronger attractions? Explain."],
        ["5. Correct a claim", "A student claims that a liquid that is harder to evaporate must have stronger covalent bonds. Use cohesion and the particle model to correct this claim."],
      ],
      note: "Some molecules at the surface can escape into the gas even below the boiling point.",
      reveal: "4. Under the same conditions, the liquid with weaker attractions generally evaporates faster because its surface molecules escape more readily. 5. Stronger cohesion means stronger attractions between molecules. Evaporation involves overcoming those attractions so molecules can leave the liquid. The covalent bonds within each molecule remain intact.",
    },
    {
      title: "Explain and predict",
      mode: "Independent practice · Notebook p. 5",
      prompt: "Liquid A boils at 48°C. Liquid B boils at 110°C. Assume comparable molecules, the same pressure and the same starting temperature.",
      instruction: "For question 6, predict which has stronger attractions and which is more volatile. Use both values. Then try the two self-check questions and correct or explain one answer for question 7.",
      timerSeconds: 900,
      questions: [
        {
          text: "At the same pressure, stronger attractions between comparable molecules generally mean…",
          choices: ["A lower boiling point", "A higher boiling point", "The same boiling point"],
          correct: 1,
          hints: ["Think about how easily the particles can separate.", "", "Compare liquids A and B."],
          feedback: "It generally takes a higher temperature to reach the external pressure when attractions are stronger.",
        },
        {
          text: "What changes as molecules evaporate?",
          choices: ["Molecular identity", "The types of atoms", "Spacing between molecules"],
          correct: 2,
          hints: ["Think about the individual molecules in the energy model.", "Think about the individual molecules in the energy model.", ""],
          feedback: "Molecules spread farther apart in the gas. Their covalent bonds and identities stay the same.",
        },
      ],
      reveal: "6. Liquid B likely has stronger attractions because it boils at 110°C compared with 48°C for A at the same pressure. Liquid A is generally more volatile under the comparison conditions.",
    },
    {
      title: "Claim, evidence and reasoning",
      mode: "Scientific explanation · Notebook p. 6",
      prompt: "Which substance has stronger overall attractions, ethanol or dimethyl ether?",
      instruction: "Write 4–6 sentences in your notebook. Compare your response with the example. Then revise in your own words using a different color.",
      timerSeconds: 720,
      cards: [
        ["Claim", "Directly compare ethanol and dimethyl ether."],
        ["Evidence", "Include both boiling points and at least one shared comparison condition."],
        ["Reasoning", "Explain the O–H group, hydrogen bonding and the energy needed to separate molecules."],
      ],
      reveal: "Pure ethanol has stronger overall intermolecular attractions than pure dimethyl ether. At 1 atm, ethanol boils at about 78°C, while dimethyl ether boils at about −25°C. Both share the formula C₂H₆O. Ethanol’s O–H groups let its molecules hydrogen bond with each other. Overcoming those attractions requires energy, consistent with the higher boiling point.",
    },
    {
      title: "Exit ticket and homework",
      mode: "Finish · Notebook p. 6",
      prompt: "Two comparable liquids at the same pressure boil at 40°C and 90°C. Which likely has stronger attractions? Explain using the particle model. What happens to the bonds inside each molecule as it boils?",
      instruction: "Complete the exit ticket independently on p. 6. Check that your notebook work is complete, then begin the homework below.",
      timerSeconds: 360,
      cards: [
        ["Homework", "An ice cube melts in a closed bag. Draw the particles before and after melting. Explain what stays the same and what changes. Bring your work to the first Investigation 7 class."],
        ["Optional extension", "Plan a fair comparison of evaporation rates. Name a measurement, two conditions to hold constant and one limitation. Write the plan only."],
      ],
    },
  ];

  const day = new URLSearchParams(location.search).get("day") === "2" ? 2 : 1;
  const title = day === 1 ? "Attractions between molecules" : "Attractions and physical properties";
  return {
    id: `semester-2-bridge-day${day}`,
    unit: `Semester 2 Bridge · Day ${day}`,
    title: `Day ${day} · ${title}`,
    slides: (day === 1 ? day1 : day2).map((slide, index) => ({
      ...slide,
      id: `day${day}-${index + 1}`,
      label: slide.title,
    })),
  };
})();
