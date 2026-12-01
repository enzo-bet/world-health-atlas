// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  infect: { n: "Infectious diseases", count: 342, min: 15, person: 0, f: ["Caused by", "Symptoms", "Specialty", "Treatment"] },
  cancer: { n: "Cancers", count: 184, min: 12, person: 0, f: ["Body part", "Symptoms", "Specialty", "Treatment"] },
  mental: { n: "Mental health conditions", count: 432, min: 12, person: 0, f: ["Symptoms", "Specialty", "Treatment"] },
  disease: { n: "Other diseases and conditions", count: 586, min: 20, person: 0, f: ["Body part", "Symptoms", "Specialty", "Treatment"] },
  symptom: { n: "Symptoms and signs", count: 1389, min: 12, person: 0, f: ["Sign of", "Specialty"] },
  poison: { n: "Poisons, toxins and venoms", count: 129, min: 8, person: 0, f: ["Found in", "Role", "Affects"] },
  poisoning: { n: "Poisonings and food poisoning", count: 51, min: 6, person: 0, f: ["Caused by", "Symptoms", "Treatment", "Specialty"] },
  anatomy: { n: "The human body", count: 535, min: 20, person: 0, f: ["Part of", "System"] },
  drug: { n: "Medicines and vaccines", count: 143, min: 12, person: 0, f: ["Treats", "Made by", "Drug class"] },
  procedure: { n: "Procedures, surgery and tests", count: 603, min: 12, person: 0, f: ["Specialty", "Used for"] },
  specialty: { n: "Medical specialties", count: 144, min: 10, person: 0, f: ["Part of", "Practised by"] },
  hospital: { n: "Hospitals", count: 211, min: 8, person: 0, f: ["Located in", "Operator"] },
  school: { n: "Medical schools", count: 37, min: 10, person: 0, f: ["Part of", "Located in"] },
  outbreak: { n: "Epidemics and pandemics", count: 402, min: 6, person: 0, f: ["Disease", "Location"] },
  doctor: { n: "Doctors and nurses", count: 419, min: 45, person: 1, f: ["Known for", "Specialty"] },
  scientist: { n: "Medical scientists", count: 324, min: 20, person: 1, f: ["Known for", "Awards"] }
};
