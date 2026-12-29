import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { loadPlants, savePlants, uid, todayISO } from '../lib/storage';
import type { Plant } from '../types';
import { PLANT_DB } from '../data/plants';

export default function AddPlant() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [photo, setPhoto] = useState('');
  const [location, setLocation] = useState('Living room');
  const [interval, setIntervalDays] = useState(7);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const sp = params.get('species');
    if (sp) setSpecies(sp);
    const raw = sessionStorage.getItem('plantpal:pending');
    if (raw) {
      try {
        const p = JSON.parse(raw);
        setSpecies(p.species || '');
        setName(p.commonName || '');
        setPhoto(p.photo || '');
      } catch {}
      sessionStorage.removeItem('plantpal:pending');
    }
  }, [params]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const plant: Plant = {
      id: uid(),
      name: name || species,
      species,
      photo,
      location,
      wateringIntervalDays: interval,
      lastWatered: todayISO(),
      notes,
      addedAt: todayISO(),
      careLog: [{ date: todayISO(), action: 'Added to collection' }],
    };
    const plants = loadPlants();
    plants.unshift(plant);
    savePlants(plants);
    nav(`/plants/${plant.id}`);
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add a plant</h1>
      <form onSubmit={submit} className="bg-white rounded-2xl border border-green-100 p-6 space-y-4">
        {photo && <img src={photo} alt="plant" className="w-full h-48 object-cover rounded-xl" />}
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2" placeholder="My Monstera" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Species</label>
          <input list="species-list" value={species} onChange={(e) => setSpecies(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2" placeholder="Monstera deliciosa" />
          <datalist id="species-list">
            {PLANT_DB.map((p) => (
              <option key={p.species} value={p.species}>{p.commonName}</option>
            ))}
          </datalist>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Water every (days)</label>
          <input type="number" min={1} max={60} value={interval} onChange={(e) => setIntervalDays(Number(e.target.value))} className="w-full border border-gray-200 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2" rows={3} />
        </div>
        <button className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700">Save plant</button>
      </form>
    </div>
  );
}