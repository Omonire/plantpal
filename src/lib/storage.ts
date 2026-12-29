import type { Plant } from '../types';

const KEY = 'plantpal:plants';

export function loadPlants(): Plant[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Plant[]) : [];
  } catch {
    return [];
  }
}

export function savePlants(plants: Plant[]) {
  localStorage.setItem(KEY, JSON.stringify(plants));
}

export function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string) {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.floor(ms / 86400000);
}

export function needsWater(plant: Plant) {
  const days = daysBetween(plant.lastWatered, todayISO());
  return days >= plant.wateringIntervalDays;
}

export function daysUntilWater(plant: Plant) {
  const days = daysBetween(plant.lastWatered, todayISO());
  return plant.wateringIntervalDays - days;
}