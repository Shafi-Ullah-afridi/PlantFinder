import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const PlantDisease = () => {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const {plantdieseasId}=useParams()

  const fetchDiseases = async () => {
    try {
      const res = await axios.get(
         `https://perenual.com/api/disease-list?key=sk-8QJZ674dd94003aa47855&species_id=${plantdieseasId}`
      );
      setDiseases(res.data.data || []);
    } catch (error) {
      console.error("Error fetching diseases:", error);
      setDiseases([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiseases();
  }, []);

  if (loading) {
    return <p className="text-center mt-6 text-lg">Loading diseases...</p>;
  }

  if (diseases.length === 0) {
    return (
      <p className="text-center mt-6 text-lg text-red-500 font-semibold">
        No disease found.
      </p>
    );
  }

  return (
    <div>
        <Navbar />
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Plant Diseases</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {diseases.map((disease) => (
          <div
            key={disease.id}
            className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
          >
            {disease.images?.[0]?.regular_url && (
              <img
                src={disease.images[0].regular_url}
                alt={disease.common_name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
            )}
            <h3 className="text-lg font-semibold">
              {disease.common_name || "Unknown Disease"}
            </h3>
            <p className="italic text-sm text-gray-600">
              {disease.scientific_name || "No scientific name"}
            </p>
            <p className="mt-2 text-sm text-gray-700">
              {disease.description || "No description available."}
            </p>
            {disease.solution && (
              <p className="mt-2 text-green-600 text-sm">
                <strong>Solution:</strong> {disease.solution}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default PlantDisease;
