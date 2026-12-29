import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Identify from './pages/Identify';
import MyPlants from './pages/MyPlants';
import AddPlant from './pages/AddPlant';
import PlantDetail from './pages/PlantDetail';
import Library from './pages/Library';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/identify" element={<Identify />} />
          <Route path="/plants" element={<MyPlants />} />
          <Route path="/plants/add" element={<AddPlant />} />
          <Route path="/plants/:id" element={<PlantDetail />} />
          <Route path="/library" element={<Library />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}