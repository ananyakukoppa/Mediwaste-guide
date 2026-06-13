/**
 * data.js
 * MediWaste Guide — Content Data
 *
 * Contains:
 *  - WASTE_CATEGORIES: All waste types with disposal instructions
 *  - DROP_LOCATIONS: Bengaluru-specific collection points
 *
 * SDG Alignment:
 *  SDG 3  — Good Health & Well-being
 *  SDG 6  — Clean Water & Sanitation
 *  SDG 13 — Climate Action
 */

const WASTE_CATEGORIES = [
  {
    id: "expired-medicines",
    icon: "💊",
    name: "Expired / Unused Medicines",
    risk: "high",
    riskLabel: "High Risk",
    subtitle: "Tablets, capsules, syrups, ointments",
    steps: [
      "Do NOT flush or pour down the drain — pharmaceuticals pass through water treatment.",
      "Remove medicines from original packaging to discourage misuse.",
      "Mix with an undesirable substance — used coffee grounds or cat litter.",
      "Seal the mix in a zip-lock bag or sealed container.",
      "Label clearly as 'Medical Waste — Do Not Use'.",
      "Drop off at a pharmacy take-back point or BBMP hazardous waste facility."
    ],
    impacts: [
      "🌊 Flushed antibiotics create drug-resistant bacteria in water bodies",
      "🐟 Hormones (e.g., contraceptive pills) cause feminisation of aquatic species",
      "💧 Detected in 70% of Cauvery River samples (CPCB 2022)",
      "🤒 Scavenged medicines cause accidental poisoning in children"
    ],
    warning: "⚠️ Never crush and throw loose tablets in open bins. They dissolve in rain and seep into soil and groundwater."
  },
  {
    id: "syringes-sharps",
    icon: "💉",
    name: "Syringes & Sharps",
    risk: "high",
    riskLabel: "High Risk",
    subtitle: "Needles, lancets, auto-injectors, glass ampoules",
    steps: [
      "Recap the needle carefully using the one-hand scoop method — never two hands.",
      "Place used sharps immediately into a rigid, puncture-proof container (a thick plastic bottle works).",
      "When the container is ¾ full, seal tightly with tape.",
      "Label: 'Sharps — Biohazard'.",
      "Take to a pharmacy, hospital outpatient unit, or call BBMP for collection."
    ],
    impacts: [
      "🩸 Needle-stick injuries transmit Hepatitis B, C, and HIV",
      "🗑️ Loose needles injure waste collectors — estimated 1,200+ incidents/year in Bengaluru",
      "👶 Street-level needles are a serious hazard for children",
      "♻️ Improper sharps disposal is illegal under BMW Rules 2016"
    ],
    warning: "⚠️ Do not put sharps in soft plastic bags. Even through gloves, needles can puncture and cause injury."
  },
  {
    id: "bandages-dressings",
    icon: "🩹",
    name: "Bandages & Dressings",
    risk: "medium",
    riskLabel: "Medium Risk",
    subtitle: "Used gauze, bandages, wound dressings, cotton swabs",
    steps: [
      "Double-bag all used dressings in separate plastic bags before disposal.",
      "For blood-soaked dressings: place in a sealed red biohazard bag if available.",
      "Tie bags securely and place in the designated biomedical bin at your nearest clinic.",
      "Never mix with dry waste — it contaminates recyclables.",
      "Alternatively, hand over to BBMP biomedical waste collectors on designated days."
    ],
    impacts: [
      "🦠 Blood-soaked dressings carry pathogens including MRSA and Hepatitis",
      "🐀 Open dressings attract pests and disease vectors",
      "♻️ Contaminated recyclables become non-recyclable, adding to landfill burden"
    ],
    warning: "⚠️ If treating a patient with a communicable infection, treat all dressings as high-risk biohazard waste."
  },
  {
    id: "inhalers",
    icon: "🫁",
    name: "Inhalers & Aerosol Sprays",
    risk: "medium",
    riskLabel: "Medium Risk",
    subtitle: "MDI inhalers, nasal sprays, aerosol canisters",
    steps: [
      "Never puncture or crush inhalers — residual propellant is under pressure.",
      "Check if the canister is empty by shaking — a full canister has obvious liquid.",
      "Return unused/partially-used inhalers to the pharmacy (take-back programme).",
      "For empty inhalers: check with your local BBMP if they accept pressurised canisters.",
      "Do not put metal aerosol cans in general recycling unless certified as empty."
    ],
    impacts: [
      "🌡️ Inhaler propellants (HFCs) have a global warming potential up to 3,920× that of CO₂",
      "💨 Releasing one unused inhaler = equivalent emissions of driving 180 km",
      "🌱 Replacing MDI with dry-powder inhalers could reduce carbon footprint by 90%"
    ],
    warning: "⚠️ Inhalers in fire: pressurised canisters can explode. Never throw in or near fire or incinerators."
  },
  {
    id: "thermometers-batteries",
    icon: "🌡️",
    name: "Thermometers & Medical Batteries",
    risk: "high",
    riskLabel: "High Risk",
    subtitle: "Mercury thermometers, hearing-aid batteries, glucose-meter batteries",
    steps: [
      "If a mercury thermometer breaks: evacuate the room for 15 mins, ventilate well.",
      "Collect mercury droplets using tape or a syringe — never a vacuum cleaner.",
      "Seal mercury in a glass jar, label clearly, and call BBMP hazardous waste line.",
      "Digital thermometers go to e-waste collection.",
      "Batteries (all types): take to e-waste or battery collection point. Never landfill."
    ],
    impacts: [
      "☠️ Mercury is a potent neurotoxin — 1 broken thermometer can contaminate a water body",
      "🔋 Batteries leach cadmium, lead, and lithium into soil and groundwater",
      "⚡ Li-ion batteries in landfill are a fire hazard — cause multiple landfill fires per year"
    ],
    warning: "⚠️ Mercury vapour is invisible and odourless. If you suspect mercury exposure, seek medical attention immediately."
  },
  {
    id: "test-strips-glucometers",
    icon: "🩸",
    name: "Test Strips & Glucometers",
    risk: "medium",
    riskLabel: "Medium Risk",
    subtitle: "Blood glucose strips, pregnancy tests, COVID kits, old glucometers",
    steps: [
      "Used test strips with blood: seal in a zip-lock bag and dispose in the biomedical bin.",
      "Never place loose used strips in regular recycling — they are biohazardous.",
      "COVID-19 rapid test kits: treat as biomedical waste, double-bag and discard.",
      "Old glucometers and devices: take to e-waste collection points (contain batteries/electronics).",
      "Contact your lab or hospital for bulk strip disposal if managing a diabetic household."
    ],
    impacts: [
      "🩸 Blood-contaminated strips carry disease if mishandled by waste workers",
      "🔬 Reagent chemicals in strips can react with water and release harmful compounds",
      "📱 Electronic components in glucometers contain heavy metals"
    ],
    warning: null
  },
  {
    id: "liquid-medicines",
    icon: "🧴",
    name: "Liquid Medicines & Eye Drops",
    risk: "high",
    riskLabel: "High Risk",
    subtitle: "Syrups, antibiotics, eye drops, ear drops, antiseptic solutions",
    steps: [
      "Do NOT pour liquids down the sink or toilet.",
      "Mix liquid medicines with coffee grounds, soil, or sawdust to make them undesirable.",
      "Pour the mixture into a sealable container.",
      "Label: 'Medical Waste — Do Not Use' and take to pharmacy take-back.",
      "Small empty plastic bottles: rinse thoroughly, then place in dry waste."
    ],
    impacts: [
      "💧 Antibiotic syrup in drains contributes to antimicrobial resistance (AMR)",
      "🌿 Eye-drop preservatives (benzalkonium chloride) are toxic to aquatic organisms",
      "🐠 Hormonal medicines in water affect fish reproduction and development"
    ],
    warning: "⚠️ Antimicrobial resistance is one of the top 10 global health threats (WHO). Every antibiotic you dispose of correctly helps fight AMR."
  },
  {
    id: "medical-devices",
    icon: "🏥",
    name: "Old Medical Devices",
    risk: "low",
    riskLabel: "Low Risk",
    subtitle: "CPAP machines, BP monitors, old hearing aids, glucose meters",
    steps: [
      "Check if the device can be donated — many NGOs refurbish medical devices for rural clinics.",
      "Remove and separately dispose of batteries (see Thermometers & Batteries above).",
      "For e-waste: take to authorised e-waste collection centres (E-Parisaraa, Attero).",
      "Do not throw electronic medical devices in regular dry waste — they contain toxic metals.",
      "Manufacturer take-back: many brands (Philips, Abbott, Omron) have return programmes."
    ],
    impacts: [
      "♻️ Medical device recycling recovers gold, copper, and rare earth metals",
      "🏥 Donated devices extend healthcare access in rural areas",
      "🌍 E-waste is the fastest-growing waste stream in India — 3.2 million tons/year"
    ],
    warning: null
  }
];

/**
 * DROP_LOCATIONS
 * Hardcoded collection points in Bengaluru (as of 2024)
 * Types: pharmacy, hospital, ewaste, bbmp
 */
const DROP_LOCATIONS = [
  {
    name: "Manipal Hospital — BMW Collection",
    area: "HAL Old Airport Road, Kodihalli",
    type: "Hospital",
    hours: "Mon–Sat, 9am–5pm",
    accepts: ["Medicines", "Sharps", "Bandages", "Devices"],
    phone: "080-25024444",
    mapsUrl: "https://www.google.com/maps/search/Manipal+Hospital+HAL+Old+Airport+Road+Bengaluru"
  },
  {
    name: "Apollo Pharmacy Take-Back",
    area: "Multiple locations citywide",
    type: "Pharmacy",
    hours: "All store hours",
    accepts: ["Medicines", "Syringes", "Liquid meds"],
    phone: "1860-500-0202",
    mapsUrl: "https://www.google.com/maps/search/Apollo+Pharmacy+Bengaluru"
  },
  {
    name: "BBMP Hazardous Waste Centre",
    area: "Doddaballapur Road, Yelahanka",
    type: "BBMP",
    hours: "Mon–Fri, 10am–4pm",
    accepts: ["All medical waste", "Mercury", "Batteries"],
    phone: "080-22975555",
    mapsUrl: "https://www.google.com/maps/search/BBMP+Hazardous+Waste+Centre+Yelahanka+Bengaluru"
  },
  {
    name: "E-Parisaraa (E-Waste)",
    area: "Harohalli Industrial Area, Kanakapura Rd",
    type: "E-Waste",
    hours: "Mon–Sat, 9am–6pm",
    accepts: ["Devices", "Batteries", "Glucometers", "Inhalers"],
    phone: "080-27833284",
    mapsUrl: "https://www.google.com/maps/search/E-Parisaraa+Harohalli+Bengaluru"
  },
  {
    name: "St. John's Medical College Hospital",
    area: "Sarjapur Road, Koramangala",
    type: "Hospital",
    hours: "Mon–Sat, 8am–4pm",
    accepts: ["Sharps", "Bandages", "Medicines", "Test kits"],
    phone: "080-22065000",
    mapsUrl: "https://www.google.com/maps/search/St+Johns+Medical+College+Hospital+Koramangala+Bengaluru"
  },
  {
    name: "Attero Recycling Drop Box",
    area: "Indiranagar & Whitefield (select malls)",
    type: "E-Waste",
    hours: "Mall hours",
    accepts: ["Batteries", "Devices", "Glucometers"],
    phone: "1800-1026-878",
    mapsUrl: "https://www.google.com/maps/search/Attero+Recycling+Bengaluru"
  }
];
