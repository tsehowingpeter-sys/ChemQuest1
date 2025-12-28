

export interface RecapData {
  title: string;
  points: string[];
}

export const recapData: Record<string, RecapData> = {
  "Topic 1: Planet Earth": {
    title: "Planet Earth Revision",
    points: [
      "The atmosphere is a mixture of gases: Nitrogen (~78%), Oxygen (~21%), Argon (~0.9%).",
      "Fractional distillation of liquid air separates gases by boiling point: N₂ (-196°C) boils first, then Ar, then O₂.",
      "The ocean contains dissolved salts. Salt extraction involves evaporation and crystallisation.",
      "Test for Cl⁻: Add acidified AgNO₃ → White precipitate.",
      "Rocks containing carbonate (CaCO₃) react with acid to give CO₂ (turns limewater milky).",
      "Thermal decomposition of CaCO₃ → CaO + CO₂.",
      "Safety: Corrosive (acid/alkali), Flammable (fuel), Oxidising (supports burning)."
    ]
  },
  "Topic 2: Microscopic World I": {
    title: "Microscopic World I Revision",
    points: [
      "Atomic Number = Protons. Mass Number = Protons + Neutrons.",
      "Isotopes: Same proton number, different neutron number. Same chemical properties.",
      "Electronic arrangement determines chemical properties (especially outer shell electrons).",
      "Ionic Bonding: Metal (loses e⁻) + Non-metal (gains e⁻). Strong electrostatic forces. High MP/BP. Conducts when molten/aq.",
      "Covalent Bonding: Sharing of electrons. Simple molecular (low MP/BP, insulator) vs Giant Covalent (Diamond/Quartz - High MP, hard).",
      "Metallic Bonding: Cations in sea of delocalised electrons. Conducts electricity, malleable.",
      "Migration of Ions: Coloured ions move to oppositely charged electrodes (e.g., Cu²⁺ is blue, MnO₄⁻ is purple)."
    ]
  },
  "Topic 3: Metals": {
    title: "Metals Revision",
    points: [
      "Reactivity Series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Hg > Ag > Au.",
      "Extraction: K to Al (Electrolysis of molten ore). Zn to Pb (Reduction with Carbon). Cu (Heating/Native).",
      "Reactions: Metal + Acid → Salt + H₂. Metal + Water → Hydroxide + H₂ (or Oxide if steam).",
      "Displacement: A more reactive metal displaces a less reactive metal from its salt solution.",
      "Rusting of Iron requires Oxygen + Water. Accelerated by salt/acid.",
      "Corrosion Prevention: Painting, Greasing, Galvanising (Zinc), Sacrificial Protection (Mg/Zn blocks), Tin-plating."
    ]
  },
  "Topic 4: Acids and Bases": {
    title: "Acids and Bases Revision",
    points: [
      "Acids release H⁺(aq) ions. Basicity is the number of ionizable H per molecule (e.g., H₂SO₄ is dibasic).",
      "Alkalis release OH⁻(aq) ions. Soluble bases are alkalis.",
      "Indicators: Methyl orange (Red in acid, Yellow in alkali). Phenolphthalein (Colourless in acid, Pink in alkali).",
      "pH = -log[H⁺]. Acid < 7, Neutral = 7, Alkali > 7.",
      "Strong Acid (HCl, H₂SO₄, HNO₃) fully ionizes. Weak Acid (Ethanoic, Citric) partially ionizes.",
      "Salt Preparation: Insoluble salts (Precipitation). Soluble salts from Insoluble Base (Base + Acid). Soluble salts from Soluble Base (Titration).",
      "Molarity (M) = Moles / Volume (dm³).",
      "Titration: Acid + Alkali → Salt + Water. C₁V₁/n₁ = C₂V₂/n₂."
    ]
  }
};
