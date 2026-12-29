import type { PlantCare } from '../types';

export type PlantInfo = {
  species: string;
  commonName: string;
  care: PlantCare;
  emoji: string;
};

export const PLANT_DB: PlantInfo[] = [
  {
    species: 'Monstera deliciosa',
    commonName: 'Swiss Cheese Plant',
    emoji: '🪴',
    care: {
      watering: 'Water every 1-2 weeks, allow top 2-3 inches of soil to dry.',
      light: 'Bright indirect light; avoid direct sun.',
      temperature: '18-27°C (65-80°F).',
      humidity: 'High; mist occasionally or use pebble tray.',
      soil: 'Well-draining potting mix with perlite.',
      fertilizer: 'Balanced liquid fertilizer monthly in growing season.',
      tips: 'Wipe leaves to remove dust; supports aerial roots.',
    },
  },
  {
    species: 'Epipremnum aureum',
    commonName: 'Pothos',
    emoji: '🌿',
    care: {
      watering: 'Water when top inch of soil is dry; tolerant of neglect.',
      light: 'Low to bright indirect light.',
      temperature: '15-29°C (60-85°F).',
      humidity: 'Average; tolerates dry air.',
      soil: 'Standard potting soil, well-draining.',
      fertilizer: 'Feed every 2-3 months in growing season.',
      tips: 'Trim to keep bushy; propagate in water.',
    },
  },
  {
    species: 'Sansevieria trifasciata',
    commonName: 'Snake Plant',
    emoji: '🌵',
    care: {
      watering: 'Water every 2-6 weeks; let soil dry completely.',
      light: 'Low to bright indirect; tolerates low light.',
      temperature: '15-29°C (60-85°F).',
      humidity: 'Low; thrives in dry air.',
      soil: 'Cactus/succulent mix.',
      fertilizer: 'Light feeding in summer only.',
      tips: 'Avoid overwatering; rot-prone.',
    },
  },
  {
    species: 'Ficus lyrata',
    commonName: 'Fiddle Leaf Fig',
    emoji: '🌳',
    care: {
      watering: 'Water when top 2 inches dry; consistent schedule.',
      light: 'Bright indirect; some direct morning sun.',
      temperature: '18-24°C (65-75°F).',
      humidity: 'Moderate to high.',
      soil: 'Well-draining, slightly acidic.',
      fertilizer: 'Feed monthly spring-summer.',
      tips: 'Avoid moving; dislikes drafts.',
    },
  },
  {
    species: 'Chlorophytum comosum',
    commonName: 'Spider Plant',
    emoji: '🌱',
    care: {
      watering: 'Keep soil lightly moist; water when top dries.',
      light: 'Bright indirect; tolerates shade.',
      temperature: '13-27°C (55-80°F).',
      humidity: 'Average.',
      soil: 'General potting mix.',
      fertilizer: 'Feed every 2 weeks in growing season.',
      tips: 'Trim brown tips; propagate plantlets.',
    },
  },
  {
    species: 'Spathiphyllum wallisii',
    commonName: 'Peace Lily',
    emoji: '🌸',
    care: {
      watering: 'Keep soil moist but not soggy; droops when thirsty.',
      light: 'Low to medium indirect.',
      temperature: '18-27°C (65-80°F).',
      humidity: 'High.',
      soil: 'Rich, well-draining mix.',
      fertilizer: 'Feed every 6 weeks.',
      tips: 'Toxic to pets; wipe leaves.',
    },
  },
  {
    species: 'Aloe vera',
    commonName: 'Aloe Vera',
    emoji: '🌵',
    care: {
      watering: 'Water deeply every 3 weeks; dry completely between.',
      light: 'Bright direct to indirect.',
      temperature: '13-27°C (55-80°F).',
      humidity: 'Low.',
      soil: 'Cactus/succulent mix.',
      fertilizer: 'Rarely; light feed in spring.',
      tips: 'Use gel for burns; avoid cold.',
    },
  },
  {
    species: 'Zamioculcas zamiifolia',
    commonName: 'ZZ Plant',
    emoji: '🪴',
    care: {
      watering: 'Water every 2-3 weeks; drought tolerant.',
      light: 'Low to bright indirect.',
      temperature: '18-26°C (65-79°F).',
      humidity: 'Average.',
      soil: 'Well-draining mix.',
      fertilizer: 'Feed 2-3 times a year.',
      tips: 'Toxic if ingested; slow grower.',
    },
  },
  {
    species: 'Dracaena marginata',
    commonName: 'Dragon Tree',
    emoji: '🌴',
    care: {
      watering: 'Water when top half dry.',
      light: 'Bright indirect; tolerates low.',
      temperature: '18-24°C (65-75°F).',
      humidity: 'Average.',
      soil: 'Well-draining potting soil.',
      fertilizer: 'Feed monthly spring-summer.',
      tips: 'Sensitive to fluoride; use filtered water.',
    },
  },
  {
    species: 'Calathea orbifolia',
    commonName: 'Calathea',
    emoji: '🍃',
    care: {
      watering: 'Keep soil moist; use filtered water.',
      light: 'Low to medium indirect; no direct sun.',
      temperature: '18-24°C (65-75°F).',
      humidity: 'High.',
      soil: 'Peat-based, well-draining.',
      fertilizer: 'Feed monthly in growing season.',
      tips: 'Leaves curl when thirsty; pet safe.',
    },
  },
];

export function findPlantInfo(species: string) {
  return PLANT_DB.find((p) => p.species.toLowerCase() === species.toLowerCase());
}

export function searchPlants(q: string) {
  const s = q.toLowerCase();
  return PLANT_DB.filter(
    (p) => p.species.toLowerCase().includes(s) || p.commonName.toLowerCase().includes(s)
  );
}