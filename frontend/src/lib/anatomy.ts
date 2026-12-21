export type Structure = {
  id: string;
  name: string;
  group: "Chamber" | "Great vessel" | "Valve" | "Wall";
  description: string;
  role: string;
};

export const structures: Structure[] = [
  {"id": "right-atrium", "name": "Right atrium", "group": "Chamber", "description": "Upper right chamber with thin muscular walls.", "role": "Receives oxygen-poor blood from the body through both venae cavae and passes it to the right ventricle."},
  {"id": "left-atrium", "name": "Left atrium", "group": "Chamber", "description": "Upper left chamber, lying toward the back of the heart.", "role": "Receives oxygen-rich blood from the pulmonary veins and passes it to the left ventricle."},
  {"id": "right-ventricle", "name": "Right ventricle", "group": "Chamber", "description": "Lower right chamber, forming much of the front of the heart.", "role": "Pumps oxygen-poor blood into the pulmonary artery toward the lungs."},
  {"id": "left-ventricle", "name": "Left ventricle", "group": "Chamber", "description": "Lower left chamber with the thickest muscular wall.", "role": "Pumps oxygen-rich blood into the aorta to supply the body."},
  {"id": "aorta", "name": "Aorta", "group": "Great vessel", "description": "The body’s largest artery, arching up and over from the left ventricle.", "role": "Carries oxygen-rich blood to the body, including the heart’s own coronary arteries."},
  {"id": "pulmonary-artery", "name": "Pulmonary artery", "group": "Great vessel", "description": "A large trunk leaving the right ventricle that splits toward each lung.", "role": "Carries oxygen-poor blood to the lungs."},
  {"id": "pulmonary-veins", "name": "Pulmonary veins", "group": "Great vessel", "description": "Usually four veins, two from each lung.", "role": "Return oxygen-rich blood to the left atrium."},
  {"id": "superior-vena-cava", "name": "Superior vena cava", "group": "Great vessel", "description": "Large vein entering the right atrium from above.", "role": "Returns oxygen-poor blood from the head, neck, arms and upper chest."},
  {"id": "inferior-vena-cava", "name": "Inferior vena cava", "group": "Great vessel", "description": "Large vein entering the right atrium from below.", "role": "Returns oxygen-poor blood from the abdomen, pelvis and legs."},
  {"id": "mitral-valve", "name": "Mitral valve", "group": "Valve", "description": "Two-leaflet valve between the left atrium and left ventricle.", "role": "Lets blood fill the left ventricle and stops backflow when it contracts."},
  {"id": "tricuspid-valve", "name": "Tricuspid valve", "group": "Valve", "description": "Usually three-leaflet valve between the right atrium and right ventricle.", "role": "Lets blood fill the right ventricle and stops backflow when it contracts."},
  {"id": "aortic-valve", "name": "Aortic valve", "group": "Valve", "description": "Usually three-cusp valve where the left ventricle meets the aorta.", "role": "Opens as the ventricle pumps and closes to stop blood falling back."},
  {"id": "pulmonary-valve", "name": "Pulmonary valve", "group": "Valve", "description": "Three-cusp valve where the right ventricle meets the pulmonary artery.", "role": "Opens toward the lungs and closes to stop blood returning to the ventricle."},
  {"id": "interventricular-septum", "name": "Interventricular septum", "group": "Wall", "description": "Mostly thick muscular wall between the two ventricles.", "role": "Keeps the two sides’ blood apart and helps the ventricles pump."},
];
