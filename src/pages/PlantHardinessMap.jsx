import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";


const PlantHardinessMap = () => {
  const { plantmapId } = useParams();
  const navigate = useNavigate();
  const [zone, setZone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchZone = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `https://perenual.com/api/hardiness-map?species_id=${plantmapId}&key=sk-8QJZ674dd94003aa47855`
        );

        if (res.data?.hardiness?.min && res.data?.hardiness?.max) {
          setZone({
            min: res.data.hardiness.min,
            max: res.data.hardiness.max,
          });
        } else {
          setZone(null);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load hardiness zone");
      } finally {
        setLoading(false);
      }
    };

    fetchZone();
  }, [plantmapId]);

  const baseMap = "https://perenual.com/storage/image/hardiness/lg/0.png";

  const zoneImages = zone
    ? Array.from({ length: zone.max - zone.min + 1 }, (_, i) =>
        `https://perenual.com/storage/image/hardiness/lg/${zone.min + i}.png`
      )
    : [];

  return (
    <div>
      
      <div className="p-6 max-w-4xl mx-auto">
        {/* Back arrow button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 flex items-center text-blue-600 hover:text-blue-800 focus:outline-none"
          aria-label="Go back"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </button>

        <h2 className="text-2xl font-bold mb-4">Hardiness Map</h2>

        {loading && <p className="text-center mt-4">Loading hardiness map...</p>}
        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        {!loading && !error && !zone && (
          <p className="text-gray-500 text-center mt-4">No hardiness data found</p>
        )}

        {!loading && !error && zone && (
          <>
            <div className="relative">
              <img
                src={baseMap}
                alt="Base Map"
                className="w-full rounded-lg shadow-lg"
              />
              {zoneImages.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Zone ${zone.min + i}`}
                  className="w-full rounded-lg shadow-lg absolute top-0 left-0"
                  style={{ opacity: 0.6 }}
                />
              ))}
            </div>
            <p className="mt-4 text-gray-700">
              Hardiness Zone: {zone.min} to {zone.max}
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default PlantHardinessMap;
