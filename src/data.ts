import { WHODangerSign } from "./types";

export const WHO_OBSTETRIC_DANGER_SIGNS: WHODangerSign[] = [
  {
    id: "bleeding",
    name: "Vaginal Bleeding",
    category: "High Urgency",
    description: "Any bleeding or spotting during pregnancy, even small amounts.",
    keywordHint: "vaginal bleeding"
  },
  {
    id: "headache_vision",
    name: "Severe Headache & Visual Changes",
    category: "High Urgency",
    description: "Persistent, severe headache or blurriness, double vision, or flashing lights.",
    keywordHint: "severe persistent headache with blurry vision"
  },
  {
    id: "seizures",
    name: "Convulsions or Seizures",
    category: "Critical Emergency",
    description: "Fits, twitching, severe loss of consciousness, or eclamptic convulsions.",
    keywordHint: "convulsions and seizures"
  },
  {
    id: "abdominal_pain",
    name: "Severe Abdominal Pain",
    category: "High Urgency",
    description: "Sharp, constant, or severe abdominal, uterine, or pelvic pain different from mild cramps.",
    keywordHint: "constant severe abdominal pain"
  },
  {
    id: "fetal_movement",
    name: "Reduced Baby Movement",
    category: "High Urgency",
    description: "Significant decrease, sudden stopping, or change in the baby's normal kicks and movements.",
    keywordHint: "decreased baby movement"
  },
  {
    id: "water_breaking",
    name: "Rupture of Membranes (Water Breaking)",
    category: "Urgent",
    description: "A sudden gush or constant trickle of watery fluid from the vagina before labor begins.",
    keywordHint: "water broke and fluid leaking from vagina"
  },
  {
    id: "persistent_vomiting",
    name: "Severe Persistent Vomiting",
    category: "Urgent",
    description: "Inability to keep down food or any liquids, leading to dehydration or extreme weakness.",
    keywordHint: "severe persistent vomiting unable to keep food or liquids down"
  },
  {
    id: "infection_fever",
    name: "High Fever & Chills",
    category: "Urgent",
    description: "High body temperature, hot flushes, shivering chills, or foul-smelling vaginal discharge.",
    keywordHint: "high fever and severe chills"
  },
  {
    id: "swelling",
    name: "Severe Swelling (Edema)",
    category: "Urgent / Alert",
    description: "Sudden puffiness or severe swelling of the face, hands, ankles, or feet.",
    keywordHint: "severe facial and hand swelling"
  },
  {
    id: "breathing",
    name: "Breathing Difficulties",
    category: "Urgent",
    description: "Shortness of breath, rapid breathing, or extreme difficulty getting air.",
    keywordHint: "shortness of breath and difficulty breathing"
  },
  {
    id: "fatigue_fainting",
    name: "Severe Weakness / Pale Skin",
    category: "Alert",
    description: "Extreme tiredness, pale skin/lips/gums, dizziness, or fainting.",
    keywordHint: "extreme tiredness and pale lips"
  }
];
