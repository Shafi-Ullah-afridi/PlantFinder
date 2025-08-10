import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Indoor from './pages/Indoor';
import Outdoor from './pages/Outdoor';
import About from './pages/About';
import Contact from './pages/Contact';
import AllPlants from './pages/AllPlants';
import SpeciesDetail from './pages/SpeciesDetail';
import PlantCareGuides from './pages/PlantCareGuides';
import PlantDisease from './pages/PlantDisease';
import PlantHardinessMap from './pages/PlantHardinessMap';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/allPlants" element={<AllPlants />} />
        <Route path="/indoor" element={<Indoor />} />
        <Route path="/outdoor" element={<Outdoor />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path='/speciesDetail/:speciesId' element={<SpeciesDetail/>}/>
        <Route path='/plant-care-guides/:plantcareId' element={<PlantCareGuides/>}/>
        <Route path='/plant-dieseas/:plantdieseasId' element={<PlantDisease/>}/>
        <Route path='/plant-map/:plantmapId' element={<PlantHardinessMap/>}/>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
