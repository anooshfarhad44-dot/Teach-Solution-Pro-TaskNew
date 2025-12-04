import React from 'react';
type IconProps = React.SVGProps<SVGSVGElement>;

const SwimmingPoolIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bath">
    <path d="M9 6h6"/>
    <path d="M10 12h4"/>
    <path d="M18 10c0 4-2 6-2 6h-8s-2-2-2-6a2 2 0 0 1 4 0 2 2 0 0 1 4 0 2 2 0 0 1 4 0z"/>
    <line x1="12" x2="12" y1="2" y2="4"/>
    <path d="M12 22a7 7 0 0 0 7-7c0-2.8-1-4.5-2.5-6.5"/>
  </svg>
);

const StationaryBikeIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bike">
    <circle cx="5.5" cy="17.5" r="3.5"/>
    <circle cx="18.5" cy="17.5" r="3.5"/>
    <path d="M15 6s1.5 2 4 2 4-2 4-2"/>
    <path d="M4 17.5 7 10h10l3 7.5"/>
    <path d="m14 6 1.5 3"/>
  </svg>
);

const RestaurantIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils">
    <path d="M3 2v7c0 4 2 5 2 5s2-1 2-5V2"/>
    <path d="M9 2v7c0 4 2 5 2 5s2-1 2-5V2"/>
    <line x1="3" x2="13" y1="18" y2="18"/>
    <path d="M18 2v7c0 4 2 5 2 5s2-1 2-5V2"/>
  </svg>
);

const CheckIcon: React.FC<IconProps> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);

const ActivitySection: React.FC = () => {
  const bg_color = '#E9F0EC'; 
  const accent_color = '#138D75'; 

  return (
    <section style={{ backgroundColor: bg_color }} className="py-20 sm:py-32 overflow-hidden font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="space-y-8">
            <span className="text-sm font-semibold uppercase tracking-wider text-green-700 bg-green-100 px-3 py-1 rounded-full shadow-sm">
              Luxury Hotel
            </span>
            
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              We Provide Outdoor Activities To All Visitors
            </h2>
            
            <p className="text-gray-600 max-w-lg">
              There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even.
            </p>

            {/* Feature List */}
            <div className="pt-4 space-y-6">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-3 text-gray-900">
                  <SwimmingPoolIcon className="h-6 w-6 text-gray-900"/>
                  <span className="font-bold text-lg">The Best Swiming Pool</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-900">
                  <StationaryBikeIcon className="h-6 w-6 text-gray-900"/>
                  <span className="font-bold text-lg">The Best Stationary Bike</span>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start space-x-3">
                  <CheckIcon className="h-5 w-5 mt-1 text-green-600 flex-shrink-0"/>
                  <span>It is a long fact that a reader will be distracted by the readable</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckIcon className="h-5 w-5 mt-1 text-green-600 flex-shrink-0"/>
                  <span>Lorem Ipsum is simply dummy of the printing and industry</span>
                </li>
                <li className="flex items-start space-x-3">
                  <CheckIcon className="h-5 w-5 mt-1 text-green-600 flex-shrink-0"/>
                  <span>There are many variations of Lorem Ipsum majority</span>
                </li>
              </ul>
            </div>
            
            {/* Button */}
            <button 
              style={{ backgroundColor: accent_color }} 
              className="mt-6 inline-flex items-center px-8 py-3 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out hover:opacity-90">
              Discover More
              <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          <div className="relative h-[450px] sm:h-[550px] lg:h-[600px] w-full mt-10 lg:mt-0">
            
            <div className="absolute top-0 right-0 w-[80%] h-[80%] sm:w-[70%] sm:h-[90%] bg-gray-300 rounded-xl shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition duration-500 ease-in-out">
              <img 
                src="https://placehold.co/800x800/2B2B2B/FFFFFF?text=Luxury+Room+%26+Fireplace" 
                alt="Luxury room with fireplace" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-0 left-0 sm:left-10 w-[65%] h-[60%] sm:w-[55%] sm:h-[60%] bg-white rounded-xl shadow-2xl overflow-hidden transform -rotate-3 hover:-rotate-0 transition duration-500 ease-in-out z-10 p-2">
                <img 
                    src="https://placehold.co/800x800/404040/FFFFFF?text=Outdoor+Pool" 
                    alt="Outdoor pool and arches" 
                    className="w-full h-full object-cover rounded-lg"
                />

                <div className="absolute bottom-4 left-4 p-5 w-[80%] bg-gray-900 bg-opacity-90 rounded-xl text-white backdrop-blur-sm shadow-xl">
                    <RestaurantIcon className="h-8 w-8 text-yellow-400 mb-2"/>
                    <h3 className="text-xl font-bold mb-1">Restaurants</h3>
                    <p className="text-xs text-gray-300">Donec in quis the aid pellentesque sed sagittis elit. Donec id velit arcu posuere blaure.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ActivitySection;
