import { useState } from 'react';
import FixylandLogo from './../../assets/navImg.png';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-[#2B2B2B] text-white relative">
      <div onClick={() => navigate("/about-us")} className="absolute left-0 top-0 h-full bg-white flex items-center px-4 shadow-lg z-0">
        <img src={FixylandLogo} alt="Fixyland Logo" className="h-12 sm:h-12" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-2 lg:px-2 flex justify-between items-center h-20 relative z-10">

        <div className="flex items-center ml-[250px] ">
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out">Home</a>

            <div className="group relative">
              <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out flex items-center">
                Pages
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            <div className="group relative">
              <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out flex items-center">
                Rooms & Suites
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            <div className="group relative">
              <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out flex items-center">
                Services
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            <div className="group relative">
              <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out flex items-center">
                Blog
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            <a href="#" className="py-2 px-1 text-white hover:text-yellow-400 transition duration-150 ease-in-out">Contact</a>
          </div>
        </div>

        <div className="flex items-center space-x-3 ">
          <button className="p-3 rounded-full bg-[#404040] hover:bg-[#505050] transition duration-150 ease-in-out hidden md:block">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <button
            className="p-3 rounded-full bg-[#404040] hover:bg-[#505050] transition duration-150 ease-in-out md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <button onClick={() => navigate("/booking")} className="bg-[#DAB86C] text-[#2B2B2B] font-bold py-3 px-6 text-sm flex items-center whitespace-nowrap hover:bg-[#C8A65A] transition duration-150 ease-in-out">
            Book Your Stay
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>




      {isOpen && (
        <div className="flex flex-col bg-[#2B2B2B] px-4 pt-2 pb-4 
                  space-y-1 text-sm font-medium z-20 relative">
          <a className="py-2 px-1 text-white hover:text-yellow-400">Home</a>
          <a className="py-2 px-1 text-white hover:text-yellow-400">Pages</a>
          <a className="py-2 px-1 text-white hover:text-yellow-400">Rooms & Suites</a>
          <a className="py-2 px-1 text-white hover:text-yellow-400">Services</a>
          <a className="py-2 px-1 text-white hover:text-yellow-400">Blog</a>
          <a className="py-2 px-1 text-white hover:text-yellow-400">Contact</a>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
