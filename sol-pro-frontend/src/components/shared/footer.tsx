import React from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';

interface FooterProps {}

const exploreLinks = [
  { name: 'About Hotel', href: '#' },
  { name: 'Pricing', href: '#' },
  { name: 'Hotel Staff', href: '#' },
  { name: 'Latest News', href: '#' },
  { name: 'Contact Us', href: '#' },
];

const mainBgColor = '#242424'; 
const newsletterBgColor = '#333333';
const accentColor = '#1F8F6A'; 

interface SocialIconProps {
  icon: React.ElementType; 
  href: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ icon: Icon, href }) => (
  <a
    href={href}
    className="w-8 h-8 flex items-center justify-center bg-gray-700 text-white rounded-md transition-colors duration-200 hover:bg-gray-600"
    aria-label={href.split('/').pop()} 
  >
    <Icon size={16} />
  </a>
);


const Footer: React.FC<FooterProps> = () => {
  const [agreed, setAgreed] = React.useState(false);
  
  const renderLogo = () => (
    <div className="flex items-center text-white">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
      <span className="text-xl font-bold">Fixyland</span>
    </div>
  );

  return (
    <footer className="w-full" style={{ backgroundColor: mainBgColor }}>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-white">
          
          <div className="space-y-6">
            {renderLogo()}
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Nam libero tempore cum soluta nobis eligendi optio cumque nihil impedit quo minus maxime placeat facere.
            </p>
            <div className="flex space-x-3 pt-2">
              <SocialIcon icon={Mail} href="mailto:info@domain.com" />
              <SocialIcon icon={Send} href="#" /> 
              <SocialIcon icon={CheckCircle} href="#" /> 
              <SocialIcon icon={CheckCircle} href="#" /> 
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 uppercase tracking-wider">Explore</h3>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors duration-150">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 uppercase tracking-wider">Contact</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>7601 Sabrina Park, 115 Devon Isle, Louisiana, USA</p>
              <p className="pt-2 text-white font-medium">(+1) 987 654 3210</p>
              <p className="text-white font-medium" style={{ color: accentColor }}>info@domain.com</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 uppercase tracking-wider">Newsletter</h3>
            <div className="p-6 rounded-lg" style={{ backgroundColor: newsletterBgColor }}>
              <div className="relative mb-4">
                <input
                  type="email"
                  placeholder="Ex: info@domain.com"
                  className="w-full bg-transparent border-b border-gray-600 text-white placeholder-gray-500 focus:border-white outline-none pb-2 text-sm"
                />
                <button 
                  className="absolute right-0 bottom-2 text-gray-400 hover:text-white transition-colors"
                  aria-label="Subscribe"
                >
                  <Send size={16} />
                </button>
              </div>
              
              <div className="flex items-start pt-2">
                <input
                  type="checkbox"
                  id="terms-agree"
                  checked={agreed}
                  onChange={() => setAgreed(!agreed)}
                  className="mt-1 w-4 h-4 rounded appearance-none cursor-pointer"
                  style={{
                    backgroundColor: agreed ? accentColor : newsletterBgColor,
                    borderColor: agreed ? accentColor : '#555555',
                    borderWidth: '1px',
                    boxShadow: 'none',
                  }}
                />
                <label htmlFor="terms-agree" className="ml-2 text-xs text-gray-400 cursor-pointer select-none">
                  I agree to all terms and policies
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <div className="border-t border-gray-800 text-gray-400 text-xs py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center flex-wrap">
          <p className="py-1">© Copyright 2025 Fixyland. All Rights Reserved.</p>
          <div className="space-x-4 py-1">
            <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
            <span className="text-gray-600">|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;