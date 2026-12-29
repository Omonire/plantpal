import type { IdentificationResult } from '../types';
import { PLANT_DB } from '../data/plants';

const API_KEY = import.meta.env.VITE_PLANTNET_API_KEY as string | undefined;

export function hasPlantNetKey() {
  return !!API_KEY;
}

export function mockIdentify(): IdentificationResult[] {
  const shuffled = [...PLANT_DB].sort(() => Math.random() - 0.5).slice(0, 3);
  return shuffled.map((p, i) => ({
    species: p.species,
    commonName: p.commonName,
    score: [0.86, 0.72, 0.58][i] ?? 0.5,
    care: p.care,
  }));
}

export async function identifyPlant(file: File): Promise<IdentificationResult[]> {
  if (!API_KEY) {
    await new Promise((r) => setTimeout(r, 900));
    return mockIdentify();
  }

  const form = new FormData();
  form.append('images', file);
  form.append('organs', 'leaf');

  const url = `https://my-api.plantnet.org/v2/identify/all?api-key=${API_KEY}&lang=en`;
  const res = await fetch(url, { method: 'POST', body: form });
  if (!res.ok) {
    throw new Error(`PlantNet error: ${res.status}`);
  }
  const data = await res.json();
  const results = (data.results || []).slice(0, 5);
  return results.map((r: any) => {
    const species = r.species?.scientificNameWithoutAuthor || r.species?.scientificName || 'Unknown';
    const commonName = r.species?.commonNames?.[0] || species;
    const info = PLANT_DB.find((p) => p.species.toLowerCase() === species.toLowerCase());
    const care = info?.care ?? PLANT_DB[0].care;
    return {
      species,
      commonName,
      score: r.score ?? 0,
      care,
    };
  });
}