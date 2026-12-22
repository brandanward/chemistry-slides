const lesson = {
  "id": "investigation-8-experience-4",
  "unit": "Investigation 8 · Experience 4 · Feb 25 / 26 · Mar 1 / 2 · Mar 4 / 5",
  "title": "Molarity and Dilution",
  "slides": [
    {
      "id": "day-6-warm-up",
      "label": "Day 6 · Feb 25 / 26 · Warm-up",
      "kind": "opening",
      "title": "How can we describe concentration with a number?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook pp. 291–292. Two solutions have final volume 1 L. One has twice as many moles of solute. Which has greater molarity?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "The solution with twice the solute amount has twice the molarity.",
      "timerSeconds": 540
    },
    {
      "id": "d6-predict",
      "label": "Day 6 · Prediction",
      "kind": "prompt",
      "title": "Does pouring half change concentration?",
      "mode": "Notebook",
      "prompt": "Two equal-volume cups contain different concentrations of the same dye. If you pour half of one into a third cup, does its molarity change?",
      "instruction": "Predict before the demonstration.",
      "timerSeconds": 120
    },
    {
      "id": "d6-pour",
      "label": "Pour/divide demonstration",
      "kind": "quantity",
      "title": "Amount and volume change together",
      "mode": "Interactive model",
      "prompt": "Watch the well-mixed dye solution being split between identical cups. Move the portion slider and compare the ratios.",
      "instruction": "Record how amount and volume change in the poured portion. Compare color at equal depth; color is qualitative.",
      "timerSeconds": 540,
      "model": "portion"
    },
    {
      "id": "d6-inquiry",
      "label": "Activity 6 · Part A",
      "kind": "table",
      "title": "How concentrated?",
      "mode": "Team inquiry",
      "prompt": "Compute all four ratios. Compare A/B, A/D, and B/C. What was held constant? Which concentration is nearly the same?",
      "instruction": "Agree on an equation for molarity; each person records the evidence.",
      "reveal": "A 1.00 M; B 3.00 M; C ≈3.00 M; D 1.00 M. B has more moles than A at fixed volume. D has more moles than A at the same M. B and C have nearly equal M. M = n/V.",
      "timerSeconds": 1500,
      "columns": [
        "Sample",
        "Solute (mol X)",
        "Final solution (L)",
        "mol X/L"
      ],
      "rows": [
        [
          "A",
          "0.10",
          "0.100",
          "—"
        ],
        [
          "B",
          "0.30",
          "0.100",
          "—"
        ],
        [
          "C",
          "0.10",
          "0.0333",
          "—"
        ],
        [
          "D",
          "0.20",
          "0.200",
          "—"
        ]
      ]
    },
    {
      "id": "d6-definition",
      "label": "Build the relationship",
      "kind": "cards",
      "title": "Molarity measures moles per liter of final solution",
      "mode": "Notebook",
      "prompt": "Fill in the formula and units in your notebook. Convert 500 mL to liters.",
      "instruction": "Rearrange M = n/V for n and V.",
      "reveal": "500 mL = 0.500 L; n = MV; V = n/M.",
      "cards": [
        {
          "title": "Solute",
          "text": "Substance dissolved."
        },
        {
          "title": "Solvent",
          "text": "Substance that dissolves it."
        },
        {
          "title": "Solution",
          "text": "Mixture of solute and solvent."
        },
        {
          "title": "Molarity",
          "text": "M = n/V, solute moles per liter of final solution."
        }
      ]
    },
    {
      "id": "d6-model",
      "label": "Interactive · Amount and volume",
      "kind": "quantity",
      "title": "Explore solute per liter",
      "mode": "Interactive model",
      "prompt": "Vary the solute amount and final volume separately. Match the samples from Activity 6 or try 0.50 mol in 250 mL.",
      "instruction": "Predict the concentration before revealing it. Dots illustrate relative solute amount.",
      "model": "molarity"
    },
    {
      "id": "d6-examples",
      "label": "Model · Direct and inverse problems",
      "kind": "cards",
      "title": "Solve using the quantity you need",
      "mode": "Notebook",
      "prompt": "Identify the numerator and denominator units in each.",
      "instruction": "Explain why the final solution volume is required.",
      "cards": [
        {
          "title": "Find M",
          "text": "0.50 mol / 0.250 L = 2.0 M"
        },
        {
          "title": "Find n",
          "text": "0.40 mol/L × 0.500 L = 0.200 mol"
        },
        {
          "title": "Find V",
          "text": "n/M; use liters when n is in mol."
        }
      ]
    },
    {
      "id": "d6-grams",
      "label": "Grams → moles → molarity",
      "kind": "prompt",
      "title": "Use the two relationships in order",
      "mode": "Notebook",
      "prompt": "5.844 g NaCl (58.44 g/mol) is dissolved to a final volume of 200 mL. Find molarity.",
      "instruction": "Convert grams to mol first; convert mL into L before dividing.",
      "reveal": "5.844/58.44 = 0.100 mol; 200 mL = 0.200 L; M = 0.500 mol/L."
    },
    {
      "id": "d6-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "Compare the ratios",
      "mode": "Notebook · reading",
      "prompt": "Flask A contains 0.10 mol in 100 mL. Flask B contains 0.20 mol in 200 mL. A student says B is more concentrated because it holds more solute.",
      "instruction": "Circle the final volumes, underline the claim, compute both ratios and correct the claim.",
      "reveal": "Both are 1.00 M; the amount and volume double together."
    },
    {
      "id": "d6-guided",
      "label": "Guided · M and n",
      "kind": "cards",
      "title": "Convert volume first",
      "mode": "Whiteboard → notebook",
      "prompt": "Write the equation with liters and solve.",
      "instruction": "Check with a partner.",
      "reveal": "0.30/0.150 = 2.0 M; 0.250 × 0.40 = 0.100 mol.",
      "cards": [
        {
          "title": "Find M",
          "text": "0.30 mol in 150 mL final solution."
        },
        {
          "title": "Find mol",
          "text": "250 mL of a 0.40 M solution."
        }
      ]
    },
    {
      "id": "d6-board",
      "label": "Whiteboard check",
      "kind": "prompt",
      "title": "Show the liters in the denominator",
      "mode": "Whiteboard",
      "prompt": "A flask contains 0.50 mol NaCl in 250 mL final solution. Write the equation and then calculate M.",
      "instruction": "Circle the volume unit.",
      "reveal": "0.50 mol/0.250 L = 2.0 M.",
      "timerSeconds": 60
    },
    {
      "id": "d6-activity-b",
      "label": "Activity 6 · Part B",
      "kind": "table",
      "title": "Apply the equation",
      "mode": "Independent → partner check",
      "prompt": "Show each conversion to liters and each equation.",
      "instruction": "Check your partner’s units.",
      "reveal": "4: 1.50 M. 5: 0.100 mol. 6: 0.200 mol/0.400 L = 0.500 M. Final volume includes the solute’s effect on volume.",
      "timerSeconds": 720,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "4",
          "0.45 mol in 300 mL → M"
        ],
        [
          "5",
          "125 mL of 0.80 M solution → mol"
        ],
        [
          "6",
          "11.688 g NaCl (58.44 g/mol) in 400 mL → M"
        ],
        [
          "7",
          "Why use the final solution volume?"
        ]
      ]
    },
    {
      "id": "d6-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Molarity and inverse calculations",
      "mode": "Independent notebook",
      "prompt": "Write the equation, show mL-to-L conversions, and solve.",
      "instruction": "Repair one unit error.",
      "reveal": "1: 0.500 M. 2: 0.060 mol. 3: 0.100 mol/0.500 L = 0.200 M.",
      "timerSeconds": 1200,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "0.75 mol in 1.50 L → M"
        ],
        [
          "2",
          "200 mL of 0.30 M solution → mol"
        ],
        [
          "3",
          "5.844 g NaCl (58.44 g/mol) in 500 mL final solution → M"
        ]
      ]
    },
    {
      "id": "day-6-vocabulary",
      "label": "Day 6 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How do we describe the concentration of a solution with a number?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Compare moles of solute to final solution volume in liters.",
      "cards": [
        {
          "title": "Solute (soluto)",
          "text": "Dissolved substance."
        },
        {
          "title": "Solvent (solvente)",
          "text": "Dissolves the solute."
        },
        {
          "title": "Solution (solución)",
          "text": "Homogeneous mixture."
        },
        {
          "title": "Molarity (molaridad)",
          "text": "Moles of solute per liter of solution."
        }
      ]
    },
    {
      "id": "day-6-homework",
      "label": "Day 6 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Textbook pp. 295–296 · Diluting a Solution and Making a Dilution. Sketch six solute particles before and after adding only water. Label what stays constant and which concentration is lower.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-6-exit",
      "label": "Day 6 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "0.20 mol KCl is dissolved to a final volume of 400 mL. Calculate the molarity. Explain why using 400 in the denominator is incorrect.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "e3-definitions",
      "label": "Extension E3 · Percent solution",
      "kind": "cards",
      "title": "Describe solution composition using percentages",
      "mode": "Optional · pp. 298–299",
      "prompt": "Which denominator belongs in each equation?",
      "instruction": "Complete the extension after Day 6. Molarity uses mol/L.",
      "cards": [
        {
          "title": "Percent by mass",
          "text": "Solute mass / solution mass × 100%."
        },
        {
          "title": "Percent by volume",
          "text": "Solute volume / final solution volume × 100%."
        }
      ]
    },
    {
      "id": "e3-practice",
      "label": "Extension E3 · Percent solution practice",
      "kind": "table",
      "title": "Use the correct numerator and denominator",
      "mode": "Optional extension",
      "prompt": "Show each relationship.",
      "instruction": "Explain what extra information is required to find molarity from mass percent.",
      "reveal": "1: 10.0% m/m. 2: 20.0% v/v. 3: 24.0 g. 4: Need solution volume or density to find liters.",
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "8.0 g sugar in 80.0 g solution → % mass"
        ],
        [
          "2",
          "30.0 mL solute in 150.0 mL solution → % volume"
        ],
        [
          "3",
          "200 g solution is 12.0% salt by mass → g salt"
        ],
        [
          "4",
          "Can you find M of 10% by mass NaCl without final volume or density?"
        ]
      ]
    },
    {
      "id": "day-7-warm-up",
      "label": "Day 7 · Mar 1 / 2 · Warm-up",
      "kind": "opening",
      "title": "How can we make a solution less concentrated without losing solute?",
      "mode": "Notebook · notes open",
      "prompt": "Textbook pp. 295–296. Add only water to a solution: what happens to solute moles, solution volume and molarity?",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "Solute amount stays constant; volume increases; molarity decreases.",
      "timerSeconds": 480
    },
    {
      "id": "quiz-3",
      "label": "Quiz 3 · Composition and molarity",
      "kind": "prompt",
      "title": "Checkpoint 3 — Composition and molarity",
      "mode": "Independent · notes closed",
      "prompt": "Complete the separate six-point quiz.",
      "instruction": "Calculators and periodic tables allowed. Show factors or equations, calculations, and units. Use 6.02 × 10²³ representative particles/mol. Turn in your paper.",
      "timerSeconds": 600
    },
    {
      "id": "d7-predict",
      "label": "Day 7 · Prediction",
      "kind": "prompt",
      "title": "Dilute 40 mL of stock to 80 mL",
      "mode": "Notebook",
      "prompt": "How will its concentration compare with the starting concentration?",
      "instruction": "Predict and explain using the conserved quantity.",
      "timerSeconds": 120
    },
    {
      "id": "d7-demo",
      "label": "Dilution demonstration",
      "kind": "quantity",
      "title": "Same solute in a larger volume",
      "mode": "Interactive model",
      "prompt": "Watch 40 mL of dyed stock diluted to 80 mL. Move final volume to 80 mL and compare with the initial amount.",
      "instruction": "Record initial and final volumes. Explain why the same amount of solute occupies a larger volume. Color is qualitative.",
      "stock": 0.4,
      "aliquot": 40,
      "finalVolume": 80,
      "timerSeconds": 480,
      "model": "dilution"
    },
    {
      "id": "d7-equation",
      "label": "Build the relationship",
      "kind": "cards",
      "title": "Conserve the solute in the measured aliquot",
      "mode": "Notebook",
      "prompt": "Derive the dilution equation. Which quantity is conserved?",
      "instruction": "Use matching volume units on both sides. Use L to calculate actual moles.",
      "reveal": "The solute in the aliquot is conserved when only water is added.",
      "cards": [
        {
          "title": "Before",
          "text": "n₁ = M₁V₁"
        },
        {
          "title": "After",
          "text": "n₂ = M₂V₂"
        },
        {
          "title": "Equal amount",
          "text": "M₁V₁ = M₂V₂"
        }
      ]
    },
    {
      "id": "d7-aliquot",
      "label": "Model · Find stock volume",
      "kind": "prompt",
      "title": "How much stock is needed?",
      "mode": "Notebook",
      "prompt": "Prepare 100.0 mL of 0.500 M solution from 2.00 M stock. Write M₁V₁ = M₂V₂ and solve for V₁.",
      "instruction": "Explain how to reach the target final volume.",
      "reveal": "V₁ = 0.500 × 100.0 / 2.00 = 25.0 mL. Measure stock, then add water until the total volume reaches 100.0 mL; mix."
    },
    {
      "id": "d7-read",
      "label": "Read and mark",
      "kind": "prompt",
      "title": "Repair the preparation procedure",
      "mode": "Notebook · reading",
      "prompt": "A student needs 100 mL of diluted solution and calculates that 20 mL stock is required. The student adds 100 mL water to the aliquot.",
      "instruction": "Circle the target final volume and underline the mistake. Rewrite the procedure.",
      "reveal": "Measure 20 mL stock and add water until the total solution volume is 100 mL."
    },
    {
      "id": "d7-guided",
      "label": "Guided · Two directions",
      "kind": "cards",
      "title": "Solve for V₁ or M₂",
      "mode": "Whiteboard → notebook",
      "prompt": "Fill in M₁, V₁, M₂, V₂ and choose the missing quantity.",
      "instruction": "Check that the stock volume is smaller and the final concentration is lower.",
      "reveal": "V₁ = 20.0 mL; M₂ = 0.200 M.",
      "timerSeconds": 780,
      "cards": [
        {
          "title": "Find V₁",
          "text": "1.50 M stock → 120 mL of 0.250 M"
        },
        {
          "title": "Find M₂",
          "text": "30 mL of 1.00 M stock → 150 mL final"
        }
      ]
    },
    {
      "id": "d7-board",
      "label": "Whiteboard check",
      "kind": "prompt",
      "title": "What fraction of concentration remains?",
      "mode": "Whiteboard",
      "prompt": "If 25 mL stock becomes 100 mL of diluted solution, what fraction of the initial concentration remains?",
      "instruction": "Explain before using the equation.",
      "reveal": "One quarter, because volume quadruples and solute moles are conserved.",
      "timerSeconds": 60
    },
    {
      "id": "d7-lab-plan",
      "label": "Activity 7 · Design a dilution",
      "kind": "prompt",
      "title": "Plan before measuring",
      "mode": "Team activity",
      "prompt": "Use 0.400 M sucrose stock to prepare 80.0 mL of 0.100 M sucrose solution. Find V₁ and calculate solute moles before and after.",
      "instruction": "Record M₁, M₂, V₂ and your calculated V₁ on the activity sheet. Teacher check before measuring. Wear assigned PPE; no tasting.",
      "reveal": "V₁ = 20.0 mL. n₁ = 0.400 × 0.0200 = 0.00800 mol; n₂ = 0.100 × 0.0800 = 0.00800 mol."
    },
    {
      "id": "d7-lab-model",
      "label": "Activity 7 · Prepare or model the dilution",
      "kind": "quantity",
      "title": "Measure, dilute, compare",
      "mode": "Interactive model",
      "prompt": "After the teacher check, measure your stock volume. Transfer to a marked vessel, add water to the final-volume mark, mix and record observed values.",
      "instruction": "Enter measured volumes or planned values for the data-only model. Sketch the same six solute dots before and after. Explain error sources and clean up as directed.",
      "stock": 0.4,
      "aliquot": 20,
      "finalVolume": 80,
      "timerSeconds": 1500,
      "model": "dilution"
    },
    {
      "id": "d7-record",
      "label": "Activity 7 · Record results",
      "kind": "table",
      "title": "Compare planned and observed volumes",
      "mode": "Notebook · evidence",
      "prompt": "Use measured V₁ and V₂ to predict final M. Is it close to 0.100 M?",
      "instruction": "Report a possible source of error. Draw and label the conserved six-dot model.",
      "reveal": "M₂ = 0.400 × measured V₁/measured V₂. Ideally 0.100 M; errors may come from reading the cylinder, transfer or mixing.",
      "columns": [
        "Quantity",
        "Planned",
        "Measured / observed"
      ],
      "rows": [
        [
          "Stock aliquot (mL)",
          "—",
          "—"
        ],
        [
          "Final solution (mL)",
          "—",
          "—"
        ],
        [
          "Color (qualitative)",
          "—",
          "—"
        ]
      ]
    },
    {
      "id": "d7-independent",
      "label": "Independent practice",
      "kind": "table",
      "title": "Dilution calculations and procedure",
      "mode": "Independent notebook",
      "prompt": "Show the four quantities and solve independently.",
      "instruction": "Explain the correct preparation procedure.",
      "reveal": "1: 0.200 M. 2: 10.0 mL. 3: Measure 10 mL stock and bring the total volume to 100 mL.",
      "timerSeconds": 840,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "0.80 M, 50.0 mL → 200.0 mL final: M₂?"
        ],
        [
          "2",
          "2.00 M → 100.0 mL of 0.200 M: V₁?"
        ],
        [
          "3",
          "Why is adding 100 mL water to a 10 mL aliquot incorrect for a 100 mL final solution?"
        ]
      ]
    },
    {
      "id": "day-7-vocabulary",
      "label": "Day 7 · Vocabulary",
      "kind": "cards",
      "title": "Use the language of chemical quantities",
      "mode": "Notebook · turn and talk",
      "prompt": "How can we make a solution less concentrated without losing solute?",
      "instruction": "Explain using two terms to your partner. Record meanings or examples in your notebook.",
      "reveal": "Increase final volume while preserving the moles in the aliquot.",
      "cards": [
        {
          "title": "Stock solution",
          "text": "Starting solution of known concentration."
        },
        {
          "title": "Dilution",
          "text": "Adding solvent to lower concentration."
        },
        {
          "title": "Aliquot",
          "text": "Measured portion of stock."
        },
        {
          "title": "Conservation of solute",
          "text": "Solute moles stay constant when only solvent is added."
        }
      ]
    },
    {
      "id": "day-7-homework",
      "label": "Day 7 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Review pp. 267–269, 271–274, 282 and 292–297. Redo one difficult calculation: given → wanted → factors or equation → answer and units. Write one question for review.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    },
    {
      "id": "day-7-exit",
      "label": "Day 7 · Exit slip",
      "kind": "prompt",
      "title": "Exit ticket",
      "mode": "Independent · notes closed",
      "prompt": "How many mL of 1.00 M stock make 250 mL of 0.200 M solution? Explain how to bring the aliquot to the correct final volume.",
      "instruction": "Close your notebook. Show your reasoning and units on the separate slip; turn it in.",
      "timerSeconds": 600
    },
    {
      "id": "day-8-warm-up",
      "label": "Day 8 · Mar 4 / 5 · Warm-up",
      "kind": "opening",
      "title": "How do we choose the right measurement relationship for a chemical problem?",
      "mode": "Notebook · notes open",
      "prompt": "Open your homework redo. Identify the given and wanted units and what makes the solution reasonable.",
      "instruction": "Open yesterday’s textbook reading or homework. Show your annotation or attempt for a stamp; write a response and be ready to discuss.",
      "reveal": "Check the direction of the factor or the chosen equation and its units.",
      "timerSeconds": 600
    },
    {
      "id": "d8-predict",
      "label": "Day 8 · Prediction",
      "kind": "prompt",
      "title": "What does 0.20 mol tell us?",
      "mode": "Notebook",
      "prompt": "A 0.20 mol sample is in 0.40 L of solution. Can you determine its molarity without knowing the substance? Can you determine its mass?",
      "instruction": "Explain what information is required for each calculation.",
      "timerSeconds": 120
    },
    {
      "id": "d8-cards",
      "label": "Two problem cards",
      "kind": "cards",
      "title": "Choose the relevant quantities",
      "mode": "Notebook",
      "prompt": "Choose a relationship for each card and calculate.",
      "instruction": "Record the extra info that makes each calculation possible.",
      "reveal": "A: 0.50 M. B: 8.80 g CO₂.",
      "timerSeconds": 360,
      "cards": [
        {
          "title": "Card A",
          "text": "0.20 mol solute; final volume 0.40 L."
        },
        {
          "title": "Card B",
          "text": "0.20 mol CO₂; molar mass 44.01 g/mol."
        }
      ]
    },
    {
      "id": "d8-strategy",
      "label": "Activity 8 · Strategy sort",
      "kind": "table",
      "title": "Select a relationship before calculating",
      "mode": "Partner retrieval",
      "prompt": "Match each problem to a strategy. Write full setups for your two weakest skills; for #7 use 2.0 M stock and 100 mL final solution.",
      "instruction": "Compare with a partner and write a precise review question.",
      "reveal": "1: mol→g, 34.08 g; 2: weighted sum, 174.26 g/mol; 3: 1.505 × 10²³ atoms; 4: particles→mol→g, 22.005 g; 5: 72.7%; 6: 0.500 M; 7: dilution, 25 mL.",
      "timerSeconds": 900,
      "columns": [
        "#",
        "Problem"
      ],
      "rows": [
        [
          "1",
          "Mass of 2.00 mol NH₃"
        ],
        [
          "2",
          "Molar mass of K₂SO₄"
        ],
        [
          "3",
          "Particles in 0.25 mol Cu"
        ],
        [
          "4",
          "Grams in 3.01 × 10²³ CO₂ molecules"
        ],
        [
          "5",
          "Percent mass O in CO₂"
        ],
        [
          "6",
          "M of 0.30 mol in 600 mL"
        ],
        [
          "7",
          "Stock volume for 0.5 M dilution"
        ]
      ]
    },
    {
      "id": "d8-relationships",
      "label": "Review · Build the strategy map",
      "kind": "cards",
      "title": "Choose the equation from the wanted unit",
      "mode": "Whiteboard → notebook",
      "prompt": "Fill in the five relationships and label units in Build the relationship.",
      "instruction": "Read the notebook brief and underline clues for molar mass and dilution.",
      "cards": [
        {
          "title": "Moles / grams",
          "text": "Molar mass; g ↔ mol."
        },
        {
          "title": "Representative particles",
          "text": "6.02 × 10²³ particles/mol; through mol when needed."
        },
        {
          "title": "Mass percent",
          "text": "Element contribution/total molar mass × 100%."
        },
        {
          "title": "Molarity and dilution",
          "text": "M = n/V (liters); M₁V₁ = M₂V₂."
        }
      ]
    },
    {
      "id": "d8-guided",
      "label": "Guided · Choose the calculation",
      "kind": "cards",
      "title": "Explain the first step",
      "mode": "Whiteboard → notebook",
      "prompt": "Choose the route or equation before calculating.",
      "instruction": "Partner-check the setup; erase your board.",
      "reveal": "116.88 g NaCl; 72.7% O; 0.125 mol; V₁ = M₂V₂/M₁.",
      "cards": [
        {
          "title": "Mass of 2.00 mol NaCl",
          "text": "Find or use molar mass."
        },
        {
          "title": "Percent O in CO₂",
          "text": "Use elemental mass contribution."
        },
        {
          "title": "Moles in 250 mL of 0.50 M",
          "text": "Convert volume to liters."
        },
        {
          "title": "Stock volume for dilution",
          "text": "Use final and stock concentrations and the final volume."
        }
      ],
      "timerSeconds": 300
    },
    {
      "id": "d8-independent",
      "label": "Independent review",
      "kind": "table",
      "title": "Check your chosen relationship",
      "mode": "Independent notebook",
      "prompt": "Show the route, factors, and units.",
      "instruction": "Ask for help with a specific step before the assessment.",
      "reveal": "1: 50.0 g. 2: 3.01 × 10²³ atoms. 3: initially 0.500 M; finally 0.250 M.",
      "timerSeconds": 600,
      "columns": [
        "#",
        "Task"
      ],
      "rows": [
        [
          "1",
          "0.500 mol CaCO₃ (100.09 g/mol) → g"
        ],
        [
          "2",
          "6.005 g C (12.01 g/mol) → atoms"
        ],
        [
          "3",
          "0.125 mol in 250 mL → M; then dilute to 500 mL."
        ]
      ]
    },
    {
      "id": "d8-directions",
      "label": "Assessment · Directions",
      "kind": "prompt",
      "title": "Investigation 8 Unit Assessment",
      "mode": "Independent · notes closed",
      "prompt": "Close notebooks. Collect your assessment paper (two pages).",
      "instruction": "Calculator and periodic table allowed. Show factors or equations, calculations and units; name representative particles. Round reasonably.",
      "timerSeconds": 300
    },
    {
      "id": "d8-assessment",
      "label": "Unit assessment · 24 points",
      "kind": "prompt",
      "title": "Investigation 8 Unit Assessment",
      "mode": "Independent · notes closed",
      "prompt": "Complete the separately printed assessment.",
      "instruction": "Use 6.02 × 10²³ representative particles/mol. Show your work and units; check your answers and turn in your paper.",
      "timerSeconds": 2820
    },
    {
      "id": "d8-reflection",
      "label": "Day 8 · Reflection",
      "kind": "prompt",
      "title": "Reflect on your progress",
      "mode": "Separate slip · ungraded",
      "prompt": "Identify one calculation you can now do independently and one step you still need to practice.",
      "instruction": "Be specific about the skill and step. Turn in the reflection.",
      "timerSeconds": 600
    },
    {
      "id": "day-8-homework",
      "label": "Day 8 · Reflection and textbook homework",
      "kind": "prompt",
      "title": "Summarize and prepare for next class",
      "mode": "Notebook · homework",
      "prompt": "Preview Investigation 9 · chemical equations. Write what the subscripts in H₂O tell you and explain why changing them changes the substance. If available, preview the opening of Investigation 9.",
      "instruction": "First answer today’s essential question in one sentence using a vocabulary word. Save your reading annotation or response for the next class stamp."
    }
  ]
};
