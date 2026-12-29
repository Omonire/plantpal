import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PLANT_DB, searchPlants } from '../data/plants';

export default function Library() {
  const [q, setQ] = useState('');
  const list = q ? searchPlants(q) : PLANT_DB;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Plant library</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search plants..."
        className="w-full border border-gray-200 rounded-lg px-3 py-2"
      />
      <div className="grid sm:grid-cols-2 gap-4">
        {list.map((p) => (
          <div key={p.species} className="bg-white rounded-xl border border-green-100 p-4">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{p.emoji}</div>
              <div>
                <div className="font-bold">{p.commonName}</div>
                <div className="text-sm text-gray-500 italic">{p.species}</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">{p.care.light}</div>
            <div className="mt-2 text-xs text-gray-500">Water: {p.care.watering}</div>
            <Link
              to={`/plants/add?species=${encodeURIComponent(p.species)}`}
              className="mt-3 inline-block text-sm text-green-600 font-medium hover:underline"
            >
              Add to collection →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}