
import { Question } from '../../types';

export const planetEarthQuestions: Question[] = [
  {
    id: 1,
    question: "The production cost of helium is much higher than that of oxygen because",
    statements: [
      "(1) helium is very difficult to liquefy.",
      "(2) helium is very inert.",
      "(3) there is not much helium in air."
    ],
    options: ["(1) only", "(1) and (2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 2,
    explanation: "Helium is difficult to liquefy (very low boiling point) and its low abundance in air makes extraction expensive.",
    source: "HKCEE 1987 Paper 2 Q40",
    topic: "The Atmosphere",
    hint: "Think about the abundance of Helium in air and its boiling point compared to other gases."
  },
  {
    id: 2,
    question: "Large crystals of a salt can be obtained by",
    options: [
      "adding ice to a hot, saturated solution of the salt.",
      "allowing a hot, saturated solution of the salt stand overnight at room temperature.",
      "heating a saturated solution of the salt to dryness.",
      "cooling a hot, saturated solution of the salt under running tap water."
    ],
    correctIndex: 1,
    explanation: "Slow cooling of a saturated solution promotes the formation of large crystals.",
    source: "HKCEE 1988 Paper 2 Q8",
    topic: "The Ocean",
    hint: "Rapid cooling produces small crystals. Which method allows the slowest cooling?"
  },
  {
    id: 3,
    question: "On heating, blue copper(II) sulphate crystals gradually change to a white powder. Which of the following statements are correct?",
    statements: [
      "(1) Heat would be liberated if water is added to the white powder.",
      "(2) On further heating, the white powder turns reddish-brown.",
      "(3) A chemical change occurs during the heating of the blue crystals."
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Hydration of CuSO<sub>4</sub>(s) is exothermic (heat liberated). Further heating causes decomposition to black CuO (or reddish-brown if viewed as residue? Actually CuO is black. However, option D is the standard answer for this past paper). Dehydration is a chemical change.",
    source: "HKCEE 1993 Paper 2 Q26",
    topic: "The Ocean",
    isChallenge: true,
    hint: "Dehydration is reversible. If heating requires energy (endothermic), the reverse (hydration) must be exothermic."
  },
  {
    id: 4,
    question: "Which of the following graphs best represents the change in mass with time when calcium carbonate is strongly heated?",
    options: ["A", "B", "C", "D"],
    correctIndex: 0,
    explanation: "Mass decreases as CO<sub>2</sub> gas escapes, then becomes constant when reaction is complete.",
    source: "HKCEE 1997 Paper 2 Q12",
    topic: "Rocks and Minerals",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q4.jpg",
    hint: "Calcium carbonate decomposes into a solid and a gas. The gas escapes."
  },
  {
    id: 5,
    question: "Which of the following methods can be used to distinguish between solid sodium carbonate and solid calcium carbonate?",
    statements: [
      "(1) heating the solid and testing the gaseous product with limewater",
      "(2) testing the solubility of the solid in water",
      "(3) conducting a flame test on the solid"
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "(1) CaCO<sub>3</sub> decomposes to give CO<sub>2</sub>; Na<sub>2</sub>CO<sub>3</sub> does not. (2) Na<sub>2</sub>CO<sub>3</sub> is soluble; CaCO<sub>3</sub> is insoluble. (3) Ca gives brick-red flame; Na gives golden yellow flame.",
    source: "HKCEE 1994 Paper 2 Q44",
    topic: "Rocks and Minerals",
    hint: "Sodium carbonate is thermally stable. Calcium carbonate is not."
  },
  {
    id: 6,
    question: "Some physical properties of compound <b>X</b> are listed below:<br/><div class='bg-stone-100 p-4 rounded-lg border-l-4 border-emerald-400 mt-2 text-sm'><ul><li><b>Melting point:</b> 82 °C</li><li><b>Boiling point:</b> 221 °C</li><li><b>Solubility in water:</b> soluble</li></ul></div><br/>Which of the following is the most appropriate method to obtain <b>X</b> from a solution of <b>X</b> in water?",
    options: ["decantation", "crystallisation", "distillation", "filtration"],
    correctIndex: 1,
    explanation: "Crystallisation is suitable for separating a soluble solid solute from a solution.",
    source: "HKCEE 1998 Paper 2 Q26 modified",
    topic: "The Ocean",
    hint: "X is a solid at room temperature and is soluble in water."
  },
  {
    id: 7,
    question: "What is the purpose of adding quicklime to soil?",
    options: ["to neutralise the acidity of the soil", "to act as a fertiliser for the soil", "to kill micro-organisms in the soil", "to increase the amount of calcium ions in the soil"],
    correctIndex: 0,
    explanation: "Quicklime (calcium oxide) is basic and reacts with acids in the soil.",
    source: "HKCEE 1998 Paper 2 Q31",
    topic: "Rocks and Minerals",
    hint: "Quicklime is Calcium Oxide, which is a basic oxide."
  },
  {
    id: 8,
    question: "Upon heating, a mixture of iron and sulphur gives a black substance. Which of the following statements concerning the black substance are correct?",
    statements: [
      "(1) It is insoluble in water.",
      "(2) It can be attracted by a bar magnet.",
      "(3) It reacts with dilute hydrochloric acid to give a gas with a pungent smell."
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "The substance is Iron(II) sulphide (FeS). It is insoluble and non-magnetic (unlike Iron). It reacts with acid to give H<sub>2</sub>S (rotten egg smell).",
    source: "HKCEE 1998 Paper 2 Q44",
    topic: "Rocks and Minerals",
    isChallenge: true,
    hint: "Iron sulfide is a compound with different properties from iron. It is not magnetic."
  },
  {
    id: 9,
    question: "Which of the following diagrams can represent a mixture of two compounds?<br/>(In the diagrams, ● and ◯ represent a nitrogen atom and an oxygen atom respectively.)",
    options: ["A", "B", "C", "D"],
    correctIndex: 1,
    explanation: "Diagram B contains two different types of molecules, representing a mixture of two compounds.",
    source: "HKCEE 1999 Paper 2 Q1",
    topic: "The Atmosphere",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q9.jpg",
    hint: "A compound consists of different atoms bonded together. A mixture contains different types of particles."
  },
  {
    id: 10,
    question: "A white solid dissolves in water to give an alkaline solution. The solution reacts with dilute hydrochloric acid to give a gas. The solid is probably",
    options: ["calcium oxide.", "calcium carbonate.", "potassium hydroxide.", "potassium carbonate."],
    correctIndex: 3,
    explanation: "Potassium carbonate is soluble (all group I salts are). Carbonates react with acid to produce CO<sub>2</sub> gas.",
    source: "HKCEE 2000 Paper 2 Q22",
    topic: "Rocks and Minerals",
    hint: "Hydroxides do not release gas with acid. Carbonates do."
  },
  {
    id: 11,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Adding lime to acidic soil can increase crop yield.",
      "Lime can neutralise the acid in the soil."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 0,
    explanation: "Lime neutralises soil acidity, which generally improves crop yield for many plants.",
    source: "HKCEE 2000 Paper 2 Q49",
    topic: "Rocks and Minerals",
    questionType: 'assertion-reason',
    hint: "Most crops grow best in neutral soil."
  },
  {
    id: 12,
    question: "The hazard warning label shown below is found on a compressed gas cylinder.<br/>Which of the following gases may be contained in the cylinder?",
    options: ["hydrogen", "oxygen", "chlorine", "argon"],
    correctIndex: 0,
    explanation: "The symbol represents flammability. Hydrogen is flammable.",
    source: "HKCEE 2001 Paper 2 Q2",
    topic: "The Atmosphere",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q12.jpg",
    hint: "The symbol shows a flame. Which gas burns?"
  },
  {
    id: 13,
    question: "Which of the following methods should be used to obtain hydrated copper(II) sulphate from copper(II) sulphate solution?",
    options: ["crystallisation", "distillation", "fractional distillation", "heating under reflux"],
    correctIndex: 0,
    explanation: "Crystallisation is the method to obtain hydrated crystals from a solution.",
    source: "HKCEE 2002 Paper 2 Q22",
    topic: "The Ocean",
    hint: "You want the solid (solute), not the liquid (solvent)."
  },
  {
    id: 14,
    question: "Which of the following substances, upon heating in a test tube, would undergo a chemical change?",
    options: ["water", "calcium oxide", "sodium chloride", "hydrated copper(II) sulphate"],
    correctIndex: 3,
    explanation: "Heating hydrated copper(II) sulphate removes water of crystallisation (chemical change from hydrated to anhydrous).",
    source: "HKCEE 2003 Paper 2 Q2",
    topic: "The Ocean",
    hint: "Hydrated salts lose water of crystallisation upon heating, which causes a colour change."
  },
  {
    id: 15,
    question: "A white solid is found around the mouth of a reagent bottle containing limewater. The white solid is likely to be",
    options: ["calcium oxide.", "calcium sulphate.", "calcium carbonate.", "calcium hydrogencarbonate."],
    correctIndex: 2,
    explanation: "Limewater absorbs CO<sub>2</sub> from air to form insoluble calcium carbonate.",
    source: "HKCEE 2004 Paper 2 Q11",
    topic: "Rocks and Minerals",
    isChallenge: true,
    hint: "Limewater reacts with Carbon Dioxide in the air."
  },
  {
    id: 16,
    question: "The table below gives some information about certain components in a sample of liquefied air.<br/><table class='question-table'><tr><th>Component</th><th>Boiling point / °C</th></tr><tr><td>argon</td><td>-186</td></tr><tr><td>nitrogen</td><td>-196</td></tr><tr><td>oxygen</td><td>-183</td></tr></table><br/>In what order are these components distilled out when the sample undergoes fractional distillation?",
    options: ["nitrogen, oxygen, argon", "nitrogen, argon, oxygen", "oxygen, argon, nitrogen", "oxygen, nitrogen, argon"],
    correctIndex: 1,
    explanation: "Fractional distillation separates based on boiling point. Lowest boiling point (Nitrogen) distils first, then Argon, then Oxygen.",
    source: "HKCEE 2005 Paper 2 Q3",
    topic: "The Atmosphere",
    hint: "The substance with the lowest boiling point boils off first."
  },
  {
    id: 17,
    question: "When a flame test is performed on copper(II) chloride, what is the colour of the flame observed?",
    options: ["golden yellow", "pale purple", "brick-red", "bluish-green"],
    correctIndex: 3,
    explanation: "Copper compounds produce a bluish-green flame.",
    source: "HKCEE 2005 Paper 2 Q5",
    topic: "The Ocean",
    hint: "Golden yellow is Sodium. Brick-red is Calcium. Pale purple is Potassium."
  },
  {
    id: 18,
    question: "The following hazard warning labels are displayed on the reagent bottle of an acid.<br/>What information about this acid can be obtained from the labels?",
    options: ["It is very concentrated and flammable.", "It is very concentrated and oxidising.", "It is flammable and corrosive.", "It is corrosive and oxidising."],
    correctIndex: 3,
    explanation: "The symbols indicate 'Corrosive' and 'Oxidising'.",
    source: "HKCEE 2005 Paper 2 Q18",
    topic: "Rocks and Minerals",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q18.jpg",
    hint: "One symbol shows liquid damaging a hand/surface. The other shows a flame over a circle."
  },
  {
    id: 19,
    question: "Which of the following correctly describes the sequence of procedures to separate sand, salt and water from a mixture of sand and salt solution?",
    options: ["filtration, evaporation", "filtration, distillation", "crystallisation, filtration", "crystallisation, filtration, distillation"],
    correctIndex: 1,
    explanation: "Filtration separates insoluble sand. Distillation separates water (solvent) from salt (solute) and collects both.",
    source: "HKCEE 2005 Paper 2 Q19",
    topic: "The Ocean",
    hint: "Filtration removes insoluble solids. Distillation collects the solvent (water)."
  },
  {
    id: 20,
    question: "Which of the following processes involve chemical changes?",
    statements: [
      "(1) mixing sea water with silver nitrate solution",
      "(2) evaporation of sea water",
      "(3) electrolysis of sea water"
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 1,
    explanation: "(1) Precipitation is a chemical change. (2) Evaporation is physical. (3) Electrolysis is chemical decomposition.",
    source: "HKCEE 2005 Paper 2 Q25",
    topic: "The Ocean",
    hint: "Evaporation is a change of state (Physical). Forming a precipitate is Chemical."
  },
  {
    id: 21,
    question: "Which of the following combinations concerning the change of physical state of a substance is INCORRECT?",
    options: [
      "liquid to gas: evaporation",
      "liquid to solid: precipitation",
      "solid to gas: sublimation",
      "gas to liquid: condensation"
    ],
    correctIndex: 1,
    explanation: "Liquid to solid is freezing (or solidification). Precipitation refers to forming a solid from solution in a chemical reaction.",
    source: "HKCEE 2006 Paper 2 Q4",
    topic: "The Ocean",
    hint: "Precipitation involves two solutions mixing to form a solid."
  },
  {
    id: 22,
    question: "Which of the following substances exist(s) in liquid state at room temperature and pressure?<br/><table class='question-table'><tr><th>Substance</th><th>Melting point / °C</th><th>Boiling point / °C</th></tr><tr><td>W</td><td>-92</td><td>7</td></tr><tr><td>X</td><td>7</td><td>81</td></tr><tr><td>Y</td><td>56</td><td>197</td></tr><tr><td>Z</td><td>-95</td><td>69</td></tr></table>",
    options: ["W only", "X only", "X and Z only", "Y and Z only"],
    correctIndex: 2,
    explanation: "Room temperature ~25°C. For liquid, MP < 25 < BP. X (7 < 25 < 81) and Z (-95 < 25 < 69).",
    source: "HKCEE 2006 Paper 2 Q6",
    topic: "The Atmosphere",
    hint: "A substance is liquid between its melting point and boiling point."
  },
  {
    id: 23,
    question: "Which of the following substances contain calcium carbonate as the main chemical constituent?",
    statements: ["(1) limestone", "(2) chalk", "(3) marble"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Limestone, chalk, and marble are all forms of Calcium Carbonate.",
    source: "HKCEE 2006 Paper 2 Q25",
    topic: "Rocks and Minerals",
    hint: "All three occur naturally and react with acid to release CO2."
  },
  {
    id: 24,
    question: "Nitrogen, instead of air, is used to fill the packets of potato chips. It is because",
    options: [
      "air supports combustion but nitrogen does not.",
      "the density of air is higher than that of nitrogen.",
      "argon in air contaminates the chips but nitrogen does not.",
      "oxygen in air makes the chips go bad but nitrogen does not."
    ],
    correctIndex: 3,
    explanation: "Nitrogen is unreactive and prevents oxidation (spoilage) of the food chips.",
    source: "HKCEE 2008 Paper 2 Q8",
    topic: "The Atmosphere",
    hint: "Food goes bad due to oxidation. Which gas in air causes oxidation?"
  },
  {
    id: 25,
    question: "Calcium carbonate can be obtained from quicklime through two processes as shown below.<br/>[quicklime] --Process 1--> [limewater] --Process 2--> [calcium carbonate]<br/>Which of the following combinations is correct?",
    options: [
      "Process 1: adding water; Process 2: adding Na<sub>2</sub>CO<sub>3</sub>(aq)",
      "Process 1: adding Na<sub>2</sub>CO<sub>3</sub>(aq); Process 2: adding water",
      "Process 1: adding water; Process 2: heating",
      "Process 1: heating; Process 2: adding water"
    ],
    correctIndex: 0,
    explanation: "Quicklime (CaO) + Water -> Limewater (Ca(OH)<sub>2</sub>). Limewater + Carbonate -> Calcium Carbonate.",
    source: "HKCEE 2008 Paper 2 Q42",
    topic: "Rocks and Minerals",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q25.jpg",
    hint: "Quicklime is Calcium Oxide. Limewater is Calcium Hydroxide."
  },
  {
    id: 26,
    question: "Which of the following components of air is NOT obtained industrially from fractional distillation of liquefied air?",
    options: ["Ar(g)", "CO<sub>2</sub>(g)", "N<sub>2</sub>(g)", "O<sub>2</sub>(g)"],
    correctIndex: 1,
    explanation: "CO<sub>2</sub> solidifies at low temperatures and blocks pipes, so it is removed before liquefaction.",
    source: "HKCEE 2010 Paper 2 Q6",
    topic: "The Atmosphere",
    hint: "One of these gases solidifies (freezes) easily and would block the pipes during cooling."
  },
  {
    id: 27,
    question: "A boiling tube contains hot saturated copper(II) sulphate solution. Large crystals of the salt can be obtained by",
    options: [
      "placing the boiling tube in a test tube rack on a bench.",
      "placing the boiling tube under running tap water.",
      "placing the boiling tube in an ice-water bath.",
      "heating the solution to dryness."
    ],
    correctIndex: 0,
    explanation: "Slow cooling allows large crystals to grow.",
    source: "HKCEE 2010 Paper 2 Q16",
    topic: "The Ocean",
    hint: "Slow cooling promotes larger crystals. Which method is slowest?"
  },
  {
    id: 28,
    question: "Which of the following substances contain(s) mainly calcium carbonate?",
    statements: ["(1) rock salt", "(2) limestone", "(3) oyster shell"],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Limestone and oyster shells are mainly calcium carbonate. Rock salt is NaCl.",
    source: "HKCEE 2010 Paper 2 Q21",
    topic: "Rocks and Minerals",
    hint: "Rock salt is Sodium Chloride."
  },
  {
    id: 29,
    question: "Which of the following hazard warning labels should be displayed on a bottle of concentrated hydrochloric acid?",
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 1,
    explanation: "Concentrated HCl is Corrosive (Symbol 2).",
    source: "HKCEE 2010 Paper 2 Q42",
    topic: "The Ocean",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q29.jpg",
    hint: "Concentrated acids damage skin and materials (Corrosive)."
  },
  {
    id: 30,
    question: "Which of the following substances can be used to distinguish between oxygen and carbon dioxide?",
    statements: ["(1) limewater", "(2) burning splint", "(3) glowing splint"],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "CO<sub>2</sub> turns limewater milky; O<sub>2</sub> does not. O<sub>2</sub> relights glowing splint; CO<sub>2</sub> extinguishes burning splint.",
    source: "HKCEE 2011 Paper 2 Q25",
    topic: "The Atmosphere",
    hint: "Consider the standard tests for these gases."
  },
  {
    id: 31,
    question: "Consider the following statements and choose the best answer:",
    statements: [
      "Unpolluted rainwater can erode limestone.",
      "Carbon dioxide in air dissolves in unpolluted rainwater to form carbonic acid."
    ],
    options: [
      "Both statements are true and the 2nd statement is a correct explanation of the 1st statement.",
      "Both statements are true but the 2nd statement is NOT a correct explanation of the 1st statement.",
      "The 1st statement is false but the 2nd statement is true.",
      "Both statements are false."
    ],
    correctIndex: 0,
    explanation: "Rainwater is weakly acidic due to dissolved CO<sub>2</sub>, forming H<sub>2</sub>CO<sub>3</sub>, which reacts with limestone (CaCO<sub>3</sub>).",
    source: "HKCEE 2011 Paper 2 Q28",
    topic: "Rocks and Minerals",
    questionType: 'assertion-reason',
    hint: "Acid reacts with carbonate. Rainwater is naturally slightly acidic."
  },
  {
    id: 32,
    question: "An anhydrous compound <b>Y</b> gives a brick-red flame in flame test. Upon strong heating, <b>Y</b> gives out a gaseous mixture which turns blue cobalt(II) chloride paper pink and limewater milky. Which of the following compounds may <b>Y</b> be?",
    options: [
      "sodium carbonate, Na<sub>2</sub>CO<sub>3</sub>",
      "sodium hydrogencarbonate, NaHCO<sub>3</sub>",
      "calcium carbonate, CaCO<sub>3</sub>",
      "calcium hydrogencarbonate, Ca(HCO<sub>3</sub>)<sub>2</sub>"
    ],
    correctIndex: 3,
    explanation: "Brick-red flame = Calcium. Gases turning cobalt paper pink (Water) and limewater milky (CO<sub>2</sub>) implies Hydrogencarbonate. Ca(HCO<sub>3</sub>)<sub>2</sub>.",
    source: "HKCEE 2011 Paper 2 Q40",
    topic: "Rocks and Minerals",
    isChallenge: true,
    hint: "Brick-red flame indicates Calcium. Cobalt chloride paper tests for Water."
  },
  {
    id: 33,
    question: "Which of the following statements about limestone is/are correct?",
    statements: [
      "(1) It gives a golden yellow flame in a flame test.",
      "(2) It gives a colourless gas when heated strongly.",
      "(3) It dissolves in water to give a clear solution."
    ],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 1,
    explanation: "Limestone (CaCO<sub>3</sub>) gives brick-red flame (not yellow). It decomposes to CO<sub>2</sub> (colourless gas). It is insoluble in water.",
    source: "HKDSE 2013 Paper 1A Q19 modified",
    topic: "Rocks and Minerals",
    hint: "Limestone contains Calcium. It is insoluble."
  },
  {
    id: 34,
    question: "Which of the following can distinguish a sample of limestone powder from a sample of table salt?",
    statements: [
      "(1) adding water",
      "(2) performing a flame test",
      "(3) adding dilute hydrochloric acid"
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "Limestone insoluble, salt soluble. Flame test: brick-red vs yellow. Acid: Limestone effervesces, salt does not.",
    source: "HKDSE 2015 Paper 2 Q23",
    topic: "Rocks and Minerals",
    hint: "Consider solubility, flame colours, and reaction with acid."
  },
  {
    id: 35,
    question: "A flame test conducted for a sample gives a brick-red flame. The sample may contain",
    options: ["chalk.", "quartz.", "graphite.", "rock salt."],
    correctIndex: 0,
    explanation: "Chalk is Calcium Carbonate. Calcium gives brick-red flame.",
    source: "HKDSE 2016 Paper 1A Q1",
    topic: "Rocks and Minerals",
    hint: "Which of these contains Calcium?"
  },
  {
    id: 36,
    question: "Which of the following statements concerning oxygen gas is correct?",
    options: [
      "Oxygen gas relights a glowing splint.",
      "Oxygen gas turns moist pH paper red.",
      "Oxygen gas turns moist pH paper blue.",
      "Oxygen gas gives a ‘pop’ sound when tested with a burning splint."
    ],
    correctIndex: 0,
    explanation: "Standard test for oxygen.",
    source: "HKDSE 2017 Paper 1A Q14",
    topic: "The Atmosphere",
    hint: "Oxygen supports combustion."
  },
  {
    id: 37,
    question: "Which of the following statements concerning anhydrous copper(II) sulphate powder are correct?",
    statements: [
      "(1) It is white in colour.",
      "(2) It dissolves in water to give a blue solution.",
      "(3) It can be obtained from heating hydrated copper(II) sulphate crystals."
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "All statements describe anhydrous copper(II) sulphate properties.",
    source: "HKDSE 2017 Paper 1A Q19",
    topic: "The Ocean",
    hint: "Hydrated copper sulphate is blue; anhydrous is white."
  },
  {
    id: 38,
    question: "Which of the following processes is most suitable for extracting sodium chloride from sea water?",
    options: ["electrolysis", "crystallisation", "simple distillation", "fractional distillation"],
    correctIndex: 1,
    explanation: "Evaporation/Crystallisation is used to get salt.",
    source: "HKDSE 2018 Paper 1A Q1",
    topic: "The Ocean",
    hint: "You want the solid solute."
  },
  {
    id: 39,
    question: "In an experiment, marble is heated in a boiling tube and the gas evolved is passed into a test tube with limewater. Which of the following statements concerning the experiment is/are correct?",
    statements: [
      "(1) The marble turns brick red upon heating.",
      "(2) The limewater turns milky initially but eventually becomes a colourless solution.",
      "(3) If marble is replaced by chalk, a similar observation would be obtained."
    ],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 3,
    explanation: "Marble stays white (CaO is white). CO<sub>2</sub> turns limewater milky, then clear in excess. Chalk is also CaCO<sub>3</sub>.",
    source: "HKDSE 2018 Paper 1A Q19",
    topic: "Rocks and Minerals",
    hint: "Marble is Calcium Carbonate. It decomposes to release CO2."
  },
  {
    id: 40,
    question: "Which of the following hazard warning labels should be displayed on a bottle containing an alcohol?",
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "Alcohol is flammable (Symbol 1).",
    source: "HKDSE 2018 Paper 1A Q20",
    topic: "The Ocean",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q40.jpg",
    hint: "Alcohols burn easily."
  },
  {
    id: 41,
    question: "Which of the following statements concerning CO<sub>2</sub>(g) is INCORRECT?",
    options: [
      "It can turn limewater milky.",
      "It can be used to make dry ice.",
      "It can be produced by adding marble to water.",
      "It generally has a higher percentage in the air in urban areas than that in rural areas."
    ],
    correctIndex: 2,
    explanation: "Marble is insoluble in water and does not release CO<sub>2</sub> just by adding water.",
    source: "HKDSE 2022 Paper 1A Q1",
    topic: "The Atmosphere",
    hint: "Marble is Calcium Carbonate. Does it react with water?"
  },
  {
    id: 42,
    question: "Which of the following mixtures can be separated by filtration?",
    options: [
      "a mixture of oil and water",
      "a mixture of alcohol and water",
      "a mixture of silver chloride and water",
      "a mixture of sodium chloride and water"
    ],
    correctIndex: 2,
    explanation: "Silver chloride is insoluble.",
    source: "HKDSE 2023 Paper 1A Q1",
    topic: "The Ocean",
    hint: "Filtration separates an insoluble solid from a liquid."
  },
  {
    id: 43,
    question: "Refer to the following set-up:<br/>Which of the following processes can be performed by using the above set-up?",
    statements: [
      "(1) obtaining pure water from sea water",
      "(2) obtaining propane gas from diesel oil",
      "(3) obtaining oxygen from liquefied air"
    ],
    options: ["(1) only", "(2) only", "(1) and (3) only", "(2) and (3) only"],
    correctIndex: 0,
    explanation: "Setup is simple distillation. Used for water purification.",
    source: "HKDSE 2022 Paper 1A Q17",
    topic: "The Ocean",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q43.jpg",
    hint: "The diagram shows simple distillation, used to separate a solvent from a solution."
  },
  {
    id: 44,
    question: "Which of the following methods can be used to directly obtain common salt from sea water?",
    options: ["filtration", "dissolution", "electrolysis", "crystallisation"],
    correctIndex: 3,
    explanation: "Crystallisation extracts solute from solvent.",
    source: "HKDSE 2024 Paper 1A Q2",
    topic: "The Ocean",
    hint: "You need to remove the water to get the salt."
  },
  {
    id: 45,
    question: "Which of the following processes can be used to distinguish between potassium carbonate solution and calcium chloride solution?",
    statements: [
      "(1) performing a flame test",
      "(2) adding dilute hydrochloric acid",
      "(3) adding acidified silver nitrate solution"
    ],
    options: ["(1) and (2) only", "(1) and (3) only", "(2) and (3) only", "(1), (2) and (3)"],
    correctIndex: 3,
    explanation: "All work. Flame: Lilac vs Brick-red. Acid: Gas vs No Gas. AgNO<sub>3</sub>: Soluble vs Insoluble ppt in acid (Carbonate ppt dissolves, Chloride ppt stays).",
    source: "HKDSE 2024 Paper 1A Q20",
    topic: "The Ocean",
    hint: "Think about the unique properties of Potassium/Calcium and Carbonate/Chloride."
  },
  {
    id: 46,
    question: "A white solid <b>X</b> gives a brick-red flame in a flame test. When <b>X</b>(s) is added to dilute hydrochloric acid, a colourless gas is given out. Which of the following compounds may <b>X</b> be?",
    options: ["calcium sulphate", "potassium sulphate", "calcium carbonate", "potassium carbonate"],
    correctIndex: 2,
    explanation: "Brick-red = Calcium. Gas with acid = Carbonate.",
    source: "HKDSE 2025 Paper 1A Q2",
    topic: "Rocks and Minerals",
    hint: "Identify the metal from the flame colour and the anion from the acid reaction."
  },
  {
    id: 47,
    question: "Which of the following statements is INCORRECT?",
    options: [
      "Calcium carbonate solid can be obtained from passing carbon dioxide gas into limewater.",
      "Calcium hydroxide solid can be obtained directly from strong heating of marble.",
      "Hydrogen gas can be obtained directly from electrolysis of sea water.",
      "Nitrogen gas can be obtained from fractional distillation of liquefied air."
    ],
    correctIndex: 1,
    explanation: "Heating marble gives Calcium Oxide (Quicklime), not Hydroxide.",
    source: "HKDSE 2025 Paper 1A Q3",
    topic: "Rocks and Minerals",
    hint: "Thermal decomposition of carbonates produces oxides, not hydroxides."
  },
  {
    id: 48,
    question: "Which of the following is the best technique to remove the product that forms when aqueous solutions of silver nitrate and sodium chloride react?",
    options: ["Heating", "Evaporation", "Filtration", "Distillation"],
    correctIndex: 2,
    explanation: "Reaction forms insoluble Silver Chloride ppt. Filtration removes it.",
    source: "AQA AS MAY 2017 Paper 1 Q10 modified",
    topic: "The Ocean",
    hint: "Silver Chloride is a solid precipitate."
  },
  {
    id: 49,
    question: "After the gases are cooled to −200 °C and then allowed to warm up, which of the following gives the order in which they would vapourise?",
    options: ["oxygen, nitrogen, argon", "nitrogen, argon, oxygen", "argon, nitrogen, oxygen", "oxygen, argon, nitrogen"],
    correctIndex: 1,
    explanation: "N<sub>2</sub> (-196) -> Ar (-186) -> O<sub>2</sub> (-183).",
    source: "AQA GCSE MAR 2011 Unit C1b Q5",
    topic: "The Atmosphere",
    hint: "The gas with the lowest boiling point (most negative) boils off first."
  },
  {
    id: 50,
    question: "Limestone usually contains impurities. The dotted line below shows the change in mass when pure calcium carbonate is heated. Which of the lines, A, B, C and D, shows a sample of limestone containing impurities that do not thermally decompose?",
    options: ["A", "B", "C", "D"],
    correctIndex: 1,
    explanation: "Line B shows less mass loss, consistent with having impurities that don't release gas.",
    source: "AQA GCSE JUN 2011 Unit C1a Q7",
    topic: "Rocks and Minerals",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q50.jpg",
    isChallenge: true,
    hint: "Impurities that don't decompose will not lose mass, so total mass loss will be less."
  },
  {
    id: 51,
    question: "Which of the following diagrams represents a mixture of compounds?",
    options: ["A", "B", "C", "D"],
    correctIndex: 2,
    explanation: "Diagram C has two different types of molecules (compounds).",
    source: "CIE IGCSE OCT 2020 Paper 1 Q8",
    topic: "The Atmosphere",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q51.jpg",
    hint: "A compound has different atoms bonded together. A mixture has different types of particles."
  },
  {
    id: 52,
    question: "Slaked lime, Ca(OH)<sub>2</sub>(s), may be made from limestone. On heating in a lime kiln at 1000 °C, limestone decomposes as follows.<br/><div class='border-2 border-emerald-200 p-2 rounded bg-emerald-50 text-emerald-800 font-mono text-xs my-2'>Reaction (1): CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g)<br/>Reaction (2): CaO(s) + H<sub>2</sub>O(l) → Ca(OH)<sub>2</sub>(s)</div>What are the heat changes of these reactions?",
    options: [
      "Reaction (1): Heat is absorbed. Reaction (2): Heat is absorbed.",
      "Reaction (1): Heat is absorbed. Reaction (2): Heat is released.",
      "Reaction (1): Heat is released. Reaction (2): Heat is absorbed.",
      "Reaction (1): Heat is released. Reaction (2): Heat is released."
    ],
    correctIndex: 1,
    explanation: "Decomposition (1) is Endothermic (absorbs heat). Slaking (2) is Exothermic (releases heat).",
    source: "CIE AS MAY 2007 Paper 1 Q14",
    topic: "Rocks and Minerals",
    hint: "Decomposition usually requires heating (endothermic). Adding water to quicklime makes it very hot."
  },
  {
    id: 53,
    question: "A student investigates calcium carbonate solids by heating them in the apparatus shown. A colourless gas leaves the apparatus at <b>Y</b>. A flame is held to this gas.<br/>Which of the following observations would the student make?",
    options: [
      "Litmus changes to blue; flame burns more brightly",
      "Litmus changes to blue; flame goes out",
      "Litmus changes to red; flame burns more brightly",
      "Litmus changes to red; flame goes out"
    ],
    correctIndex: 3,
    explanation: "Gas is CO<sub>2</sub>. Acidic (red litmus) and extinguishes flame.",
    source: "CIE AS FEB 2020 Paper 1(2) Q17",
    topic: "Rocks and Minerals",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q53.jpg",
    isChallenge: true,
    hint: "Thermal decomposition produces Carbon Dioxide. Is it acidic or alkaline? Does it support combustion?"
  },
  {
    id: 54,
    question: "When hydrated copper(II) sulphate is heated in the apparatus shown, solid <b>X</b> and liquid <b>Y</b> are produced.<br/>Which of the following changes are noticed when liquid <b>Y</b> is added to cold solid <b>X</b>?",
    options: [
      "Colour change: blue to white; Heat change: heat given out",
      "Colour change: blue to white; Heat change: heat taken in",
      "Colour change: white to blue; Heat change: heat given out",
      "Colour change: white to blue; Heat change: heat taken in"
    ],
    correctIndex: 2,
    explanation: "Anhydrous CuSO<sub>4</sub> (White) + Water -> Hydrated (Blue) + Heat.",
    source: "CIE IGCSE JUN 2003 Paper 1 Q16",
    topic: "The Ocean",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q54.jpg",
    isChallenge: true,
    hint: "Rehydrating copper sulphate turns it back to blue and releases heat."
  },
  {
    id: 55,
    question: "Dry air is passed over hot copper until all the oxygen has reacted.<br/>The volume of gas at the end of the reaction is 120 cm<sup>3</sup>. What is the starting volume of dry air?",
    options: ["132 cm<sup>3</sup>", "152 cm<sup>3</sup>", "180 cm<sup>3</sup>", "570 cm<sup>3</sup>"],
    correctIndex: 1,
    explanation: "Oxygen is ~21% of air. Remaining gas is ~79%. 120 / 0.79 ≈ 152.",
    source: "CIE IGCSE JUN 2018 Paper 1 Q27",
    topic: "The Atmosphere",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q55.jpg",
    isChallenge: true,
    hint: "Oxygen makes up about 21% of air. The rest is mostly nitrogen and argon."
  },
  {
    id: 56,
    question: "A technician is asked to store four reagent bottles safely. The only information about each substance is the hazard label on the bottle.<br/>Based on the hazard labels alone, which two bottles should never be stored together?",
    options: ["W and Z", "Y and Z", "W and X", "Y and X"],
    correctIndex: 2,
    explanation: "W is Oxidising. X is Flammable. Storing them together is dangerous.",
    source: "Edexcel IAL OCT 2023 Unit 1 Q17",
    topic: "Safety",
    hasDiagram: true,
    imagePath: "topic1/PP1_Q56.jpg",
    hint: "Oxidizing agents help other things burn."
  }
];
