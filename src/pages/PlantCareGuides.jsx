import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { toast } from "react-toastify";

const PlantCareGuides = () => {
  const { plantcareId } = useParams();
  const [careData, setCareData] = useState(null);
  const [loading, setLoading] = useState(true);

  const getPlantCareDetails = async () => {
    try {
      const { data } = await axios.get(
        `https://perenual.com/api/species-care-guide-list?key=sk-8QJZ674dd94003aa47855&species_id=${plantcareId}`
      );
      setCareData(data?.data?.[0]); // take the first plant's details
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch plant care details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPlantCareDetails();
  }, [plantcareId]);

  if (loading) {
    return (
      <div className="p-10 text-center text-lg text-gray-600">
        Loading plant care details...
      </div>
    );
  }

  if (!careData) {
    return (
      <div className="p-10 text-center text-red-500 font-semibold">
        No plant care information available.
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-lg my-10">
        {/* Plant Title */}
        <h1 className="text-4xl font-extrabold text-green-700 mb-2">
          {careData.common_name}
        </h1>
        <p className="italic text-gray-600 text-lg mb-6">
          Scientific Name: {careData.scientific_name?.join(", ") || "N/A"}
        </p>

        {/* Care Sections */}
        <div className="space-y-8">
          {careData.section?.map((sec) => (
            <div
              key={sec.id}
              className="bg-green-50 border border-green-200 rounded-lg p-5 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-green-700 capitalize mb-3">
                {sec.type}
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {sec.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PlantCareGuides;
