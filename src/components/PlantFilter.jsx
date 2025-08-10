import React, { useState } from "react";

const PlantFilter = ({ onApply }) => {
  const [filters, setFilters] = useState({
    edible: "",
    poisonous: "",
    cycle: "",
    watering: "",
    sunlight: "",
    indoor: "",
    hardiness: "",
    order: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    onApply(filters);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-full overflow-x-auto max-w-screen-lg">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Filter Plants</h2>

      <div className="flex flex-wrap gap-4 items-end">
        {/* Edible */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Edible</label>
          <select
            name="edible"
            value={filters.edible}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
        </div>

        {/* Poisonous */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Poisonous</label>
          <select
            name="poisonous"
            value={filters.poisonous}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
        </div>

        {/* Cycle */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Cycle</label>
          <select
            name="cycle"
            value={filters.cycle}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="annual">Annual</option>
            <option value="perennial">Perennial</option>
            <option value="biennial">Biennial</option>
            <option value="biannual">Biannual</option>
          </select>
        </div>

        {/* Watering */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Watering</label>
          <select
            name="watering"
            value={filters.watering}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="frequent">Frequent</option>
            <option value="average">Average</option>
            <option value="minimum">Minimum</option>
            <option value="none">None</option>
          </select>
        </div>

        {/* Sunlight */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Sunlight</label>
          <select
            name="sunlight"
            value={filters.sunlight}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="full_sun">Full Sun</option>
            <option value="full_shade">Full Shade</option>
            <option value="part_shade">Part Shade</option>
            <option value="sun-part_shade">Sun/Part Shade</option>
          </select>
        </div>

        {/* Indoor */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Indoor</label>
          <select
            name="indoor"
            value={filters.indoor}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">Any</option>
            <option value="1">Indoor</option>
            <option value="0">Outdoor</option>
          </select>
        </div>

        {/* Hardiness */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Hardiness</label>
          <input
            name="hardiness"
            type="number"
            min="1"
            max="13"
            value={filters.hardiness}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
            placeholder="1 - 13"
          />
        </div>

        {/* Order */}
        <div className="flex flex-col">
          <label className="text-sm font-medium">Order</label>
          <select
            name="order"
            value={filters.order}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-2"
          >
            <option value="">None</option>
            <option value="asc">A - Z</option>
            <option value="desc">Z - A</option>
          </select>
        </div>

        {/* Apply Button */}
        <div className="flex flex-col">
          <button
            onClick={handleSubmit}
            className="bg-[#1bbfa0] text-white font-semibold px-4 py-2 rounded hover:bg-[#149e89] transition mt-5"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantFilter;
