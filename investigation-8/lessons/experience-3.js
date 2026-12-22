const lesson = {
  "id": "investigation-8-experience-3",
  "unit": "Investigation 8 · Experience 3 · Feb 22 / 23",
  "title": "Percent Composition",
  "slides": [
    {
      "id": "day-5-warm-up",
      "label": "Day 5 · Feb 22 / 23 · Warm-up",
      "kind": "opening",
      "title": "How can a chemical formula reveal the percent by mass of each element?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook pp. 280–282. In a 20 g sample, 8 g is one component. What percent is that component?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "8/20 × 100 = 40% by mass. The numerator is the part and the denominator is the whole.",
      "timerSeconds": 480
    },
    {
      "id": "quiz-2",
      "label": "Quiz 2 · Mole conversions",
      "kind": "prompt",
      "title": "Checkpoint 2 — Mole conversions",
      "mode": "Independent · notes closed",
      "prompt": "Complete the separate six-point quiz.",
      "instruction": "Calculators and periodic tables allowed. Show factors or equations, calculations, and units. Use 6.02 × 10²³ representative particles/mol. Turn in your paper.",
      "timerSeconds": 600
    },
    {
      "id": "d5-predict",
      "label": "Day 5 · Prediction",
      "kind": "prompt",
      "title": "Two H atoms and one O atom",
      "mode": "Notebook",
      "prompt": "In H₂O, is most of the mass hydrogen or oxygen?",
      "instruction": "Write a prediction based on the relative masses before seeing the model.",
      "timerSeconds": 120
    },
    {
      "id": "d5-mass-model",
      "label": "Relative mass model",
      "kind": "quantity",
      "title": "Compare atom count and mass",
      "mode": "Interactive model",
      "prompt": "Select H₂O. Predict which element contributes more mass, then reveal the comparison. Observe the teacher’s labeled masses of 1, 1 and 16 units.",
      "instruction": "Record total model mass, oxygen contribution, and percent O. The blocks represent relative mass.",
      "timerSeconds": 540,
      "model": "composition"
    },
    {
      "id": "d5-data",
      "label": "Part and whole",
      "kind": "cards",
      "title": "Percent by mass = part mass / total mass × 100%",
      "mode": "Notebook",
      "prompt": "Find the two mass percentages.",
      "instruction": "Check that the parts total the whole.",
      "reveal": "40% and 60%. The mass proportions of a pure compound stay constant.",
      "cards": [
        {
          "title": "Component A",
          "text": "8.0 g in a 20.0 g sample."
        },
        {
          "title": "Component B",
          "text": "Remaining mass, 12.0 g."
        }
      ]
    },
    {
      "id": "d5-formula",
      "label": "Build the relationship · CO₂",
      "kind": "table",
      "title": "Use the chemical formula to find the mass contributions",
      "mode": "Notebook",
      "prompt": "Calculate percent O from its contribution.",
      "instruction": "Complete the notebook model. Check the combined percentages.",
      "reveal": "32.00/44.01 × 100 ≈72.7% O; 27.3% C.",
      "columns": [
        "Element",
        "Count",
        "Mass contribution (g/mol)"
      ],
      "rows": [
        [
          "C",
          "1",
          "12.01"
        ],
        [
          "O",
          "2",
          "32.00"
        ],
        [
          "Total",
          "",
          "44.01"
        ]
      ]
    },
    {
      "id": "d5-percent-mass",
      "label": "Mass from percent",
      "kind": "prompt",
      "title": "How much oxygen is in 50.0 g CO₂?",
      "mode": "Notebook",
      "prompt": "CO₂ is about 72.7% oxygen by mass. Find the oxygen mass in 50.0 g of CO₂.",
      "instruction": "Convert the percent to a decimal and multiply by the total.",
      "reveal": "0.727 × 50.0 g = 36.4 g oxygen."
    },
    {
      "id": "d5-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "What happens when sample mass doubles?",
      "mode": "Notebook · reading",
      "prompt": "A pure compound contains 3.0 g of X and 7.0 g of Y. Another sample of the same compound is twice as massive.",
      "instruction": "Underline the two masses and predict whether mass percentages change.",
      "reveal": "30% X, 70% Y in both samples. Each contribution scales together."
    },
    {
      "id": "d5-guided",
      "label": "Guided · MgO",
      "kind": "quantity",
      "title": "Find mass percent of each element",
      "mode": "Interactive model",
      "prompt": "Select MgO. Find the compound’s molar mass and both elemental mass percentages.",
      "instruction": "Complete a contribution table on your whiteboard, then compare and copy the corrected setup.",
      "timerSeconds": 780,
      "model": "composition"
    },
    {
      "id": "d5-board",
      "label": "Whiteboard check",
      "kind": "prompt",
      "title": "Atom ratio and mass ratio",
      "mode": "Whiteboard",
      "prompt": "A compound contains three atoms of X and one atom of Y. Does that prove X is 75% by mass?",
      "instruction": "Explain the role of the atomic masses.",
      "reveal": "No. Atom counts and relative masses both determine percent by mass.",
      "timerSeconds": 60
    },
    {
      "id": "d5-activity-data",
      "label": "Activity 5 · Composition challenge",
      "kind": "prompt",
      "title": "Composition from measured mass",
      "mode": "Pairs → independent",
      "prompt": "A 30.0 g pure compound contains only A and B. Its A contribution is 12.0 g. Find both mass percentages.",
      "instruction": "Use the part and total mass. Continue to the formula table on the activity page.",
      "reveal": "A: 40.0%; B: 60.0%."
    },
    {
      "id": "d5-activity-formula",
      "label": "Activity 5 · Contribution table",
      "kind": "table",
      "title": "Compare three compounds",
      "mode": "Pairs → independent",
      "prompt": "Find each total molar mass and elemental percent. Which has the highest percent N? Find grams of N in 125 g of NH₄NO₃.",
      "instruction": "Check that percentages add to approximately 100. Explain why 2/3 × 100 is not the oxygen mass percent of CO₂.",
      "reveal": "NaCl 58.44 g/mol: Na 39.34%, Cl 60.66%. CO₂ 44.01: C 27.29%, O 72.71%. NH₄NO₃ 80.06: N 35.0%, H 5.05%, O 59.96%. Only NH₄NO₃ has N; about 43.7 g N. Atomic masses differ.",
      "timerSeconds": 1380,
      "columns": [
        "Formula",
        "Elements",
        "Mass contributions",
        "Percentages"
      ],
      "rows": [
        [
          "NaCl",
          "Na, Cl",
          "—",
          "—"
        ],
        [
          "CO₂",
          "C, O",
          "—",
          "—"
        ],
        [
          "NH₄NO₃",
          "N, H, O",
          "—",
          "—"
        ]
      ]
    },
    {
      "id": "d5-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Calculate mass percent and mass from percent",
      "mode": "Independent notebook",
      "prompt": "Show the part/whole relationship and units.",
      "instruction": "Work independently and repair one setup before reflecting.",
      "reveal": "1: 40.0%. 2: 16.00/18.02 × 100 = 88.8%. 3: 0.320 × 75.0 = 24.0 g N.",
      "timerSeconds": 960,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "25.0 g compound contains 10.0 g A → % A"
        ],
        [
          "2",
          "H₂O (18.02 g/mol) → % oxygen"
        ],
        [
          "3",
          "75.0 g compound, 32.0% N → grams N"
        ]
      ]
    },
    {
      "id": "day-5-vocabulary",
      "label": "Day 5 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How does a chemical formula reveal mass percent?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Find each contribution and divide by the total molar mass.",
      "cards": [
        {
          "title": "Percent composition",
          "text": "Percent by mass of each element in a compound."
        },
        {
          "title": "Mass percent",
          "text": "Part mass ÷ total mass × 100%."
        },
        {
          "title": "Law of constant composition",
          "text": "A pure compound has fixed mass proportions."
        },
        {
          "title": "Element contribution",
          "text": "Atom count × atomic mass."
        }
      ]
    },
    {
      "id": "day-5-homework",
      "label": "Day 5 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 291–292 · Molarity and Defining Concentration Quantitatively. Draw or describe two equal-volume solutions with different solute amounts. Define 1 M and identify its denominator.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-5-exit",
      "label": "Day 5 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "Calculate percent oxygen by mass in MgO (Mg = 24.31 g/mol; O = 16.00 g/mol). Show the numerator and denominator.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "e2-method",
      "label": "Extension E2 · Empirical and molecular formulas",
      "kind": "cards",
      "title": "Find the simplest whole-number ratio",
      "mode": "Optional · pp. 286–289",
      "prompt": "If a ratio contains 1.5, multiply all entries by 2.",
      "instruction": "Use the relationship for the optional activity after Day 5.",
      "cards": [
        {
          "title": "Empirical formula",
          "text": "Simplest whole-number atom ratio."
        },
        {
          "title": "From mass percent",
          "text": "Assume 100 g, convert masses to mol, divide by smallest amount."
        },
        {
          "title": "Molecular formula",
          "text": "Multiply empirical subscripts by molar mass / empirical-formula mass."
        }
      ]
    },
    {
      "id": "e2-practice",
      "label": "Extension E2 · Formula practice",
      "kind": "table",
      "title": "From mass to formula",
      "mode": "Optional extension",
      "prompt": "Show the mole ratios.",
      "instruction": "Use whole-number scaling where needed.",
      "reveal": "1: CH₂O, HO. 2: CH₂. 3: mole ratio ≈1:2:1 → CH₂O. 4: factor 6 → C₆H₁₂O₆. 5: Different molecules can share empirical formulas.",
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "Reduce C₆H₁₂O₆ and H₂O₂."
        ],
        [
          "2",
          "12.01 g C, 2.02 g H → empirical formula"
        ],
        [
          "3",
          "40.0% C, 6.7% H, 53.3% O → empirical formula"
        ],
        [
          "4",
          "#3 molar mass ≈180.16 g/mol → molecular formula"
        ],
        [
          "5",
          "Why may mass percent fail to uniquely identify a molecule?"
        ]
      ]
    }
  ]
};
