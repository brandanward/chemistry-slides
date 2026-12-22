const lesson = {
  "id": "investigation-8-experience-1",
  "unit": "Investigation 8 · Experience 1 · Feb 4 / 5 & Feb 8 / 9",
  "title": "The Mole Concept",
  "slides": [
    {
      "id": "day-1-warm-up",
      "label": "Day 1 · Feb 4 / 5 · Warm-up",
      "kind": "opening",
      "title": "How can chemists count particles too small to see?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook p. 261. If 48 objects are arranged in groups of 12, how many groups are there? Why does grouping help us count tiny particles?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "48 ÷ 12 = 4 groups. Knowing the group size lets us scale a count.",
      "timerSeconds": 540
    },
    {
      "id": "d1-predict",
      "label": "Day 1 · Prediction",
      "kind": "prompt",
      "title": "Same count, different mass?",
      "mode": "Notebook",
      "prompt": "Two containers each hold 12 objects: paper clips and larger binder clips. Which has more objects? Which might have more mass?",
      "instruction": "Write your prediction before the balance demonstration.",
      "timerSeconds": 120
    },
    {
      "id": "d1-demo",
      "label": "Day 1 · Grouped objects",
      "kind": "prompt",
      "title": "Compare two groups of 12",
      "mode": "Observe · notebook",
      "prompt": "Count both groups. Compare their masses on a tared balance. What stayed the same? How might we estimate the number in a jar of uniform beads?",
      "instruction": "Record both counts and measured masses. Propose a sampling method.",
      "reveal": "Both groups contain 12 objects; different objects can have different masses.",
      "timerSeconds": 540
    },
    {
      "id": "d1-measure",
      "label": "Measuring matter",
      "kind": "visual",
      "title": "Count, mass, or volume?",
      "mode": "Model and discuss",
      "prompt": "How could you measure the apples in three different ways?",
      "instruction": "Connect the method to the quantity measured.",
      "reveal": "Count the apples individually, weigh them in kg, or use a volume measure.",
      "image": {
        "src": "assets/s9-measuring-matter.png",
        "alt": "Apples shown by count, weighing on a scale, and in a volume measure."
      }
    },
    {
      "id": "d1-dozen",
      "label": "Counting by groups",
      "kind": "prompt",
      "title": "One dozen is a fixed count",
      "mode": "Notebook · model",
      "prompt": "36 objects × (1 dozen / 12 objects) = 3 dozen. Which unit cancels?",
      "instruction": "Complete the dozen relationship in Build the relationship. Explain which factor you would use to convert dozens back to objects.",
      "image": {
        "src": "assets/s10-dozen.png",
        "alt": "Carton of twelve eggs."
      },
      "reveal": "Objects cancel. Multiply dozens by 12 objects/dozen to get objects."
    },
    {
      "id": "d1-entities",
      "label": "Representative particles",
      "kind": "cards",
      "title": "What are we counting?",
      "mode": "Notebook · model",
      "prompt": "Label the representative particle in the notebook table.",
      "instruction": "Use the chemical formula and substance type to name the entity.",
      "reveal": "Cu atoms; H₂O molecules; NaCl formula units.",
      "cards": [
        {
          "title": "Cu",
          "text": "Atoms of copper."
        },
        {
          "title": "H₂O",
          "text": "Molecules, each with two H atoms and one O atom."
        },
        {
          "title": "NaCl",
          "text": "Formula units: the simplest whole-number ratio of sodium to chloride ions."
        }
      ]
    },
    {
      "id": "d1-mole",
      "label": "Avogadro’s number",
      "kind": "prompt",
      "title": "One mole contains a fixed number of particles",
      "mode": "Notebook",
      "prompt": "1 mol = 6.02 × 10²³ representative particles (rounded classroom value).",
      "instruction": "Fill in the mole relationship. Compare the particle counts of 1 mol Cu and 1 mol H₂O.",
      "image": {
        "src": "assets/s7-one-mole-samples.png",
        "alt": "Several measured samples of different substances."
      },
      "reveal": "Equal moles have equal counts of their representative particles. Each may have a different mass."
    },
    {
      "id": "d1-calculator",
      "label": "Scientific notation",
      "kind": "cards",
      "title": "Enter the exponent correctly",
      "mode": "Calculator rehearsal",
      "prompt": "Predict the size of each result before pressing equals.",
      "instruction": "Use your calculator’s scientific-notation key; keep the entire denominator together.",
      "reveal": "1.204 × 10²⁴ and 0.500.",
      "cards": [
        {
          "title": "2.00 × 6.02 × 10²³",
          "text": "Type 2.00 × 6.02 EE 23 (or EXP 23)."
        },
        {
          "title": "3.01 × 10²³ ÷ 6.02 × 10²³",
          "text": "Enter (3.01 EE 23) ÷ (6.02 EE 23)."
        }
      ]
    },
    {
      "id": "d1-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "Why is a sample count an estimate?",
      "mode": "Notebook · reading",
      "prompt": "A technician counts objects in 10 mL of nearly uniform beads to estimate the count in 100 mL. Repeating the count improves the estimate.",
      "instruction": "Underline the evidence that the count is estimated; box the quantities in the conversion factor.",
      "reveal": "A sampled count can vary; the volume ratio is 100 mL/10 mL = 10."
    },
    {
      "id": "d1-sampling",
      "label": "Activity 1 · Counting by sampling",
      "kind": "quantity",
      "title": "Estimate the count of 100 mL",
      "mode": "Interactive model",
      "prompt": "Repeat the 10 mL sample three times. Enter your observed counts to find their mean and scale to 100 mL.",
      "instruction": "Mix before sampling; keep fill levels consistent and avoid compression. Return each sample. Rotate roles. Record the estimate and assumption, propose an improvement, and compare with an actual count if provided.",
      "reveal": "Mean count × 10 estimates the total. Uniform particles and similar packing make sampling more representative. Repeating or increasing sample size improves the estimate; compare with an actual count if available. A mole is a defined count.",
      "timerSeconds": 1200,
      "model": "sampling"
    },
    {
      "id": "d1-guided",
      "label": "Guided · Two directions",
      "kind": "cards",
      "title": "Choose the factor that cancels the given unit",
      "mode": "Whiteboard → notebook",
      "prompt": "Circle the unit that cancels in each expression. Calculate the answers.",
      "instruction": "Explain why the ratios are reciprocals to your partner.",
      "reveal": "1.20 × 10²⁴ He atoms; 0.500 mol Cu.",
      "cards": [
        {
          "title": "Moles → particles",
          "text": "2.00 mol He × (6.02 × 10²³ atoms / 1 mol)"
        },
        {
          "title": "Particles → moles",
          "text": "3.01 × 10²³ Cu atoms × (1 mol / 6.02 × 10²³ atoms)"
        }
      ]
    },
    {
      "id": "d1-convert",
      "label": "Model · Mole and particle calculator",
      "kind": "quantity",
      "title": "Predict the particle count",
      "mode": "Interactive model",
      "prompt": "Select helium, enter 2.00 mol, and choose particles as the wanted unit. Reverse the direction for the Cu example.",
      "instruction": "Say the factor and canceled unit before revealing the result.",
      "route": "particles",
      "model": "conversion"
    },
    {
      "id": "d1-board",
      "label": "Whiteboard check",
      "kind": "prompt",
      "title": "Which group has more particles?",
      "mode": "Whiteboard",
      "prompt": "Which has more representative particles, 1 mol Cu or 1 mol NaCl? Name the particle in each.",
      "instruction": "Explain aloud, then erase.",
      "reveal": "Both have 6.02 × 10²³ representative particles. Cu atoms; NaCl formula units.",
      "timerSeconds": 60
    },
    {
      "id": "d1-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Count particles in either direction",
      "mode": "Independent notebook",
      "prompt": "Show your setup and the entity label.",
      "instruction": "Work independently, then repair one factor-direction error.",
      "reveal": "1: 1.505 × 10²³ ≈ 1.51 × 10²³ molecules. 2: 2.00 mol. 3: 6.02 × 10²³ O₂ molecules, or 1.204 × 10²⁴ O atoms.",
      "timerSeconds": 1200,
      "columns": [
        "#",
        "Task"
      ],
      "rows": [
        [
          "1",
          "0.250 mol H₂O → molecules"
        ],
        [
          "2",
          "1.204 × 10²⁴ NaCl formula units → mol"
        ],
        [
          "3",
          "Correct: 1 mol O₂ contains 6.02 × 10²³ individual O atoms."
        ]
      ]
    },
    {
      "id": "day-1-vocabulary",
      "label": "Day 1 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How does the mole make an unseen count manageable?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Convert between grouped amount and individual entities.",
      "cards": [
        {
          "title": "Mole (mol)",
          "text": "A fixed amount of substance."
        },
        {
          "title": "Representative particle",
          "text": "Atom, molecule, or formula unit."
        },
        {
          "title": "Avogadro’s number",
          "text": "6.02 × 10²³ entities/mol in our calculations."
        },
        {
          "title": "Conversion factor",
          "text": "A ratio of equivalent amounts."
        }
      ]
    },
    {
      "id": "day-1-homework",
      "label": "Day 1 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 266–267 · Volume and Mass of a Mole / Molar Mass. Explain why equal moles can have different masses. Write the molar masses of C and Cu with units.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-1-exit",
      "label": "Day 1 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "A sample contains 0.500 mol CO₂. Identify its representative particle, then calculate how many of those particles are present.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "day-2-warm-up",
      "label": "Day 2 · Feb 8 / 9 · Warm-up",
      "kind": "opening",
      "title": "How can the periodic table tell us the mass of a mole of a compound?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook pp. 266–267. Which has greater mass, one mole of C or one mole of Cu? Do they contain equal numbers of atoms?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "Cu ≈63.55 g; C ≈12.01 g. Both contain 6.02 × 10²³ atoms.",
      "timerSeconds": 540
    },
    {
      "id": "d2-predict",
      "label": "Day 2 · Prediction",
      "kind": "prompt",
      "title": "One mole of salt versus one mole of water",
      "mode": "Notebook",
      "prompt": "Which has greater mass? Does greater mass mean more representative particles?",
      "instruction": "Predict and explain in your notebook before the demonstration.",
      "timerSeconds": 120
    },
    {
      "id": "d2-demo",
      "label": "Compare the one-mole samples",
      "kind": "table",
      "title": "Same number of representative particles",
      "mode": "Observe · notebook",
      "prompt": "Observe sealed, labeled 1 mol samples on the tared balance.",
      "instruction": "Record observed masses and entity types. Explain the count.",
      "reveal": "Both samples contain 6.02 × 10²³ entities. NaCl has the greater mass.",
      "timerSeconds": 540,
      "columns": [
        "Sample",
        "Mass (about)",
        "Representative particle"
      ],
      "rows": [
        [
          "NaCl",
          "58.44 g",
          "Formula unit"
        ],
        [
          "H₂O",
          "18.02 g",
          "Molecule"
        ]
      ]
    },
    {
      "id": "d2-periodic",
      "label": "Read the periodic table",
      "kind": "visual",
      "title": "Locate atomic mass",
      "mode": "Model and discuss",
      "prompt": "Which number is the atomic mass? What does the same numerical value in g/mol represent?",
      "instruction": "Find C and Cu and record their molar masses.",
      "reveal": "C ≈12.01 g/mol and Cu ≈63.55 g/mol. Atomic number counts protons.",
      "image": {
        "src": "assets/s13-periodic-table-c-cu.png",
        "alt": "Carbon and copper periodic table entries showing atomic numbers 6 and 29 and atomic masses 12.011 and 63.546."
      }
    },
    {
      "id": "d2-mass",
      "label": "Molar mass of elements",
      "kind": "visual",
      "title": "Compare two weighed samples",
      "mode": "Model and discuss",
      "prompt": "How many moles and approximately how many atoms are in each sample?",
      "instruction": "Connect the measured mass to the periodic table.",
      "reveal": "Each has about 1 mol and 6.02 × 10²³ atoms.",
      "image": {
        "src": "assets/s13-carbon-copper-masses.png",
        "alt": "Carbon and copper on scales with masses 12.011 g and 63.546 g."
      }
    },
    {
      "id": "d2-formula",
      "label": "Build the relationship · H₂O",
      "kind": "table",
      "title": "Count, multiply, add",
      "mode": "Notebook",
      "prompt": "Complete the notebook table for H₂O. Then find the molar mass of NaCl.",
      "instruction": "A missing subscript represents one.",
      "reveal": "NaCl = 22.99 + 35.45 = 58.44 g/mol.",
      "columns": [
        "Element",
        "Count",
        "Atomic mass (g/mol)",
        "Contribution"
      ],
      "rows": [
        [
          "H",
          "2",
          "1.01",
          "2.02"
        ],
        [
          "O",
          "1",
          "16.00",
          "16.00"
        ],
        [
          "Total",
          "",
          "",
          "18.02 g/mol"
        ]
      ],
      "reference": {
        "label": "Textbook example · Count each atom in H₂SO₄",
        "src": "assets/s15-sulfuric-acid-model.png",
        "alt": "Two H atoms, one S atom and four O atoms combine in a sulfuric acid molecule."
      }
    },
    {
      "id": "d2-formula-tool",
      "label": "Interactive · Formula builder",
      "kind": "quantity",
      "title": "Expand subscripts and parentheses",
      "mode": "Interactive model",
      "prompt": "Select Ca(OH)₂. Predict the number of Ca, O and H atoms before revealing the weighted sum.",
      "instruction": "Then try Mg(OH)₂ and Al₂(SO₄)₃. Read each element’s atomic mass, count, and contribution.",
      "model": "formula"
    },
    {
      "id": "d2-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "Apply the outside subscript to every atom inside",
      "mode": "Notebook · reading",
      "prompt": "A student counts Ca(NO₃)₂ as one calcium, one nitrogen and three oxygen atoms.",
      "instruction": "Circle the outside subscript and rewrite the correct atom counts.",
      "reveal": "Ca: 1, N: 2, O: 6."
    },
    {
      "id": "d2-guided",
      "label": "Guided · Atom counts and molar mass",
      "kind": "cards",
      "title": "Work the formula before the sum",
      "mode": "Whiteboard → notebook",
      "prompt": "Find the molar mass of both compounds.",
      "instruction": "Check your partner’s counts before calculating.",
      "reveal": "CO₂: 12.01 + 2(16.00) = 44.01 g/mol. Mg(OH)₂: 24.31 + 2(16.00) + 2(1.01) = 58.33 g/mol.",
      "timerSeconds": 900,
      "cards": [
        {
          "title": "CO₂",
          "text": "Find each atom count and contribution."
        },
        {
          "title": "Mg(OH)₂",
          "text": "Apply the outside 2 to both O and H."
        }
      ]
    },
    {
      "id": "d2-board",
      "label": "Whiteboard check",
      "kind": "prompt",
      "title": "Read Al₂(SO₄)₃",
      "mode": "Whiteboard",
      "prompt": "Write only the atom counts for Al₂(SO₄)₃.",
      "instruction": "Check with your partner before calculating.",
      "reveal": "Al: 2, S: 3, O: 12.",
      "timerSeconds": 60
    },
    {
      "id": "d2-activity",
      "label": "Activity 2 · Formula-to-mass practice",
      "kind": "table",
      "title": "Formula challenges",
      "mode": "Partner then independent",
      "prompt": "Work all six rows using the periodic table. Compare 1 mol O₂ and CH₄ by count and mass.",
      "instruction": "Find and fix the Mg(NO₃)₂ setup 24.31 + 14.01 + 3(16.00). Optional: sucrose C₁₂H₂₂O₁₁.",
      "reveal": "Totals: 32.00; 119.00; 16.05; 105.99; 148.33; 342.14 g/mol. Both O₂ and CH₄ have equal molecule counts per mole; O₂ is heavier. N and O contributions in Mg(NO₃)₂ must both be doubled. Sucrose ≈342.34 g/mol.",
      "timerSeconds": 1500,
      "columns": [
        "Formula",
        "Atom counts",
        "Count × mass",
        "Total g/mol"
      ],
      "rows": [
        [
          "O₂",
          "—",
          "—",
          "—"
        ],
        [
          "KBr",
          "—",
          "—",
          "—"
        ],
        [
          "CH₄",
          "—",
          "—",
          "—"
        ],
        [
          "Na₂CO₃",
          "—",
          "—",
          "—"
        ],
        [
          "Mg(NO₃)₂",
          "—",
          "—",
          "—"
        ],
        [
          "Al₂(SO₄)₃",
          "—",
          "—",
          "—"
        ]
      ]
    },
    {
      "id": "d2-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Find the molar mass",
      "mode": "Independent notebook",
      "prompt": "Show the count × mass for every element.",
      "instruction": "Write the sum and unit for each. Correct one atom-count or unit error.",
      "reveal": "1: 24.31 g/mol. 2: 14.01 + 3(1.01) = 17.04 g/mol. 3: 40.08 + 2(14.01) + 6(16.00) = 164.10 g/mol.",
      "timerSeconds": 960,
      "columns": [
        "#",
        "Formula"
      ],
      "rows": [
        [
          "1",
          "Mg"
        ],
        [
          "2",
          "NH₃"
        ],
        [
          "3",
          "Ca(NO₃)₂"
        ]
      ]
    },
    {
      "id": "day-2-vocabulary",
      "label": "Day 2 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How does a chemical formula determine molar mass?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Sum each element’s number of atoms times its molar mass.",
      "cards": [
        {
          "title": "Molar mass",
          "text": "Grams per mole."
        },
        {
          "title": "Atomic mass",
          "text": "The periodic table mass for an atom."
        },
        {
          "title": "Subscript",
          "text": "Number of atoms or groups in a formula."
        },
        {
          "title": "Formula unit",
          "text": "Simplest ion ratio of an ionic compound."
        }
      ]
    },
    {
      "id": "day-2-homework",
      "label": "Day 2 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 272–274 · The Mole-Mass Relationship and two sample problems. Annotate one factor for g → mol and one for mol → g. Try 2.00 mol C → grams.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-2-exit",
      "label": "Day 2 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "Calculate the molar mass of Al(OH)₃. Show the number of atoms of each element and the sum.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    }
  ]
};
