export type Plant = {
  id: string;
  name: string;
  species: string;
  photo: string;
  location: string;
  wateringIntervalDays: number;
  lastWatered: string;
  notes: string;
  addedAt: string;
  careLog: { date: string; action: string }[];
};

export type IdentificationResult = {
  species: string;
  commonName: string;
  score: number;
  care: PlantCare;
};

export type PlantCare = {
  watering: string;
  light: string;
  temperature: string;
  humidity: string;
  soil: string;
  fertilizer: string;
  tips: string;
};