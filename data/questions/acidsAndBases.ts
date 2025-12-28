
import { Question } from '../../types';

export const acidsAndBasesQuestions: Question[] = [
  // ==========================================
  // 4.1 Introduction to Acids and Alkalis
  // ==========================================
  {
    id: 801,
    question: "When dry hydrogen chloride gas dissolves in an organic solvent, the solution formed",
    options: ["contains hydrogen chloride molecules.", "conducts electricity.", "is greenish yellow in colour.", "gives a yellow precipitate with silver nitrate solution."],
    correctIndex: 0,
    explanation: "Hydrogen chloride dissolves in organic solvents as molecules (no ionization), so it does not conduct electricity or show acidic properties.",
    source: "HKCEE 1987 Paper 2 Q15 modified",
    topic: "Introduction to Acids and Alkalis",
    hint: "Ionization of acids requires water."
  },
  {
    id: 802,
    question: "Hydrochloric acid is prepared in the laboratory by bubbling hydrogen chloride gas into water using an inverted funnel as shown below:<br/>The main purpose of using an inverted funnel is to",
    options: ["obtain a more concentrated solution.", "increase the rate at which the gas dissolves in water.", "increase the solubility of the gas in water.", "prevent sucking back of water."],
    correctIndex: 3,
    explanation: "The inverted funnel prevents sucking back (backflow) of water into the hot reaction vessel, which could cause cracking.",
    source: "HKCEE 1989 Paper 2 Q17",
    topic: "Introduction to Acids and Alkalis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q2.jpg",
    hint: "Think about safety and pressure differences."
  },
  {
    id: 803,
    question: "Sulphuric acid is NOT used to prepare carbon dioxide from limestone because",
    options: ["the reaction between sulphuric acid and limestone is reversible.", "the reaction between sulphuric acid and limestone is too vigorous.", "sulphuric acid is a strong oxidising agent.", "an insoluble product is formed which stops further reaction."],
    correctIndex: 3,
    explanation: "Calcium sulphate is insoluble and coats the limestone, stopping the reaction.",
    source: "HKCEE 1990 Paper 2 Q16",
    topic: "Introduction to Acids and Alkalis",
    hint: "What is the solubility of calcium sulphate?"
  },
  {
    id: 804,
    question: "If dilute hydrochloric acid gets into a student’s eye during an experiment, the first thing the student should do is to",
    options: ["dial 999 for help.", "wash the eye with water.", "wash the eye with dilute ammonia solution.", "wash the eye with dilute sodium hydroxide solution."],
    correctIndex: 1,
    explanation: "Immediate washing with large amounts of water is the standard first aid for chemicals in the eye.",
    source: "HKCEE 1990 Paper 2 Q44",
    topic: "Introduction to Acids and Alkalis",
    hint: "Do not add another chemical to the eye."
  },
  {
    id: 805,
    question: "Which of the following statements about hydrogen chloride is/are correct?",
    statements: ["(1) It forms dense white fumes with ammonia gas.", "(2) It dissolves in an organic solvent to form H<sup>+</sup> and Cl<sup>-</sup> ions.", "(3) It turns dry blue litmus paper red."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "(1) HCl(g) + NH<sub>3</sub>(g) -> NH<sub>4</sub>Cl(s) (white fumes). (2) No ionization in organic solvent. (3) Dry litmus needs water to show acidity.",
    source: "HKCEE 1991 Paper 2 Q45",
    topic: "Introduction to Acids and Alkalis",
    hint: "Acidity requires water."
  },
  {
    id: 806,
    question: "Consider the following statements and choose the best answer:",
    statements: ["The basicity of ethanoic acid is four.", "One molecule of ethanoic acid contains four atoms of hydrogen."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Ethanoic acid (CH<sub>3</sub>COOH) is monobasic (only the carboxyl H is ionizable). It does contain 4 hydrogens total.",
    source: "HKCEE 1995 Paper 2 Q46",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Basicity refers to the number of ionizable hydrogen atoms."
  },
  {
    id: 807,
    question: "Consider the following statements and choose the best answer:",
    statements: ["If a student accidentally spills some hydrochloric acid on his hand, he should immediately wash his hand with sodium hydroxide solution.", "Sodium hydroxide solution can neutralise hydrochloric acid."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Never use strong alkalis like NaOH on skin as they are corrosive. Wash with water. Statement 2 is chemically true but not the right procedure.",
    source: "HKCEE 1995 Paper 2 Q49",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Safety first: NaOH is corrosive."
  },
  {
    id: 808,
    question: "Phosphoric acid is a tribasic acid. Which of the following formulae is INCORRECT?",
    options: ["CaH<sub>2</sub>PO<sub>4</sub>", "Mg<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>", "(NH<sub>4</sub>)<sub>2</sub>HPO<sub>4</sub>", "Na<sub>2</sub>HPO<sub>4</sub>"],
    correctIndex: 0,
    explanation: "Ca is +2. H<sub>2</sub>PO<sub>4</sub><sup>-</sup> is -1. Formula should be Ca(H<sub>2</sub>PO<sub>4</sub>)<sub>2</sub>. The incorrect option A has formula CaH<sub>2</sub>PO<sub>4</sub>.",
    source: "HKCEE 2001 Paper 2 Q23 modified",
    topic: "Introduction to Acids and Alkalis",
    hint: "Check the valencies. Calcium is +2."
  },
  {
    id: 809,
    question: "Consider the following statements and choose the best answer:",
    statements: ["The basicity of methanoic acid (HCOOH) is different from that of ethanoic acid.", "The number of hydrogen atoms in a molecule of methanoic acid is different from that in a molecule of ethanoic acid."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Both are monobasic (1 ionizable H). Methanoic (2 H total), Ethanoic (4 H total).",
    source: "HKCEE 2002 Paper 2 Q48",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Both -COOH groups contribute 1 ionizable H."
  },
  {
    id: 810,
    question: "When solid citric acid is added to an aqueous solution of sodium hydrogencarbonate, the mixture fizzes. Which of the following ions/compounds are responsible for the fizz?",
    statements: ["(1) sodium ions", "(2) hydrogencarbonate ions", "(3) citric acid", "(4) water"],
    options: ["(1), (2) and (3) only", "(1), (3) and (4) only", "(2), (3) and (4) only", "(1), (2), (3) and (4)"],
    correctIndex: 2,
    explanation: "Water is needed for ionization. Citric acid provides H<sup>+</sup>. Hydrogencarbonate releases CO<sub>2</sub>. Sodium ions are spectator.",
    source: "HKCEE 2004 Paper 2 Q44",
    topic: "Introduction to Acids and Alkalis",
    hint: "Acids need water to behave as acids."
  },
  {
    id: 811,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Methanoic acid (HCOOH) is a non-electrolyte.", "Methanoic acid is a covalent compound."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Methanoic acid is a weak electrolyte (partially ionizes). It is a covalent compound.",
    source: "HKCEE 2004 Paper 2 Q46",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Weak acids conduct electricity poorly, but they are electrolytes."
  },
  {
    id: 812,
    question: "Which of the following compounds has the highest basicity?",
    options: ["HCl", "HCOOH", "H<sub>2</sub>SO<sub>4</sub>", "CH<sub>3</sub>COOH"],
    correctIndex: 2,
    explanation: "H<sub>2</sub>SO<sub>4</sub> is dibasic (2). Others are monobasic (1).",
    source: "HKCEE 2005 Paper 2 Q14",
    topic: "Introduction to Acids and Alkalis",
    hint: "Count the ionizable hydrogens."
  },
  {
    id: 813,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Citric acid is an electrolyte.", "When citric acid is dissolved in water, citric acid molecules become mobile."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 1,
    explanation: "It is an electrolyte because it IONIZES in water, not just because molecules become mobile.",
    source: "HKCEE 2005 Paper 2 Q29",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Conductivity requires ions, not just neutral molecules."
  },
  {
    id: 814,
    question: "Which of the following pairs of substances would NOT react together?",
    options: ["copper, dilute ethanoic acid", "copper(II) oxide, dilute ethanoic acid", "copper(II) hydroxide, dilute sulphuric acid", "copper(II) carbonate, dilute sulphuric acid"],
    correctIndex: 0,
    explanation: "Copper is below hydrogen in reactivity series, so it does not react with dilute acids.",
    source: "HKCEE 2005 Paper 2 Q38",
    topic: "Introduction to Acids and Alkalis",
    hint: "Metals below Hydrogen do not react with dilute acids."
  },
  {
    id: 815,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Solid citric acid reacts with magnesium to give hydrogen.", "Citric acid contains ionisable hydrogen atoms."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "Solid acid does not ionize and thus does not react with metals to give hydrogen. Needs water.",
    source: "HKCEE 2006 Paper 2 Q28",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Acids require water to manifest acidic properties."
  },
  {
    id: 816,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Carbon dioxide can effectively be prepared by the action of dilute sulphuric acid on calcium carbonate.", "Carbonates react with dilute acids to give carbon dioxide."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 2,
    explanation: "H<sub>2</sub>SO<sub>4</sub> + CaCO<sub>3</sub> forms insoluble CaSO<sub>4</sub>, preventing further reaction.",
    source: "HKCEE 2006 Paper 2 Q48",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Insoluble layer stops reaction."
  },
  {
    id: 817,
    question: "The basicity of an acid is",
    options: ["a value to express the concentration of the acid.", "the number of hydrogen atoms in one acid molecule.", "the number of moles of any base which can completely react with one mole of the acid.", "the number of hydrogen ions which can be produced by complete ionisation of one acid molecule."],
    correctIndex: 3,
    explanation: "Basicity is the number of ionizable H<sup>+</sup> ions per molecule.",
    source: "HKCEE 2008 Paper 2 Q17",
    topic: "Introduction to Acids and Alkalis",
    hint: "Not all hydrogen atoms in a molecule are acidic (e.g., CH3COOH)."
  },
  {
    id: 818,
    question: "When calcium granules are added to water, colourless gas bubbles are formed. The mixture is then filtered to obtain a clear solution. Which of the following is correct if excess dilute hydrochloric acid is added to the clear solution?",
    options: ["Gas bubbles are formed.", "There is no visible change.", "A white precipitate is formed.", "The clear solution turns brick red."],
    correctIndex: 1,
    explanation: "Clear solution is Ca(OH)<sub>2</sub>. Acid neutralizes it. No gas or precipitate formed.",
    source: "HKCEE 2008 Paper 2 Q33",
    topic: "Introduction to Acids and Alkalis",
    hint: "Acid + Alkali -> Salt + Water."
  },
  {
    id: 819,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Solid citric acid can turn dry blue litmus paper red.", "Solid citric acid contains hydrogen ions."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 3,
    explanation: "Solid citric acid has covalent bonds; no free H<sup>+</sup> ions until dissolved. Dry litmus won't change colour.",
    source: "HKCEE 2010 Paper 2 Q28",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Water is needed for ionization."
  },
  {
    id: 820,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Dilute ethanoic acid can conduct electricity.", "Ethanoic acid molecules ionise in water to produce mobile ions."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 0,
    explanation: "Ethanoic acid is a weak acid, ionizing partially to form ions which conduct electricity.",
    source: "HKCEE 2011 Paper 2 Q29",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Mobile ions enable conduction."
  },
  {
    id: 821,
    question: "Consider the following statements and choose the best answer:",
    statements: ["All acidic gases can react with CaO(s) to form salt and water only.", "All acidic gases contain hydrogen as one of their constituent atoms."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 3,
    explanation: "Acidic oxides like CO<sub>2</sub>/SO<sub>2</sub> react with CaO to form salt only (no water). They do not necessarily contain H (e.g. CO<sub>2</sub>).",
    source: "HKDSE 2014 Paper 1A Q24",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Carbon dioxide is acidic."
  },
  {
    id: 822,
    question: "Which of the following salts CANNOT be prepared from the reaction of a metal with a dilute acid?",
    options: ["zinc sulphate", "iron(II) chloride", "calcium chloride", "copper(II) sulphate"],
    correctIndex: 3,
    explanation: "Copper is unreactive (below Hydrogen) and won't react with dilute acid.",
    source: "HKDSE 2015 Paper 1A Q4",
    topic: "Introduction to Acids and Alkalis",
    hint: "Check the reactivity series."
  },
  {
    id: 823,
    question: "Consider the following experimental set-up:<br/>A colourless gas is given out when water is dropped to the mixture. Which of the following statements is correct?",
    options: ["Oxalic acid ionises in water to give hydrogen ions.", "Zinc ionises in water to give zinc ions.", "Water reacts with oxalic acid to give the colourless gas.", "Water reacts with zinc to give the colourless gas."],
    correctIndex: 0,
    explanation: "Water allows the solid acid to ionize. H<sup>+</sup> then reacts with Zinc to produce H<sub>2</sub>.",
    source: "HKDSE 2016 Paper 1A Q7",
    topic: "Introduction to Acids and Alkalis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q23.jpg",
    hint: "Acids only work when aqueous."
  },
  {
    id: 824,
    question: "Which of the following statements concerning hydrochloric acid is INCORRECT?",
    options: ["It is a mineral acid.", "It completely ionises in water.", "It contains aqueous hydrogen ions.", "It does not contain aqueous hydroxide ions."],
    correctIndex: 3,
    explanation: "All aqueous solutions contain some OH<sup>-</sup> ions due to auto-ionization of water.",
    source: "HKDSE 2017 Paper 1A Q2",
    topic: "Introduction to Acids and Alkalis",
    hint: "Water always contains H+ and OH-."
  },
  {
    id: 825,
    question: "A reaction occurs when water is dropped into the mixture in the set-up below. A colourless gas is given out.<br/>What is the role of water in this reaction?",
    options: ["Water reacts with sodium carbonate to give the colourless gas.", "Water reacts with citric acid to give the colourless gas.", "Water is a medium for the formation of carbonate ions from sodium carbonate.", "Water is a medium for the formation of hydrogen ions from citric acid."],
    correctIndex: 3,
    explanation: "Water allows citric acid to ionize and produce H<sup>+</sup>, which then reacts with carbonate.",
    source: "HKDSE 2020 Paper 1A Q11",
    topic: "Introduction to Acids and Alkalis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q25.jpg",
    hint: "Solid acids don't react as acids."
  },
  {
    id: 826,
    question: "A white solid X gives a brick-red flame in a flame test. When X(s) is added to dilute hydrochloric acid, a colourless gas is given out. Which of the following compounds may X be?",
    options: ["calcium sulphate", "potassium sulphate", "calcium carbonate", "potassium carbonate"],
    correctIndex: 2,
    explanation: "Brick-red = Calcium. Gas with acid = Carbonate.",
    source: "HKDSE 2025 Paper 1A Q2",
    topic: "Introduction to Acids and Alkalis",
    hint: "Flame test colours: Ca (Brick-red), K (Lilac)."
  },

  // ==========================================
  // 4.2 Bases and Salts (consolidated)
  // ==========================================
  {
    id: 827,
    question: "Which of the following substances would NOT produce a visible change when added to lead(II) nitrate solution?",
    options: ["potassium hydroxide solution", "sodium iodide solution", "hydrochloric acid", "copper"],
    correctIndex: 3,
    explanation: "Copper is less reactive than Lead and cannot displace it. All others form precipitates (Pb(OH)<sub>2</sub>, PbI<sub>2</sub>, PbCl<sub>2</sub>).",
    source: "HKCEE 1985 Paper 2 Q55",
    topic: "Qualitative Analysis",
    hint: "Lead forms many insoluble salts."
  },
  {
    id: 828,
    question: "Which of the following techniques can be used to obtain ammonium chloride from a solid mixture of ammonium chloride and sodium chloride?",
    options: ["chromatography", "ion exchange", "sublimation", "filtration"],
    correctIndex: 2,
    explanation: "Ammonium chloride sublimes on heating.",
    source: "HKCEE 1986 Paper 2 Q29",
    topic: "Qualitative Analysis",
    hint: "One salt sublimes, the other does not."
  },
  {
    id: 829,
    question: "Limewater acts as a base when it reacts with",
    statements: ["(1) carbon dioxide.", "(2) dilute hydrochloric acid.", "(3) aqueous sodium sulphate."],
    options: ["(2) only", "(1) and (2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 1,
    explanation: "CO<sub>2</sub> is acidic oxide (Acid-Base reaction). HCl is acid (Neutralization). Sodium sulphate is salt (Precipitation, not acid-base).",
    source: "HKCEE 1986 Paper 2 Q41",
    topic: "Introduction to Acids and Alkalis",
    hint: "Base reacts with Acid."
  },
  {
    id: 830,
    question: "A mixture of sodium sulphate and barium sulphite is best separated by the addition of",
    options: ["water, followed by filtration.", "lime water, followed by filtration.", "dilute hydrochloric acid, followed by filtration.", "barium chloride solution, followed by filtration."],
    correctIndex: 0,
    explanation: "Sodium sulphate is soluble. Barium sulphite is insoluble.",
    source: "HKCEE 1987 Paper 2 Q29",
    topic: "Qualitative Analysis",
    hint: "Check solubility rules."
  },
  {
    id: 831,
    question: "Solid ammonium chloride is heated gently in a test-tube as shown in the diagram below:<br/>Which of the following descriptions is/are correct?",
    statements: ["(1) The litmus paper first turns red and then blue.", "(2) The litmus paper first turns blue and then red.", "(3) Solid ammonium chloride undergoes thermal decomposition."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "NH<sub>4</sub>Cl decomposes to NH<sub>3</sub> (lighter, diffuses faster, basic -> Blue) and HCl (slower, acidic -> Red).",
    source: "HKCEE 1989 Paper 2 Q42",
    topic: "Qualitative Analysis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q31.jpg",
    hint: "Graham's law of diffusion: Lighter gas moves faster."
  },
  {
    id: 832,
    question: "Which of the following methods can be used to obtain sodium chloride from a solid mixture containing sodium chloride and ammonium chloride?",
    options: ["heating", "adding water and filtering", "adding sodium hydroxide solution and filtering", "adding silver nitrate solution and filtering"],
    correctIndex: 0,
    explanation: "Heating causes NH<sub>4</sub>Cl to sublime, leaving NaCl behind.",
    source: "HKCEE 1990 Paper 2 Q30",
    topic: "Qualitative Analysis",
    hint: "Sublimation."
  },
  {
    id: 833,
    question: "Which of the following hydroxides is insoluble in BOTH excess sodium hydroxide solution and excess aqueous ammonia?",
    options: ["Cu(OH)<sub>2</sub>", "Zn(OH)<sub>2</sub>", "Fe(OH)<sub>2</sub>", "Al(OH)<sub>3</sub>"],
    correctIndex: 2,
    explanation: "Fe(OH)<sub>2</sub> is insoluble in excess of both. Zn/Al dissolve in NaOH. Cu/Zn dissolve in NH<sub>3</sub>.",
    source: "HKCEE 1990 Paper 2 Q35",
    topic: "Qualitative Analysis",
    hint: "Amphoteric hydroxides dissolve in alkali. Transition metals forming complexes dissolve in ammonia."
  },
  {
    id: 834,
    question: "When sulphur dioxide is bubbled into sodium hydroxide solution for a long time, the final product is",
    options: ["sodium sulphite.", "sodium sulphate.", "sodium hydrogensulphite.", "sodium hydrogensulphate."],
    correctIndex: 2,
    explanation: "NaOH + SO<sub>2</sub> -> Na<sub>2</sub>SO<sub>3</sub>. Excess SO<sub>2</sub> -> NaHSO<sub>3</sub>.",
    source: "HKCEE 1992 Paper 2 Q16",
    topic: "Introduction to Acids and Alkalis",
    hint: "Similar to CO2 bubbling into limewater (Carbonate -> Hydrogencarbonate)."
  },
  {
    id: 835,
    question: "Which of the following reagents form(s) a white precipitate with lead(II) nitrate solution?",
    statements: ["(1) potassium carbonate solution", "(2) dilute hydrochloric acid", "(3) sodium sulphate solution"],
    options: ["(3) only", "(1) and (2) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "PbCO<sub>3</sub> (white), PbCl<sub>2</sub> (white), PbSO<sub>4</sub> (white). All are insoluble.",
    source: "HKCEE 1992 Paper 2 Q36",
    topic: "Qualitative Analysis",
    hint: "Lead salts are often insoluble."
  },
  {
    id: 836,
    question: "Which of the following solids can be purified using the following set-up?",
    options: ["potassium iodide", "ammonium chloride", "lead(II) bromide", "sodium hydrogencarbonate"],
    correctIndex: 1,
    explanation: "The setup is for sublimation. Ammonium chloride sublimes.",
    source: "HKCEE 1993 Paper 2 Q42",
    topic: "Qualitative Analysis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q36.jpg",
    hint: "Identify the sublimable substance."
  },
  {
    id: 837,
    question: "Which of the following substances would react with sodium hydroxide solution?",
    statements: ["(1) ammonium chloride solution", "(2) copper(II) sulphate solution", "(3) ethanoic acid"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "NH<sub>4</sub>Cl (releases NH<sub>3</sub>). CuSO<sub>4</sub> (ppt Cu(OH)<sub>2</sub>). Ethanoic acid (Neutralization).",
    source: "HKCEE 1997 Paper 2 Q37",
    topic: "Introduction to Acids and Alkalis",
    hint: "Alkalis react with ammonium salts, metal salts, and acids."
  },
  {
    id: 838,
    question: "Which of the following solutions would produce a white precipitate with sodium hydroxide solution?",
    options: ["lead(II) nitrate solution", "iron(III) nitrate solution", "copper(II) nitrate solution", "potassium nitrate solution"],
    correctIndex: 0,
    explanation: "Pb(OH)<sub>2</sub> is white. Fe(OH)<sub>3</sub> is brown. Cu(OH)<sub>2</sub> is blue. K does not ppt.",
    source: "HKCEE 1999 Paper 2 Q20",
    topic: "Qualitative Analysis",
    hint: "Lead(II) hydroxide is white."
  },
  {
    id: 839,
    question: "Which of the following compounds would react with ammonium chloride on heating?",
    options: ["concentrated nitric acid", "concentrated hydrochloric acid", "sodium hydroxide solution", "magnesium sulphate solution"],
    correctIndex: 2,
    explanation: "Alkali + Ammonium salt -> Ammonia gas.",
    source: "HKCEE 2000 Paper 2 Q29",
    topic: "Introduction to Acids and Alkalis",
    hint: "Liberation of ammonia."
  },
  {
    id: 840,
    question: "Which of the following pairs of solutions, when mixed, would produce a precipitate?",
    options: ["lead(II) nitrate and sodium hydroxide", "copper(II) sulphate and sodium nitrate", "zinc chloride and potassium nitrate", "iron(II) sulphate and acidified potassium permanganate"],
    correctIndex: 0,
    explanation: "Pb(NO<sub>3</sub>)<sub>2</sub> + NaOH -> Pb(OH)<sub>2</sub> (ppt).",
    source: "HKCEE 2001 Paper 2 Q1",
    topic: "Qualitative Analysis",
    hint: "Check solubility of hydroxides."
  },
  {
    id: 841,
    question: "Which of the following solutions does NOT react with sodium hydroxide solution?",
    options: ["ammonium chloride solution", "potassium carbonate solution", "copper(II) nitrate solution", "zinc sulphate solution"],
    correctIndex: 1,
    explanation: "Carbonate and Hydroxide do not react (both basic anions).",
    source: "HKCEE 2002 Paper 2 Q17",
    topic: "Introduction to Acids and Alkalis",
    hint: "Like charges/properties don't usually react."
  },
  {
    id: 842,
    question: "Which of the following pairs of solutions would form a precipitate when they are mixed?",
    statements: ["(1) NH<sub>4</sub>Cl(aq) and K<sub>2</sub>SO<sub>4</sub>(aq)", "(2) NH<sub>3</sub>(aq) and Pb(NO<sub>3</sub>)<sub>2</sub>(aq)", "(3) (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub>(aq) and CaCl<sub>2</sub>(aq)"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 2,
    explanation: "(2) Pb(OH)<sub>2</sub> ppt from NH<sub>3</sub>(aq). (3) CaCO<sub>3</sub> ppt.",
    source: "HKCEE 2003 Paper 2 Q43",
    topic: "Qualitative Analysis",
    hint: "Check solubility of products."
  },
  {
    id: 843,
    question: "Which of the following pairs of ions would react together to form a white precipitate?",
    options: ["Ca<sup>2+</sup>(aq) and SO<sub>4</sub><sup>2-</sup>(aq)", "Cu<sup>2+</sup>(aq) and NO<sub>3</sub><sup>-</sup>(aq)", "Ni<sup>2+</sup>(aq) and CO<sub>3</sub><sup>2-</sup>(aq)", "NH<sub>4</sub><sup>+</sup>(aq) and OH<sup>-</sup>(aq)"],
    correctIndex: 0,
    explanation: "Calcium sulphate is slightly soluble/white ppt in high concentration. NiCO<sub>3</sub> is green. NH<sub>4</sub>/OH no ppt. Cu/NO<sub>3</sub> no ppt.",
    source: "HKCEE 2004 Paper 2 Q8",
    topic: "Qualitative Analysis",
    hint: "CaSO4 is often considered a precipitate."
  },
  {
    id: 844,
    question: "Which of the following statements concerning aqueous ammonia is correct?",
    options: ["It contains both ammonia molecules and ammonium ions.", "It is commonly used as the active ingredient in toilet cleaners.", "It reacts with iron(III) sulphate solution to give a green precipitate.", "It gives a colourless solution with phenolphthalein."],
    correctIndex: 0,
    explanation: "NH<sub>3</sub> + H<sub>2</sub>O <-> NH<sub>4</sub><sup>+</sup> + OH<sup>-</sup>. Weak alkali. Toilet cleaners use acid. Fe(OH)<sub>3</sub> is brown. Phenolphthalein turns pink.",
    source: "HKCEE 2004 Paper 2 Q20",
    topic: "Introduction to Acids and Alkalis",
    hint: "Weak alkali equilibrium."
  },
  {
    id: 845,
    question: "A mixture of (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>(aq) and MgSO<sub>4</sub>(aq) is heated with excess NaOH(aq). Which of the following observations is correct?",
    options: ["No pungent gas is evolved and no precipitate is formed.", "No pungent gas is evolved but a white precipitate is formed.", "A pungent gas is evolved but no precipitate is formed.", "A pungent gas is evolved and a white precipitate is formed."],
    correctIndex: 3,
    explanation: "NH<sub>4</sub><sup>+</sup> -> NH<sub>3</sub> (gas). Mg<sup>2+</sup> -> Mg(OH)<sub>2</sub> (white ppt).",
    source: "HKCEE 2010 Paper 2 Q20",
    topic: "Qualitative Analysis",
    hint: "Check for ammonium and magnesium reactions with hydroxide."
  },
  {
    id: 846,
    question: "Which of the following reagents would undergo neutralisation with limewater?",
    statements: ["(1) HCl(aq)", "(2) Na<sub>2</sub>SO<sub>4</sub>(aq)", "(3) SO<sub>2</sub>(g)"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "(1) Acid-Base neutralisation. (3) Acidic oxide neutralisation. (2) Salt, no reaction.",
    source: "HKDSE 2012 PP Paper 1A Q19",
    topic: "Introduction to Acids and Alkalis",
    hint: "Limewater is a base."
  },
  {
    id: 847,
    question: "A salt has the formula (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> . FeSO<sub>4</sub> . 6H<sub>2</sub>O. Which of the following is/are the expected observation(s) when an aqueous solution of this salt is treated with aqueous sodium hydroxide solution?",
    statements: ["(1) formation of a dirty green precipitate", "(2) formation of a brown precipitate", "(3) evolution of a gas with a pungent odour"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "Fe<sup>2+</sup> -> Fe(OH)<sub>2</sub> (dirty green). NH<sub>4</sub><sup>+</sup> -> NH<sub>3</sub> (gas).",
    source: "HKDSE 2012 PP Paper 1A Q20",
    topic: "Qualitative Analysis",
    hint: "Iron(II) is green."
  },
  {
    id: 848,
    question: "In which of the following processes would a colourless gas evolve?",
    statements: ["(1) Magnesium is added to dilute sulphuric acid.", "(2) Ammonium chloride is heated with calcium hydroxide.", "(3) Water is added to a solid mixture of citric acid and sodium hydrogencarbonate."],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "(1) H<sub>2</sub>. (2) NH<sub>3</sub>. (3) CO<sub>2</sub>. All are colourless gases.",
    source: "HKDSE 2012 Paper 1A Q19",
    topic: "Introduction to Acids and Alkalis",
    hint: "Identify the gas products."
  },
  {
    id: 849,
    question: "Which of the following pairs of aqueous solutions, when mixed, would give a precipitate?",
    options: ["lead(II) nitrate and ammonia", "copper(II) sulphate and sodium nitrate", "calcium chloride and sodium nitrate", "iron(II) sulphate and acidified potassium dichromate"],
    correctIndex: 0,
    explanation: "Pb(NO<sub>3</sub>)<sub>2</sub> + NH<sub>3</sub>(aq) -> Pb(OH)<sub>2</sub> (ppt). D produces Fe<sup>3+</sup> but no ppt.",
    source: "HKDSE 2013 Paper 1A Q11",
    topic: "Qualitative Analysis",
    hint: "Ammonia solution contains hydroxide ions."
  },
  {
    id: 850,
    question: "Which of the following statements about limestone is/are correct?",
    statements: ["(1) It gives a golden yellow flame in a flame test.", "(2) It gives a colourless gas when heated strongly.", "(3) It dissolves in dilute sulphuric acid to give a clear solution."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 1,
    explanation: "(1) Brick red (Ca). (2) CO<sub>2</sub>. (3) Forms insoluble CaSO<sub>4</sub>.",
    source: "HKDSE 2013 Paper 1A Q19",
    topic: "Introduction to Acids and Alkalis",
    hint: "Limestone is Calcium Carbonate."
  },
  {
    id: 851,
    question: "Which of the following processes would show a blue colour?",
    statements: ["(1) adding litmus to NaOH(aq)", "(2) mixing CuSO<sub>4</sub>(s) and NH<sub>3</sub>(aq)", "(3) mixing K<sub>3</sub>Fe(CN)<sub>6</sub>(aq) and FeCl<sub>2</sub>(aq)"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "(1) Litmus blue in alkali. (2) Deep blue complex. (3) Turnbull's blue.",
    source: "HKDSE 2014 Paper 1A Q21",
    topic: "Qualitative Analysis",
    hint: "All three produce blue."
  },
  {
    id: 852,
    question: "Which of the following statements concerning NaOH(aq) and NH<sub>3</sub>(aq) is/are correct?",
    statements: ["(1) Both of them can react with MgCl<sub>2</sub>(aq).", "(2) Both of them can form a deep blue solution with Cu(OH)<sub>2</sub>(s).", "(3) NaOH(aq) can react with CH<sub>3</sub>COOH(aq), but NH<sub>3</sub>(aq) cannot."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "(1) Both form Mg(OH)<sub>2</sub> ppt. (2) Only NH<sub>3</sub> forms deep blue complex. (3) Both react with acid.",
    source: "HKDSE 2017 Paper 1A Q17",
    topic: "Introduction to Acids and Alkalis",
    hint: "NaOH is a strong alkali, NH3 is weak but complexes with Copper."
  },
  {
    id: 853,
    question: "Dilute sodium hydroxide solution is added to a 0.1 M solution until in excess. Which of the following combinations is correct?",
    options: ["zinc sulphate -> white precipitate formed", "calcium nitrate -> white precipitate formed", "lead(II) nitrate -> yellow precipitate formed", "iron(III) sulphate -> dirty green precipitate formed"],
    correctIndex: 1,
    explanation: "Zn(OH)<sub>2</sub> dissolves in excess NaOH. Pb(OH)<sub>2</sub> dissolves (also it's white). Fe(OH)<sub>3</sub> is brown. Ca(OH)<sub>2</sub> is white and does NOT dissolve.",
    source: "HKDSE 2018 Paper 1A Q6",
    topic: "Qualitative Analysis",
    hint: "Amphoteric hydroxides dissolve in excess NaOH."
  },
  {
    id: 854,
    question: "Which of the following statements concerning quicklime is INCORRECT?",
    options: ["Heating marble strongly can form quicklime.", "Reacting quicklime with sulphur dioxide can form calcium sulphate.", "Reacting quicklime with carbon dioxide can form calcium carbonate.", "A large amount of heat evolves when quicklime is put into water."],
    correctIndex: 1,
    explanation: "CaO + SO<sub>2</sub> -> CaSO<sub>3</sub> (Sulphite), not Sulphate.",
    source: "HKDSE 2020 Paper 1A Q1",
    topic: "Introduction to Acids and Alkalis",
    hint: "SO2 corresponds to sulphite."
  },
  {
    id: 855,
    question: "Consider the following statements and choose the best answer:",
    statements: ["Iron(II) hydroxide is a base.", "Iron(II) hydroxide is insoluble in water."],
    options: ["Both statements are true and the 2nd statement is a correct explanation of the 1st statement.", "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.", "The 1st statement is false but the 2nd statement is true.", "Both statements are false."],
    correctIndex: 1,
    explanation: "It is a base (reacts with acid). It is insoluble. Being insoluble doesn't make it a base (definition is proton acceptor).",
    source: "HKDSE 2021 Paper 1A Q24",
    topic: "Introduction to Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Definition of base."
  },
  {
    id: 856,
    question: "Copper(II) phosphate is insoluble in water. What is the number of moles of Cu<sup>2+</sup>(aq) ions remaining in the solution when 0.04 mol of CuCl<sub>2</sub>(aq) is mixed with 0.02 mol of Na<sub>3</sub>PO<sub>4</sub>(aq)?",
    options: ["0.00", "0.01", "0.02", "0.03"],
    correctIndex: 1,
    explanation: "3Cu<sup>2+</sup> + 2PO<sub>4</sub><sup>3-</sup> -> Cu<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>. 0.02 mol PO<sub>4</sub> needs 0.03 mol Cu. 0.04 - 0.03 = 0.01 mol Cu remains.",
    source: "HKDSE 2022 Paper 1A Q6",
    topic: "Qualitative Analysis",
    hint: "Stoichiometry 3:2."
  },
  {
    id: 857,
    question: "A white solid does NOT dissolve in both water and excess aqueous ammonia. Which of the following may this solid be?",
    options: ["Pb(NO<sub>3</sub>)<sub>2</sub>", "Zn(OH)<sub>2</sub>", "MgSO<sub>4</sub>", "CaCO<sub>3</sub>"],
    correctIndex: 3,
    explanation: "Pb/Mg salts soluble in water (mostly). Zn(OH)<sub>2</sub> soluble in ammonia. CaCO<sub>3</sub> insoluble in both.",
    source: "HKDSE 2022 Paper 1A Q7",
    topic: "Qualitative Analysis",
    hint: "Calcium Carbonate is chalk."
  },
  {
    id: 858,
    question: "Solid W dissolves in water to form an alkaline solution. What is W?",
    options: ["calcium oxide", "calcium chloride", "copper(II) oxide", "copper(II) chloride"],
    correctIndex: 0,
    explanation: "CaO + H<sub>2</sub>O -> Ca(OH)<sub>2</sub> (Alkaline).",
    source: "HKDSE 2023 Paper 1A Q3",
    topic: "Introduction to Acids and Alkalis",
    hint: "Metal oxides are basic."
  },
  {
    id: 859,
    question: "Which of the following statements concerning aqueous ammonia is INCORRECT?",
    options: ["Aqueous ammonia is a weak alkali.", "Concentrated aqueous ammonia is corrosive.", "Aqueous ammonia can be used to distinguish between Pb(NO<sub>3</sub>)<sub>2</sub>(aq) and Al(NO<sub>3</sub>)<sub>3</sub>(aq).", "When aqueous ammonia is added to CuSO<sub>4</sub>(aq) until in excess, a deep blue solution is formed."],
    correctIndex: 2,
    explanation: "Both Pb and Al form white ppt insoluble in excess ammonia. Cannot distinguish.",
    source: "HKDSE 2023 Paper 1A Q7",
    topic: "Qualitative Analysis",
    hint: "Both form insoluble hydroxides."
  },
  {
    id: 860,
    question: "When metal X is added to copper(II) nitrate solution, a blue solid is formed as one of the products. Which of the following metals may X be?",
    statements: ["(1) zinc", "(2) calcium", "(3) sodium"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Active metals (Na, Ca) react with water to form OH<sup>-</sup>, which precipitates Cu(OH)<sub>2</sub> (Blue solid). Zn just displaces Cu (Red/Brown solid).",
    source: "HKDSE 2025 Paper 1A Q19",
    topic: "Qualitative Analysis",
    hint: "Reaction with water vs displacement."
  },
  {
    id: 861,
    question: "Refer to the diagram below showing NH<sub>4</sub>Cl and NaOH heated:<br/>Which of the following statements is/are correct?",
    statements: ["(1) A colourless gas with a characteristic pungent smell is given out.", "(2) The dry cobalt(II) chloride paper turns blue.", "(3) The moist pH paper turns blue."],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "NH<sub>3</sub> gas produced. Pungent (1 True). Basic -> pH paper blue (3 True). NH<sub>3</sub> doesn't affect Cobalt paper (water test). Reaction produces water but NH<sub>3</sub> is the main test.",
    source: "HKDSE 2025 Paper 1A Q20",
    topic: "Qualitative Analysis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q61.jpg",
    hint: "Ammonia is basic."
  },
  {
    id: 862,
    question: "A 2.45 g sample of lawn fertiliser was analysed for its sulphate content. After filtration and drying, 2.18 g of barium sulphate was recovered. What is the percentage by mass of sulphate in the lawn fertiliser?",
    options: ["16.8%", "36.6%", "46.2%", "89.0%"],
    correctIndex: 1,
    explanation: "Mass SO<sub>4</sub> = 2.18 * (96.1/233.4) = 0.897g. % = 0.897/2.45 = 36.6%.",
    source: "NSW HSC 2008 Section I Q15",
    topic: "Volumetric Analysis",
    hint: "Gravimetric analysis."
  },
  {
    id: 863,
    question: "The sulphate content of a fertiliser is 48% by mass. 1.20 g of this fertiliser is completely dissolved in water and an excess of Ba(NO<sub>3</sub>)<sub>2</sub>(aq) is added. What mass of precipitate would be formed?",
    options: ["0.006 g", "0.58 g", "1.40 g", "1.57 g"],
    correctIndex: 2,
    explanation: "Mass SO<sub>4</sub> = 0.48 * 1.2 = 0.576g. Moles SO<sub>4</sub> = 0.006. Mass BaSO<sub>4</sub> = 0.006 * 233.4 = 1.40g.",
    source: "NSW HSC 2017 Section I Q19",
    topic: "Volumetric Analysis",
    hint: "Calculate moles of sulphate."
  },
  {
    id: 864,
    question: "Gravimetric analysis of dolomite (CaCO<sub>3</sub>). 3.72g sample -> 1.24g CaO. % CaCO<sub>3</sub>?",
    options: ["26.9%", "33.3%", "56.0%", "59.5%"],
    correctIndex: 3,
    explanation: "Moles CaO = 1.24/56.1 = 0.0221. Moles CaCO<sub>3</sub> = 0.0221. Mass CaCO<sub>3</sub> = 0.0221 * 100.1 = 2.21g. % = 2.21/3.72 = 59.5%.",
    source: "VCE 2005 Paper 1 Section A Q8",
    topic: "Volumetric Analysis",
    hint: "Stoichiometry 1:1."
  },
  {
    id: 865,
    question: "Mg(NO<sub>3</sub>)<sub>2</sub> and Ba(NO<sub>3</sub>)<sub>2</sub> reaction series. How many white precipitates?",
    options: ["2", "3", "4", "5"],
    correctIndex: 1,
    explanation: "Mg: Na<sub>2</sub>CO<sub>3</sub>->MgCO<sub>3</sub>(w). HCl->Soluble. NaOH->Mg(OH)<sub>2</sub>(w). (2 ppts). Ba: Na<sub>2</sub>CO<sub>3</sub>->BaCO<sub>3</sub>(w). HCl->Soluble. NaOH->Soluble (Ba(OH)<sub>2</sub> soluble). (1 ppt). Total 3.",
    source: "CIE AS JUN 2019 Paper 1(1) Q15",
    topic: "Qualitative Analysis",
    hint: "Check solubility of carbonates and hydroxides."
  },
  {
    id: 866,
    question: "How many of HCl, NH<sub>3</sub>, (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub>, Ba(NO<sub>3</sub>)<sub>2</sub> give white ppt with MgSO<sub>4</sub>?",
    options: ["0", "1", "2", "3"],
    correctIndex: 3,
    explanation: "HCl: No. NH<sub>3</sub>: Mg(OH)<sub>2</sub> (white). Carbonate: MgCO<sub>3</sub> (white). Ba(NO<sub>3</sub>)<sub>2</sub>: BaSO<sub>4</sub> (white). Total 3.",
    source: "CIE AS JUN 2019 Paper 1(2) Q15",
    topic: "Qualitative Analysis",
    hint: "Magnesium hydroxide, carbonate, and barium sulphate."
  },
  {
    id: 867,
    question: "Sulphur dioxide reacts with calcium hydroxide. Main product first formed?",
    options: ["Ca(HSO<sub>3</sub>)<sub>2</sub>", "Ca(HSO<sub>4</sub>)<sub>2</sub>", "CaSO<sub>3</sub>", "CaSO<sub>4</sub>"],
    correctIndex: 2,
    explanation: "SO<sub>2</sub> + Ca(OH)<sub>2</sub> -> CaSO<sub>3</sub> + H<sub>2</sub>O.",
    source: "CIE AS OCT 2020 Paper 1(1) Q19",
    topic: "Introduction to Acids and Alkalis",
    hint: "Sulphite."
  },
  {
    id: 868,
    question: "When barium chloride solution is added to a solution of compound X, a white precipitate is formed which is soluble in dilute nitric acid. X could be",
    options: ["potassium carbonate.", "sodium sulphate.", "silver nitrate.", "lead(II) ethanoate."],
    correctIndex: 0,
    explanation: "BaCO<sub>3</sub> is white and soluble in acid. BaSO<sub>4</sub> is insoluble. AgCl insoluble.",
    source: "HKCEE 1987 Paper 2 Q20",
    topic: "Qualitative Analysis",
    hint: "Carbonates react with acids."
  },
  {
    id: 869,
    question: "Which of the following solutions can be used to distinguish between sodium hydroxide solution and aqueous ammonia?",
    options: ["iron(II) chloride solution", "iron(III) chloride solution", "zinc sulphate solution", "aluminium sulphate solution"],
    correctIndex: 3,
    explanation: "Zn/Al hydroxides dissolve in excess NaOH. Zn dissolves in NH<sub>3</sub>. Al does NOT dissolve in excess NH<sub>3</sub>. So Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> distinguishes.",
    source: "HKCEE 1987 Paper 2 Q25",
    topic: "Qualitative Analysis",
    hint: "Amphoteric hydroxides vs Amine complexes."
  },
  {
    id: 870,
    question: "Solid formed on NaOH bottle neck?",
    options: ["sodium oxide", "sodium peroxide", "sodium carbonate", "sodium hydrogencarbonate"],
    correctIndex: 2,
    explanation: "NaOH absorbs CO<sub>2</sub> from air to form Na<sub>2</sub>CO<sub>3</sub>.",
    source: "HKCEE 1989 Paper 2 Q8",
    topic: "Introduction to Acids and Alkalis",
    hint: "Reaction with air."
  },
  {
    id: 871,
    question: "White solid W dissolved, add BaCl<sub>2</sub> -> white ppt, soluble in acid. W is?",
    options: ["K<sub>2</sub>CO<sub>3</sub>", "NaBr", "MgSO<sub>4</sub>", "Zn(NO<sub>3</sub>)<sub>2</sub>"],
    correctIndex: 0,
    explanation: "Carbonate forms BaCO<sub>3</sub> (soluble in acid). Sulphate forms BaSO<sub>4</sub> (insoluble).",
    source: "HKCEE 1989 Paper 2 Q26",
    topic: "Qualitative Analysis",
    hint: "Carbonates dissolve in acid."
  },
  {
    id: 872,
    question: "X + acid -> gas. X + silver nitrate -> white ppt. X is?",
    options: ["ammonium chloride", "sodium ethanoate", "sodium carbonate", "calcium carbonate"],
    correctIndex: 2,
    explanation: "Gas with acid = Carbonate. White ppt with AgNO<sub>3</sub> = Carbonate (Ag<sub>2</sub>CO<sub>3</sub> is white/yellowish) or Chloride. But Chloride doesn't gas with acid. Carbonate gives gas. Sodium carbonate fits.",
    source: "HKCEE 1990 Paper 2 Q22",
    topic: "Qualitative Analysis",
    hint: "Carbonates react with acid. Silver carbonate is insoluble."
  },
  {
    id: 873,
    question: "Metal X + nitric acid -> colourless. + NaOH -> White ppt (dissolves in excess). X?",
    options: ["copper", "iron", "lead", "magnesium"],
    correctIndex: 2,
    explanation: "Pb(OH)<sub>2</sub> is amphoteric (dissolves in excess NaOH). Mg(OH)<sub>2</sub> is not. Cu/Fe coloured.",
    source: "HKCEE 1996 Paper 2 Q9",
    topic: "Qualitative Analysis",
    hint: "Amphoteric metal."
  },
  {
    id: 874,
    question: "Dilute NaOH added to solutions. Observations?",
    options: ["NH<sub>4</sub>Cl -> white ppt", "Pb(NO<sub>3</sub>)<sub>2</sub> -> yellow ppt", "K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> -> orange ppt", "Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> -> brown ppt"],
    correctIndex: 3,
    explanation: "Fe(OH)<sub>3</sub> is brown. NH<sub>4</sub>Cl -> Gas. Pb -> White. K -> No ppt.",
    source: "HKCEE 1998 Paper 2 Q25",
    topic: "Qualitative Analysis",
    hint: "Iron(III) hydroxide."
  },
  {
    id: 875,
    question: "Potassium carbonate + tap water -> cloudy. Ion present?",
    options: ["NH<sub>4</sub><sup>+</sup>", "Mg<sup>2+</sup>", "Br<sup>-</sup>", "SO<sub>4</sub><sup>2-</sup>"],
    correctIndex: 1,
    explanation: "MgCO<sub>3</sub> is insoluble.",
    source: "HKCEE 2000 Paper 2 Q18",
    topic: "Qualitative Analysis",
    hint: "Magnesium carbonate precipitate."
  },
  {
    id: 876,
    question: "White solid dissolves to alkaline. + Acid -> Gas. Solid?",
    options: ["CaO", "CaCO<sub>3</sub>", "KOH", "K<sub>2</sub>CO<sub>3</sub>"],
    correctIndex: 3,
    explanation: "K<sub>2</sub>CO<sub>3</sub> soluble, alkaline, releases CO<sub>2</sub>.",
    source: "HKCEE 2000 Paper 2 Q22",
    topic: "Introduction to Acids and Alkalis",
    hint: "Potassium salts are soluble."
  },
  {
    id: 877,
    question: "Compound X + NaOH -> White ppt (insoluble in excess). X?",
    options: ["MgCl<sub>2</sub>", "ZnCl<sub>2</sub>", "FeSO<sub>4</sub>", "(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>"],
    correctIndex: 0,
    explanation: "Mg(OH)<sub>2</sub> insoluble in excess. Zn(OH)<sub>2</sub> soluble.",
    source: "HKCEE 2006 Paper 2 Q7",
    topic: "Qualitative Analysis",
    hint: "Magnesium hydroxide is not amphoteric."
  },
  {
    id: 878,
    question: "Pairs distinguished by dilute HCl?",
    options: ["ZnI<sub>2</sub> / ZnBr<sub>2</sub>", "AgNO<sub>3</sub> / MgSO<sub>4</sub>", "KOH / NaOH", "Na<sub>2</sub>CO<sub>3</sub> / Ca(HCO<sub>3</sub>)<sub>2</sub>"],
    correctIndex: 1,
    explanation: "HCl + AgNO<sub>3</sub> -> White ppt (AgCl). HCl + MgSO<sub>4</sub> -> No reaction.",
    source: "HKCEE 2007 Paper 2 Q1",
    topic: "Qualitative Analysis",
    hint: "Silver chloride precipitate."
  },
  {
    id: 879,
    question: "Solution Z conducts electricity and turns blue litmus red. Deduce?",
    options: ["Z is ionic", "Z contains Hydrogen in formula", "More ions than molecules", "More H<sup>+</sup> than OH<sup>-</sup>"],
    correctIndex: 3,
    explanation: "Acidic solution means [H<sup>+</sup>] > [OH<sup>-</sup>].",
    source: "HKCEE 2009 Paper 2 Q7",
    topic: "Introduction to Acids and Alkalis",
    hint: "Definition of acidic solution."
  },
  {
    id: 880,
    question: "Distinguish Na<sub>2</sub>CO<sub>3</sub>, KCl, HNO<sub>3</sub>?",
    options: ["H<sub>2</sub>SO<sub>4</sub>", "NaOH", "AgNO<sub>3</sub>/H<sup>+</sup>", "K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>/H<sup>+</sup>"],
    correctIndex: 2,
    explanation: "AgNO<sub>3</sub>/H<sup>+</sup>: Na<sub>2</sub>CO<sub>3</sub> (gas), KCl (white ppt), HNO<sub>3</sub> (no reaction).",
    source: "HKCEE 2011 Paper 2 Q41",
    topic: "Qualitative Analysis",
    hint: "Test for carbonate and chloride."
  },
  {
    id: 881,
    question: "Powder dissolves -> clear. + K<sub>2</sub>CO<sub>3</sub> -> White ppt. Powder?",
    options: ["Na<sub>2</sub>SO<sub>4</sub>", "CaSO<sub>4</sub>", "NaOH", "Ca(OH)<sub>2</sub>"],
    correctIndex: 3,
    explanation: "Ca(OH)<sub>2</sub> is slightly soluble (limewater). + Carbonate -> CaCO<sub>3</sub> ppt.",
    source: "HKDSE 2012 Paper 1A Q2",
    topic: "Qualitative Analysis",
    hint: "Calcium ions react with carbonate."
  },
  {
    id: 882,
    question: "Distinguish ZnCl<sub>2</sub> and CaBr<sub>2</sub>?",
    options: ["(1) NH<sub>3</sub>", "(2) Flame test", "(3) Evaporation"],
    correctIndex: 0,
    explanation: "(1) Zn -> ppt. Ca -> No ppt. (2) Ca -> Brick red. (1) and (2) work.",
    source: "HKDSE 2012 Paper 1A Q20",
    topic: "Qualitative Analysis",
    hint: "Zinc forms precipitate with ammonia."
  },
  {
    id: 883,
    question: "Solid Y soluble. + NaOH -> White ppt. + AgNO<sub>3</sub> -> White ppt. Y?",
    options: ["(NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub>", "ZnCO<sub>3</sub>", "PbCl<sub>2</sub>", "MgCl<sub>2</sub>"],
    correctIndex: 3,
    explanation: "MgCl<sub>2</sub>: +NaOH -> Mg(OH)<sub>2</sub> (White). +AgNO<sub>3</sub> -> AgCl (White).",
    source: "HKDSE 2013 Paper 1A Q3",
    topic: "Qualitative Analysis",
    hint: "Magnesium chloride."
  },
  {
    id: 884,
    question: "Distinguish AgNO<sub>3</sub> and NaNO<sub>3</sub>?",
    options: ["(1) Cu(NO<sub>3</sub>)<sub>2</sub>", "(2) HCl", "(3) KOH"],
    correctIndex: 2,
    explanation: "(2) HCl -> AgCl ppt. (3) KOH -> Ag<sub>2</sub>O ppt (brown). (1) No reaction.",
    source: "HKDSE 2017 Paper 1A Q21",
    topic: "Qualitative Analysis",
    hint: "Silver forms insoluble chloride and oxide."
  },

  // ==========================================
  // 4.3 Concentrated Acids and Alkalis
  // ==========================================
  {
    id: 885,
    question: "Which experiment shows conc H<sub>2</sub>SO<sub>4</sub> is dehydrating?",
    options: ["+ CuO", "+ CuSO<sub>4</sub> crystals", "+ CaCO<sub>3</sub>", "+ NaCl"],
    correctIndex: 1,
    explanation: "Blue crystals turn white (water removed).",
    source: "HKCEE 1997 Paper 2 Q9",
    topic: "Concentrated Acids and Alkalis",
    hint: "Dehydration removes water of crystallization."
  },
  {
    id: 886,
    question: "Safety: Conc HCl on hand?",
    statements: ["Wash with conc NH<sub>3</sub>", "Conc NH<sub>3</sub> is weak alkali"],
    options: ["Both true, explanation", "Both true, no explanation", "1 False 2 True", "Both false"],
    correctIndex: 2,
    explanation: "Never wash acid with alkali (exothermic!). Wash with water. Conc NH<sub>3</sub> is corrosive.",
    source: "HKCEE 2008 Paper 2 Q30",
    topic: "Concentrated Acids and Alkalis",
    questionType: 'assertion-reason',
    hint: "Wash with plenty of water."
  },
  {
    id: 887,
    question: "Hazard labels for Conc HCl?",
    options: ["(1) Toxic", "(2) Corrosive", "(3) Flammable"],
    correctIndex: 0,
    explanation: "Corrosive only. Answer A.",
    source: "HKCEE 2010 Paper 2 Q42",
    topic: "Concentrated Acids and Alkalis",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q108.jpg",
    hint: "Concentrated acids are corrosive."
  },
  {
    id: 888,
    question: "Statement about KOH INCORRECT?",
    options: ["+ FeSO<sub>4</sub> -> Green ppt", "+ NH<sub>4</sub>Cl -> Ammonia", "Dilute contains K<sup>+</sup>, H<sup>+</sup>, OH<sup>-</sup>", "Conc is corrosive"],
    correctIndex: 0,
    explanation: "Fe<sup>2+</sup> -> Green. Fe<sup>3+</sup> (Sulphate in Q) -> Brown ppt.",
    source: "HKDSE 2013 Paper 1A Q9",
    topic: "Qualitative Analysis",
    hint: "Iron(III) forms brown precipitate."
  },
  {
    id: 889,
    question: "Exothermic processes?",
    statements: ["(1) HgO decomp", "(2) Diluting conc H<sub>2</sub>SO<sub>4</sub>", "(3) Mg + HCl"],
    options: ["(1) and (2)", "(1) and (3)", "(2) and (3)", "All"],
    correctIndex: 2,
    explanation: "Decomp is endothermic. Dilution and Acid-Metal are exothermic.",
    source: "HKDSE 2019 Paper 1A Q22",
    topic: "Introduction to Acids and Alkalis",
    hint: "Breaking bonds takes energy (Endo)."
  },

  // ==========================================
  // 4.4 Drying and Collecting Gases
  // ==========================================
  {
    id: 890,
    question: "Gas dried by CaCl<sub>2</sub>?",
    options: ["Oxygen", "Ammonia", "Chlorine"],
    correctIndex: 2,
    explanation: "CaCl<sub>2</sub> dries most gases but reacts with Ammonia. So Oxygen and Chlorine (1 and 3).",
    source: "HKCEE 1985 Paper 2 Q50 modified",
    topic: "Drying and Collecting Gases",
    hint: "Calcium chloride reacts with ammonia."
  },
  {
    id: 891,
    question: "Set-up to dry Ammonia?",
    options: ["A", "B", "C", "D"],
    correctIndex: 3,
    explanation: "Ammonia is alkaline. Use CaO (Quicklime). H<sub>2</sub>SO<sub>4</sub> reacts. CaCl<sub>2</sub> reacts.",
    source: "HKCEE 1986 Paper 2 Q22",
    topic: "Drying and Collecting Gases",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q112.jpg",
    hint: "Use an alkaline drying agent."
  },
  {
    id: 892,
    question: "Set-up collect which gas?",
    options: ["Ammonia", "Chlorine", "Nitrogen", "SO<sub>2</sub>"],
    correctIndex: 2,
    explanation: "Collecting insoluble gas over water. N<sub>2</sub> insoluble. Others soluble.",
    source: "HKCEE 2001 Paper 2 Q28",
    topic: "Drying and Collecting Gases",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q113.jpg",
    hint: "Collection over water is for insoluble gases."
  },
  {
    id: 893,
    question: "Dry SO<sub>2</sub> gas?",
    options: ["CaCl<sub>2</sub>", "CaO", "Conc H<sub>2</sub>SO<sub>4</sub>"],
    correctIndex: 1,
    explanation: "SO<sub>2</sub> is acidic. CaO (base) reacts. CaCl<sub>2</sub> and H<sub>2</sub>SO<sub>4</sub> ok. (1) and (3).",
    source: "HKCEE 2002 Paper 2 Q38",
    topic: "Drying and Collecting Gases",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q114.jpg",
    hint: "Acidic gases react with basic drying agents."
  },
  {
    id: 894,
    question: "Dry HCl gas?",
    options: ["A", "B", "C", "D"],
    correctIndex: 3,
    explanation: "HCl acidic. CaO/Carbonate react. Conc H<sub>2</sub>SO<sub>4</sub> works but diagram D is CaCl<sub>2</sub> in tube (standard solid drying).",
    source: "HKCEE 2010 Paper 2 Q5",
    topic: "Drying and Collecting Gases",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q115.jpg",
    hint: "Calcium chloride is a neutral drying agent."
  },
  {
    id: 895,
    question: "Collect H<sub>2</sub> gas?",
    options: ["(1)", "(2)", "(3)"],
    correctIndex: 3,
    explanation: "H<sub>2</sub> is lighter than air (1 - Upward delivery). Insoluble (2 - Water). Syringe (3 - All gases). All 3.",
    source: "HKDSE 2025 Paper 1A Q18",
    topic: "Drying and Collecting Gases",
    hasDiagram: true,
    imagePath: "topic4/PP4_Q116.jpg",
    hint: "Hydrogen is very light and insoluble."
  },

  // ==========================================
  // 4.5 Concentration of Solutions
  // ==========================================
  {
    id: 896,
    question: "0.5 M K<sup>+</sup> and 0.2 M NO<sub>3</sub><sup>-</sup>. Conc Sulphate?",
    options: ["0.10 M", "0.15 M", "0.20 M", "0.30 M"],
    correctIndex: 1,
    explanation: "Charge balance: [K<sup>+</sup>] = [NO<sub>3</sub><sup>-</sup>] + 2[SO<sub>4</sub><sup>2-</sup>]. 0.5 = 0.2 + 2x. 2x = 0.3. x = 0.15.",
    source: "HKCEE 1986 Paper 2 Q4",
    topic: "Concentration of Solutions",
    hint: "Total positive charge = Total negative charge."
  },
  {
    id: 897,
    question: "6.3g (COOH)<sub>2</sub>.2H<sub>2</sub>O in 250cm<sup>3</sup>. Conc acid?",
    options: ["0.10 M", "0.15 M", "0.20 M", "0.40 M"],
    correctIndex: 2,
    explanation: "Molar mass = 126. Moles = 0.05. Conc = 0.05/0.25 = 0.2 M.",
    source: "HKCEE 1986 Paper 2 Q10",
    topic: "Concentration of Solutions",
    hint: "Calculate molar mass of hydrated acid."
  },
  {
    id: 898,
    question: "150cm<sup>3</sup> 3M NaOH + 50cm<sup>3</sup> 1M NaOH. Result conc?",
    options: ["2.0 M", "2.5 M", "3.3 M", "4.0 M"],
    correctIndex: 1,
    explanation: "Total moles = 0.45 + 0.05 = 0.5. Total vol = 0.2 L. Conc = 0.5/0.2 = 2.5 M.",
    source: "HKCEE 1990 Paper 2 Q12",
    topic: "Concentration of Solutions",
    hint: "C1V1 + C2V2 = C3V3."
  },
  {
    id: 899,
    question: "Dilute 100cm<sup>3</sup> 2M HCl to 0.2M. Add water?",
    options: ["100", "500", "900", "1000"],
    correctIndex: 2,
    explanation: "M1V1 = M2V2. 2(100) = 0.2(V2). V2 = 1000. Added = 1000-100 = 900.",
    source: "HKCEE 1991 Paper 2 Q16",
    topic: "Concentration of Solutions",
    hint: "Final volume minus initial volume."
  },
  {
    id: 900,
    question: "Moles Fe<sup>3+</sup> in 0.1 dm<sup>3</sup> 0.5 M Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>?",
    options: ["0.05", "0.1", "0.1 x L", "0.05 x L"],
    correctIndex: 1,
    explanation: "Moles salt = 0.05. Fe<sup>3+</sup> = 2 * 0.05 = 0.1 mol.",
    source: "HKCEE 1991 Paper 2 Q20",
    topic: "Concentration of Solutions",
    hint: "2 Iron ions per formula unit."
  },
  {
    id: 901,
    question: "Water to dilute 100cm<sup>3</sup> 8M to 2M?",
    options: ["200", "300", "400", "700"],
    correctIndex: 1,
    explanation: "8(100) = 2(V2). V2 = 400. Add 300.",
    source: "HKCEE 1995 Paper 2 Q16",
    topic: "Concentration of Solutions",
    hint: "Calculate final volume first."
  },
  {
    id: 902,
    question: "2.0M NaCl from 11.7g. Volume?",
    options: ["50", "100", "250", "500"],
    correctIndex: 1,
    explanation: "NaCl=58.5. Moles=0.2. 0.2/V = 2. V=0.1 L = 100 cm<sup>3</sup>.",
    source: "HKCEE 1997 Paper 2 Q6",
    topic: "Concentration of Solutions",
    hint: "Molarity = Moles / Volume."
  },
  {
    id: 903,
    question: "Conc H<sub>2</sub>SO<sub>4</sub> density 1.83 g/cm<sup>3</sup>, 94% mass. Molarity?",
    options: ["17.5 M", "18.3 M", "18.7 M", "19.8 M"],
    correctIndex: 0,
    explanation: "1000 cm<sup>3</sup> = 1830g. Acid mass = 0.94*1830 = 1720.2g. Moles = 1720.2/98 = 17.55 M.",
    source: "HKCEE 2000 Paper 2 Q20",
    topic: "Concentration of Solutions",
    isChallenge: true,
    hint: "Consider 1 liter of solution."
  },
  {
    id: 904,
    question: "Max precipitate from mixing K<sub>2</sub>CO<sub>3</sub> and CaCl<sub>2</sub>?",
    options: ["5+15", "10+10", "15+8", "18+5"],
    correctIndex: 1,
    explanation: "Reaction ratio 1:1. 10+10 gives 10 mmol product. 5+15 -> 5. 15+8 -> 8. 18+5 -> 5.",
    source: "HKCEE 2001 Paper 2 Q6",
    topic: "Concentration of Solutions",
    hint: "Limiting reagent logic."
  },
  {
    id: 905,
    question: "500cm<sup>3</sup> with 3.7g Ca(OH)<sub>2</sub>. Molarity?",
    options: ["0.05", "0.10", "0.13", "0.26"],
    correctIndex: 1,
    explanation: "Ca(OH)<sub>2</sub>=74. Moles=0.05. Conc=0.05/0.5 = 0.1 M.",
    source: "HKCEE 2005 Paper 2 Q22",
    topic: "Concentration of Solutions",
    hint: "Calculate moles then divide by volume."
  },
  {
    id: 906,
    question: "100cm<sup>3</sup> 2M Na<sub>2</sub>SO<sub>4</sub> + 50cm<sup>3</sup> 1M NaNO<sub>3</sub>. [Na<sup>+</sup>]?",
    options: ["1.5", "1.7", "3.0", "3.3"],
    correctIndex: 2,
    explanation: "Na from sulphate = 0.1 * 2 * 2 = 0.4. Na from nitrate = 0.05 * 1 = 0.05. Total 0.45. Vol 0.15. Conc 3.0 M.",
    source: "HKCEE 2006 Paper 2 Q10",
    topic: "Concentration of Solutions",
    hint: "Sum the moles of ions."
  },
  {
    id: 907,
    question: "20cm<sup>3</sup> CaCl<sub>2</sub> has 0.01 mol Cl<sup>-</sup>. Molarity?",
    options: ["0.0001", "0.00025", "0.25", "0.50"],
    correctIndex: 2,
    explanation: "[Cl<sup>-</sup>] = 0.01/0.02 = 0.5 M. CaCl<sub>2</sub> gives 2Cl<sup>-</sup>. Salt conc = 0.25 M.",
    source: "HKCEE 2007 Paper 2 Q17",
    topic: "Concentration of Solutions",
    hint: "Salt concentration is half the chloride concentration."
  },
  {
    id: 908,
    question: "20cm<sup>3</sup> 1M NaCl + 10cm<sup>3</sup> 2M Na<sub>2</sub>CO<sub>3</sub>. [Na<sup>+</sup>]?",
    options: ["1.3", "1.5", "2.0", "3.0"],
    correctIndex: 2,
    explanation: "NaCl moles Na = 0.02. Carbonate moles Na = 0.01 * 2 * 2 = 0.04. Total 0.06. Vol 0.03. Conc 2.0 M.",
    source: "HKCEE 2010 Paper 2 Q39",
    topic: "Concentration of Solutions",
    hint: "Sum moles, divide by total volume."
  },
  {
    id: 909,
    question: "10cm<sup>3</sup> 0.25M Ca(NO<sub>3</sub>)<sub>2</sub> + 40cm<sup>3</sup> 0.1M HNO<sub>3</sub>. [NO<sub>3</sub><sup>-</sup>]?",
    options: ["0.18", "0.13", "0.08", "0.05"],
    correctIndex: 0,
    explanation: "Ca: 0.01*0.25*2 = 0.005. HNO<sub>3</sub>: 0.04*0.1 = 0.004. Total 0.009. Vol 0.05. Conc 0.18 M.",
    source: "HKDSE 2012 PP Paper 1A Q13",
    topic: "Concentration of Solutions",
    hint: "Nitrate comes from both sources."
  },
  {
    id: 910,
    question: "50cm<sup>3</sup> 0.6M FeSO<sub>4</sub> + 150cm<sup>3</sup> 0.2M Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>. [SO<sub>4</sub><sup>2-</sup>]?",
    options: ["0.3", "0.4", "0.6", "0.8"],
    correctIndex: 2,
    explanation: "0.05*0.6 + 0.15*0.2*3 = 0.03 + 0.09 = 0.12 mol. Vol 0.2. Conc 0.6 M.",
    source: "HKDSE 2014 Paper 1A Q6",
    topic: "Concentration of Solutions",
    hint: "Ferric sulphate has 3 sulphate ions."
  },
  {
    id: 911,
    question: "What is the theoretical mass of calcium sulphate obtained when 10.0 cm<sup>3</sup> of 1.0 M calcium nitrate solution is added to excess dilute sulphuric acid?",
    options: ["0.68 g", "1.36 g", "2.72 g", "13.6 g"],
    correctIndex: 1,
    explanation: "Number of moles of Ca(NO<sub>3</sub>)<sub>2</sub> = 1.0 x (10.0/1000) = 0.01 mol. Ratio of Ca(NO<sub>3</sub>)<sub>2</sub> : CaSO<sub>4</sub> = 1 : 1. Mass of CaSO<sub>4</sub> = 0.01 x (40.1 + 32.1 + 16.0x4) = 1.36 g.",
    source: "HKDSE 2016 Paper 1A Q6",
    topic: "Concentration of Solutions",
    hint: "Calculate the number of moles of calcium ions."
  }
];
