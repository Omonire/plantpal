import { Link } from 'react-router-dom';
import { loadPlants, needsWater, daysUntilWater } from '../lib/storage';
import { Droplets, Camera, Sprout, AlertTriangle } from 'lucide-react';

export default function Home() {
  const plants = loadPlants();
  const due = plants.filter(needsWater);
  return (
    <div className="space-y-6">
      <section className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl p-6">
        <h1 className="text-2xl font-bold">Welcome to PlantPal 🌿</h1>
        <p className="mt-1 opacity-90">Identify plants and keep them thriving.</p>
        <div className="mt-4 flex gap-3">
          <Link to="/identify" className="bg-white text-green-700 px-4 py-2 rounded-lg font-medium hover:bg-green-50">
            Identify a plant
          </Link>
          <Link to="/plants" className="border border-white/60 px-4 py-2 rounded-lg font-medium hover:bg-white/10">
            My plants
          </Link>
        </div>
      </section>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 border border-green-100">
          <Sprout className="w-6 h-6 text-green-600" />
          <div className="text-2xl font-bold mt-2">{plants.length}</div>
          <div className="text-sm text-gray-500">Plants tracked</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-green-100">
          <AlertTriangle className="w-6 h-6 text-amber-500" />
          <div className="text-2xl font-bold mt-2">{due.length}</div>
          <div className="text-sm text-gray-500">Need water today</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-green-100">
          <Camera className="w-6 h-6 text-green-600" />
          <div className="text-2xl font-bold mt-2">AI</div>
          <div className="text-sm text-gray-500">Plant identification</div>
        </div>
      </div>

      {due.length > 0 && (
        <section>
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-500" /> Needs water
          </h2>
          <div className="space-y-2">
            {due.map((p) => (
              <Link
                key={p.id}
                to={`/plants/${p.id}`}
                className="flex items-center justify-between bg-white rounded-xl p-4 border border-amber-200 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  {p.photo ? (
                    <img src={p.photo} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">🌱</div>
                  )}
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.species}</div>
                  </div>
                </div>
                <span className="text-sm text-amber-600 font-medium">
                  {Math.abs(daysUntilWater(p))}d overdue
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {plants.length === 0 && (
        <div className="text-center py-10 text-gray-500">
          No plants yet. <Link to="/identify" className="text-green-600 font-medium">Identify your first plant</Link>.
        </div>
      )}
    </div>
  );
}