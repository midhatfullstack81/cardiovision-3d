export type Condition = {
  id: string;
  name: string;
  description: string;
  anatomy: string;
  risks: string;
  symptoms: string;
  explanation: string;
  sources: { label: string; url: string }[];
};

export const healthy: Condition = {
  id: "healthy",
  name: "Healthy heart",
  description: "A four-chambered muscular pump whose valves keep blood moving one way.",
  anatomy: "Two atria, two ventricles, four valves, septum and great vessels.",
  risks: "Not applicable.",
  symptoms: "None expected.",
  explanation: "The right side sends blood to the lungs; the left side sends it to the body.",
  sources: [{ label: "CDC: How the heart works", url: "https://www.cdc.gov/ncbddd/heartdefects/howtheheartworks.html" }],
};

export const conditions: Condition[] = [
  {
    id: "coronary-artery-disease",
    name: "Coronary artery disease",
    description: "Plaque builds up inside the arteries that supply the heart muscle.",
    anatomy: "Coronary arteries and the muscle they supply.",
    risks: "Smoking, high blood pressure, unhealthy cholesterol, diabetes, excess weight, inactivity, age, family history.",
    symptoms: "Chest pain or discomfort (angina), shortness of breath. Some people have none.",
    explanation: "Narrowed arteries limit oxygen-rich blood, especially when the heart works harder.",
    sources: [{ label: "NHLBI: Coronary heart disease (archived page)", url: "https://webharvest.gov/congress115th/20190108200315/https://www.nhlbi.nih.gov/health/health-topics/topics/cad" }],
  },
  {
    id: "myocardial-infarction",
    name: "Myocardial infarction (heart attack)",
    description: "Blood flow to part of the heart muscle is blocked, and that muscle is damaged.",
    anatomy: "A coronary artery and the region of heart muscle it feeds.",
    risks: "Coronary artery disease and its risk factors.",
    symptoms: "Chest pain or pressure, shortness of breath, nausea, cold sweat, light-headedness. It can also be silent. This is an emergency.",
    explanation: "Most often a clot forms on coronary plaque. Fast treatment limits damage.",
    sources: [{ label: "NHLBI: Heart attack causes and risk factors", url: "https://www.nhlbi.nih.gov/health/heart-attack/causes" }],
  },
  {
    id: "cardiomegaly",
    name: "Cardiomegaly (enlarged heart)",
    description: "A heart larger than usual. It is a sign of another condition, not a disease itself.",
    anatomy: "Thickened heart muscle or stretched chambers.",
    risks: "High blood pressure, coronary artery disease, past heart attack, valve disease, cardiomyopathy.",
    symptoms: "Sometimes none; otherwise breathlessness, swelling or irregular heartbeat.",
    explanation: "Extra strain or muscle damage can change the heart’s size. The outlook depends on the cause.",
    sources: [
      { label: "Cleveland Clinic: Enlarged heart", url: "https://my.clevelandclinic.org/health/diseases/21490-enlarged-heart-cardiomegaly" },
      { label: "Mayo Clinic: Enlarged heart", url: "https://www.mayoclinic.org/diseases-conditions/enlarged-heart/symptoms-causes/syc-20355436" },
    ],
  },
  {
    id: "heart-failure",
    name: "Heart failure",
    description: "The heart cannot pump enough blood to meet the body’s needs. It has not stopped.",
    anatomy: "Left ventricle, right ventricle, or both.",
    risks: "Coronary artery disease, high blood pressure, diabetes, heart muscle or valve disease.",
    symptoms: "Breathlessness, tiredness, swollen ankles or legs, sudden weight gain from fluid.",
    explanation: "Weak or stiff pumping lets blood and fluid back up in the lungs or body.",
    sources: [{ label: "MedlinePlus: Heart failure", url: "https://medlineplus.gov/heartfailure.html" }],
  },
];
