// components/AllSpecies.js
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const AllSpecies = () => {
    const { Species } = useContext(AppContext);
    const navigate = useNavigate()

    return (
        <div className="px-6 md:px-12 py-10">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-green-700 mb-8">
                Filtered Species
            </h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Species.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
                    >
                        <img
                            src={item.default_image?.original_url || "https://via.placeholder.com/300"}
                            alt={item.common_name || "Unknown plant"}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4 flex flex-col flex-grow">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {item.common_name || "No name available"}
                            </h3>
                            <p className="text-gray-600 text-sm mb-4 flex-grow">
                                {item.scientific_name?.join(", ") || "No description"}
                            </p>
                            <button
                                onClick={() => navigate(`/speciesDetail/${item.id}`)}
                                className="mt-auto bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors duration-200"
                            >
                                Read More
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllSpecies;
