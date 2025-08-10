import React from "react";
import { useNavigate } from "react-router-dom";

const SpeciesDetails = ({ species }) => {
  const navigate = useNavigate()
  if (!species) return <div className="p-6 text-center">No species data available.</div>;

  const {
    common_name,
    scientific_name,
    other_name,
    family,
    origin,
    type,
    cycle,
    watering,
    plant_anatomy,
    sunlight,
    pruning_month,
    flowers,
    flowering_season,
    description,
    default_image,
    attracts,
    propagation,
    growth_rate,
    maintenance,
    medicinal,
    poisonous_to_humans,
    poisonous_to_pets,
    drought_tolerant,
    salt_tolerant,
    thorny,
    invasive,
    rare,
    tropical,
    care_level,
  } = species;

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg p-8 my-10">
      {/* Title & Image */}
      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={default_image?.original_url || "https://via.placeholder.com/400x300?text=No+Image"}
          alt={common_name}
          className="w-full md:w-1/2 rounded-lg object-cover shadow-md"
        />
        <div className="md:flex-1">
          <h1 className="text-4xl font-extrabold text-green-700 mb-2">{common_name || "Unknown Plant"}</h1>
          <p className="italic text-gray-600 text-lg mb-4">
            Scientific Name: {scientific_name?.join(", ") || "N/A"}
          </p>
          {other_name && other_name.length > 0 && (
            <p className="text-gray-700 mb-2">
              Also known as: {other_name.join(", ")}
            </p>
          )}
          {family && <p className="text-gray-700 mb-2">Family: {family}</p>}
          {origin && <p className="text-gray-700 mb-2">Origin: {origin}</p>}
          <p className="text-gray-700 mb-2 capitalize">Type: {type || "N/A"}</p>
          <p className="text-gray-700 mb-2">Growth Cycle: {cycle || "N/A"}</p>
          <p className="text-gray-700 mb-2">Watering Needs: {watering || "N/A"}</p>
          <p className="text-gray-700 mb-2 capitalize">
            Sunlight: {sunlight?.join(", ") || "N/A"}
          </p>
          {pruning_month && (
            <p className="text-gray-700 mb-2">
              Pruning Months: {pruning_month.join(", ")}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      {description && (
        <div className="my-6 text-gray-800 text-lg leading-relaxed">
          <h2 className="text-2xl font-semibold mb-3 text-green-700">Description</h2>
          <p>{description}</p>
        </div>
      )}

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        <Feature label="Flowers" value={flowers ? "Yes" : "No"} />
        <Feature label="Flowering Season" value={flowering_season || "N/A"} />
        <Feature label="Attracts" value={attracts?.join(", ") || "N/A"} />
        <Feature label="Propagation" value={propagation?.join(", ") || "N/A"} />
        <Feature label="Growth Rate" value={growth_rate || "N/A"} />
        <Feature label="Maintenance" value={maintenance || "N/A"} />
        <Feature label="Medicinal" value={medicinal ? "Yes" : "No"} />
        <Feature label="Poisonous to Humans" value={poisonous_to_humans ? "Yes" : "No"} />
        <Feature label="Poisonous to Pets" value={poisonous_to_pets ? "Yes" : "No"} />
        <Feature label="Drought Tolerant" value={drought_tolerant ? "Yes" : "No"} />
        <Feature label="Salt Tolerant" value={salt_tolerant ? "Yes" : "No"} />
        <Feature label="Thorny" value={thorny ? "Yes" : "No"} />
        <Feature label="Invasive" value={invasive ? "Yes" : "No"} />
        <Feature label="Rare" value={rare ? "Yes" : "No"} />
        <Feature label="Tropical" value={tropical ? "Yes" : "No"} />
        <Feature label="Care Level" value={care_level || "N/A"} />
      </div>

      {/* Plant Anatomy */}
      {plant_anatomy && plant_anatomy.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-3 text-green-700">Plant Anatomy</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {plant_anatomy.map(({ part, color }, i) => (
              <li key={i}>
                <span className="capitalize font-semibold">{part}:</span>{" "}
                {color?.join(", ") || "N/A"}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Feature = ({ label, value }) => (
  <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex justify-between items-center shadow-sm">
    <span className="font-semibold text-green-700">{label}</span>
    <span className="text-gray-700">{value}</span>
  </div>
);

export default SpeciesDetails;
