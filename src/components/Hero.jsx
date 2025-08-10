import React from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <div className='flex flex-col md:flex-row bg-primary min-h-[60vh] rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-5 md:mx-10'>
      
      {/* Left Side */}
      <div className='flex-1 flex items-center justify-center md:justify-start py-4 sm:py-6 md:py-8 lg:py-20 lg:pl-5'>
        <div className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-white text-center md:text-left'>
          <p>OVER 10,000+ SPECIES OF</p>
          <p>PLANTS AVAILABLE</p>
        </div>
      </div>

      {/* Right Side (hidden on small screens) */}
      <div className='hidden md:block md:w-1/2 lg:w-[300px] relative'>
        <img
          className='w-full absolute bottom-0 right-0 max-w-sm'
          src={assets.header_image}
          alt="Plant"
        />
      </div>
    </div>
  );
};

export default Hero;
