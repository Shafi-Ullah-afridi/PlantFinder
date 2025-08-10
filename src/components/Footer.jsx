import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-8 px-6 md:px-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        
        
        <div className=" flex text-xl font-bold">
          <img className='w-10 h-6' src={assets.logo} alt="" />
          PlantFinder
        </div>

        
        <ul className="flex flex-col md:flex-row gap-4 text-sm">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/indoor">Indoor Plants</Link></li>
          <li><Link to="/outdoor">Outdoor Plants</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

      </div>

      
      <div className="border-t border-white/30 mt-6 pt-4 text-center text-xs text-white/80">
        © {new Date().getFullYear()} Plant Finder. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
