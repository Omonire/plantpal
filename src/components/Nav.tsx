import { Link, useLocation } from 'react-router-dom';
import { Leaf, Camera, Sprout, BookOpen, Home } from 'lucide-react';

const items = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/identify', label: 'Identify', icon: Camera },
  { to: '/plants', label: 'My Plants', icon: Sprout },
  { to: '/library', label: 'Library', icon: BookOpen },
];

export default function Nav() {
  const loc = useLocation();
  return (
    <nav className="bg-white border-b border-green-100 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-green-700 text-lg">
          <Leaf className="w-6 h-6" /> PlantPal
        </Link>
        <div className="flex gap-1">
          {items.map(({ to, label, icon: Icon }) => {
            const active = loc.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  active ? 'bg-green-100 text-green-800' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}