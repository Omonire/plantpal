import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadPlants, savePlants, todayISO, needsWater } from '../lib/storage';
import type { Plant } from '../types';
import { findPlantInfo } from '../data/plants';

export default function PlantDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [plant, setPlant] = useState<Plant | null>(null);

  useEffect(() => {
    const p = loadPlants().find((x) => x.id === id) || null;
    setPlant(p);
  }, [id]);

  function persist(updated: Plant) {
    const plants = loadPlants().map((p) => (p.id === updated.id ? updated : p));
    savePlants(plants);
    setPlant(updated);
  }

  function water() {
    if (!plant) return;
    const updated = {
      ...plant,
      lastWatered: todayISO(),
      careLog: [{ date: todayISO(), action: 'Watered' }, ...plant.careLog],
    };
    persist(updated);
  }

  if (!plant) {
    return <div className="text-center py-10 text-gray-500">Plant not found. <button onClick={() => nav('/plants')} className="text-green-600">Back</button></div>;
  }

  const info = findPlantInfo(plant.species);
  const care = info?.care;
  const due = needsWater(plant);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <button onClick={() => nav('/plants')} className="text-sm text-gray-500 hover:text-green-700">← Back</button>
      <div className="bg-white rounded-2xl border border-green-100 overflow-hidden">
        {plant.photo && <img src={plant.photo} alt={plant.name} className="w-full h-56 object-cover" />}
        <div className="p-6">
          <h1 className="text-2xl font-bold">{plant.name}</h1>
          <p className="text-gray-500 italic">{plant.species}</p>
          <div className="mt-2 text-sm text-gray-600">{plant.location} · added {plant.addedAt}</div>
          {plant.notes && <p className="mt-2 text-sm">{plant.notes}</p>}

          <div className="mt-4 flex gap-3">
            <button
              onClick={water}
              className={`px-5 py-2 rounded-lg font-medium text-white ${due ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'}`}
            >
              💧 Mark watered
            </button>
          </div>
          <div className={`mt-2 text-sm ${due ? 'text-amber-600 font-medium' : 'text-gray-500'}`}>
            {due ? 'Needs water now' : `Next water in ${plant.wateringIntervalDays - (new Date().getTime() - new Date(plant.lastWatered).getTime()) / 86400000 | 0} days`}
          </div>
        </div>
      </div>

      {care && (
        <div className="bg-white rounded-2xl border border-green-100 p-6">
          <h2 className="font-bold text-lg mb-3">Care guide</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            {Object.entries(care).map(([k, v]) => (
              <div key={k} className="bg-green-50 rounded-lg p-3">
                <div className="text-xs font-semibold text-green-700 capitalize">{k}</div>
                <div className="text-gray-700">{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-green-100 p-6">
        <h2 className="font-bold text-lg mb-3">Care log</h2>
        <ul className="space-y-1 text-sm">
          {plant.careLog.map((c, i) => (
            <li key={i} className="text-gray-600">
              <span className="font-medium">{c.date}</span> — {c.action}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}