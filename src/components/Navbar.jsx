import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';
import PlantFilter from './PlantFilter';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const { fetchSpeciesWithFilters } = useContext(AppContext);

  const handleApplyFilters = (filters) => {
    console.log('Applied Filters:', filters);
    fetchSpeciesWithFilters(filters);
    setShowFilter(false);
  };

  // Close filter panel on link click to avoid overlay
  const handleNavLinkClick = () => {
    setShowFilter(false);
    setShowMobileMenu(false);
    setShowDropdown(false);
  };

  return (
    <div className="relative bg-gray-200 shadow-md">
      <div className="flex justify-between items-center p-4 relative z-20">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img className="w-10 h-10" src={assets.logo} alt="Logo" />
          <h1 className="text-xl font-bold text-gray-800 hidden md:block">PlantFinder</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 items-center text-gray-800 font-medium">
          <Link to="/" onClick={handleNavLinkClick}>Home</Link>

          <div className="relative group cursor-pointer select-none">
            <span className="block">Plant Types</span>
            <div className="absolute left-2 mt-1 w-40 bg-white border border-gray-300 rounded shadow-md z-30 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-500">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/allplants" onClick={handleNavLinkClick}>All Plants</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/indoor" onClick={handleNavLinkClick}>Indoor Plants</Link>
                </li>
                <li className="px-4 py-2 hover:bg-gray-100">
                  <Link to="/outdoor" onClick={handleNavLinkClick}>Outdoor Plants</Link>
                </li>
              </ul>
            </div>
          </div>

          <Link to="/about" onClick={handleNavLinkClick}>About Us</Link>
          <Link to="/contact" onClick={handleNavLinkClick}>Contact Us</Link>
        </div>

        {/* Filter icon */}
        <div className="hidden md:flex items-center gap-3">
          <img
            src={assets.filter}
            alt="Filter"
            onClick={() => setShowFilter(!showFilter)}
            className="w-9 h-9 cursor-pointer hover:scale-105 transition-transform"
          />
        </div>

        {/* Hamburger menu */}
        <div className="md:hidden z-20">
          <button onClick={() => setShowMobileMenu(!showMobileMenu)}>
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {showMobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-white px-4 pb-4 border-t border-gray-300 z-30 relative">
          <Link to="/" className="block py-2 border-b" onClick={handleNavLinkClick}>Home</Link>

          <div className="py-2 border-b">
            <div onClick={() => setShowDropdown(!showDropdown)} className="cursor-pointer">
              Plant Types
            </div>
            {showDropdown && (
              <div className="pl-4 mt-2 space-y-1 text-sm">
                <Link to="/allplants" onClick={handleNavLinkClick}>All Plants</Link><br />
                <Link to="/indoor" onClick={handleNavLinkClick}>Indoor Plants</Link><br />
                <Link to="/outdoor" onClick={handleNavLinkClick}>Outdoor Plants</Link>
              </div>
            )}
          </div>

          <Link to="/about" className="block py-2 border-b" onClick={handleNavLinkClick}>About Us</Link>
          <Link to="/contact" className="block py-2 border-b" onClick={handleNavLinkClick}>Contact Us</Link>

          {/* Filter icon */}
          <div className="flex justify-end mt-2">
            <img
              src={assets.filter}
              alt="Filter"
              onClick={() => setShowFilter(!showFilter)}
              className="w-8 h-8 cursor-pointer hover:scale-105 transition-transform"
            />
          </div>
        </div>
      )}

      {/* Filter Component */}
      {showFilter && (
        <div className="absolute right-4 top-full mt-2 z-40 max-w-screen-sm w-full">
          <PlantFilter onApply={handleApplyFilters} />
        </div>
      )}
    </div>
  );
};

export default Navbar;
