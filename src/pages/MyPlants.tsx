import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loadPlants, savePlants, needsWater, daysUntilWater } from '../lib/storage';

export default function MyPlants() {
  const [plants, setPlants] = useState(loadPlants());

  function remove(id: string) {
    if (!confirm('Remove this plant?')) return;
    const next = plants.filter((p) => p.id !== id);
    savePlants(next);
    setPlants(next);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My plants</h1>
        <Link to="/plants/add" className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700">
          + Add
        </Link>
      </div>
      {plants.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No plants yet. <Link to="/identify" className="text-green-600 font-medium">Identify one</Link>.
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-4">
        {plants.map((p) => {
          const due = needsWater(p);
          return (
            <div key={p.id} className="bg-white rounded-xl border border-green-100 p-4 flex gap-3">
              {p.photo ? (
                <img src={p.photo} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
              ) : (
                <div className="w-16 h-16 rounded-lg bg-green-100 flex items-center justify-center text-2xl">🌱</div>
              )}
              <div className="flex-1">
                <Link to={`/plants/${p.id}`} className="font-bold hover:text-green-700">{p.name}</Link>
                <div className="text-sm text-gray-500">{p.species}</div>
                <div className={`text-xs mt-1 font-medium ${due ? 'text-amber-600' : 'text-gray-400'}`}>
                  {due ? `Water now (${Math.abs(daysUntilWater(p))}d overdue)` : `Water in ${daysUntilWater(p)}d`}
                </div>
              </div>
              <button onClick={() => remove(p.id)} className="text-gray-400 hover:text-red-500 text-sm">✕</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}