import React from 'react';

interface ClientLogo {
  id: number;
  alt: string;
  imageUrl: string;
}

const clientsData: ClientLogo[] = [
  { id: 1, alt: 'Apple', imageUrl: 'https://logo.svgcdn.com/logos/apple.png' },
  { id: 2, alt: 'Google', imageUrl: 'https://logo.svgcdn.com/logos/google.png' },
  { id: 3, alt: 'Microsoft', imageUrl: 'https://logo.svgcdn.com/logos/microsoft.png' },
  { id: 4, alt: 'Amazon', imageUrl: 'https://logo.svgcdn.com/logos/amazon.png' },
  { id: 5, alt: 'Netflix', imageUrl: 'https://logo.svgcdn.com/logos/netflix.png' },
  { id: 6, alt: 'Facebook', imageUrl: 'https://logo.svgcdn.com/logos/facebook.png' }
];

const backgroundColor = '#E9F0EC';
const accentColor = '#1F8F6A';

interface ClientLogoProps {
  logo: ClientLogo;
}

const ClientLogo: React.FC<ClientLogoProps> = ({ logo }) => (
  <div className="flex justify-center items-center p-4">
    <img
      src={logo.imageUrl}
      alt={logo.alt}
      className="w-20 md:w-24 lg:w-28 h-auto opacity-75 grayscale transition-all duration-300 hover:grayscale-0 hover:opacity-100"
      onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = `https://placehold.co/150x150/808080/ffffff?text=Client`;
      }}
    />
  </div>
);

interface GlobalClientSectionProps {}

const GlobalClientSection: React.FC<GlobalClientSectionProps> = () => {
  return (
    <div 
      className="py-16 md:py-24 px-4" 
      style={{ backgroundColor: backgroundColor }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase bg-white rounded-md shadow-sm" style={{ color: accentColor }}>
            Our Clients
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight max-w-2xl mx-auto">
            We Have More Than 150+ Global Clients
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          {clientsData.map((logo) => (
            <ClientLogo key={logo.id} logo={logo} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GlobalClientSection;
