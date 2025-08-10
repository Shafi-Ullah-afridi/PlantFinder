import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AllPlants = () => {
  const { Species } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <h2 className="text-3xl font-extrabold text-green-800 mb-10 text-center">
          All Species of Plants
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Species && Species.length > 0 ? (
            Species.map((plant) => (
              <div
                key={plant.id || plant._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
              >
                <img
                  src={
                    plant.default_image?.medium_url ||
                    "https://via.placeholder.com/300x200?text=No+Image"
                  }
                  alt={plant.common_name || "Unknown Plant"}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {plant.common_name || "No Name"}
                  </h3>
                  <p className="text-gray-600 text-sm flex-grow">
                    {plant.scientific_name?.join(", ") || "No scientific name"}
                  </p>

                  <button
                    onClick={() =>
                      navigate(`/speciesDetail/${plant.id || plant._id}`)
                    }
                    className="mt-4 bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors duration-200"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-700 col-span-full">
              No species data available.
            </p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AllPlants;
