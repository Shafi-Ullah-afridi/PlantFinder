// context/AppContext.js
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext();

const API_KEY = "sk-8QJZ674dd94003aa47855";

const AppContextProvider = (props) => {
  const [Species, setSpecies] = useState([]);
  const [indoorSpecies, setIndoorSpecies] = useState([]);
  const [outdoorSpecies, setOutdoorSpecies] = useState([]);

  // Fetch all species (no filters)
  const AllSpeciesData = async () => {
    try {
      const { data } = await axios.get(
        `https://perenual.com/api/v2/species-list?key=${API_KEY}`
      );

      if (data?.data) {
        setSpecies(data.data);
        console.log(data.data);
      } else {
        toast.error("No species found.");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Fetch indoor species
  const getIndoorData = async () => {
    try {
      const { data } = await axios.get(
        `https://perenual.com/api/v2/species-list?key=${API_KEY}&indoor=1`
      );

      setIndoorSpecies(data.data);
      console.log(data.data);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Fetch outdoor species
  const getOutdoorData = async () => {
    try {
      const { data } = await axios.get(
        `https://perenual.com/api/v2/species-list?key=${API_KEY}&outdoor=1`
      );
      setOutdoorSpecies(data.data);
      console.log(data.data);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // Fetch species with filters applied
  const fetchSpeciesWithFilters = async (filters = {}) => {
    try {
      // Remove empty filters
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== "")
      );

      // Build query params string
      const queryParams = new URLSearchParams({
        key: API_KEY,
        ...cleanFilters,
      }).toString();

      const { data } = await axios.get(
        `https://perenual.com/api/v2/species-list?${queryParams}`
      );

      if (data?.data) {
        setSpecies(data.data);
        console.log("Filtered data:", data.data);
      } else {
        toast.error("No species found with those filters.");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    AllSpeciesData();
    getIndoorData();
    getOutdoorData();
  }, []);

  const value = {
    Species,
    AllSpeciesData,
    indoorSpecies,
    getIndoorData,
    outdoorSpecies,
    getOutdoorData,
    fetchSpeciesWithFilters,  // expose the filter function here
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
