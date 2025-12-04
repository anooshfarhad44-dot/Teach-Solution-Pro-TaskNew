import React from 'react';
import HeroImage from './../../assets/heroImg.jpg';

interface HeroProps {
  title: string;       
  breadcrumb: string;  
}

const Hero: React.FC<HeroProps> = ({ title, breadcrumb }) => {
  return (
    <div
      className="relative w-full h-[50vh] flex items-center text-white"
      style={{
        backgroundImage: `url(${HeroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-left">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
            {title}
          </h1>

          <p className="text-base font-light opacity-80">
            <a href="/" className="hover:text-[#DAB86C] transition duration-150">
              Home
            </a>
            <span className="mx-2">&gt;</span>

            <span>{breadcrumb}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
