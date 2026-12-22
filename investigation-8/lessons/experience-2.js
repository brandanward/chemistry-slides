const lesson = {
  "id": "investigation-8-experience-2",
  "unit": "Investigation 8 · Experience 2 · Feb 11 / 16 & Feb 18 / 19",
  "title": "Molar Relationships",
  "slides": [
    {
      "id": "day-3-warm-up",
      "label": "Day 3 · Feb 11 / 16 · Warm-up",
      "kind": "opening",
      "title": "How can we use a balance to determine amount in moles?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook pp. 272–274. What does 2.00 mol C weigh? Which molar-mass factor cancels grams when going from grams to moles?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "24.02 g; 1 mol C / 12.01 g C.",
      "timerSeconds": 480
    },
    {
      "id": "quiz-1",
      "label": "Quiz 1 · Mole concept and molar mass",
      "kind": "prompt",
      "title": "Checkpoint 1 — Mole concept and molar mass",
      "mode": "Independent · notes closed",
      "prompt": "Complete the separate six-point quiz.",
      "instruction": "Calculators and periodic tables allowed. Show factors or equations, calculations, and units. Use 6.02 × 10²³ representative particles/mol. Turn in your paper.",
      "timerSeconds": 600
    },
    {
      "id": "d3-predict",
      "label": "Day 3 · Prediction",
      "kind": "prompt",
      "title": "Equal mass, equal amount?",
      "mode": "Notebook",
      "prompt": "Two samples each weigh 18.02 g: H₂O and NaCl. Which contains more moles?",
      "instruction": "Predict, then observe the tared balance and calculate the two amounts.",
      "timerSeconds": 120
    },
    {
      "id": "d3-demo",
      "label": "Compare equal masses",
      "kind": "table",
      "title": "Use mass and molar mass",
      "mode": "Observe · notebook",
      "prompt": "How many moles of each?",
      "instruction": "Record evidence and revise your prediction.",
      "reveal": "Water = 1.00 mol; salt ≈0.308 mol. Equal masses can contain different amounts in moles.",
      "timerSeconds": 540,
      "columns": [
        "Sample",
        "Mass",
        "Molar mass"
      ],
      "rows": [
        [
          "Water",
          "18.02 g",
          "18.02 g/mol"
        ],
        [
          "Salt",
          "18.02 g",
          "58.44 g/mol"
        ]
      ]
    },
    {
      "id": "d3-bridge",
      "label": "Molar mass bridge",
      "kind": "visual",
      "title": "Grams ↔ moles",
      "mode": "Model and discuss",
      "prompt": "Focus on the link between the mole and mass. Which unit must be in the denominator if the starting unit is grams?",
      "instruction": "Complete the two factors in Build the relationship.",
      "reveal": "Use 1 mol / molar mass in grams to go from grams to moles. Reverse it to go from moles to grams.",
      "image": {
        "src": "assets/s22-mole-mass-roadmap.png",
        "alt": "Roadmap showing particles, moles and mass connected by Avogadro’s number and molar mass."
      }
    },
    {
      "id": "d3-model",
      "label": "Model both directions",
      "kind": "cards",
      "title": "Given → wanted → factor → cancel → answer → check",
      "mode": "Notebook",
      "prompt": "Predict which operation calculates each answer.",
      "instruction": "Cancel the given unit and compare the mass or amount to one mole.",
      "reveal": "2.00 mol H₂O and 29.22 g NaCl.",
      "cards": [
        {
          "title": "36.04 g H₂O → mol",
          "text": "36.04 g × (1 mol / 18.02 g)"
        },
        {
          "title": "0.500 mol NaCl → g",
          "text": "0.500 mol × (58.44 g / 1 mol)"
        }
      ]
    },
    {
      "id": "d3-convert",
      "label": "Interactive · Mass–mole conversion",
      "kind": "quantity",
      "title": "Choose the correct reciprocal factor",
      "mode": "Interactive model",
      "prompt": "Try the two worked examples. Choose the given and wanted units and the correct substance.",
      "instruction": "Predict the calculation and check your factor by revealing the solution.",
      "route": "mass",
      "model": "conversion"
    },
    {
      "id": "d3-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "Check whether the answer makes sense",
      "mode": "Notebook · reading",
      "prompt": "A NaCl sample weighs less than 58.44 g. A student reports 3.0 mol.",
      "instruction": "Underline the quantity that helps check the claim; circle what needs correction.",
      "reveal": "The mass is below one molar mass, so there must be less than 1 mol."
    },
    {
      "id": "d3-guided",
      "label": "Guided · Two conversions",
      "kind": "cards",
      "title": "Which form of the factor cancels?",
      "mode": "Whiteboard → notebook",
      "prompt": "Write and calculate each conversion.",
      "instruction": "Check factor direction with a partner; copy your corrected work.",
      "reveal": "71.0/70.90 ≈1.00 mol; 0.250 × 44.01 ≈11.0 g.",
      "timerSeconds": 720,
      "cards": [
        {
          "title": "71.0 g Cl₂ → mol",
          "text": "Molar mass 70.90 g/mol."
        },
        {
          "title": "0.250 mol CO₂ → g",
          "text": "Molar mass 44.01 g/mol."
        }
      ]
    },
    {
      "id": "d3-board",
      "label": "Whiteboard factor check",
      "kind": "prompt",
      "title": "Choose the factor only",
      "mode": "Whiteboard",
      "prompt": "Convert 5.00 g Mg into moles. Which factor should you write?",
      "instruction": "Show the cancellation without calculating.",
      "reveal": "1 mol Mg / 24.31 g Mg.",
      "timerSeconds": 60
    },
    {
      "id": "d3-activity",
      "label": "Activity 3 · Mass–mole practice",
      "kind": "table",
      "title": "One relationship, two directions",
      "mode": "Independent → partner check",
      "prompt": "Find molar mass for #5–6. Show the given and wanted units, factor, cancellation and answer.",
      "instruction": "Explain the reasonableness of one result compared with one mole.",
      "reveal": "1: 43.83 g; 2: 3.00 mol; 3: 6.08 g; 4: 2.00 mol; 5: 132.49 g ≈132 g; 6: 0.500 mol. #6 weighs half a mole’s mass.",
      "timerSeconds": 1440,
      "columns": [
        "#",
        "Convert"
      ],
      "rows": [
        [
          "1",
          "0.750 mol NaCl → g (58.44 g/mol)"
        ],
        [
          "2",
          "54.06 g H₂O → mol (18.02 g/mol)"
        ],
        [
          "3",
          "0.250 mol Mg → g (24.31 g/mol)"
        ],
        [
          "4",
          "88.02 g CO₂ → mol (44.01 g/mol)"
        ],
        [
          "5",
          "1.25 mol Na₂CO₃ → g"
        ],
        [
          "6",
          "37.05 g Ca(OH)₂ → mol"
        ]
      ]
    },
    {
      "id": "d3-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Mass–mole calculation and correction",
      "mode": "Independent notebook",
      "prompt": "Show the conversion factors and units.",
      "instruction": "Explain why the given unit must cancel.",
      "reveal": "1: 0.998 mol (≈1.00 mol). 2: 66.0 g. 3: 9.01 g × 1 mol/18.02 g = 0.500 mol.",
      "timerSeconds": 960,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "40.00 g Ca → mol"
        ],
        [
          "2",
          "1.50 mol CO₂ → g"
        ],
        [
          "3",
          "Correct 9.01 g H₂O × 18.02 g/mol."
        ]
      ]
    },
    {
      "id": "day-3-vocabulary",
      "label": "Day 3 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How can a balance measure the amount in moles?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Use the measured mass and the substance’s molar mass.",
      "cards": [
        {
          "title": "Mass (g)",
          "text": "Measured using a balance."
        },
        {
          "title": "Amount (mol)",
          "text": "Chemical amount of substance."
        },
        {
          "title": "Molar mass",
          "text": "Grams per mole."
        },
        {
          "title": "Dimensional analysis",
          "text": "Use factors to cancel units."
        }
      ]
    },
    {
      "id": "day-3-homework",
      "label": "Day 3 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 271–272 · Mole roadmap and Converting Between Mass, Moles, and Particles. Trace g → mol → particles. Write both factors for 24.02 g C → atoms.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-3-exit",
      "label": "Day 3 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "You have 11.0 g CO₂ (44.01 g/mol). Set up a conversion to moles and calculate the answer. Is it more or less than one mole?",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "day-4-warm-up",
      "label": "Day 4 · Feb 18 / 19 · Warm-up",
      "kind": "opening",
      "title": "Why is the mole the bridge between mass and number of particles?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook p. 271. Draw the path from grams of carbon to atoms. Which unit must cancel between the two factors?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "g → mol → atoms; the intermediate mol cancels.",
      "timerSeconds": 540
    },
    {
      "id": "d4-predict",
      "label": "Day 4 · Prediction",
      "kind": "prompt",
      "title": "Which 12.01 g sample contains more atoms?",
      "mode": "Notebook",
      "prompt": "Compare 12.01 g C with 12.01 g Mg.",
      "instruction": "Predict before the sample or mass-card demonstration.",
      "timerSeconds": 120
    },
    {
      "id": "d4-demo",
      "label": "Compare equal-mass elements",
      "kind": "table",
      "title": "Molar mass changes the particle count",
      "mode": "Observe · notebook",
      "prompt": "Calculate the moles and estimated atom counts.",
      "instruction": "Record both results and repair your prediction.",
      "reveal": "C ≈1.00 mol or 6.02 × 10²³ atoms; Mg ≈0.494 mol or 2.97 × 10²³ atoms.",
      "timerSeconds": 540,
      "columns": [
        "Sample",
        "Mass",
        "Molar mass"
      ],
      "rows": [
        [
          "C",
          "12.01 g",
          "12.01 g/mol"
        ],
        [
          "Mg",
          "12.01 g",
          "24.31 g/mol"
        ]
      ]
    },
    {
      "id": "d4-roadmap",
      "label": "Build the roadmap",
      "kind": "visual",
      "title": "Grams ↔ moles ↔ particles",
      "mode": "Model and discuss",
      "prompt": "Draw both paths in Build the relationship. Label the arrows using molar mass and Avogadro’s number.",
      "instruction": "A two-step conversion passes through moles; verify that grams and moles cancel as appropriate.",
      "reveal": "The molar-mass factors are substance-specific; the Avogadro factor uses the representative particle.",
      "image": {
        "src": "assets/s22-mole-mass-roadmap.png",
        "alt": "Mole roadmap: mass, mole and representative particles with reciprocal conversion factors."
      }
    },
    {
      "id": "d4-model",
      "label": "Model · Two-step conversions",
      "kind": "cards",
      "title": "Make every intermediate unit cancel",
      "mode": "Notebook",
      "prompt": "Calculate both using scientific notation.",
      "instruction": "Circle the two canceled units and label the endpoint.",
      "reveal": "6.02 × 10²³ H₂O molecules and 22.0 g CO₂.",
      "cards": [
        {
          "title": "18.02 g H₂O → molecules",
          "text": "18.02 g × 1 mol/18.02 g × 6.02 × 10²³ molecules/1 mol"
        },
        {
          "title": "3.01 × 10²³ CO₂ molecules → g",
          "text": "3.01 × 10²³ molecules × 1 mol/(6.02 × 10²³ molecules) × 44.01 g/1 mol"
        }
      ]
    },
    {
      "id": "d4-convert",
      "label": "Interactive · Two-step roadmap",
      "kind": "quantity",
      "title": "Plan the path through moles",
      "mode": "Interactive model",
      "prompt": "Choose grams → particles or particles → grams. Select a substance; predict both factors.",
      "instruction": "Reveal the route, factor chain, and answer after your prediction.",
      "route": "both",
      "model": "conversion"
    },
    {
      "id": "d4-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "The mole connects two relationships",
      "mode": "Notebook · reading",
      "prompt": "A student knows the number of particles in a water sample and wants its mass. Avogadro’s number connects particles and moles; molar mass connects moles and grams.",
      "instruction": "Draw arrows between each pair of quantities. Circle the middle unit.",
      "reveal": "Particles → moles → grams."
    },
    {
      "id": "d4-guided",
      "label": "Guided · Two-step practice",
      "kind": "cards",
      "title": "Write a full pathway",
      "mode": "Whiteboard → notebook",
      "prompt": "Plan each route, then calculate.",
      "instruction": "Explain both cancellations to a partner.",
      "reveal": "2.00 mol Mg → 1.204 × 10²⁴ atoms; 0.500 mol NaCl → 29.22 g.",
      "timerSeconds": 840,
      "cards": [
        {
          "title": "48.62 g Mg → atoms",
          "text": "24.31 g/mol"
        },
        {
          "title": "3.01 × 10²³ NaCl formula units → g",
          "text": "58.44 g/mol"
        }
      ]
    },
    {
      "id": "d4-board",
      "label": "Whiteboard · Error check",
      "kind": "prompt",
      "title": "Fix the route before calculating",
      "mode": "Whiteboard",
      "prompt": "Particles × molar mass (g/mol). What is missing?",
      "instruction": "Write a complete factor path from particles to grams.",
      "reveal": "First multiply by 1 mol/(6.02 × 10²³ particles); then by molar mass in g/mol.",
      "timerSeconds": 60
    },
    {
      "id": "d4-relay",
      "label": "Activity 4 · Mole-roadmap relay",
      "kind": "table",
      "title": "Switch planner and calculator each row",
      "mode": "Partner activity",
      "prompt": "Planner writes the route and factors; calculator evaluates and checks. Both record work.",
      "instruction": "Fix 2.00 g C × 6.02 × 10²³ atoms/mol. Explain why every grams-to-particles path uses moles.",
      "reveal": "1: 1.806 × 10²⁴ molecules; 2: 6.02 × 10²³ atoms; 3: 88.02 g; 4: 1.505 × 10²³ formula units; 5: 9.01 g. Error: insert 1 mol/12.01 g first; ≈1.00 × 10²³ atoms.",
      "timerSeconds": 1440,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "3.00 mol H₂O → molecules"
        ],
        [
          "2",
          "12.01 g C → atoms"
        ],
        [
          "3",
          "1.204 × 10²⁴ CO₂ molecules → g"
        ],
        [
          "4",
          "14.61 g NaCl → formula units"
        ],
        [
          "5",
          "3.01 × 10²³ H₂O molecules → g"
        ]
      ]
    },
    {
      "id": "d4-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Solve and interpret the endpoint",
      "mode": "Independent notebook",
      "prompt": "Write each route before choosing the factors.",
      "instruction": "Correct one pathway; label the particle type.",
      "reveal": "1: 3.01 × 10²³ molecules. 2: 116.88 g ≈117 g. 3: Equal entity counts; Cu is heavier (63.55 g vs 18.02 g).",
      "timerSeconds": 1020,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "22.005 g CO₂ (44.01 g/mol) → molecules"
        ],
        [
          "2",
          "1.204 × 10²⁴ NaCl formula units (58.44 g/mol) → g"
        ],
        [
          "3",
          "Compare 1.00 mol Cu and 1.00 mol H₂O by count and mass."
        ]
      ]
    },
    {
      "id": "day-4-vocabulary",
      "label": "Day 4 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "Why does the path between mass and particles pass through moles?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Molar mass connects g↔mol; Avogadro’s number connects mol↔particles.",
      "cards": [
        {
          "title": "Mole roadmap",
          "text": "Map of relationships among units."
        },
        {
          "title": "Intermediate unit",
          "text": "The unit that cancels between factors."
        },
        {
          "title": "Representative particle",
          "text": "Name the counted chemical entity."
        },
        {
          "title": "Reasonableness check",
          "text": "Compare the answer with a known amount."
        }
      ]
    },
    {
      "id": "day-4-homework",
      "label": "Day 4 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 280–282 · Percent Composition of a Compound / Percent Composition From Chemical Formulas. Write the part/whole × 100% rule; find the percent of an 8 g component in a 20 g sample.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-4-exit",
      "label": "Day 4 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "A sample of 29.22 g NaCl has molar mass 58.44 g/mol. How many formula units does it contain? Show both factors.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "e1-stp",
      "label": "Extension E1 · Gas volume at STP",
      "kind": "visual",
      "title": "One mole of an ideal gas at STP",
      "mode": "Model and discuss",
      "prompt": "At 0°C and 1 atm, the textbook uses approximately 22.4 L/mol for an ideal gas. Why must we specify the conditions?",
      "instruction": "Optional after Day 4, pp. 275–278. Temperature and pressure affect gas volume.",
      "reveal": "The 22.4 L/mol value applies to an ideal gas at this STP.",
      "image": {
        "src": "assets/s23-gas-molar-volume.png",
        "alt": "Basketball player beside a cube illustrating gas molar volume."
      },
      "reference": {
        "label": "Full roadmap · Gas volume at STP",
        "src": "assets/s21-full-roadmap-stp.png",
        "alt": "Full mole roadmap with gas volume at STP as an optional branch."
      }
    },
    {
      "id": "e1-practice",
      "label": "Extension E1 · STP practice",
      "kind": "table",
      "title": "Gas volume and density at STP",
      "mode": "Optional extension",
      "prompt": "Use 22.4 L/mol at 0°C and 1 atm.",
      "instruction": "Trace the gas branch of the roadmap and use density = mass/volume.",
      "reference": {
        "label": "Textbook gas-volume roadmap",
        "src": "assets/s24-mole-volume-roadmap.png",
        "alt": "Mole-to-gas-volume route and reciprocal factors at STP."
      },
      "reveal": "1: 56.0 L; 2: 0.500 mol; 3: 11.2 L; 4: 1.96 g/L. The relationship is for an ideal gas at specified STP.",
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "2.50 mol O₂ → L"
        ],
        [
          "2",
          "11.2 L N₂ → mol"
        ],
        [
          "3",
          "16.00 g O₂ (32.00 g/mol) → L"
        ],
        [
          "4",
          "CO₂ (44.01 g/mol) → density"
        ],
        [
          "5",
          "Explain why 22.4 L/mol cannot be used for a liquid."
        ]
      ]
    },
    {
      "id": "e1-density",
      "label": "Extension E1 · Gas density",
      "kind": "visual",
      "title": "Mass and volume of helium at STP",
      "mode": "Optional extension",
      "image": {
        "src": "assets/s25-helium-mass-volume.png",
        "alt": "Two moles of helium have a mass of 8.0 g and a volume of 44.8 L at STP."
      },
      "prompt": "What is the approximate density of helium at STP? Calculate mass divided by volume.",
      "instruction": "Use 8.0 g / 44.8 L and compare with the molar mass divided by 22.4 L/mol.",
      "reveal": "Approximately 0.18 g/L.",
      "reference": {
        "label": "Textbook density relationships",
        "src": "assets/s25-density-formulas.png",
        "alt": "Density equals mass divided by volume or molar mass divided by molar volume."
      }
    }
  ]
};
