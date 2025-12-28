
import { Question } from '../../types';

export const metalsQuestions: Question[] = [
  // ==========================================
  // 3.1 Occurrence and Extraction of Metals
  // ==========================================
  {
    id: 501,
    question: "Which of the following carbonates would give the metal when heated with carbon?",
    statements: ["(1) MgCO<sub>3</sub>", "(2) PbCO<sub>3</sub>", "(3) K<sub>2</sub>CO<sub>3</sub>", "(4) CuCO<sub>3</sub>"],
    options: ["(2) only", "(1) and (3) only", "(2) and (4) only", "(1), (2) and (4) only"],
    correctIndex: 2,
    explanation: "Potassium and Magnesium are high in the reactivity series; their carbonates are stable or decompose to oxides that cannot be reduced by carbon. Lead and Copper are lower in the series; their carbonates decompose to oxides which can then be reduced by carbon to the metal.",
    source: "HKCEE 1985 Paper 2 Q51",
    topic: "Occurrence and Extraction of Metals",
    isChallenge: true,
    hint: "Carbon can only reduce oxides of metals that are lower than it in the reactivity series."
  },
  {
    id: 502,
    question: "Which of the following metal oxides, when heated on a charcoal block, can be reduced to the corresponding metals?",
    statements: ["(1) CuO", "(2) PbO", "(3) MgO"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 0,
    explanation: "Carbon can reduce oxides of metals below it in the reactivity series (like Cu and Pb). Magnesium is above carbon, so MgO cannot be reduced by carbon.",
    source: "HKCEE 1989 Paper 2 Q36",
    topic: "Occurrence and Extraction of Metals",
    hint: "Recall the position of Carbon in the reactivity series relative to Mg, Pb and Cu."
  },
  {
    id: 503,
    question: "Which of the following metals can be obtained by reducing their oxides with carbon?",
    statements: ["(1) iron", "(2) calcium", "(3) lead"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "Calcium is very reactive (top of series) and its oxide cannot be reduced by carbon. Iron and Lead are moderately reactive and their oxides can be reduced by carbon.",
    source: "HKCEE 1992 Paper 2 Q34",
    topic: "Occurrence and Extraction of Metals",
    hint: "Very reactive metals (Group I & II) hold onto oxygen too strongly for Carbon to remove it."
  },
  {
    id: 504,
    question: "Which of the following methods can be used to extract lead from lead(II) oxide?",
    options: ["heating lead(II) oxide in the absence of air", "heating lead(II) oxide in the presence of air", "heating lead(II) oxide with copper at high temperature", "heating lead(II) oxide with carbon at high temperature"],
    correctIndex: 3,
    explanation: "Lead(II) oxide can be reduced by heating with carbon. Copper is less reactive than lead and cannot displace it.",
    source: "HKCEE 1995 Paper 2 Q5",
    topic: "Occurrence and Extraction of Metals",
    hint: "Extraction requires a reducing agent stronger than the metal itself. Is Copper stronger than Lead?"
  },
  {
    id: 505,
    question: "Which of the following metal oxides can be reduced to the metal when heated with carbon?",
    statements: ["(1) aluminium oxide", "(2) lead(II) oxide", "(3) iron(III) oxide"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Aluminium is more reactive than carbon; its oxide cannot be reduced by carbon. Lead and Iron oxides can be reduced by carbon.",
    source: "HKCEE 1997 Paper 2 Q32",
    topic: "Occurrence and Extraction of Metals",
    hint: "Aluminium is extracted by electrolysis because it is very reactive."
  },
  {
    id: 506,
    question: "A certain amount of silver oxide is heated in a test tube. Which of the following graphs best represents the change in mass of the contents of the test tube against time?",
    options: ["A", "B", "C", "D"],
    correctIndex: 2,
    explanation: "Silver oxide decomposes on heating to silver and oxygen gas (2Ag<sub>2</sub>O → 4Ag + O<sub>2</sub>). The escape of oxygen causes a decrease in mass until the reaction is complete, after which the mass remains constant.",
    source: "HKCEE 1995 Paper 2 Q27",
    topic: "Occurrence and Extraction of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q6.jpg",
    hint: "Silver oxide decomposes to release a gas. What happens to the total mass of the solid?"
  },
  {
    id: 507,
    question: "Aluminium is used to make window frames because",
    statements: ["(1) it is strong.", "(2) it can resist corrosion.", "(3) it is the most abundant metallic element in the earth crust."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 0,
    explanation: "Aluminium is used because it is strong (low density but good strength-to-weight ratio) and resists corrosion due to its oxide layer. While abundance in the crust is true, it is not the direct reason for this specific application (suitability depends on properties).",
    source: "HKCEE 1997 Paper 2 Q41",
    topic: "Occurrence and Extraction of Metals",
    hint: "Consider the properties required for a window frame (durability, structural integrity) versus just availability."
  },
  {
    id: 508,
    question: "Which of the following metal oxides CANNOT be reduced by heating with carbon?",
    statements: ["(1) magnesium oxide", "(2) lead(II) oxide", "(3) iron(III) oxide"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "Magnesium is higher than Carbon in the reactivity series, so magnesium oxide cannot be reduced by carbon.",
    source: "HKCEE 1999 Paper 2 Q31",
    topic: "Occurrence and Extraction of Metals",
    hint: "Check the reactivity series. Metals above Carbon (like Mg, Al) require electrolysis."
  },
  {
    id: 509,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Aluminium was used earlier than iron in the history of mankind.", "Aluminium is more abundant than iron in the earth crust."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Iron was used earlier (Iron Age) than Aluminium (discovered in the 19th century). Aluminium is more abundant, but harder to extract due to its high reactivity.",
    source: "HKCEE 2000 Paper 2 Q50",
    topic: "Occurrence and Extraction of Metals",
    questionType: 'assertion-reason',
    hint: "Aluminium is very reactive and hard to extract, so it was discovered very late."
  },
  {
    id: 510,
    question: "Which of the following statements correctly describe(s) the advantage(s) of using aluminium over iron to make soft drink cans?",
    statements: ["(1) Aluminium is stronger than iron.", "(2) Aluminium is less dense than iron.", "(3) Aluminium is more corrosion-resistant than iron."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Aluminium is lighter (less dense) and more corrosion resistant than iron. Iron is generally stronger but heavier and rusts easily.",
    source: "HKCEE 2001 Paper 2 Q36",
    topic: "Occurrence and Extraction of Metals",
    hint: "Think about why cans are light and don't rust easily."
  },
  {
    id: 511,
    question: "In which of the following experiments would a metal be produced?",
    statements: ["(1) heating silver oxide", "(2) heating iron(III) oxide", "(3) heating a mixture of lead(II) oxide and carbon powder"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "Silver oxide decomposes on heating to Ag. Iron(III) oxide needs a reducing agent (C or CO) to form Fe; heating alone is insufficient. PbO + C → Pb + CO.",
    source: "HKCEE 2001 Paper 2 Q38 modified",
    topic: "Occurrence and Extraction of Metals",
    hint: "Silver is very unreactive, so its oxide decomposes easily. Iron oxide is stable."
  },
  {
    id: 512,
    question: "Which of the following objects is least likely to contain titanium?",
    options: ["missile", "water tap", "bicycle frame", "artificial hip joint"],
    correctIndex: 1,
    explanation: "Titanium is light, strong, and biocompatible. It is used in missiles, bikes, and joints. Water taps are usually made of brass or steel (cheaper/heavier materials).",
    source: "HKCEE 2002 Paper 2 Q27",
    topic: "Occurrence and Extraction of Metals",
    hint: "Titanium is expensive and used where high strength-to-weight ratio or biocompatibility is needed."
  },
  {
    id: 513,
    question: "Which of the following methods can be used to obtain aluminium from aluminium oxide?",
    options: ["reducing the oxide with carbon", "heating the oxide strongly", "electrolysis of the molten oxide", "heating the oxide with iron powder"],
    correctIndex: 2,
    explanation: "Aluminium is very reactive. It is extracted by electrolysis of molten aluminium oxide (dissolved in cryolite).",
    source: "HKCEE 2003 Paper 2 Q5",
    topic: "Occurrence and Extraction of Metals",
    hint: "Aluminium is near the top of the reactivity series. Carbon is not strong enough."
  },
  {
    id: 514,
    question: "Iron pyrite (FeS<sub>2</sub>) looks like gold and its common name is ‘fool’s gold’. Which of the following methods can be used to distinguish iron pyrite from gold?",
    statements: ["(1) comparing their densities", "(2) comparing their electrical conductivity", "(3) comparing the effect of heat on them"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Gold is much denser than pyrite. Metals conduct better than ionic/sulfide minerals. Heating pyrite produces SO<sub>2</sub> (smell) and oxide; gold is unaffected.",
    source: "HKCEE 2003 Paper 2 Q42",
    topic: "Occurrence and Extraction of Metals",
    isChallenge: true,
    hint: "Think about physical properties of metals vs minerals, and the chemical stability of Gold."
  },
  {
    id: 515,
    question: "Magnesium can be obtained from magnesium oxide by",
    options: ["electrolysis of the molten oxide.", "heating the oxide strongly.", "heating the oxide with carbon.", "heating the oxide with zinc powder."],
    correctIndex: 0,
    explanation: "Magnesium is high in the reactivity series (above Carbon). Extraction requires electrolysis.",
    source: "HKCEE 2004 Paper 2 Q16",
    topic: "Occurrence and Extraction of Metals",
    hint: "Magnesium is a Group II metal, very reactive."
  },
  {
    id: 516,
    question: "Which of the following methods can be used to distinguish between CuO(s) and Ag<sub>2</sub>O(s)?",
    statements: ["(1) heating each of them strongly", "(2) heating each of them with carbon strongly", "(3) heating each of them with dilute sulphuric acid"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "(1) Ag<sub>2</sub>O decomposes to Ag and O<sub>2</sub>; CuO is stable. (2) Both reduce to metal (reddish Cu vs silvery Ag). (3) CuO + H<sub>2</sub>SO<sub>4</sub> → Blue solution. Ag<sub>2</sub>O forms insoluble Ag<sub>2</sub>SO<sub>4</sub> (white precipitate).",
    source: "HKCEE 2011 Paper 2 Q27",
    topic: "Occurrence and Extraction of Metals",
    hint: "Silver oxide is thermally unstable. Copper salts are usually coloured."
  },
  {
    id: 517,
    question: "Which of the following methods can be used to obtain magnesium from magnesium compounds?",
    options: ["electrolysis of a molten magnesium compound", "electrolysis of an aqueous solution of a magnesium compound", "heating magnesium oxide with carbon", "heating magnesium oxide strongly"],
    correctIndex: 0,
    explanation: "Electrolysis of aqueous solution produces Hydrogen (preferential discharge). Must use molten salt.",
    source: "HKDSE 2013 Paper 1A Q5",
    topic: "Occurrence and Extraction of Metals",
    hint: "Water contains H<sup>+</sup> ions which are easier to discharge than Magnesium ions."
  },
  {
    id: 518,
    question: "As shown in the diagram below, the glowing splint relights when solid <b>Z</b> is heated. Which of the following chemicals may <b>Z</b> be?",
    options: ["HgO", "Al<sub>2</sub>O<sub>3</sub>", "CaCO<sub>3</sub>", "MgCO<sub>3</sub>"],
    correctIndex: 0,
    explanation: "Relighting splint indicates Oxygen. HgO decomposes on heating to Hg and O<sub>2</sub>. Others do not evolve O<sub>2</sub> easily.",
    source: "HKDSE 2014 Paper 1A Q14",
    topic: "Occurrence and Extraction of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q18.jpg",
    hint: "Glowing splint relights implies Oxygen gas. Which oxide is unstable enough to decompose?"
  },
  {
    id: 519,
    question: "Which of the following processes would NOT give oxygen?",
    options: ["heating mercury(II) oxide strongly", "electrolysis of water", "fractional distillation of liquefied air", "passing steam over heated magnesium"],
    correctIndex: 3,
    explanation: "Mg + H<sub>2</sub>O(g) → MgO + H<sub>2</sub>. This gives Hydrogen, not Oxygen.",
    source: "HKDSE 2015 Paper 1A Q2 modified",
    topic: "Occurrence and Extraction of Metals",
    hint: "Metals react with water/steam to release Hydrogen."
  },
  {
    id: 520,
    question: "Which of the following processes would NOT produce metal?",
    options: ["heating zinc oxide", "heating copper(II) oxide with carbon", "electrolysis of molten lithium chloride", "heating iron(III) oxide with carbon monoxide"],
    correctIndex: 0,
    explanation: "Zinc oxide is stable to heat alone (yellow when hot, white when cold). Reduction requires Carbon.",
    source: "HKDSE 2017 Paper 1A Q9",
    topic: "Occurrence and Extraction of Metals",
    hint: "Zinc is quite reactive. Its oxide is stable to heat alone."
  },
  {
    id: 521,
    question: "A certain mass of a sample of Ag<sub>2</sub>O(s) is strongly heated in a test tube. Which graph shows the relationship of mass vs time?",
    options: ["A", "B", "C", "D"],
    correctIndex: 3,
    explanation: "Mass decreases as O<sub>2</sub> escapes, then levels off when decomposition is complete. Graph D shows exponential decay to a plateau.",
    source: "HKDSE 2018 Paper 1A Q3",
    topic: "Occurrence and Extraction of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q21.jpg",
    hint: "Gas escapes, so mass decreases until the reaction stops."
  },
  {
    id: 522,
    question: "Which of the following metal oxides can be reduced to a metal when heated with carbon using a Bunsen burner?",
    statements: ["(1) lead(II) oxide", "(2) magnesium oxide", "(3) copper(II) oxide"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "Mg is too reactive. Pb and Cu are less reactive than C and can be reduced.",
    source: "HKDSE 2019 Paper 1A Q17",
    topic: "Occurrence and Extraction of Metals",
    isChallenge: true,
    hint: "Carbon is between Al and Zn in the reactivity series."
  },
  {
    id: 523,
    question: "Based on the physical properties provided in the table, which of the following substances is most suitable for the construction of an aircraft body?",
    statements: [
      "<table class='question-table'><tr><th>Substance</th><th>Hardness (Relative)</th><th>Price (Relative)</th><th>Density (g cm<sup>-3</sup>)</th></tr><tr><td>P</td><td>4</td><td>4</td><td>7.9</td></tr><tr><td>Q</td><td>3</td><td>1</td><td>8.9</td></tr><tr><td>R</td><td>2</td><td>3</td><td>4.5</td></tr><tr><td>S</td><td>1</td><td>2</td><td>2.7</td></tr></table>"
    ],
    options: ["P", "Q", "R", "S"],
    correctIndex: 3,
    explanation: "Aircraft bodies require materials that are light (low density) yet durable (high hardness). Substance S has the lowest density (2.7 g cm⁻³) and the highest hardness ranking (1), making it the optimal choice.",
    source: "HKDSE 2020 Paper 1A Q7",
    topic: "Occurrence and Extraction of Metals",
    hint: "Aircraft bodies need to be light and strong."
  },

  // ==========================================
  // 3.2 Reactivity of Metals
  // ==========================================
  {
    id: 524,
    question: "Which of the following metals will NOT displace copper ions from aqueous copper(II) sulphate?",
    options: ["silver", "iron", "zinc", "aluminium"],
    correctIndex: 0,
    explanation: "Silver is less reactive than copper. It cannot displace Cu from solution.",
    source: "HKCEE 1986 Paper 2 Q49",
    topic: "Reactivity of Metals",
    isChallenge: true,
    hint: "A metal can only displace another metal if it is higher in the reactivity series."
  },
  {
    id: 525,
    question: "A metal <b>X</b> displaces copper from copper(II) sulphate solution but does not displace zinc from zinc sulphate solution. Which of the following represents an increasing order of the reactivity of the three metals?",
    options: ["Cu < X < Zn", "X < Cu < Zn", "Zn < X < Cu", "Zn < Cu < X"],
    correctIndex: 0,
    explanation: "Displaces Cu → X > Cu. Does not displace Zn → X < Zn. Order: Cu < X < Zn.",
    source: "HKCEE 1988 Paper 2 Q12 modified",
    topic: "Reactivity of Metals",
    hint: "If X displaces Cu, X is stronger than Cu."
  },
  {
    id: 526,
    question: "Metal <b>Y</b> displaces metal <b>X</b> from a solution of the nitrate of <b>X</b>. The oxides of <b>X</b> and <b>Y</b> can be reduced by hydrogen, but the oxide of <b>Z</b> cannot. What is the order of reactivity of these metals?",
    options: ["Z > Y > X", "X > Y > Z", "Z > X > Y", "X > Z > Y"],
    correctIndex: 0,
    explanation: "Z oxide not reduced → Z very reactive. Y displaces X → Y > X. Order: Z > Y > X.",
    source: "HKCEE 1991 Paper 2 Q8",
    topic: "Reactivity of Metals",
    hint: "Hydrogen can only reduce oxides of metals below it. If Z is not reduced, Z is very reactive."
  },
  {
    id: 527,
    question: "In the experiment shown in the diagram, a gas is evolved and burns at the jet. Metal <b>X</b> is probably",
    options: ["zinc.", "aluminium.", "magnesium.", "copper."],
    correctIndex: 2,
    explanation: "Reaction with water/steam producing Hydrogen. Mg reacts with steam vigorously.",
    source: "HKCEE 1992 Paper 2 Q31",
    topic: "Reactivity of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q27.jpg",
    hint: "The metal is reacting with water/steam. Copper does not react."
  },
  {
    id: 528,
    question: "Metal X reacts with dilute hydrochloric acid. Metals Y and Z do not. The oxide of Y decomposes on heating, but the oxide of Z does not. What is the order of reactivity of these metals?",
    options: ["X < Y < Z", "Y < Z < X", "X < Z < Y", "Z < Y < X"],
    correctIndex: 1,
    explanation: "X reacts → X most reactive. Y oxide decomposes → Y least reactive (noble like Ag/Hg). Z in middle. Order: Y < Z < X.",
    source: "HKCEE 1995 Paper 2 Q18",
    topic: "Reactivity of Metals",
    hint: "Reaction with acid implies high reactivity. Thermal decomposition of oxide implies low reactivity."
  },
  {
    id: 529,
    question: "The carbonates of three metals W, X and Y are heated strongly. The carbonate of W gives a metal, a gas and oxygen. The carbonate of X remains unchanged. The carbonate of Y gives an oxide and a gas. What is the descending order of reactivity of the metals?",
    options: ["W > X > Y", "W > Y > X", "X > Y > W", "Y > W > X"],
    correctIndex: 2,
    explanation: "Stability of carbonates: Stable (X, Reactive) > Decomp to Oxide (Y) > Decomp to Metal (W, Unreactive). Order: X > Y > W.",
    source: "HKCEE 1993 Paper 2 Q14",
    topic: "Reactivity of Metals",
    isChallenge: true,
    hint: "More reactive metals form more stable carbonates."
  },
  {
    id: 530,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "The reaction of sodium with water produces hydrogen.",
      "The reaction of sodium with water is exothermic."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 1,
    explanation: "Sodium reacts with water to form sodium hydroxide and hydrogen gas. The reaction is exothermic. However, the exothermic nature does not explain the formation of hydrogen; the reactivity of sodium does.",
    source: "HKCEE 1997 Paper 2 Q47",
    topic: "Reactivity of Metals",
    questionType: 'assertion-reason',
    hint: "Does being exothermic cause the production of a specific gas type?"
  },
  {
    id: 531,
    question: "In each of the four solutions shown below, a strip of zinc is added. Which of the following combinations is correct?",
    options: ["(1) no change", "(2) brown coating on zinc", "(3) no change", "(4) grey coating on zinc"],
    correctIndex: 2,
    explanation: "Tube (3) is MgSO<sub>4</sub>. Zinc is less reactive than Mg, so no displacement reaction occurs.",
    source: "HKCEE 1998 Paper 2 Q19",
    topic: "Reactivity of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q31.jpg",
    hint: "Check if Zinc is more reactive than the metal in the salt solution."
  },
  {
    id: 532,
    question: "Consider the following experiment. During the experiment, a gas is liberated. The gas burns at the end of the delivery tube. X is probably",
    options: ["copper.", "lead.", "silver.", "zinc."],
    correctIndex: 3,
    explanation: "Reaction with steam to produce flammable gas (H<sub>2</sub>). Zn reacts with steam. Cu, Ag, Pb do not react.",
    source: "HKCEE 1998 Paper 2 Q11",
    topic: "Reactivity of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q32.jpg",
    hint: "The gas is hydrogen. Which metal reacts with steam?"
  },
  {
    id: 533,
    question: "Which of the following processes would NOT produce hydrogen gas?",
    options: ["adding calcium to water", "adding magnesium to dilute hydrochloric acid", "adding copper to dilute nitric acid", "passing steam over red hot iron"],
    correctIndex: 2,
    explanation: "Copper + Dilute Nitric Acid gives NO gas, not Hydrogen.",
    source: "HKCEE 1999 Paper 2 Q18",
    topic: "Reactivity of Metals",
    hint: "Nitric acid is an oxidizing agent and usually produces nitrogen oxides."
  },
  {
    id: 534,
    question: "In an experiment, a piece of calcium metal was added to a beaker of water. Which of the following statements concerning the experiment is/are correct?",
    statements: ["(1) The calcium metal sank to the bottom of the beaker.", "(2) The calcium metal burnt with a brick red flame.", "(3) At the end of the experiment, an alkaline solution was formed in the beaker."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "(1) Ca is denser than water. (3) Ca(OH)<sub>2</sub> is alkaline. It does not burn with a flame in cold water.",
    source: "HKCEE 2000 Paper 2 Q33",
    topic: "Reactivity of Metals",
    hint: "Calcium reacts gently with cold water compared to Sodium."
  },
  {
    id: 535,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Lithium is the most reactive element in Group I of the Periodic Table.",
      "Among the Group I elements, lithium loses electrons most readily."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 3,
    explanation: "Lithium is the LEAST reactive Group I metal. Reactivity increases down the group.",
    source: "HKCEE 2001 Paper 2 Q49",
    topic: "Reactivity of Metals",
    questionType: 'assertion-reason',
    hint: "Reactivity of Group I metals increases down the group."
  },
  {
    id: 536,
    question: "When a piece of copper is dropped into an aqueous solution of compound X, the copper gradually dissolves. X is probably",
    options: ["magnesium chloride.", "lead(II) nitrate.", "silver nitrate.", "ammonium chloride."],
    correctIndex: 2,
    explanation: "Copper displaces Silver (Ag) from Silver Nitrate. Cu + 2AgNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2Ag.",
    source: "HKCEE 2002 Paper 2 Q26",
    topic: "Reactivity of Metals",
    hint: "Copper can only displace metals lower than it (like Silver, Gold)."
  },
  {
    id: 537,
    question: "When a small piece of calcium metal is put into a trough of water, a reaction occurs. Which of the following statements concerning this reaction are INCORRECT?",
    statements: ["(1) It is an endothermic (heat-absorbing) reaction.", "(2) A slight explosion occurs.", "(3) The calcium metal burns spontaneously in water."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Reaction is exothermic. No explosion. Does not burn spontaneously.",
    source: "HKCEE 2003 Paper 2 Q3 modified",
    topic: "Reactivity of Metals",
    hint: "Metal + Water reactions are exothermic. Calcium is reactive but not explosive like Potassium."
  },
  {
    id: 538,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Lead can displace iron from iron(II) nitrate solution.",
      "Lead occupies a higher position in the metal reactivity series than iron."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 3,
    explanation: "Lead is LESS reactive than Iron. It cannot displace Iron.",
    source: "HKCEE 2004 Paper 2 Q48 modified",
    topic: "Reactivity of Metals",
    questionType: 'assertion-reason',
    hint: "Check the position of Lead (Pb) and Iron (Fe) in the reactivity series."
  },
  {
    id: 539,
    question: "Which of the following substances is most stable in moist air?",
    options: ["Ca", "Fe", "SiO<sub>2</sub>", "SO<sub>2</sub>"],
    correctIndex: 2,
    explanation: "SiO<sub>2</sub> (Sand/Quartz) is very stable. Ca/Fe corrode. SO<sub>2</sub> dissolves/reacts.",
    source: "HKCEE 2005 Paper 2 Q20",
    topic: "Reactivity of Metals",
    isChallenge: true,
    hint: "Sand is very stable."
  },
  {
    id: 540,
    question: "X and Y are two different metals. Which of the following shows that Y is more reactive than X?",
    options: ["X forms an ion with a charge of +2 while Y forms an ion with a charge of +1.", "X reacts with dilute hydrochloric acid but Y does not.", "X can displace Y from an aqueous solution of a salt of Y.", "The oxide of X undergoes decomposition upon strong heating but the oxide of Y does not."],
    correctIndex: 3,
    explanation: "More reactive metals form more stable oxides. If X oxide decomposes but Y oxide does not, Y is more reactive.",
    source: "HKCEE 2006 Paper 2 Q13",
    topic: "Reactivity of Metals",
    hint: "Stable oxides come from reactive metals."
  },
  {
    id: 541,
    question: "X, Y and Z are metals. The table below shows the observations when each of them is put into copper(II) sulphate solution:<br/><br/><table class='question-table'><tr><th>Metal</th><th>Observation</th></tr><tr><td>X</td><td>no observable change</td></tr><tr><td>Y</td><td>brown solid formed and colourless gas evolved</td></tr><tr><td>Z</td><td>brown solid formed</td></tr></table><br/>Which of the following arrangements correctly represents the ascending order of reactivity of the metals?",
    options: ["X < Z < Y", "Y < Z < X", "Z < X < Y", "X < Y < Z"],
    correctIndex: 0,
    explanation: "X no reaction (Least). Z displaces Cu (More). Y displaces Cu AND reacts with water (Most). Order X < Z < Y.",
    source: "HKCEE 2007 Paper 2 Q7",
    topic: "Reactivity of Metals",
    hint: "Y not only displaces Copper but also reacts with water to give gas."
  },
  {
    id: 542,
    question: "Different metals are dropped into water or dilute hydrochloric acid. Assuming that the experimental conditions are the same, which of the following comparisons concerning the initial rates of hydrogen formation is correct?",
    options: ["Ca and H<sub>2</sub>O > Ba and HCl", "Fe and HCl > K and H<sub>2</sub>O", "K and H<sub>2</sub>O > Cs and H<sub>2</sub>O", "Cs and H<sub>2</sub>O > Ca and H<sub>2</sub>O"],
    correctIndex: 3,
    explanation: "Cs is Group I (very reactive). Ca is Group II. Cs reacts much faster with water than Ca.",
    source: "HKCEE 2007 Paper 2 Q35",
    topic: "Reactivity of Metals",
    hint: "Group I metals are more reactive than Group II."
  },
  {
    id: 543,
    question: "A small piece of potassium is dropped into a trough of water containing universal indicator. Which of the following observations is/are correct?",
    statements: ["(1) The potassium moves about on the water surface with a hissing sound.", "(2) The potassium dissolves in water and the solution turns from green to red.", "(3) The potassium burns with a golden yellow flame."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "(1) True. (2) False, turns purple (alkaline). (3) False, lilac flame.",
    source: "HKCEE 2008 Paper 2 Q20 modified",
    topic: "Reactivity of Metals",
    hint: "Potassium gives a lilac flame and forms an alkaline solution."
  },
  {
    id: 544,
    question: "When calcium granules are added to water, colourless gas bubbles are formed. The mixture is then filtered to obtain a clear solution. Which of the following is correct if excess dilute hydrochloric acid is added to the clear solution?",
    options: ["Gas bubbles are formed.", "There is no visible change.", "A white precipitate is formed.", "The clear solution turns brick red."],
    correctIndex: 1,
    explanation: "Solution is Ca(OH)<sub>2</sub>. Adding HCl → Neutralisation → CaCl<sub>2</sub> + H<sub>2</sub>O. No gas.",
    source: "HKCEE 2008 Paper 2 Q33",
    topic: "Reactivity of Metals",
    hint: "Acid + Alkali → Salt + Water. Is gas produced?"
  },
  {
    id: 545,
    question: "From which of the following processes can lead be obtained in a school laboratory?",
    options: ["Lead(II) oxide is heated strongly.", "Lead(II) oxide is mixed with carbon.", "Dilute lead(II) nitrate solution is electrolysed.", "Zinc is added to dilute lead(II) nitrate solution."],
    correctIndex: 3,
    explanation: "Zn displaces Pb.",
    source: "HKCEE 2008 Paper 2 Q34",
    topic: "Reactivity of Metals",
    hint: "Zinc is more reactive than Lead."
  },
  {
    id: 546,
    question: "The table below shows whether displacement reaction occurs between metals W, X ,Y and Z with their ions. ‘✓’ represents that displacement reaction occurs, while ‘x’ represents that displacement reaction does not occur.<br/><br/><table class='question-table'><tr><th></th><th>W</th><th>X</th><th>Y</th><th>Z</th></tr><tr><td>W<sup>2+</sup>(aq)</td><td></td><td>x</td><td>✓</td><td>✓</td></tr><tr><td>X<sup>+</sup>(aq)</td><td>✓</td><td></td><td>✓</td><td>✓</td></tr><tr><td>Y<sup>2+</sup>(aq)</td><td>x</td><td>x</td><td></td><td>✓</td></tr><tr><td>Z<sup>+</sup>(aq)</td><td>x</td><td>x</td><td>x</td><td></td></tr></table><br/>Which of the following is the most reactive?",
    options: ["X", "X<sup>+</sup>", "Z", "Z<sup>+</sup>"],
    correctIndex: 2,
    explanation: "Z displaces W, X, and Y. Z is the most reactive metal.",
    source: "HKCEE 2009 Paper 2 Q4 modified",
    topic: "Reactivity of Metals",
    hint: "The metal that can displace all others is the most reactive."
  },
  {
    id: 547,
    question: "Which of the following substances can be used to distinguish between magnesium nitrate solution and silver nitrate solution?",
    statements: ["(1) zinc strip", "(2) ammonium nitrate solution", "(3) potassium chloride solution"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "(1) Zn displaces Ag (grey solid), not Mg. (3) Chloride forms white ppt with Ag, not Mg.",
    source: "HKCEE 2009 Paper 2 Q23",
    topic: "Reactivity of Metals",
    hint: "Silver halides are insoluble precipitates. Zinc is more reactive than Silver."
  },
  {
    id: 548,
    question: "Which of the following statements concerning potassium and calcium is/are correct?",
    statements: ["(1) The ease of losing electrons of potassium is higher than that of calcium.", "(2) The hardness of potassium is higher than that of calcium.", "(3) The density of potassium is greater than that of calcium."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "(1) K is Group I, Ca Group II. K is more reactive. (2) K is softer. (3) K is less dense (floats, Ca sinks).",
    source: "HKCEE 2010 Paper 2 Q22 modified",
    topic: "Reactivity of Metals",
    hint: "Group I alkali metals are very soft and light."
  },
  {
    id: 549,
    question: "The oxide of metal Z reacts with dilute hydrochloric acid to form a colourless solution. Which of the following metals may Z be?",
    statements: ["(1) zinc", "(2) copper", "(3) silver"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "ZnO + HCl → ZnCl<sub>2</sub> (colourless). CuO → Blue. Ag<sub>2</sub>O → AgCl (white ppt).",
    source: "HKCEE 2010 Paper 2 Q23",
    topic: "Reactivity of Metals",
    hint: "Copper solutions are typically blue."
  },
  {
    id: 550,
    question: "Which of the following safety measures should be taken when investigating the reaction between sodium and water?",
    statements: ["(1) Use forceps to pick sodium.", "(2) Use a small piece of sodium.", "(3) Use a small amount of water."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 0,
    explanation: "(3) is wrong; use a LARGE amount of water to dissipate heat.",
    source: "HKCEE 2010 Paper 2 Q26",
    topic: "Reactivity of Metals",
    hint: "The reaction is very exothermic. A large volume of water helps dissipate heat."
  },
  {
    id: 551,
    question: "In an experiment, excess zinc granules are added to a solution containing copper(II) ions and magnesium ions. After complete reaction, the reaction mixture is filtered. Which of the following statements concerning the experiment is/are correct?",
    statements: ["(1) The residue contains magnesium metal.", "(2) The residue contains copper metal.", "(3) The filtrate contains zinc ions."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Zn displaces Cu. Zn does NOT displace Mg. Residue = Cu + Zn. Filtrate = Mg<sup>2+</sup> + Zn<sup>2+</sup>.",
    source: "HKCEE 2011 Paper 2 Q23",
    topic: "Reactivity of Metals",
    hint: "Zinc is more reactive than Copper but less than Magnesium."
  },
  {
    id: 552,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "When excess magnesium ribbons are added to iron(II) sulphate solution, the solution gradually changes form pale green to yellow.",
      "When magnesium ribbons are added to iron(II) sulphate solution, a displacement reaction occurs."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "Statement 1 False: Pale green (Fe<sup>2+</sup>) fades to colourless, not yellow (Fe<sup>3+</sup>). Statement 2 True.",
    source: "HKCEE 2011 Paper 2 Q30",
    topic: "Reactivity of Metals",
    questionType: 'assertion-reason',
    hint: "Iron(II) is pale green. Magnesium ions are colourless."
  },
  {
    id: 553,
    question: "Both radium (Ra) and calcium (Ca) belong to the same group of the Periodic Table. Which of the following statements is INCORRECT?",
    options: ["Radium is a good conductor of electricity in the solid state.", "Radium atoms readily donate electrons to form Ra<sup>2+</sup> ions.", "Both radium and calcium become tarnished after exposed to air for some time.", "Radium is less reactive than calcium."],
    correctIndex: 3,
    explanation: "Reactivity increases down Group II. Ra > Ca.",
    source: "HKDSE 2013 Paper 1A Q12",
    topic: "Reactivity of Metals",
    hint: "In Group II, reactivity increases as you go down the group."
  },
  {
    id: 554,
    question: "In an experiment, a small piece of potassium is added to a trough of water containing phenolphthalein. Which of the following statements concerning the experiment are correct?",
    statements: ["(1) An exothermic reaction occurs.", "(2) A colourless solution is formed.", "(3) The metal burns with a lilac flame."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "Solution turns pink (alkaline + phenolphthalein). (2) is false.",
    source: "HKDSE 2014 Paper 1A Q18",
    topic: "Reactivity of Metals",
    hint: "Phenolphthalein turns pink in alkaline solutions."
  },
  {
    id: 555,
    question: "The set-up of an experiment is shown below. At room temperature, the system initially contains 40 cm<sup>3</sup> of N<sub>2</sub>(g), 25 cm<sup>3</sup> of O<sub>2</sub>(g) and 10 cm<sup>3</sup> of He(g). The plungers of the gas syringe are moved to and fro until there is no further change. Which statements are correct?",
    statements: ["(1) Some copper powder would change to a black substance.", "(2) The total volume of gases decreases by 25 cm<sup>3</sup>.", "(3) Same change if Fe powder used."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Cu + O<sub>2</sub> → CuO (Black). O<sub>2</sub> is consumed (-25cm<sup>3</sup>). Fe also reacts with O<sub>2</sub>.",
    source: "HKDSE 2014 Paper 1A Q19",
    topic: "Reactivity of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q55.jpg",
    isChallenge: true,
    hint: "Copper reacts with oxygen to form black Copper(II) oxide. Nitrogen and Helium are inert here."
  },
  {
    id: 556,
    question: "Consider the following information concerning metals W, X, Y and Z:",
    statements: [
      "(1) Heating the oxide of W gives metal W.",
      "(2) Heating metal X in steam gives a colourless gas.",
      "(3) Putting metal Y in ethanoic acid gives a colourless gas.",
      "(4) Putting metal Z in CuSO<sub>4</sub>(aq) gives a reddish-brown solid."
    ],
    options: ["W", "X", "Y", "Z"],
    correctIndex: 0,
    explanation: "Oxide of W decomposes on heating → Very low reactivity (like Ag/Hg/Au).",
    source: "HKDSE 2015 Paper 1A Q14",
    topic: "Reactivity of Metals",
    hint: "Only oxides of very unreactive metals decompose just by heating."
  },
  {
    id: 557,
    question: "Which of the following observations would be expected when some calcium granules are put in cold water inside a test tube?",
    statements: ["(1) A cloudy mixture is formed.", "(2) The test tube becomes warm.", "(3) Colourless gas bubbles are formed."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Ca + H<sub>2</sub>O → Ca(OH)<sub>2</sub> (Cloudy) + H<sub>2</sub> (Gas) + Heat.",
    source: "HKDSE 2015 Paper 1A Q21",
    topic: "Reactivity of Metals",
    hint: "Calcium hydroxide is only slightly soluble."
  },
  {
    id: 558,
    question: "Consider the following information concerning metal Y:",
    statements: [
      "(1) Y reacts vigorously with water.",
      "(2) Y forms an oxide with chemical formula Y<sub>2</sub>O.",
      "(3) An atom of Y has five occupied electron shells."
    ],
    options: ["silver (Ag).", "caesium (Cs).", "strontium (Sr).", "rubidium (Rb)."],
    correctIndex: 3,
    explanation: "Vigorous with water + Y<sub>2</sub>O = Group I. Period 5 = Rb. (Cs is Period 6).",
    source: "HKDSE 2016 Paper 1A Q3",
    topic: "Reactivity of Metals",
    hint: "Period 5 implies 5 electron shells. Group I forms X2O oxides."
  },
  {
    id: 559,
    question: "Consider the following experimental set-up:<br/>Which of the following would NOT be X?",
    options: ["iron", "zinc", "copper", "magnesium"],
    correctIndex: 2,
    explanation: "Steam passed over metal. Cu does NOT react with steam.",
    source: "HKDSE 2016 Paper 1A Q4",
    topic: "Reactivity of Metals",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q59.jpg",
    hint: "Copper is below Hydrogen in the reactivity series."
  },
  {
    id: 560,
    question: "Which of the following statements about alkali metals is correct?",
    options: ["They are hard metals.", "They exist in their elemental form in Nature.", "They are stored under oil in laboratories.", "When reacting with water, they give oxygen and metal hydroxides."],
    correctIndex: 2,
    explanation: "Alkali metals are stored under oil. They are soft, reactive, and give Hydrogen.",
    source: "HKDSE 2016 ISC Paper 2A Q12",
    topic: "Reactivity of Metals",
    hint: "Alkali metals are very reactive and must be kept away from air and water."
  },
  {
    id: 561,
    question: "X, Y and Z are different metals. When they are placed separately in NaCl(aq), only Y gives colourless gas bubbles. When each of their oxides is heated strongly, only the oxide of X gives a colourless gas. Which of the following shows the decreasing order of reactivity of these three metals?",
    options: ["Y > Z > X", "X > Y > Z", "Y > X > Z", "Z > Y > X"],
    correctIndex: 0,
    explanation: "Y reacts with water (in NaCl aq) → Very Reactive. X oxide decomposes → Very Unreactive. Order: Y > Z > X.",
    source: "HKDSE 2018 Paper 1A Q9",
    topic: "Reactivity of Metals",
    hint: "Reaction with water indicates high reactivity. Unstable oxide indicates low reactivity."
  },
  {
    id: 562,
    question: "The observations of heating three metal carbonates are shown below:<br/><br/><table class='question-table'><tr><th>Metal Carbonate</th><th>Observation</th></tr><tr><td>X<sub>2</sub>CO<sub>3</sub></td><td>Gas given out, shiny silvery solid formed</td></tr><tr><td>Y<sub>2</sub>CO<sub>3</sub></td><td>No observable change</td></tr><tr><td>ZCO<sub>3</sub></td><td>Gas given out, yellow solid formed</td></tr></table><br/>Which is the correct decreasing order of reactivity?",
    options: ["Z > Y > X", "Y > X > Z", "Z > X > Y", "Y > Z > X"],
    correctIndex: 3,
    explanation: "Y stable (Most reactive). X decomposes to metal (Ag-like, Least). Z decomposes to oxide. Order: Y > Z > X.",
    source: "HKDSE 2020 Paper 1A Q15",
    topic: "Reactivity of Metals",
    isChallenge: true,
    hint: "Group I carbonates are thermally stable (except Li)."
  },
  {
    id: 563,
    question: "M, Q and R are three different metals. When their oxides are separately heated, only the oxide of M gives a metallic lustre. When their carbonates are separately heated, only the carbonate of R gives no observable changes. Which shows the increasing order of reactivity?",
    options: ["R < Q < M", "R < M < Q", "M < R < Q", "M < Q < R"],
    correctIndex: 3,
    explanation: "M oxide decomposes → M least reactive. R carbonate stable → R most reactive. Order M < Q < R.",
    source: "HKDSE 2021 Paper 1A Q4",
    topic: "Reactivity of Metals",
    hint: "Metallic lustre implies decomposition to metal."
  },
  {
    id: 564,
    question: "Consider the following chemical equation: xNH<sub>3</sub>(g) + yO<sub>2</sub>(g) → xNO(g) + zH<sub>2</sub>O(g). Which combination is correct?",
    options: ["x=2, y=3, z=3", "x=2, y=3, z=6", "x=4, y=5, z=4", "x=4, y=5, z=6"],
    correctIndex: 3,
    explanation: "4NH<sub>3</sub> + 5O<sub>2</sub> → 4NO + 6H<sub>2</sub>O.",
    source: "HKDSE 2022 Paper 1A Q12",
    topic: "Reacting Masses",
    hint: "Balance Hydrogen atoms first."
  },
  {
    id: 565,
    question: "P, Q and R are three different metals. When dilute HCl(aq) is added, only Q and R give a colourless gas. When zinc is added to their chlorides, only chloride of R shows no observable change. Increasing order of reactivity?",
    options: ["R < Q < P", "Q < P < R", "P < Q < R", "P < R < Q"],
    correctIndex: 2,
    explanation: "P no react HCl (Least). R chloride no reaction with Zn → R > Zn. Q reacts HCl but < R? Wait. Zn displaces P and Q. Order P < Q < R.",
    source: "HKDSE 2022 Paper 1A Q15 modified",
    topic: "Reactivity of Metals",
    isChallenge: true,
    hint: "If Zinc cannot displace R, then R is more reactive than Zinc."
  },
  {
    id: 566,
    question: "Which of the following pairs of substances, when mixed, would release hydrogen gas?",
    statements: ["(1) copper and concentrated HCl(aq)", "(2) iron and H<sub>2</sub>SO<sub>4</sub>(aq)", "(3) calcium and NaOH(aq)"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "(2) Fe + Acid → H<sub>2</sub>. (3) Ca reacts with water in NaOH(aq) to give H<sub>2</sub>.",
    source: "HKDSE 2022 Paper 1A Q18",
    topic: "Reactivity of Metals",
    hint: "Calcium reacts with the water in the NaOH solution."
  },
  {
    id: 567,
    question: "A small piece of sodium is added to water containing a few drops of universal indicator. Which of the following statements is/are correct?",
    statements: ["(1) Sodium moves quickly on the water surface.", "(2) The resulting solution shows a red colour.", "(3) This reaction is exothermic."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "(2) Solution turns purple (alkaline), not red.",
    source: "HKDSE 2022 Paper 1A Q20",
    topic: "Reactivity of Metals",
    hint: "Alkaline solutions turn Universal Indicator purple/blue."
  },
  {
    id: 568,
    question: "Which of the following statements can show that metal Y is more reactive than gold?",
    statements: ["(1) Y can react with dilute hydrochloric acid whilst gold cannot.", "(2) Y can displace copper from copper(II) nitrate solution whilst gold cannot.", "(3) Gold can be extracted from its ore by physical method whilst Y cannot."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "All statements indicate Y is more reactive than Gold.",
    source: "HKDSE 2024 Paper 1A Q21",
    topic: "Reactivity of Metals",
    hint: "Gold is at the very bottom of the reactivity series."
  },
  {
    id: 569,
    question: "Consider the following reactions of three unknown metals X, Y and Z:<br/>2XNO<sub>3</sub> + Y → 2X + Y(NO<sub>3</sub>)<sub>2</sub><br/>Y(NO<sub>3</sub>)<sub>2</sub> + Z → no reaction<br/>2XNO<sub>3</sub> + Z → 2X + Z(NO<sub>3</sub>)<sub>2</sub><br/>What is the order of increasing reactivity of the metals (least reactive first)?",
    options: ["X < Y < Z", "X < Z < Y", "Z < Y < X", "Y < Z < X"],
    correctIndex: 1,
    explanation: "Y displaces X → Y > X. Z no reaction Y → Y > Z. Z displaces X → Z > X. Order: X < Z < Y.",
    source: "IB HL MAY 2011 TZ2 Paper 1 Q31",
    topic: "Reactivity of Metals",
    hint: "A metal can displace a less reactive metal from its salt solution."
  },
  
  // ==========================================
  // 3.3 Reacting Masses
  // ==========================================
  {
    id: 570,
    question: "If 1 g <sup>12</sup>C contains x atoms, the number of atoms in 8 g of <sup>16</sup>O is",
    options: ["6x", "8x", "12x", "16x"],
    correctIndex: 0,
    explanation: "Moles C = 1/12. Atoms = (1/12) * L = x. So L = 12x. Moles O = 8/16 = 0.5. Atoms O = 0.5 * L = 0.5 * 12x = 6x.",
    source: "HKCEE 1985 Paper 2 Q8",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate the number of moles in each case."
  },
  {
    id: 571,
    question: "If 1 mole of XO<sub>2</sub> contains the same number of atoms as 60 g of XO<sub>3</sub>, what is the molar mass of XO<sub>3</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["45 g", "60 g", "76 g", "80 g"],
    correctIndex: 3,
    explanation: "1 mol XO<sub>2</sub> has 3N atoms. 60g XO<sub>3</sub> needs 3N atoms. XO<sub>3</sub> has 4 atoms/molecule. Moles XO<sub>3</sub> * 4 * L = 3 * L => Moles = 0.75. Mass/MolarMass = 0.75 => 60/M = 0.75 => M = 80.",
    source: "HKCEE 1985 Paper 2 Q9",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Count total atoms. 1 mol XO2 has 3 mol atoms. 60g XO3 must have 3 mol atoms total."
  },
  {
    id: 572,
    question: "Which of the following has the smallest number of molecules?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, N = 14.0, O = 16.0, S = 32.1</td></tr></table>"],
    options: ["1 g of hydrogen", "4 g of oxygen", "7 g of nitrogen", "16 g of sulphur dioxide"],
    correctIndex: 1,
    explanation: "Moles: H<sub>2</sub>=1/2=0.5. O<sub>2</sub>=4/32=0.125. N<sub>2</sub>=7/28=0.25. SO<sub>2</sub>=16/64=0.25. Smallest is Oxygen.",
    source: "HKCEE 1986 Paper 2 Q5",
    topic: "Reacting Masses",
    hint: "Convert all masses to moles using Molar Mass."
  },
  {
    id: 573,
    question: "If 1 g of oxygen gas contains x molecules, how many molecules are present in 1 g of helium gas?",
    options: ["x", "4x", "8x", "16x"],
    correctIndex: 2,
    explanation: "Moles O<sub>2</sub> = 1/32. Moles He = 1/4. He is 8 times O<sub>2</sub>.",
    source: "HKCEE 1987 Paper 2 Q4",
    topic: "Reacting Masses",
    hint: "Molar mass of Helium is 4. Molar mass of Oxygen gas (O2) is 32."
  },
  {
    id: 574,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "In ammonia, the mass of nitrogen is three times that of hydrogen.",
      "For every nitrogen atom present in the ammonia molecule, there are three hydrogen atoms."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "NH<sub>3</sub>: N(14), 3H(3). Mass ratio = 14:3 (approx 4.7:1), not 3:1. Statement 1 is False. Statement 2 is True (NH<sub>3</sub> formula).",
    source: "HKCEE 1987 Paper 2 Q33",
    topic: "Reacting Masses",
    questionType: 'assertion-reason',
    hint: "Check the atomic masses. N=14, H=1."
  },
  {
    id: 575,
    question: "Which of the following expressions represents the mass of a chlorine molecule?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th><th>Avogadro's constant</th></tr><tr><td>Cl = 35.5</td><td>L = 6.02x10<sup>23</sup></td></tr></table>"],
    options: [
      "1 / (35.5 x 6.02x10<sup>23</sup>) g",
      "35.5 / (2 x 6.02x10<sup>23</sup>) g",
      "35.5 / 6.02x10<sup>23</sup> g",
      "(2 x 35.5) / 6.02x10<sup>23</sup> g"
    ],
    correctIndex: 3,
    explanation: "Mass of 1 mole of Cl<sub>2</sub> = 2 x 35.5 g. Mass of 1 molecule = Molar Mass / Avogadro's Number.",
    source: "HKCEE 1988 Paper 2 Q6",
    topic: "Reacting Masses",
    hint: "Chlorine gas is diatomic (Cl2)."
  },
  {
    id: 576,
    question: "If there are y molecules in 8 g of oxygen, how many molecules are present in 40 g of sulphur trioxide?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, S = 32.1</td></tr></table>"],
    options: ["y/4", "y/2", "y", "2y"],
    correctIndex: 3,
    explanation: "O<sub>2</sub>=32g/mol. 8g = 0.25 mol = y. SO<sub>3</sub>=80g/mol. 40g = 0.5 mol. 0.5 mol is 2 * 0.25 mol, so 2y.",
    source: "HKCEE 1989 Paper 2 Q5",
    topic: "Reacting Masses",
    hint: "Compare the number of moles."
  },
  {
    id: 577,
    question: "The molecular formula of a gas is X<sub>3</sub>. If Avogadro's number is L, how many molecules are in 96 g of X<sub>3</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>X = 16.0</td></tr></table>"],
    options: ["0.5 L", "2 L", "3 L", "6 L"],
    correctIndex: 1,
    explanation: "Molar mass X<sub>3</sub> = 3*16 = 48. Moles = 96/48 = 2. Molecules = 2L.",
    source: "HKCEE 1990 Paper 2 Q9",
    topic: "Reacting Masses",
    hint: "Calculate molar mass of X3 first."
  },
  {
    id: 578,
    question: "If 2 g of carbon dioxide gas contain x molecules, how many molecules are present in 2 g of helium gas?",
    options: ["x", "11x/2", "7x", "11x"],
    correctIndex: 3,
    explanation: "CO<sub>2</sub>=44. Moles = 2/44. He=4. Moles = 2/4. Ratio = (2/4) / (2/44) = 11.",
    source: "HKCEE 1990 Paper 2 Q10",
    topic: "Reacting Masses",
    hint: "He is much lighter than CO2, so 2g contains many more particles."
  },
  {
    id: 579,
    question: "Which of the following gases, each having a mass of 10.0 g, has the greatest number of molecules?",
    options: ["nitrogen", "fluorine", "neon", "carbon monoxide"],
    correctIndex: 2,
    explanation: "N<sub>2</sub>(28), F<sub>2</sub>(38), Ne(20.2), CO(28). Lowest molar mass gives highest moles for same mass. Ne is ~20.",
    source: "HKCEE 1992 Paper 2 Q7",
    topic: "Reacting Masses",
    hint: "Moles = Mass / Molar Mass. Smallest Molar Mass wins."
  },
  {
    id: 580,
    question: "The molecular formula of gaseous element X is X<sub>2</sub>. If the relative atomic mass of X is 19, what is the number of molecules in 114 g of the gas?",
    options: ["3", "6", "3 x 6.02x10<sup>23</sup>", "6 x 6.02x10<sup>23</sup>"],
    correctIndex: 2,
    explanation: "Molar mass X<sub>2</sub> = 38. Moles = 114/38 = 3. Number = 3 * Avogadro.",
    source: "HKCEE 1993 Paper 2 Q8",
    topic: "Reacting Masses",
    hint: "Don't forget to multiply moles by Avogadro's number for number of molecules."
  },
  {
    id: 581,
    question: "Which of the following contains the same number of atoms as 2.20 g of carbon dioxide?",
    options: ["1.70 g of ammonia", "2.25 g of nitrogen monoxide", "2.80 g of sulphur dioxide", "3.55 g of chlorine"],
    correctIndex: 1,
    explanation: "2.2g CO<sub>2</sub> (44) = 0.05 mol. Atoms = 0.05 * 3 = 0.15 mol. 2.25g NO (30) = 0.075 mol. Atoms = 0.075 * 2 = 0.15 mol.",
    source: "HKCEE 1994 Paper 2 Q8",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate total moles of atoms, not just molecules."
  },
  {
    id: 582,
    question: "Which of the following statements concerning one mole of nitrogen gas is/are correct?",
    statements: ["(1) It has a mass of 14.0 g.", "(2) It occupies the same number of moles of molecules as 4.0 g of helium gas.", "(3) It contains 6.02 x 10<sup>23</sup> atoms of nitrogen."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 1,
    explanation: "(1) N<sub>2</sub> is 28g. (2) 1 mol N<sub>2</sub> vs 4g He (1 mol). True. (3) 1 mol N<sub>2</sub> has 2 * 6.02x10<sup>23</sup> atoms.",
    source: "HKCEE 1996 Paper 2 Q32 modified",
    topic: "Reacting Masses",
    hint: "Nitrogen gas is diatomic N2."
  },
  {
    id: 583,
    question: "The formula for ozone is O<sub>3</sub>. If one mole of ozone contains x atoms, how many atoms will one mole of oxygen gas contain?",
    options: ["x/3", "2x/3", "3x/2", "3x"],
    correctIndex: 1,
    explanation: "1 mol O<sub>3</sub> = 3 mol atoms = x. So 1 mol atoms = x/3. 1 mol O<sub>2</sub> = 2 mol atoms = 2(x/3).",
    source: "HKCEE 1998 Paper 2 Q2",
    topic: "Reacting Masses",
    hint: "Ozone has 3 atoms per molecule. Oxygen gas has 2."
  },
  {
    id: 584,
    question: "One mole of calcium bromide contains",
    options: ["1 mole of molecules.", "2 moles of cations.", "2 moles of anions.", "3 moles of atoms."],
    correctIndex: 2,
    explanation: "CaBr<sub>2</sub> is ionic (formula units, not molecules). Contains 1 Ca<sup>2+</sup> and 2 Br<sup>-</sup>.",
    source: "HKCEE 1999 Paper 2 Q2",
    topic: "Reacting Masses",
    hint: "Calcium Bromide is CaBr2."
  },
  {
    id: 585,
    question: "Which of the following gases contains the greatest number of molecules at room temperature and pressure?",
    options: ["2.0 g of hydrogen", "16.0 g of oxygen", "18.0 g of ammonia", "60.0 g of chlorine"],
    correctIndex: 2,
    explanation: "H<sub>2</sub>: 1mol. O<sub>2</sub>: 0.5mol. NH<sub>3</sub>: 18/17 > 1mol. Cl<sub>2</sub>: 60/71 < 1mol.",
    source: "HKCEE 2002 Paper 2 Q23",
    topic: "Reacting Masses",
    hint: "Calculate moles for each."
  },
  {
    id: 586,
    question: "Which of the following gases contains the greatest number of molecules?",
    options: ["50.0 g of neon", "50.0 g of oxygen", "50.0 g of hydrogen chloride", "50.0 g of carbon monoxide"],
    correctIndex: 0,
    explanation: "Ne(20.2), O<sub>2</sub>(32), HCl(36.5), CO(28). Smallest molar mass (Ne) gives most moles.",
    source: "HKCEE 2003 Paper 2 Q28",
    topic: "Reacting Masses",
    hint: "Lowest molar mass = most moles for fixed mass."
  },
  {
    id: 587,
    question: "Which of the following samples of gases contains the smallest number of molecules?",
    options: ["10 g of NO<sub>2</sub>", "10 g of CO<sub>2</sub>", "10 g of H<sub>2</sub>S", "10 g of C<sub>2</sub>H<sub>4</sub>"],
    correctIndex: 0,
    explanation: "NO<sub>2</sub>(46), CO<sub>2</sub>(44), H<sub>2</sub>S(34), C<sub>2</sub>H<sub>4</sub>(28). Highest molar mass (NO<sub>2</sub>) gives smallest moles.",
    source: "HKCEE 2005 Paper 2 Q23",
    topic: "Reacting Masses",
    hint: "Highest molar mass = fewest moles for fixed mass."
  },
  {
    id: 588,
    question: "Element X forms two oxides XO and XO<sub>2</sub>. If 1 mole of XO contains n atoms, 2 moles of XO<sub>2</sub> would contain",
    options: ["3n/2 atoms", "2n atoms", "3n atoms", "6n atoms"],
    correctIndex: 2,
    explanation: "1 mol XO = 2 mol atoms = n. So 1 mol atoms = n/2. 2 mol XO<sub>2</sub> = 2 * 3 = 6 mol atoms = 6 * (n/2) = 3n.",
    source: "HKCEE 2006 Paper 2 Q18",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Count atoms per formula unit."
  },
  {
    id: 589,
    question: "How many moles of ethane (C<sub>2</sub>H<sub>6</sub>) contain y hydrogen atoms? (L is Avogadro's constant)",
    options: ["y/L", "L/y", "y/6L", "6y/L"],
    correctIndex: 2,
    explanation: "1 molecule has 6 H atoms. y atoms = y/6 molecules. Moles = (y/6) / L = y/6L.",
    source: "HKCEE 2007 Paper 2 Q14",
    topic: "Reacting Masses",
    hint: "Each ethane molecule has 6 hydrogen atoms."
  },
  {
    id: 590,
    question: "Which of the following has the greatest number of ions?",
    options: ["5 moles of iron(III) sulphate", "6 moles of aluminium fluoride", "7 moles of lead(II) nitrate", "8 moles of magnesium sulphide"],
    correctIndex: 0,
    explanation: "Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>: 5*5=25. AlF<sub>3</sub>: 6*4=24. Pb(NO<sub>3</sub>)<sub>2</sub>: 7*3=21. MgS: 8*2=16.",
    source: "HKCEE 2008 Paper 2 Q10",
    topic: "Reacting Masses",
    hint: "Multiply moles of compound by number of ions per formula unit."
  },
  {
    id: 591,
    question: "Assuming that the total volume of 20 drops of water is 1.0 cm<sup>3</sup>, what is the number of molecules in 1 drop of water?",
    options: ["1.7 x 10<sup>21</sup>", "3.3 x 10<sup>21</sup>", "3.0 x 10<sup>22</sup>", "3.3 x 10<sup>22</sup>"],
    correctIndex: 0,
    explanation: "Vol 1 drop = 0.05 cm<sup>3</sup> = 0.05 g. Moles = 0.05/18. Molecules = (0.05/18)*6.02x10<sup>23</sup> ≈ 1.67x10<sup>21</sup>.",
    source: "HKCEE 2010 Paper 2 Q4",
    topic: "Reacting Masses",
    hint: "Density of water is 1 g/cm3."
  },
  {
    id: 592,
    question: "One mole of ethane (C<sub>2</sub>H<sub>6</sub>) and one mole of ethene (C<sub>2</sub>H<sub>4</sub>) have the same",
    options: ["mass.", "number of atoms.", "number of molecules.", "number of bonded electrons."],
    correctIndex: 2,
    explanation: "One mole of any substance contains the same number of particles (molecules).",
    source: "HKCEE 2011 Paper 2 Q4",
    topic: "Reacting Masses",
    hint: "Avogadro's law applies to the number of particles."
  },
  {
    id: 593,
    question: "If 8.0 g of sulphur dioxide gas contains n molecules, how many molecules does 2.0 g of oxygen gas contain?",
    options: ["2.0n", "4.0n", "0.25n", "0.50n"],
    correctIndex: 3,
    explanation: "SO<sub>2</sub> (64): 8/64 = 0.125 mol = n. O<sub>2</sub> (32): 2/32 = 0.0625 mol. 0.0625 is half of 0.125, so 0.5n.",
    source: "HKDSE 2018 Paper 1A Q4",
    topic: "Reacting Masses",
    hint: "Compare the mole counts."
  },
  {
    id: 594,
    question: "Nickel makes up 20% of the total mass of a coin. The coin has a mass of 10.0 g. How many nickel atoms are in the coin?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Ni = 58.7</td></tr></table>"],
    options: ["2.05 x 10<sup>22</sup>", "4.30 x 10<sup>22</sup>", "1.03 x 10<sup>23</sup>", "1.20 x 10<sup>24</sup>"],
    correctIndex: 0,
    explanation: "Mass Ni = 2g. Moles = 2/58.7 = 0.034. Atoms = 0.034 * 6.02x10<sup>23</sup> ≈ 2.05x10<sup>22</sup>.",
    source: "CIE AS OCT 2010 Paper 1(1) Q5",
    topic: "Reacting Masses",
    hint: "First find the mass of Nickel."
  },
  {
    id: 595,
    question: "Diamond is pure carbon. 1 carat = 0.2 g. Which expression gives the number of carats containing 6.02x10<sup>23</sup> carbon atoms?",
    options: ["0.2 x 12.0", "0.2 / 12.0", "12.0 / 0.2", "0.2 / (6.02x10<sup>23</sup>) x 12.0"],
    correctIndex: 2,
    explanation: "6.02x10<sup>23</sup> atoms = 1 mole = 12g. Carats = 12g / 0.2g/carat = 60.",
    source: "CIE AS OCT 2019 Paper 1(1) Q2",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Convert 1 mole of carbon to grams, then to carats."
  },
  {
    id: 596,
    question: "How many atoms are there in 36.0 g of water?",
    options: ["3.01 x 10<sup>23</sup>", "1.20 x 10<sup>24</sup>", "2.41 x 10<sup>24</sup>", "3.61 x 10<sup>24</sup>"],
    correctIndex: 3,
    explanation: "36g H<sub>2</sub>O = 2 moles. 1 molecule = 3 atoms. Total atoms = 2 * 3 * 6.02x10<sup>23</sup> = 3.61x10<sup>24</sup>.",
    source: "Edexcel IAL OCT 2019 Paper 1 Q7",
    topic: "Reacting Masses",
    hint: "Don't forget to multiply by 3 (H-O-H)."
  },
  {
    id: 597,
    question: "A sample of seawater (1 kg) contains 6.55 x 10<sup>-9</sup> g of gold. How many atoms of gold in 1 g seawater?",
    options: ["2.0 x 10<sup>10</sup>", "4.0 x 10<sup>12</sup>", "2.0 x 10<sup>13</sup>", "4.0 x 10<sup>15</sup>"],
    correctIndex: 0,
    explanation: "Gold in 1g seawater = 6.55x10<sup>-12</sup> g. Moles = Mass/197. Atoms = Moles * Avogadro ≈ 2.0x10<sup>10</sup>.",
    source: "Edexcel IAL MAY 2021 Paper 1 Q20",
    topic: "Reacting Masses",
    hint: "Watch units. 1kg = 1000g."
  },
  {
    id: 598,
    question: "A piece of copper (4cm x 8cm x 12cm) has density 8.96 g/cm<sup>3</sup>. How many moles of copper?",
    options: ["0.675", "1.48", "6.05", "54.2"],
    correctIndex: 3,
    explanation: "Vol = 384. Mass = 384 * 8.96 = 3440.64. Moles = 3440.64 / 63.5 ≈ 54.2.",
    source: "Edexcel IAL OCT 2022 Paper 1 Q9",
    topic: "Reacting Masses",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q98.jpg",
    hint: "Mass = Density x Volume."
  },
  {
    id: 599,
    question: "How many electrons removed from 2.02 x 10<sup>-2</sup> g Ne to form Ne<sup>+</sup>?",
    options: ["3.36 x 10<sup>-26</sup>", "1.66 x 10<sup>-27</sup>", "6.02 x 10<sup>20</sup>", "1.22 x 10<sup>22</sup>"],
    correctIndex: 2,
    explanation: "Moles = 0.0202 / 20.2 = 0.001. Ne<sup>+</sup> means 1 e<sup>-</sup> removed per atom. Total e = 0.001 * 6.02x10<sup>23</sup> = 6.02x10<sup>20</sup>.",
    source: "OCR AL (A) JUN 2017 Paper 1 Q6",
    topic: "Reacting Masses",
    hint: "1 electron per atom."
  },
  {
    id: 600,
    question: "What is the number of hydrogen atoms in 0.125 mol of C<sub>2</sub>H<sub>5</sub>OH?",
    options: ["7.53 x 10<sup>22</sup>", "4.52 x 10<sup>23</sup>", "3.76 x 10<sup>23</sup>", "3.61 x 10<sup>24</sup>"],
    correctIndex: 1,
    explanation: "1 molecule has 6 H. Moles H = 0.125 * 6 = 0.75. Atoms = 0.75 * 6.02x10<sup>23</sup> = 4.515x10<sup>23</sup>.",
    source: "OCR AL (A) JUN 2018 Paper 1 Q3",
    topic: "Reacting Masses",
    hint: "Ethanol has 6 hydrogen atoms."
  },
  {
    id: 601,
    question: "One molecule of a gas has mass 2.658 x 10<sup>-23</sup> g. Possible formula?",
    options: ["CH<sub>4</sub>", "O<sub>2</sub>", "SO<sub>2</sub>", "SO<sub>3</sub>"],
    correctIndex: 0,
    explanation: "Molar Mass = Mass of 1 molecule * Avogadro = 2.658e-23 * 6.02e23 ≈ 16. CH<sub>4</sub> is 16.",
    source: "OCR AL (A) JUN 2019 Paper 1 Q3",
    topic: "Reacting Masses",
    hint: "Multiply molecule mass by Avogadro's constant to get Molar Mass."
  },
  {
    id: 602,
    question: "Which statement gives the numerical value of the Avogadro constant?",
    options: ["Moles in 12g C-12", "Electrons lost by 20.05g Ca", "Molecules in 16g O<sub>2</sub>", "Atoms in 1 mole Cl<sub>2</sub>"],
    correctIndex: 1,
    explanation: "20.05g Ca = 0.5 mol. Ca loses 2e. 0.5 * 2 = 1 mol electrons = Avogadro's constant.",
    source: "OCR AL (A) JUN 2020 Paper 1 Q2",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Find the option that equates to exactly 1 mole of particles."
  },
  {
    id: 603,
    question: "How many molecules in 62 g of P<sub>4</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>P = 31.0</td></tr></table>"],
    options: ["L", "2L", "0.5L", "0.25L"],
    correctIndex: 2,
    explanation: "Molar mass P<sub>4</sub> = 124. Moles = 62/124 = 0.5. Molecules = 0.5L.",
    source: "CIE AS MAY 2024 Paper 1(2) Q2",
    topic: "Reacting Masses",
    hint: "Phosphorus P4 has molar mass 4x31."
  },
  {
    id: 604,
    question: "M is a Group I metal. 0.5 mol of sulphate weighs 71.05 g. What is the relative atomic mass of M?",
    options: ["19.0", "23.0", "27.0", "31.0"],
    correctIndex: 1,
    explanation: "M<sub>2</sub>SO<sub>4</sub>. 0.5 mol = 71.05 -> Molar mass = 142.1. 2M + 32.1 + 64 = 142.1. 2M = 46. M = 23.",
    source: "Additional Question 104",
    topic: "Reacting Masses",
    hint: "Group I sulphate is M2SO4."
  },
  {
    id: 605,
    question: "Element Y forms YO<sub>2</sub> and Y<sub>2</sub>O<sub>5</sub>. If 1 mol YO<sub>2</sub> has n atoms, 2 mol Y<sub>2</sub>O<sub>5</sub> has how many atoms?",
    options: ["2n", "7n/3", "14n/3", "7n"],
    correctIndex: 2,
    explanation: "1 mol YO<sub>2</sub> = 3 mol atoms = n. 1 mol atoms = n/3. 2 mol Y<sub>2</sub>O<sub>5</sub> = 2*7 = 14 mol atoms. 14 * (n/3) = 14n/3.",
    source: "Additional Question 105",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate atoms per mole first."
  },
  {
    id: 606,
    question: "X forms X<sub>2</sub>O and XO. If 1 mol X<sub>2</sub>O has n atoms, 3 mol XO has how many atoms?",
    options: ["2n/3", "2n", "3n", "6n"],
    correctIndex: 1,
    explanation: "1 mol X<sub>2</sub>O = 3 mol atoms = n. 1 mol atoms = n/3. 3 mol XO = 3*2 = 6 mol atoms = 6(n/3) = 2n.",
    source: "Additional Question 106",
    topic: "Reacting Masses",
    hint: "Relate n to moles of atoms."
  },
  {
    id: 607,
    question: "If 2 mol O<sub>3</sub> contain y atoms, how many atoms are in 1 mol O<sub>2</sub>?",
    options: ["2y/3", "y/3", "y/2", "y/6"],
    correctIndex: 1,
    explanation: "2 mol O<sub>3</sub> = 6 mol atoms = y. 1 mol atoms = y/6. 1 mol O<sub>2</sub> = 2 mol atoms = 2(y/6) = y/3.",
    source: "Additional Question 107",
    topic: "Reacting Masses",
    hint: "Ozone is triatomic."
  },
  {
    id: 608,
    question: "How many moles of B<sub>2</sub>H<sub>6</sub> contain x hydrogen atoms?",
    options: ["2x/L", "L/2x", "x/6L", "6/Lx"],
    correctIndex: 2,
    explanation: "1 molecule = 6 H. x H atoms = x/6 molecules. Moles = (x/6)/L = x/6L.",
    source: "Additional Question 108",
    topic: "Reacting Masses",
    hint: "One diborane molecule has 6 hydrogens."
  },
  {
    id: 609,
    question: "If 2.4 g Oxygen contains x atoms, how many atoms are in 12.0 g Helium?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>He = 4.0, O = 16.0</td></tr></table>"],
    options: ["5x", "10x", "20x", "30x"],
    correctIndex: 2,
    explanation: "O(16). 2.4g O atoms = 0.15 mol = x. He(4). 12g He = 3 mol. 3 / 0.15 = 20. 20x.",
    source: "Additional Question 109",
    topic: "Reacting Masses",
    hint: "Calculate mole ratio."
  },
  {
    id: 610,
    question: "X forms X<sub>3</sub> gas. How many atoms in 48.0 g X<sub>3</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>X = 16.0</td></tr></table>"],
    options: ["2/L", "L", "2L", "3L"],
    correctIndex: 3,
    explanation: "X=16 (Oxygen). X<sub>3</sub> is Ozone (48g/mol). 48g = 1 mol X<sub>3</sub>. Atoms = 1 * 3 * L = 3L.",
    source: "Additional Question 110",
    topic: "Reacting Masses",
    hint: "1 molecule has 3 atoms."
  },
  {
    id: 611,
    question: "1 mol XO<sub>3</sub> has same number of atoms as 72.0 g XH<sub>4</sub>. What is the relative atomic mass of X?",
    options: ["72", "86", "90", "102"],
    correctIndex: 0,
    explanation: "1 mol XO<sub>3</sub> = 4 mol atoms. XH<sub>4</sub> has 5 atoms/mol. Need 4/5 = 0.8 mol XH<sub>4</sub>? No, 'same number of atoms'. 1 mol XO3 has 4N atoms. 72g XH4 has 4N atoms. 72g XH4 = 4/5 = 0.8 mol. Molar mass = 72/0.8 = 90. X + 4 = 90 -> X = 86. Wait. Let's re-read. 1 mol XO3 (4N atoms). 72g XH4 contains 4N atoms. Moles XH4 = 4N / (5N) = 0.8. M = 72/0.8 = 90. X = 90 - 4 = 86. Answer B.",
    source: "Additional Question 111",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate total atoms in 1 mol XO3 first."
  },
  {
    id: 612,
    question: "If x molecules in 9.5g F<sub>2</sub>, how many molecules are in 8.0g SO<sub>2</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>F = 19.0, O = 16.0, S = 32.1</td></tr></table>"],
    options: ["x/2", "x", "2x", "4x"],
    correctIndex: 0,
    explanation: "F<sub>2</sub>(38). 9.5g = 0.25 mol = x. SO<sub>2</sub>(64). 8g = 0.125 mol. 0.125 is half of 0.25. x/2.",
    source: "Additional Question 112",
    topic: "Reacting Masses",
    hint: "Compare moles."
  },
  {
    id: 613,
    question: "If 2.0g CO contain x atoms, how many atoms are in 1.0g H<sub>2</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["7x/2", "11x/2", "7x", "11x"],
    correctIndex: 2,
    explanation: "CO(28). 2g = 1/14 mol. Atoms = (1/14)*2 = 1/7 mol = x. H<sub>2</sub>(2). 1g = 0.5 mol. Atoms = 0.5*2 = 1 mol. 1 / (1/7) = 7. 7x.",
    source: "Additional Question 113",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate moles of atoms, not molecules."
  },
  {
    id: 614,
    question: "An element X forms X<sub>2</sub>O<sub>3</sub> with 30% oxygen by mass. What is the relative atomic mass of X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["11", "27", "31", "56"],
    correctIndex: 3,
    explanation: "O=16. 3 Oxygen = 48. 48 is 30%. Total mass = 48/0.3 = 160. 2X = 160 - 48 = 112. X = 56 (Fe).",
    source: "HKCEE 1986 Paper 2 Q8",
    topic: "Reacting Masses",
    hint: "Use percentage mass composition."
  },
  {
    id: 615,
    question: "Which fertiliser is most effective (highest Nitrogen content)?",
    options: ["CO(NH<sub>2</sub>)<sub>2</sub>", "NH<sub>4</sub>NO<sub>3</sub>", "KNO<sub>3</sub>", "(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>"],
    correctIndex: 0,
    explanation: "Urea (A) ~46% N. NH<sub>4</sub>NO<sub>3</sub> ~35%. KNO<sub>3</sub> ~14%. Ammonium sulphate ~21%.",
    source: "HKCEE 1987 Paper 2 Q4",
    topic: "Reacting Masses",
    hint: "Calculate % Nitrogen by mass for each."
  },
  {
    id: 616,
    question: "Which fertiliser contains largest percentage by mass of Nitrogen?",
    options: ["NH<sub>4</sub>Cl", "(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>", "KNO<sub>3</sub>", "NaNO<sub>3</sub>"],
    correctIndex: 0,
    explanation: "NH<sub>4</sub>Cl (53.5) -> 14/53.5 ~26%. Sulphate ~21%. Nitrates lower.",
    source: "HKCEE 1995 Paper 2 Q6",
    topic: "Reacting Masses",
    hint: "Compare N mass to Molar mass."
  },
  {
    id: 617,
    question: "Compound X<sub>2</sub>S contains 58.9% X by mass. What is the RAM of X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>S = 32.1</td></tr></table>"],
    options: ["11.5", "23.0", "39.0", "46.0"],
    correctIndex: 1,
    explanation: "S=32.1 is (100-58.9)=41.1%. Total mass = 32.1/0.411 = 78.1. Mass 2X = 78.1 - 32.1 = 46. X = 23 (Na).",
    source: "HKCEE 1999 Paper 2 Q17",
    topic: "Reacting Masses",
    hint: "Determine the % of Sulphur first."
  },
  {
    id: 618,
    question: "What is the percentage by mass of chromium in potassium dichromate (K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>)?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, K = 39.1, Cr = 52.0</td></tr></table>"],
    options: ["17.7%", "25.1%", "35.4%", "40.8%"],
    correctIndex: 2,
    explanation: "Molar Mass = 2(39.1)+2(52)+7(16) = 294.2. Cr mass = 104. % = 104/294.2 ≈ 35.4%.",
    source: "HKCEE 2001 Paper 2 Q26",
    topic: "Reacting Masses",
    hint: "Formula is K2Cr2O7."
  },
  {
    id: 619,
    question: "What is the percentage by mass of Nitrogen in (NH<sub>4</sub>)<sub>2</sub>HPO<sub>4</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, N = 14.0, O = 16.0, P = 31.0</td></tr></table>"],
    options: ["10.6%", "12.3%", "21.2%", "24.6%"],
    correctIndex: 2,
    explanation: "Mass = 132. N mass = 28. 28/132 ≈ 21.2%.",
    source: "HKCEE 2004 Paper 2 Q26",
    topic: "Reacting Masses",
    hint: "Don't forget there are 2 Nitrogens."
  },
  {
    id: 620,
    question: "What is the mass of iron obtained from 7.18 g Fe<sub>2</sub>O<sub>3</sub> reduction?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, Fe = 55.8</td></tr></table>"],
    options: ["2.51 g", "3.86 g", "5.02 g", "5.58 g"],
    correctIndex: 2,
    explanation: "Fe<sub>2</sub>O<sub>3</sub>=159.6. Moles = 7.18/159.6 = 0.045. Fe moles = 0.09. Mass = 0.09 * 55.8 ≈ 5.02 g.",
    source: "HKCEE 2007 Paper 2 Q34",
    topic: "Reacting Masses",
    hint: "1 mole of oxide gives 2 moles of iron."
  },
  {
    id: 621,
    question: "What is the percentage by mass of Oxygen in Na<sub>2</sub>CO<sub>3</sub> . 10H<sub>2</sub>O?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0, Na = 23.0</td></tr></table>"],
    options: ["72.7%", "55.9%", "22.4%", "16.8%"],
    correctIndex: 0,
    explanation: "Total O = 3 + 10 = 13 atoms. Mass O = 13*16 = 208. Molar Mass = 286. 208/286 ≈ 72.7%.",
    source: "HKCEE 2009 Paper 2 Q5",
    topic: "Reacting Masses",
    hint: "Count oxygen in both carbonate and water."
  },
  {
    id: 622,
    question: "An ore contains 80% ZnS. What is the mass of ore to get 0.70 g Zn?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>S = 32.1, Zn = 65.4</td></tr></table>"],
    options: ["0.88 g", "1.04 g", "1.30 g", "1.76 g"],
    correctIndex: 2,
    explanation: "Zn(65.4) in ZnS(97.5). 0.7g Zn requires 0.7 * (97.5/65.4) = 1.04g ZnS. Ore is 80% pure. Ore = 1.04 / 0.8 = 1.30 g.",
    source: "HKCEE 2011 Paper 2 Q8",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Account for percentage purity."
  },
  {
    id: 623,
    question: "Concerning Al<sub>2</sub>O<sub>3</sub> ore. Which is correct?",
    options: ["Carbon used to extract", "Abundance low", "Contains > 55% Al by mass", "Extracted by electricity"],
    correctIndex: 3,
    explanation: "Al extracted by electrolysis. %Al in Al<sub>2</sub>O<sub>3</sub> is 54/102 ≈ 52.9% (<55%).",
    source: "HKDSE 2012 Paper 1A Q9",
    topic: "Reacting Masses",
    hint: "Aluminium is extracted by electrolysis."
  },
  {
    id: 624,
    question: "What is the mass of oxygen in 24.0 g CuSO<sub>4</sub> . 5H<sub>2</sub>O?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0, S = 32.1, Cu = 63.5</td></tr></table>"],
    options: ["6.2 g", "9.6 g", "13.8 g", "21.7 g"],
    correctIndex: 2,
    explanation: "Molar Mass = 249.5. O atoms = 4+5=9. Mass O in 1 mol = 144. Fraction = 144/249.5 ≈ 0.577. 24 * 0.577 ≈ 13.8g.",
    source: "HKDSE 2020 Paper 1A Q3",
    topic: "Reacting Masses",
    hint: "Calculate fraction of mass that is Oxygen."
  },
  {
    id: 625,
    question: "K<sub>2</sub>XO<sub>4</sub> has 26.8% X. Which of the following statements are correct?",
    statements: [
      "<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, K = 39.1</td></tr></table>",
      "(1) X is transition metal",
      "(2) X is Group VI",
      "(3) X is Period 4"
    ],
    options: ["(1) only", "(2) only", "(1) and (3)", "(2) and (3)"],
    correctIndex: 2,
    explanation: "K=39.1, O=16. Mass K+O = 78.2 + 64 = 142.2. This is (100-26.8)=73.2%. Total Mass = 142.2/0.732 = 194.3. X = 194.3 - 142.2 = 52.1 (Cr). Cr is Transition metal, Period 4.",
    source: "HKDSE 2021 Paper 1A Q19",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Find atomic mass of X."
  },
  {
    id: 626,
    question: "Highest % Nitrogen by mass?",
    options: ["(NH<sub>2</sub>)<sub>2</sub>CO", "NH<sub>4</sub>NO<sub>3</sub>", "NaNO<sub>3</sub>", "(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>"],
    correctIndex: 0,
    explanation: "Urea (60, 28N) = 46.7%. NH4NO3 (80, 28N) = 35%.",
    source: "HKDSE 2023 Paper 1A Q4",
    topic: "Reacting Masses",
    hint: "Urea has very high N content."
  },
  {
    id: 627,
    question: "1.0 kg fertiliser contains 80% NH<sub>4</sub>NO<sub>3</sub> and 20% KCl. What is the mass of Nitrogen in the sample?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, N = 14.0, O = 16.0</td></tr></table>"],
    options: ["140 g", "175 g", "280 g", "350 g"],
    correctIndex: 2,
    explanation: "800g NH<sub>4</sub>NO<sub>3</sub>. %N = 28/80 = 35%. 800 * 0.35 = 280g.",
    source: "VCE 2004 Paper 1 Section A Q8",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Only ammonium nitrate contains Nitrogen."
  },
  {
    id: 628,
    question: "Taxol C<sub>47</sub>H<sub>51</sub>NO<sub>14</sub> contains 0.157g Carbon. What is the mass of Oxygen in the sample?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>C = 12.0, O = 16.0</td></tr></table>"],
    options: ["0.0468 g", "0.0624 g", "0.209 g", "0.703 g"],
    correctIndex: 1,
    explanation: "C mass = 47*12 = 564. O mass = 14*16 = 224. Ratio O/C = 224/564. Mass O = 0.157 * (224/564) ≈ 0.0624g.",
    source: "VCE 2012 Paper 1 Section A Q15",
    topic: "Reacting Masses",
    hint: "Use mass ratio of Oxygen to Carbon."
  },
  {
    id: 629,
    question: "What is the percentage by mass of Carbon in Tetraethyl lead Pb(C<sub>2</sub>H<sub>5</sub>)<sub>4</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, Pb = 207.2</td></tr></table>"],
    options: ["10.2%", "14.9%", "29.7%", "32.0%"],
    correctIndex: 2,
    explanation: "Formula PbC<sub>8</sub>H<sub>20</sub>. Molar Mass = 207.2 + 8(12) + 20(1) = 323.2. C mass = 96. % = 96/323.2 ≈ 29.7%.",
    source: "CIE AS MAY 2016 Paper 1 Q3",
    topic: "Reacting Masses",
    hint: "Count total carbons (8)."
  },
  {
    id: 630,
    question: "1.5 moles of a metallic element X react with 24.0 g of oxygen gas to form an oxide. What is the empirical formula of the oxide?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["XO", "XO<sub>2</sub>", "X<sub>2</sub>O", "X<sub>2</sub>O<sub>3</sub>"],
    correctIndex: 2,
    explanation: "Moles O atoms = 24 / 16 = 1.5. Ratio X:O = 1.5:1.5 = 1:1. Formula XO.",
    source: "HKCEE 1985 Paper 2 Q12 modified",
    topic: "Reacting Masses",
    hint: "Calculate moles of Oxygen atoms."
  },
  {
    id: 631,
    question: "Simplest formula for 32.8% Na, 13.0% Al, 54.2% F?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Na = 23.0, Al = 27.0, F = 19.0</td></tr></table>"],
    options: ["Na<sub>3</sub>AlF<sub>6</sub>", "Na<sub>2</sub>AlF<sub>6</sub>", "Na<sub>2</sub>AlF<sub>5</sub>", "NaAlF<sub>4</sub>"],
    correctIndex: 0,
    explanation: "Na: 32.8/23=1.43. Al: 13/27=0.48. F: 54.2/19=2.85. Divide by 0.48: 3 : 1 : 6.",
    source: "HKCEE 1988 Paper 2 Q7",
    topic: "Reacting Masses",
    hint: "Convert % to moles."
  },
  {
    id: 632,
    question: "16.1g hydrated sulphate -> 7.1g anhydrous (142g/mol). What is the value of x?",
    options: ["4", "5", "7", "10"],
    correctIndex: 3,
    explanation: "Mass water = 16.1 - 7.1 = 9g. Moles water = 0.5. Moles anhydrous = 7.1/142 = 0.05. Ratio 0.5/0.05 = 10.",
    source: "HKCEE 1990 Paper 2 Q31",
    topic: "Reacting Masses",
    hint: "Find moles of water and salt."
  },
  {
    id: 633,
    question: "2.60g metal X (charge +3) forms 3.80g oxide. What is the RAM of X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["11.6", "34.7", "52.0", "104"],
    correctIndex: 2,
    explanation: "Mass O = 1.2g -> 0.075 mol. Formula X<sub>2</sub>O<sub>3</sub>. Moles O / Moles X = 3/2. Moles X = 0.05. Molar Mass X = 2.6/0.05 = 52.",
    source: "HKCEE 1991 Paper 2 Q11 modified",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Formula is X2O3."
  },
  {
    id: 634,
    question: "MgSO<sub>4</sub> . xH<sub>2</sub>O. 3.80g hydrated -> 2.00g anhydrous. What is x?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0, Mg = 24.3, S = 32.1</td></tr></table>"],
    options: ["3", "4", "5", "6"],
    correctIndex: 3,
    explanation: "Water mass 1.8g (0.1 mol). Anhydrous mass 2.0g (M=120.3). Moles salt = 2/120.3 = 0.0166. Ratio = 6.",
    source: "HKCEE 1994 Paper 2 Q18",
    topic: "Reacting Masses",
    hint: "Find mole ratio water/salt."
  },
  {
    id: 635,
    question: "FeSO<sub>4</sub> . xH<sub>2</sub>O. 20.1g gives 9.1g water. What is x?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0, S = 32.1, Fe = 55.8</td></tr></table>"],
    options: ["5", "6", "7", "8"],
    correctIndex: 2,
    explanation: "Water moles = 9.1/18 ≈ 0.505. Salt mass = 11g. Salt (FeSO<sub>4</sub>=151.9) moles = 11/151.9 ≈ 0.072. Ratio ≈ 7.",
    source: "HKCEE 1998 Paper 2 Q10",
    topic: "Reacting Masses",
    hint: "Calculate moles of water."
  },
  {
    id: 636,
    question: "Oxide of X (27.53g) contains 24.96g X. What is the mole ratio X:O?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, X = 207.2</td></tr></table>"],
    options: ["1:1", "1:2", "2:3", "3:4"],
    correctIndex: 3,
    explanation: "Mass O = 2.57g. Moles O = 0.16. Moles X = 24.96/207.2 = 0.12. Ratio 0.12:0.16 = 3:4.",
    source: "HKCEE 2000 Paper 2 Q4",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Lead oxide Pb3O4."
  },
  {
    id: 637,
    question: "Oxide X<sub>2</sub>O<sub>3</sub>. 10.2g oxide contains 5.4g X. What is the RAM of X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["12.0", "18.0", "27.0", "36.0"],
    correctIndex: 2,
    explanation: "Mass O = 4.8g (0.3 mol). X<sub>2</sub>O<sub>3</sub> means moles X = (2/3)*0.3 = 0.2 mol. RAM X = 5.4/0.2 = 27 (Al).",
    source: "HKCEE 2002 Paper 2 Q3",
    topic: "Reacting Masses",
    hint: "Use stoichiometry."
  },
  {
    id: 638,
    question: "MgSO<sub>4</sub> . xH<sub>2</sub>O (123.2g) contains 63.0g water. What is x?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0, Mg = 24.3, S = 32.1</td></tr></table>"],
    options: ["4", "5", "6", "7"],
    correctIndex: 3,
    explanation: "Moles water = 3.5. Mass salt = 60.2g (0.5 mol). Ratio = 7.",
    source: "HKCEE 2003 Paper 2 Q11",
    topic: "Reacting Masses",
    hint: "Calculate moles."
  },
  {
    id: 639,
    question: "Element X forms an oxide with 24.3% O. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>X = 74.9, O = 16.0</td></tr></table>"],
    options: ["1:2", "1:3", "2:3", "2:5"],
    correctIndex: 2,
    explanation: "X%: 75.7%. Moles X = 75.7/74.9 ≈ 1. Moles O = 24.3/16 ≈ 1.5. Ratio 1:1.5 = 2:3.",
    source: "HKCEE 2004 Paper 2 Q12",
    topic: "Reacting Masses",
    hint: "Divide % by atomic mass."
  },
  {
    id: 640,
    question: "23.90g X (55.8) forms 34.18g oxide. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>X = 55.8, O = 16.0</td></tr></table>"],
    options: ["XO", "X<sub>2</sub>O<sub>3</sub>", "X<sub>3</sub>O<sub>2</sub>", "X<sub>3</sub>O<sub>4</sub>"],
    correctIndex: 1,
    explanation: "Mass O = 10.28g (0.64 mol). Moles X = 23.9/55.8 = 0.428. Ratio 0.428:0.64 ≈ 2:3.",
    source: "HKCEE 2006 Paper 2 Q37",
    topic: "Reacting Masses",
    hint: "Determine mole ratio."
  },
  {
    id: 641,
    question: "C:37.5%, H:12.5%, O:50.0%. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["CH<sub>3</sub>OH", "C<sub>2</sub>H<sub>5</sub>OH", "HCOOH", "CH<sub>3</sub>COOH"],
    correctIndex: 0,
    explanation: "C: 37.5/12=3.1. H: 12.5/1=12.5. O: 50/16=3.1. Ratio 1:4:1. CH<sub>4</sub>O -> CH<sub>3</sub>OH.",
    source: "HKCEE 2008 Paper 2 Q31",
    topic: "Reacting Masses",
    hint: "Find empirical formula first."
  },
  {
    id: 642,
    question: "What information is needed to deduce a molecular formula from an empirical one?",
    statements: ["(1) Relative molecular mass", "(2) % by mass of elements", "(3) Relative atomic masses"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "Need molecular mass (1) and empirical formula (derived from 3). (2) is redundant if empirical known.",
    source: "HKCEE 2009 Paper 2 Q46",
    topic: "Reacting Masses",
    hint: "Molecular mass = n x Empirical mass."
  },
  {
    id: 643,
    question: "Mn oxide 49.5% Mn. What is the empirical formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, Mn = 54.9</td></tr></table>"],
    options: ["MnO", "MnO<sub>2</sub>", "Mn<sub>2</sub>O<sub>3</sub>", "Mn<sub>2</sub>O<sub>7</sub>"],
    correctIndex: 3,
    explanation: "Mn: 49.5/54.9=0.9. O: 50.5/16=3.15. Ratio 1:3.5 = 2:7.",
    source: "HKCEE 2010 Paper 2 Q33",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "1:3.5 ratio means 2:7."
  },
  {
    id: 644,
    question: "A hydrocarbon X is 80% Carbon. What is the empirical formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0</td></tr></table>"],
    options: ["CH", "CH<sub>2</sub>", "CH<sub>3</sub>", "CH<sub>4</sub>"],
    correctIndex: 2,
    explanation: "C: 80/12=6.67. H: 20/1=20. Ratio 1:3.",
    source: "HKCEE 2011 Paper 2 Q38",
    topic: "Reacting Masses",
    hint: "CH3 is the ratio."
  },
  {
    id: 645,
    question: "Oxide of M has 55.0% M. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>M = 39.1, O = 16.0</td></tr></table>"],
    options: ["MO<sub>2</sub>", "M<sub>2</sub>O", "M<sub>2</sub>O<sub>2</sub>", "M<sub>2</sub>O<sub>3</sub>"],
    correctIndex: 0,
    explanation: "M: 55/39.1=1.4. O: 45/16=2.8. Ratio 1:2.",
    source: "HKDSE 2012 Paper 1A Q3",
    topic: "Reacting Masses",
    hint: "KO2 (Potassium Superoxide)."
  },
  {
    id: 646,
    question: "2.66g Ti forms 4.44g oxide. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Ti = 47.9, O = 16.0</td></tr></table>"],
    options: ["TiO", "Ti<sub>2</sub>O<sub>3</sub>", "Ti<sub>3</sub>O<sub>4</sub>", "TiO<sub>2</sub>"],
    correctIndex: 3,
    explanation: "O mass 1.78g. Ti moles 0.055. O moles 0.111. Ratio 1:2.",
    source: "HKDSE 2013 Paper 1A Q13",
    topic: "Reacting Masses",
    hint: "Titanium Dioxide."
  },
  {
    id: 647,
    question: "Hydrated X.nH<sub>2</sub>O has 51.16% water. What is n?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0, X = 120.3</td></tr></table>"],
    options: ["2", "5", "7", "10"],
    correctIndex: 2,
    explanation: "Mass water = 0.5116 * 120.3 ≈ 61.5. Moles water = 61.5/18 ≈ 3.4? Wait. M=120.3 is usually anhydrous or whole? 'Molar mass of X is 120.3' implies anhydrous. If whole hydrated is X.nH2O, then water mass% implies... Ah, let's assume M of anhydrous X is 120.3. Water mass = n*18. Total = 120.3 + 18n. (18n)/(120.3+18n) = 0.5116. 18n = 61.5 + 9.2n. 8.8n = 61.5. n=7.MgSO4 fits.",
    source: "HKDSE 2014 Paper 1A Q5",
    topic: "Reacting Masses",
    hint: "Solve for n algebraically."
  },
  {
    id: 648,
    question: "A hydrocarbon burns to 17.6g CO<sub>2</sub> and 3.6g H<sub>2</sub>O. What is the empirical formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["CH", "CH<sub>2</sub>", "C<sub>2</sub>H<sub>2</sub>", "C<sub>2</sub>H<sub>5</sub>"],
    correctIndex: 0,
    explanation: "C moles = 17.6/44 = 0.4. H moles = (3.6/18)*2 = 0.4. Ratio 1:1.",
    source: "HKDSE 2017 Paper 1A Q3",
    topic: "Reacting Masses",
    hint: "Moles H is double moles water."
  },
  {
    id: 649,
    question: "39.2g Rb oxide contains 28.5g Rb. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0, Rb = 85.5</td></tr></table>"],
    options: ["RbO", "RbO<sub>2</sub>", "Rb<sub>2</sub>O", "Rb<sub>2</sub>O<sub>2</sub>"],
    correctIndex: 1,
    explanation: "Rb moles = 0.33. O moles = 10.7/16 = 0.67. Ratio 1:2.",
    source: "HKDSE 2019 Paper 1A Q8",
    topic: "Reacting Masses",
    hint: "Rubidium Superoxide."
  },
  {
    id: 650,
    question: "2.21g Oxide of X -> 1.97g X. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>X = 197.0, O = 16.0</td></tr></table>"],
    options: ["XO", "XO<sub>2</sub>", "X<sub>2</sub>O", "X<sub>2</sub>O<sub>3</sub>"],
    correctIndex: 2,
    explanation: "X moles = 0.01. O mass = 0.24. O moles = 0.015. Ratio 1:1.5 = 2:3. Answer key says D (X2O3). Wait. 1.97g X / 197 = 0.01 mol. 0.24g O / 16 = 0.015 mol. 0.01 : 0.015 = 2:3. So D.",
    source: "HKDSE 2023 Paper 1A Q6",
    topic: "Reacting Masses",
    hint: "Gold oxide?"
  },
  {
    id: 651,
    question: "30.00g W (C,H,O) -> 33.75g H<sub>2</sub>O + 41.25g CO<sub>2</sub>. What is W?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["HCOOH", "CH<sub>2</sub>=CHCOOH", "CH<sub>3</sub>OH", "CH<sub>2</sub>(OH)CH<sub>2</sub>OH"],
    correctIndex: 2,
    explanation: "C moles=41.25/44=0.9375. H moles=(33.75/18)*2=3.75. C:H = 1:4. CH<sub>3</sub>OH fits.",
    source: "HKDSE 2025 Paper 1A Q13",
    topic: "Reacting Masses",
    hint: "Check C:H ratio."
  },
  {
    id: 652,
    question: "5.00g N -> 19.3g oxide. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>N = 14.0, O = 16.0</td></tr></table>"],
    options: ["NO", "N<sub>2</sub>O<sub>3</sub>", "NO<sub>2</sub>", "N<sub>2</sub>O<sub>5</sub>"],
    correctIndex: 3,
    explanation: "O mass = 14.3g. N moles = 0.357. O moles = 0.89. Ratio 1:2.5 = 2:5.",
    source: "VCE 2002 Paper 1 Section A Q10",
    topic: "Reacting Masses",
    hint: "N2O5."
  },
  {
    id: 653,
    question: "3.27g X -> 4.07g XO. What is the RAM of X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["12.8", "32.7", "65.4", "130.8"],
    correctIndex: 2,
    explanation: "Mass O = 0.8g = 0.05 mol. Formula XO means 0.05 mol X. 3.27/0.05 = 65.4 (Zn).",
    source: "VCE 2004 Paper 1 Section A Q4",
    topic: "Reacting Masses",
    hint: "Moles X = Moles O."
  },
  {
    id: 654,
    question: "2.54g Iodine -> 4.67g ICl<sub>x</sub>. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>I = 126.9, Cl = 35.5</td></tr></table>"],
    options: ["ICl<sub>2</sub>", "ICl<sub>3</sub>", "ICl<sub>4</sub>", "ICl<sub>5</sub>"],
    correctIndex: 1,
    explanation: "Mass Cl = 2.13g. I moles = 0.02. Cl moles = 0.06. Ratio 1:3.",
    source: "VCE 2007 Paper 1 Section A Q4",
    topic: "Reacting Masses",
    hint: "Iodine trichloride."
  },
  {
    id: 655,
    question: "PbC<sub>8</sub>H<sub>x</sub> contains 29.7% C, 6.19% H. What is x?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, Pb = 207.2</td></tr></table>"],
    options: ["5", "6", "16", "20"],
    correctIndex: 3,
    explanation: "C moles = 29.7/12 = 2.475. H moles = 6.19/1 = 6.19. Ratio C:H = 2.475:6.19 ≈ 1:2.5 = 8:20.",
    source: "CIE AS MAY 2009 Paper 1 Q1",
    topic: "Reacting Masses",
    hint: "Tetraethyl lead."
  },
  {
    id: 656,
    question: "0.200 mol hydrocarbon -> 35.2g CO<sub>2</sub> + 14.4g H<sub>2</sub>O. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["C<sub>2</sub>H<sub>4</sub>", "C<sub>2</sub>H<sub>6</sub>", "C<sub>4</sub>H<sub>4</sub>", "C<sub>4</sub>H<sub>8</sub>"],
    correctIndex: 3,
    explanation: "CO<sub>2</sub> moles = 0.8. H<sub>2</sub>O moles = 0.8 (1.6 H). 0.2 mol CxHy -> 0.8 C + 1.6 H. 1 mol -> 4C + 8H.",
    source: "CIE AS OCT 2009 Paper 1(1) Q2",
    topic: "Reacting Masses",
    hint: "Scale to 1 mole of hydrocarbon."
  },
  {
    id: 657,
    question: "2.920g Group II metal X -> 5.287g XCl<sub>2</sub>. What is metal X?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Cl = 35.5</td></tr></table>"],
    options: ["magnesium", "calcium", "strontium", "barium"],
    correctIndex: 2,
    explanation: "Mass Cl = 2.367g. Moles Cl = 0.0667. Moles X = 0.0333 (1:2 ratio). RAM = 2.92/0.0333 ≈ 87.6 (Sr).",
    source: "CIE AS MAY 2010 Paper 1(1) Q8",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Sr atomic mass 87.6."
  },
  {
    id: 658,
    question: "Compound J. 3.00g -> 4.40g CO<sub>2</sub> + 1.80g H<sub>2</sub>O. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["CH", "CHO", "CH<sub>2</sub>", "CH<sub>2</sub>O"],
    correctIndex: 3,
    explanation: "C: 1.2g (0.1 mol). H: 0.2g (0.2 mol). O: 3 - 1.4 = 1.6g (0.1 mol). CH<sub>2</sub>O.",
    source: "CIE AS MAY 2018 Paper 1(2) Q4",
    topic: "Reacting Masses",
    hint: "Don't forget to calculate Oxygen mass by difference."
  },
  {
    id: 659,
    question: "4.8g In + 1.0g O -> 5.8g Oxide. What is the RAM of In (if InO)?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>O = 16.0</td></tr></table>"],
    options: ["38", "77", "115", "154"],
    correctIndex: 1,
    explanation: "Moles O = 1/16 = 0.0625. If InO, moles In = 0.0625. M = 4.8/0.0625 = 76.8.",
    source: "CIE AS FEB 2021 Paper 1(2) Q4",
    topic: "Reacting Masses",
    hint: "Assume 1:1 ratio."
  },
  {
    id: 660,
    question: "35.6g Hydrated Na<sub>2</sub>CO<sub>3</sub> is 25.84% Na. What is the mass of water lost?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Na = 23.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["7.2 g", "10.6 g", "14.4 g", "21.2 g"],
    correctIndex: 2,
    explanation: "Na mass = 9.2g (0.4 mol). Na<sub>2</sub>CO<sub>3</sub> moles = 0.2. Mass anhydrous = 0.2 * 106 = 21.2g. Water = 35.6 - 21.2 = 14.4g.",
    source: "CIE AS OCT 2023 Paper 1(1) Q4",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate mass of sodium first."
  },
  {
    id: 661,
    question: "0.1 mol element reacts with Cl, mass increase 7.1g. What is the element?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Cl = 35.5</td></tr></table>"],
    options: ["Carbon", "Sodium", "Magnesium", "Aluminium"],
    correctIndex: 2,
    explanation: "7.1g Cl is 0.2 mol atoms. Ratio Element:Cl = 0.1:0.2 = 1:2. Mg forms MgCl<sub>2</sub>.",
    source: "Edexcel IAL JAN 2014 Paper 1 Q9",
    topic: "Reacting Masses",
    hint: "Valency of 2."
  },
  {
    id: 662,
    question: "What is the mass of Al<sub>2</sub>O<sub>3</sub> obtained from 9.0g Al?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Al = 27.0, O = 16.0</td></tr></table>"],
    options: ["11.3 g", "17.0 g", "25.0 g", "28.3 g"],
    correctIndex: 1,
    explanation: "Moles Al = 9/27 = 0.333. Moles Oxide = 0.166. Mass = 0.166 * 102 = 17g.",
    source: "HKCEE 1986 Paper 2 Q7",
    topic: "Reacting Masses",
    hint: "2Al -> 1 Al2O3."
  },
  {
    id: 663,
    question: "What is the max mass of water from 6.1g H<sub>2</sub> + 44.0g O<sub>2</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0</td></tr></table>"],
    options: ["22.0 g", "48.8 g", "49.5 g", "54.9 g"],
    correctIndex: 2,
    explanation: "H moles=3.05. O moles=1.375. O is limiting (needs 2.75 H). Water moles = 1.375*2 = 2.75. Mass = 2.75*18 = 49.5g.",
    source: "HKCEE 1988 Paper 2 Q5",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Identify limiting reagent. O2 is limiting."
  },
  {
    id: 664,
    question: "0.01 mol Ethanol burnt. What are the moles of CO<sub>2</sub> and H<sub>2</sub>O produced?",
    options: ["0.01, 0.03", "0.02, 0.03", "0.02, 0.06", "0.04, 0.06"],
    correctIndex: 1,
    explanation: "C<sub>2</sub>H<sub>5</sub>OH -> 2CO<sub>2</sub> + 3H<sub>2</sub>O. 0.01 -> 0.02 CO<sub>2</sub>, 0.03 H<sub>2</sub>O.",
    source: "HKCEE 1992 Paper 2 Q6",
    topic: "Reacting Masses",
    hint: "2 Carbons, 6 Hydrogens."
  },
  {
    id: 665,
    question: "What is the mass of Cu obtained from 0.40 mol CuO?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Cu = 63.5</td></tr></table>"],
    options: ["12.7 g", "15.9 g", "25.4 g", "31.8 g"],
    correctIndex: 2,
    explanation: "0.4 mol CuO -> 0.4 mol Cu. Mass = 0.4 * 63.5 = 25.4g.",
    source: "HKCEE 1997 Paper 2 Q28",
    topic: "Reacting Masses",
    hint: "1:1 stoichiometry."
  },
  {
    id: 666,
    question: "What is the mass of Pb obtained from 68.5g Pb<sub>3</sub>O<sub>4</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Pb = 207.2, O = 16.0</td></tr></table>"],
    options: ["20.7 g", "41.4 g", "62.1 g", "82.8 g"],
    correctIndex: 2,
    explanation: "Pb<sub>3</sub>O<sub>4</sub> (685.6). Moles = 0.1. Pb moles = 0.3. Mass = 0.3 * 207.2 = 62.16g.",
    source: "HKCEE 1998 Paper 2 Q20 modified",
    topic: "Reacting Masses",
    hint: "1 mol oxide gives 3 mol lead."
  },
  {
    id: 667,
    question: "What is the mass of Fe<sub>2</sub>O<sub>3</sub> required to produce 2.1g Fe?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>Fe = 55.8, O = 16.0</td></tr></table>"],
    options: ["3.0 g", "4.5 g", "6.0 g", "9.0 g"],
    correctIndex: 0,
    explanation: "Fe moles = 2.1/55.8 = 0.0376. Oxide moles = 0.0188. Mass = 0.0188 * 159.6 = 3.0g.",
    source: "HKCEE 1999 Paper 2 Q8 modified",
    topic: "Reacting Masses",
    hint: "2 Fe from 1 Fe2O3."
  },
  {
    id: 668,
    question: "What are the moles of HCl required to react with 1 mol Na<sub>2</sub>CO<sub>3</sub> + 1 mol NaHCO<sub>3</sub>?",
    options: ["1.5", "2.0", "3.0", "4.0"],
    correctIndex: 2,
    explanation: "Na<sub>2</sub>CO<sub>3</sub> needs 2 HCl. NaHCO<sub>3</sub> needs 1 HCl. Total 3.",
    source: "HKCEE 2001 Paper 2 Q15",
    topic: "Reacting Masses",
    hint: "Write balanced equations."
  },
  {
    id: 669,
    question: "What is the mass of water from 126g (NH<sub>4</sub>)<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, N = 14.0, O = 16.0, Cr = 52.0</td></tr></table>"],
    options: ["9 g", "18 g", "36 g", "72 g"],
    correctIndex: 2,
    explanation: "(NH<sub>4</sub>)<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> -> N<sub>2</sub> + Cr<sub>2</sub>O<sub>3</sub> + 4H<sub>2</sub>O. Molar mass 252. Moles = 0.5. Water moles = 2. Mass = 36g.",
    source: "HKCEE 2002 Paper 2 Q14",
    topic: "Reacting Masses",
    hint: "Decomposition gives 4 water molecules."
  },
  {
    id: 670,
    question: "What is the mass of O<sub>2</sub> for combustion of 48g CH<sub>4</sub>?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["48 g", "96 g", "192 g", "384 g"],
    correctIndex: 2,
    explanation: "CH<sub>4</sub> + 2O<sub>2</sub>. 48g CH<sub>4</sub> = 3 mol. Need 6 mol O<sub>2</sub>. Mass = 6 * 32 = 192g.",
    source: "HKCEE 2005 Paper 2 Q37 modified",
    topic: "Reacting Masses",
    hint: "1 mol methane needs 2 mol oxygen."
  },
  {
    id: 671,
    question: "Metal Y and Ca in same Group. Equal mass reacted, Y gives more H<sub>2</sub>. Correct deduction?",
    options: ["Y is more reactive", "Metallic bond Y weaker", "Atomic number Y > Ca", "RAM Y < Ca"],
    correctIndex: 3,
    explanation: "Moles metal = Mass/RAM. More H<sub>2</sub> means more moles metal. So RAM Y must be smaller than Ca (40).",
    source: "HKCEE 2007 Paper 2 Q5",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Lower atomic mass means more moles for the same mass."
  },
  {
    id: 672,
    question: "D + 2J -> R + 2Y. d grams D react with j grams J to give r grams R. What is the mass of Y?",
    options: ["d+j-r", "d+2j-r", "2(d+j-r)", "(d+j-r)/2"],
    correctIndex: 0,
    explanation: "Conservation of mass: d + j = r + mass_Y. Mass_Y = d + j - r.",
    source: "HKCEE 2007 Paper 2 Q11",
    topic: "Reacting Masses",
    hint: "Law of Conservation of Mass."
  },
  {
    id: 673,
    question: "11.9g M oxide (+2 ion) -> M + 2.7g water. What is the RAM of M?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, O = 16.0</td></tr></table>"],
    options: ["9.3", "24.3", "63.3", "137.3"],
    correctIndex: 2,
    explanation: "MO + H<sub>2</sub> -> M + H<sub>2</sub>O. Water moles = 0.15. Oxide moles = 0.15. Molar mass MO = 11.9/0.15 = 79.3. M = 79.3 - 16 = 63.3 (Cu).",
    source: "HKCEE 2008 Paper 2 Q16 modified",
    topic: "Reacting Masses",
    hint: "1:1 mole ratio."
  },
  {
    id: 674,
    question: "Equal mass Mg and Zn react with acid. Mg produces more gas. Mg more reactive.",
    options: ["Both true, explanation", "Both true, no explanation", "1 True 2 False", "1 False 2 True"],
    correctIndex: 1,
    explanation: "Mg (24) lighter than Zn (65). Equal mass -> More moles Mg -> More H<sub>2</sub>. 1 is True. 2 is True. Reactivity doesn't explain AMOUNT (moles do).",
    source: "HKCEE 2008 Paper 2 Q50",
    topic: "Reacting Masses",
    questionType: 'assertion-reason',
    hint: "Amount of gas depends on moles, not reactivity."
  },
  {
    id: 675,
    question: "What is the mass of methane required to give 0.90g water?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["0.40 g", "0.45 g", "0.75 g", "0.80 g"],
    correctIndex: 0,
    explanation: "Water moles = 0.05. CH<sub>4</sub> produces 2H<sub>2</sub>O. CH<sub>4</sub> moles = 0.025. Mass = 0.025 * 16 = 0.4g.",
    source: "HKCEE 2010 Paper 2 Q14",
    topic: "Reacting Masses",
    hint: "1 methane gives 2 waters."
  },
  {
    id: 676,
    question: "N moles Fe<sub>2</sub>O<sub>3</sub> react with 2N moles CO. How many moles of Fe are produced?",
    options: ["N", "2N", "2N/3", "4N/3"],
    correctIndex: 3,
    explanation: "Fe<sub>2</sub>O<sub>3</sub> + 3CO -> 2Fe + 3CO<sub>2</sub>. Ratio 1:3. 2N CO limits. 2N CO reacts with 2N/3 Oxide. Produces (2N/3)*2 = 4N/3 Fe.",
    source: "HKDSE 2014 Paper 1A Q4 modified",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "CO is the limiting reagent."
  },
  {
    id: 677,
    question: "1 mol hydrocarbon requires 9 mol O<sub>2</sub> for complete combustion. What is the formula?",
    options: ["C<sub>6</sub>H<sub>6</sub>", "C<sub>6</sub>H<sub>10</sub>", "C<sub>6</sub>H<sub>12</sub>", "C<sub>6</sub>H<sub>14</sub>"],
    correctIndex: 0,
    explanation: "C<sub>6</sub>H<sub>6</sub> + 7.5O<sub>2</sub>. C<sub>6</sub>H<sub>12</sub> + 9O<sub>2</sub> -> 6CO<sub>2</sub> + 6H<sub>2</sub>O. C (Option C) works.",
    source: "HKDSE 2016 Paper 1A Q9",
    topic: "Reacting Masses",
    hint: "General formula combustion: x + y/4 O2."
  },
  {
    id: 678,
    question: "2.53g NaHCO<sub>3</sub> heated -> 1.59g solid. What is the balanced equation?",
    options: ["NaOH + CO<sub>2</sub>", "Na<sub>2</sub>O<sub>2</sub> + ...", "Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub>", "Na<sub>2</sub>O + ..."],
    correctIndex: 2,
    explanation: "2NaHCO<sub>3</sub> -> Na<sub>2</sub>CO<sub>3</sub>. 2.53g (0.03 mol) -> 0.015 mol Na<sub>2</sub>CO<sub>3</sub> (1.59g). Matches.",
    source: "HKDSE 2019 Paper 1A Q6",
    topic: "Reacting Masses",
    hint: "Calculate expected mass of solid product."
  },
  {
    id: 679,
    question: "6.54g Zn + 0.1 mol AgNO<sub>3</sub>. Correct statement?",
    options: ["Zn reacted, no Ag+", "All Zn reacted, no Ag+", "All Zn reacted, some Ag+", "Mass Zn = Mass solid"],
    correctIndex: 0,
    explanation: "Zn 0.1 mol. Ag<sup>+</sup> 0.1 mol. Zn + 2Ag<sup>+</sup> -> Zn<sup>2+</sup> + 2Ag. 0.1 Zn needs 0.2 Ag<sup>+</sup>. Ag<sup>+</sup> limiting. Zn remains.",
    source: "HKDSE 2022 Paper 1A Q10",
    topic: "Reacting Masses",
    hint: "Zinc is in excess."
  },
  {
    id: 680,
    question: "What is the theoretical mass of H<sub>2</sub> from 13.5g Al + excess acid?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, Al = 27.0</td></tr></table>"],
    options: ["0.67 g", "0.75 g", "1.00 g", "1.50 g"],
    correctIndex: 3,
    explanation: "Al moles = 0.5. 2Al + 6H<sup>+</sup> -> 3H<sub>2</sub>. H<sub>2</sub> moles = 0.5 * 1.5 = 0.75. Mass = 1.5g.",
    source: "HKDSE 2024 Paper 1A Q3",
    topic: "Reacting Masses",
    hint: "2 Al gives 3 H2."
  },
  {
    id: 681,
    question: "0.164g M(NO<sub>3</sub>)<sub>2</sub> gives 2.5e-3 mol gas. What is the metal M?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>N = 14.0, O = 16.0</td></tr></table>"],
    options: ["Mg", "Ca", "Sr", "Ba"],
    correctIndex: 1,
    explanation: "2M(NO<sub>3</sub>)<sub>2</sub> -> 2MO + 4NO<sub>2</sub> + O<sub>2</sub>. 2 mol -> 5 mol gas. 2.5e-3 gas means 1e-3 salt. Molar Mass = 0.164/0.001 = 164. M + 2(14+48) = 164. M + 124 = 164. M = 40 (Ca).",
    source: "HKDSE 2024 Paper 1A Q6",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Ratio salt:gas is 2:5."
  },
  {
    id: 682,
    question: "Ag from Ag<sub>2</sub>S (85% yield). Need 15.0g Ag. What is the mass of Ag<sub>2</sub>S required?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>S = 32.1, Ag = 107.9</td></tr></table>"],
    options: ["14.6 g", "17.2 g", "20.3 g", "34.5 g"],
    correctIndex: 2,
    explanation: "Target Ag = 15g (0.139 mol). Theoretical Ag needed = 0.139/0.85 = 0.163 mol. Ag<sub>2</sub>S moles = 0.0817. Mass = 0.0817 * 247.9 ≈ 20.3g.",
    source: "HKDSE 2025 Paper 1A Q5",
    topic: "Reacting Masses",
    hint: "Account for yield percentage."
  },
  {
    id: 683,
    question: "1 mol NaN<sub>3</sub> decomposes. What are the moles of N<sub>2</sub> produced?",
    options: ["1.5", "1.6", "3.2", "4.0"],
    correctIndex: 1,
    explanation: "2NaN<sub>3</sub> -> 2Na + 3N<sub>2</sub>. 1 mol -> 1.5 N<sub>2</sub>. Then Na reacts with KNO<sub>3</sub>... Total N<sub>2</sub> from 10Na is 1. Scaled down... 1 mol NaN3 -> 1.5 + 0.1 = 1.6 mol.",
    source: "CIE AS OCT 2017 Paper 1(2) Q3",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Consider both reaction stages."
  },
  {
    id: 684,
    question: "C<sub>6</sub>H<sub>12</sub> combustion. What is the ratio mass P (water absorbed) / Q (CO2 absorbed)?",
    options: ["0.41", "0.82", "1.2", "2.4"],
    correctIndex: 0,
    explanation: "C<sub>6</sub>H<sub>12</sub> -> 6CO<sub>2</sub> (264g) + 6H<sub>2</sub>O (108g). Ratio 108/264 ≈ 0.41.",
    source: "CIE AS OCT 2018 Paper 1(1) Q3",
    topic: "Reacting Masses",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q184.jpg",
    hint: "CaCl2 absorbs water, Soda Lime absorbs CO2."
  },
  {
    id: 685,
    question: "5.0g Carbonates. Which gives the greatest mass loss?",
    options: ["BaCO<sub>3</sub>", "CuCO<sub>3</sub>", "Li<sub>2</sub>CO<sub>3</sub>", "MgCO<sub>3</sub>"],
    correctIndex: 3,
    explanation: "MgCO<sub>3</sub> has lowest molar mass (84.3). Most moles -> Most CO<sub>2</sub> lost.",
    source: "CIE AS OCT 2018 Paper 1(1) Q4",
    topic: "Reacting Masses",
    hint: "Smallest molar mass gives most moles for fixed mass."
  },
  {
    id: 686,
    question: "1.0g samples. Which gives the largest volume of CO<sub>2</sub>?",
    options: ["CaCO<sub>3</sub>", "Li<sub>2</sub>CO<sub>3</sub>", "MgCO<sub>3</sub>", "Na<sub>2</sub>CO<sub>3</sub>"],
    correctIndex: 1,
    explanation: "Li<sub>2</sub>CO<sub>3</sub> (73.8). MgCO<sub>3</sub> (84.3). Li has lowest Molar Mass -> most moles -> most CO<sub>2</sub>.",
    source: "CIE AS MAY 2023 Paper 1(2) Q5",
    topic: "Reacting Masses",
    hint: "Lowest Molar Mass."
  },
  {
    id: 687,
    question: "27g CxHy -> 88g CO<sub>2</sub> + 27g H<sub>2</sub>O. What is the formula?",
    statements: ["<table class='question-table'><tr><th>Relative atomic mass</th></tr><tr><td>H = 1.0, C = 12.0, O = 16.0</td></tr></table>"],
    options: ["CH<sub>4</sub>", "C<sub>2</sub>H<sub>6</sub>", "C<sub>4</sub>H<sub>6</sub>", "C<sub>6</sub>H<sub>6</sub>"],
    correctIndex: 2,
    explanation: "C: 24g (2 mol). H: 3g (3 mol). Ratio 2:3. C<sub>4</sub>H<sub>6</sub> fits.",
    source: "Edexcel IAL JUN 2014 Paper 1 Q8",
    topic: "Reacting Masses",
    hint: "Calculate mass of C and H."
  },
  {
    id: 688,
    question: "12.5g Cyclohexanol -> Cyclohexene. 51.2% yield. What is the mass produced?",
    options: ["5.25 g", "6.40 g", "7.80 g", "10.25 g"],
    correctIndex: 0,
    explanation: "Theoretical = 12.5 * (82/100) = 10.25g. Actual = 10.25 * 0.512 ≈ 5.25g.",
    source: "Edexcel IAL MAY 2021 Paper 1 Q15",
    topic: "Reacting Masses",
    hint: "Apply yield percentage."
  },
  {
    id: 689,
    question: "Mohr's salt. 2.78g FeSO<sub>4</sub>. 80% yield. What is the mass produced?",
    options: ["2.22 g", "2.78 g", "3.14 g", "3.92 g"],
    correctIndex: 2,
    explanation: "FeSO<sub>4</sub>.7H<sub>2</sub>O (278). Moles = 0.01. Mohr's salt (392). Theoretical = 3.92g. 80% = 3.14g.",
    source: "Edexcel IAL OCT 2016 Paper 1 Q1(a)",
    topic: "Reacting Masses",
    isChallenge: true,
    hint: "Calculate molar mass of Mohr's salt."
  },
  {
    id: 690,
    question: "12 H<sub>2</sub> + 5 O<sub>2</sub> react. What is the final mixture?",
    options: ["10 H<sub>2</sub>O + 2 H<sub>2</sub>", "10 H<sub>2</sub>O + 1 H<sub>2</sub>", "...", "..."],
    correctIndex: 0,
    explanation: "2H<sub>2</sub> + O<sub>2</sub> -> 2H<sub>2</sub>O. 5 O<sub>2</sub> react with 10 H<sub>2</sub>. 2 H<sub>2</sub> remain. 10 H<sub>2</sub>O formed. Diagram A shows this.",
    source: "IB HL MAY 2010 TZ1 Paper 1 Q3",
    topic: "Reacting Masses",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q190.jpg",
    hint: "Oxygen is the limiting reagent."
  },

  // ==========================================
  // 3.4 Corrosion of Metals and their Protection
  // ==========================================
  {
    id: 691,
    question: "In which of the following cases would the rusting of the iron nail be most rapid?",
    options: ["Iron with Silver", "Iron with Copper", "Iron with Copper (salt)", "Iron with Copper (wire)"],
    correctIndex: 1,
    explanation: "Diagram B shows Iron connected to Copper wire in NaCl(aq). Salt water accelerates rusting + large potential difference.",
    source: "HKCEE 1988 Paper Q13",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q191.jpg",
    hint: "Salt water speeds up ionic movement. Coupling with a less reactive metal accelerates rusting."
  },
  {
    id: 692,
    question: "Which process slows down corrosion of iron nail?",
    statements: ["(1) painting", "(2) zinc coating", "(3) copper wrapping", "(4) distilled water"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (4)", "(1), (3), (4)"],
    correctIndex: 0,
    explanation: "Painting and Zinc protect. Copper accelerates (sacrificial anode... wait, Copper is cathode, Iron corrodes). Distilled water still allows rusting.",
    source: "HKCEE 1989 Paper Q37",
    topic: "Corrosion of Metals and their Protection",
    hint: "Zinc provides sacrificial protection."
  },
  {
    id: 693,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Sea water can corrode ships more quickly than fresh water.",
      "Sodium chloride in sea water speeds up the corrosion of iron."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 0,
    explanation: "Ions in sea water increase conductivity, accelerating the electrochemical rusting process.",
    source: "HKCEE 1990 Paper 2 Q49",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Electrolytes facilitate electron flow."
  },
  {
    id: 694,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "When a piece of iron wire coupled with a piece of tin wire is left in the air, iron does not corrode.",
      "Tin prevents iron from corrosion by sacrificial protection."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 3,
    explanation: "Tin is LESS reactive than Iron. It accelerates Iron corrosion if coupled. Iron corrodes.",
    source: "HKCEE 1995 Paper 2 Q45",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Sacrificial protection requires a MORE reactive metal."
  },
  {
    id: 695,
    question: "Metal wires in gel. Which statements correct?",
    statements: ["(1) Dish I (Fe/Mg) Fe no corrode", "(2) Dish II (Fe/Cu) Fe corrodes", "(3) Dish III (Fe/Fe) no corrode"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (3)", "(1), (2), (3)"],
    correctIndex: 0,
    explanation: "Dish I: Mg protects Fe. Dish II: Cu accelerates Fe corrosion. Dish III: Fe corrodes (normal). So (3) is false.",
    source: "HKCEE 1993 Paper 2 Q20",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q195.jpg",
    hint: "Magnesium is a sacrificial anode."
  },
  {
    id: 696,
    question: "Dish II (Fe/Cu). What are the colours observed?",
    options: ["pink / blue", "blue / pink", "pink / none", "blue / none"],
    correctIndex: 1,
    explanation: "Fe corrodes -> Fe<sup>2+</sup> (Blue with Ferricyanide). Cu is cathode -> OH<sup>-</sup> (Pink with Phenolphthalein).",
    source: "HKCEE 1993 Paper 2 Q21",
    topic: "Corrosion of Metals and their Protection",
    hint: "Iron(II) turns hexacyanoferrate(III) blue. OH- turns phenolphthalein pink."
  },
  {
    id: 697,
    question: "Zinc blocks on oil platforms because...",
    options: ["zinc protects steel", "zinc more resistant", "zinc harder", "zinc unreactive"],
    correctIndex: 0,
    explanation: "Sacrificial protection.",
    source: "HKCEE 1996 Paper 2 Q8",
    topic: "Corrosion of Metals and their Protection",
    hint: "Sacrificial protection."
  },
  {
    id: 698,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "During anodisation, aluminium oxide on the surface is reduced to aluminium.",
      "The resistance of aluminium to corrosion can be enhanced by anodisation."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "Anodisation THICKENS the oxide layer (Oxidation), not reduces it.",
    source: "HKCEE 1996 Paper 2 Q47",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Anodisation involves oxidation at the anode."
  },
  {
    id: 699,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "The body of a motor car corrodes faster if salt is sprinkled on roads.",
      "Common salt and water form a conducting solution."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 0,
    explanation: "Conducting solution speeds up ion flow required for rusting.",
    source: "HKCEE 1997 Paper 2 Q48",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Electrolytes accelerate rusting."
  },
  {
    id: 700,
    question: "Iron prevented from rusting by sacrificial protection?",
    options: ["Copper rivets", "Lead blocks", "Zinc plated", "Tin cans"],
    correctIndex: 2,
    explanation: "Zinc is more reactive than Iron (Galvanising is a form of sacrificial protection when scratched).",
    source: "HKCEE 1999 Paper 2 Q22",
    topic: "Corrosion of Metals and their Protection",
    hint: "Look for a metal more reactive than Iron."
  },
  {
    id: 701,
    question: "Tin coating on food cans because...",
    options: ["Tin more reactive", "Tin ions non-toxic", "Alloy formed", "Sacrificial"],
    correctIndex: 1,
    explanation: "Zinc is toxic. Tin is non-toxic.",
    source: "HKCEE 2000 Paper 2 Q3",
    topic: "Corrosion of Metals and their Protection",
    hint: "Safety of food packaging."
  },
  {
    id: 702,
    question: "Which iron nail rusts most slowly?",
    options: ["Tin wire", "Copper wire", "Zinc wire", "Lead wire"],
    correctIndex: 2,
    explanation: "Zinc protects iron (Sacrificial). Others accelerate it.",
    source: "HKCEE 2001 Paper 2 Q30",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q202.jpg",
    hint: "Only Zinc is more reactive than Iron."
  },
  {
    id: 703,
    question: "Which statement about Aluminium is correct?",
    options: ["Stainless steel", "Enhanced by anodisation", "Most abundant", "Oxide layer formed"],
    correctIndex: 3,
    explanation: "Oxide layer forms naturally. D is correct.",
    source: "HKCEE 2002 Paper 2 Q8",
    topic: "Corrosion of Metals and their Protection",
    hint: "Aluminium has a protective oxide layer."
  },
  {
    id: 704,
    question: "Which nail corrodes most readily?",
    options: ["Iron", "Copper connected", "Zinc connected", "Carbon connected"],
    correctIndex: 1,
    explanation: "Copper connected (noble) accelerates rusting.",
    source: "HKCEE 2003 Paper 2 Q9",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q204.jpg",
    hint: "Coupling with a less reactive substance accelerates rusting."
  },
  {
    id: 705,
    question: "What is the indicator colour if nail rusts?",
    options: ["Yellow", "Brown", "Red", "Blue"],
    correctIndex: 3,
    explanation: "Rusting produces Fe<sup>2+</sup>. Ferricyanide turns blue.",
    source: "HKCEE 2005 Paper 2 Q10",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q205.jpg",
    hint: "Turnbull's blue."
  },
  {
    id: 706,
    question: "In which dishes does the nail rust?",
    options: ["(1) Ag", "(2) Zn", "(3) Cu", "(4) Mg"],
    correctIndex: 2,
    explanation: "Rusts with Ag and Cu (Less reactive). Protected by Zn and Mg. So (1) and (3).",
    source: "HKCEE 2005 Paper 2 Q11",
    topic: "Corrosion of Metals and their Protection",
    hint: "Rusts if connected to less reactive metal."
  },
  {
    id: 707,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Anodisation enhances corrosion resistance.",
      "Anodisation forms protective oxide layer."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 0,
    explanation: "Thick oxide layer protects Al.",
    source: "HKCEE 2005 Paper 2 Q48",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "The oxide layer is impermeable to air and water."
  },
  {
    id: 708,
    question: "Which of the following is a change after anodisation?",
    options: ["Conductivity increases", "Tensile strength", "Easily dyed", "Easily oxidised"],
    correctIndex: 2,
    explanation: "Porous oxide layer absorbs dye.",
    source: "HKCEE 2006 Paper 2 Q34",
    topic: "Corrosion of Metals and their Protection",
    hint: "Anodised aluminium can be coloured."
  },
  {
    id: 709,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Galvanised iron used for food cans.",
      "Zinc prevents rusting by sacrificial protection."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "Galvanised iron NOT used for food (Zinc toxic). Statement 1 False.",
    source: "HKCEE 2007 Paper 2 Q48",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Zinc ions are poisonous."
  },
  {
    id: 710,
    question: "Which rust prevention method does NOT match?",
    options: ["Painting gate", "Greasing machinery", "Zinc plating food can", "Chromium plating car bumper"],
    correctIndex: 2,
    explanation: "Zinc is toxic.",
    source: "HKCEE 2009 Paper 2 Q6",
    topic: "Corrosion of Metals and their Protection",
    hint: "Food cans are usually Tin-plated."
  },
  {
    id: 711,
    question: "What are the half equations for rusting?",
    statements: ["(1) Fe -> Fe3+", "(2) Fe -> Fe2+", "(3) Fe2+ -> Fe3+"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (3)", "(1), (2), (3)"],
    correctIndex: 2,
    explanation: "Fe -> Fe<sup>2+</sup> first. Then Fe<sup>2+</sup> -> Fe<sup>3+</sup>.",
    source: "HKCEE 2009 Paper 2 Q20",
    topic: "Corrosion of Metals and their Protection",
    hint: "Iron loses 2 electrons initially."
  },
  {
    id: 712,
    question: "What are the reasons to use Anodised Al vs Iron for windows?",
    statements: ["(1) Cheaper extraction", "(2) More corrosion resistant", "(3) Harder"],
    options: ["(1) only", "(2) only", "(1) and (3)", "(2) and (3)"],
    correctIndex: 1,
    explanation: "Al extraction is expensive. Main reason is corrosion resistance.",
    source: "HKCEE 2009 Paper 2 Q41",
    topic: "Corrosion of Metals and their Protection",
    hint: "Aluminium doesn't rust."
  },
  {
    id: 713,
    question: "Which Anodisation statements are correct?",
    statements: ["(1) Electrolyte H2SO4", "(2) Oxide layer formed", "(3) Al connected to Negative"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (3)", "All"],
    correctIndex: 0,
    explanation: "Al must be Anode (Positive). (3) is False.",
    source: "HKCEE 2009 Paper 2 Q47",
    topic: "Corrosion of Metals and their Protection",
    hint: "Anodisation happens at the Anode (+)."
  },
  {
    id: 714,
    question: "Why are Zinc blocks used on ships?",
    options: ["Zn accepts electrons", "Zn prevents Fe losing electrons", "Zn separates Fe from air", "Zn removes oxygen"],
    correctIndex: 1,
    explanation: "Zn loses electrons (oxidised) instead of Fe. Fe stays reduced.",
    source: "HKCEE 2011 Paper 2 Q36",
    topic: "Corrosion of Metals and their Protection",
    hint: "Zinc is the sacrificial anode."
  },
  {
    id: 715,
    question: "What are the advantages of anodised cans?",
    statements: ["(1) Dyed easily", "(2) Hardness increased", "(3) Corrosion resistance"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (3)", "All"],
    correctIndex: 3,
    explanation: "All are advantages.",
    source: "HKCEE 2011 Paper 2 Q46",
    topic: "Corrosion of Metals and their Protection",
    hint: "Anodisation improves surface properties."
  },
  {
    id: 716,
    question: "Which combinations are correct?",
    options: ["(1) Al window - cathodic", "(2) Galvanised bucket - sacrificial", "(3) Tin can - alloying"],
    correctIndex: 1,
    explanation: "Al is Anodisation (not cathodic). Galvanised is sacrificial. Tin is plating (barrier). Only (2) matches.",
    source: "HKDSE 2012 Paper 1A Q16",
    topic: "Corrosion of Metals and their Protection",
    hint: "Identify the protection mechanism."
  },
  {
    id: 717,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Iron corrodes faster than copper in hexane.",
      "Iron oxidised more readily than copper."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "Hexane is organic, no ions/water/corrosion. Statement 1 False. Statement 2 True.",
    source: "HKDSE 2012 Paper 1A Q23",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Rusting requires water and oxygen."
  },
  {
    id: 718,
    question: "What is the set-up for anodising?",
    options: ["A", "B", "C", "D"],
    correctIndex: 1,
    explanation: "Anode (+), Acid electrolyte. Al object at Anode. B matches.",
    source: "HKDSE 2013 Paper 1A Q6",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q218.jpg",
    hint: "Object must be positive."
  },
  {
    id: 719,
    question: "Which methods are for bicycle rust prevention?",
    options: ["Painting/Greasing", "Painting/Galvanising", "Tin/Greasing", "Tin/Galvanising"],
    correctIndex: 0,
    explanation: "Frame painted. Gear greased (needs movement).",
    source: "HKDSE 2013 Paper 1A Q7",
    topic: "Corrosion of Metals and their Protection",
    hint: "Gears need lubrication."
  },
  {
    id: 720,
    question: "Gel with indicators. Iron nail. Which colour is NOT observed?",
    options: ["Blue", "Pink", "Grey", "Yellow"],
    correctIndex: 2,
    explanation: "Blue (Fe<sup>2+</sup>), Pink (OH<sup>-</sup>), Yellow (Indicator/Background). Grey (Fe metal) is not 'developed'.",
    source: "HKDSE 2015 Paper 1A Q5",
    topic: "Corrosion of Metals and their Protection",
    hint: "Grey is the colour of the nail itself."
  },
  {
    id: 721,
    question: "What is the corrosion rate order?",
    options: ["Z < Y < X", "Y < Z < X", "Z < X < Y", "X < Z < Y"],
    correctIndex: 0,
    explanation: "X (AgNO<sub>3</sub>): Ag deposits (Cell formed) -> Fast. Y (Zn(NO<sub>3</sub>)<sub>2</sub>): Zn protects -> Slow/None. Z (Water): Normal. Order Y < Z < X.",
    source: "HKDSE 2014 Paper 1A Q3",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q221.jpg",
    hint: "Ions increase rate. Displacement creates galvanic cell."
  },
  {
    id: 722,
    question: "Which hook corrodes first?",
    options: ["Fe (1) on Al", "Fe (2) on Cu", "Cu (3) on Al", "Cu (4) on Fe"],
    correctIndex: 1,
    explanation: "Fe on Cu: Fe anodic (corrodes). Fe on Al: Al anodic. Cu on Al: Al anodic. Cu on Fe: Fe anodic. (2) and (4) Fe corrodes. In (2) Fe is small hook on large Cu board -> High current density -> Very fast.",
    source: "HKDSE 2015 Paper 1A Q7",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q222.jpg",
    hint: "Small anode, large cathode = Rapid corrosion."
  },
  {
    id: 723,
    question: "Why is Tin plating used?",
    options: ["Sacrificial", "Barrier", "Tin higher reactivity", "Alloy"],
    correctIndex: 1,
    explanation: "Tin is barrier. Not sacrificial (Tin is below Iron).",
    source: "HKDSE 2016 Paper 1A Q5",
    topic: "Corrosion of Metals and their Protection",
    hint: "Tin is less reactive than Iron."
  },
  {
    id: 724,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "During anodisation, aluminium oxide is reduced.",
      "Corrosion resistance enhanced."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 2,
    explanation: "Oxide is built up (oxidised Al), not reduced. Statement 1 False.",
    source: "HKDSE 2016 Paper 1A Q23",
    topic: "Corrosion of Metals and their Protection",
    questionType: 'assertion-reason',
    hint: "Anodisation is an oxidation process."
  },
  {
    id: 725,
    question: "Which are the Fe vs Mg statements?",
    options: ["Fe ductile, Mg not", "Fe corrodes less readily", "Mg more abundant", "Both form multiple cations"],
    correctIndex: 1,
    explanation: "Mg is much more reactive -> corrodes faster. Fe corrodes less readily.",
    source: "HKDSE 2018 Paper 1A Q7 modified",
    topic: "Corrosion of Metals and their Protection",
    hint: "Magnesium is higher in the reactivity series."
  },
  {
    id: 726,
    question: "Which will corrode fastest?",
    options: ["95% Alcohol", "1M NaNO3", "1M NaNO3 + Cu rod", "1M NaNO3 + Cu rod (wire)"],
    correctIndex: 3,
    explanation: "Fe coupled with Cu in electrolyte. Sacrificial anode effect (Fe corrodes).",
    source: "HKDSE 2017 Paper 1A Q13",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q226.jpg",
    hint: "Contact with Copper accelerates rusting."
  },
  {
    id: 727,
    question: "Which will slow down corrosion?",
    statements: ["(1) Connect to Lead", "(2) Copper plating", "(3) Positive terminal"],
    options: ["(1) only", "(2) only", "(1) and (3)", "(2) and (3)"],
    correctIndex: 1,
    explanation: "(1) Pb lower reactivity -> Fe corrodes. (2) Coating protects. (3) Positive = Anode -> Oxidation -> Corrosion.",
    source: "HKDSE 2019 Paper 1A Q15 modified",
    topic: "Corrosion of Metals and their Protection",
    hint: "The object to be protected should be the Cathode."
  },
  {
    id: 728,
    question: "In the Balloon exp, which shows the fastest rust?",
    options: ["H2 + Petrol", "H2 + Water", "O2 + Petrol", "O2 + Water"],
    correctIndex: 3,
    explanation: "Rusting needs O<sub>2</sub> and Water.",
    source: "HKDSE 2020 Paper 1A Q8",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q228.jpg",
    hint: "Rusting requirements."
  },
  {
    id: 729,
    question: "Why does Al oxide protect but Fe oxide doesn't?",
    statements: ["(1) Firm adhesion", "(2) Solubility", "(3) Structure"],
    options: ["(1) only", "(2) only", "(1) and (3)", "(2) and (3)"],
    correctIndex: 0,
    explanation: "Al oxide is non-porous and adheres. Rust flakes off.",
    source: "HKDSE 2021 Paper 1A Q18",
    topic: "Corrosion of Metals and their Protection",
    hint: "Rust is porous and flaky."
  },
  {
    id: 730,
    question: "Which underground pipe protection is best?",
    options: ["(1) Graphite", "(2) Ag", "(3) Mg"],
    correctIndex: 2,
    explanation: "Mg is sacrificial anode. Graphite/Ag accelerate corrosion.",
    source: "HKDSE 2023 Paper 1A Q21",
    topic: "Corrosion of Metals and their Protection",
    hasDiagram: true,
    imagePath: "topic3/PP3_Q230.jpg",
    hint: "Need a more reactive metal."
  },
  {
    id: 731,
    question: "Which of the following CANNOT prevent corrosion?",
    options: ["Vinegar", "Oil", "Zinc", "Negative pole"],
    correctIndex: 0,
    explanation: "Vinegar (Acid) accelerates corrosion.",
    source: "HKDSE 2025 Paper 1A Q15",
    topic: "Corrosion of Metals and their Protection",
    hint: "Acids react with metals."
  }
];
