import React, { useContext } from 'react';
import Navbar from '../components/Navbar';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const Outdoor = () => {
  const { outdoorSpecies } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Outdoor Plants
        </h2>

        {outdoorSpecies.length === 0 ? (
          <p className="text-center text-gray-500">No outdoor plants found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {outdoorSpecies.map((plant) => (
              <div
                key={plant.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onClick={() => navigate(`/speciesDetail/${plant.id}`)}
              >
                <img
                  src={plant.default_image?.medium_url || 'https://via.placeholder.com/300'}
                  alt={plant.common_name || 'Unnamed Plant'}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {plant.common_name || 'Unknown Plant'}
                  </h3>
                  <p className="text-gray-600 text-sm flex-grow">
                    {plant.scientific_name?.join(', ') || 'No scientific name'}
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // prevent triggering card click twice
                      navigate(`/speciesDetail/${plant.id}`);
                    }}
                    className="mt-4 bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors duration-200"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Outdoor;
