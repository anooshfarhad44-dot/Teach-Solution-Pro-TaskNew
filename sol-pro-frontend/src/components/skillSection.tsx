import React from 'react';

interface Skill {
  name: string;
  percentage: number;
}

const skillsData: Skill[] = [
  { name: 'Services', percentage: 95 },
  { name: 'Chef Master', percentage: 85 },
  { name: 'Design', percentage: 92 },
  { name: 'It Solution', percentage: 98 },
];

const accentColor = '#1F8F6A';

interface SkillProgressProps {
  skill: Skill;
}

const SkillProgress: React.FC<SkillProgressProps> = ({ skill }) => (
  <div className="mb-6">
    <div className="flex justify-between items-center mb-1 text-gray-800">
      <span className="font-medium text-sm md:text-base">{skill.name}</span>
      <span className="font-semibold text-sm" style={{ color: accentColor }}>{skill.percentage}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
      <div
        className="h-1.5 rounded-full transition-all duration-700 ease-out"
        style={{ width: `${skill.percentage}%`, backgroundColor: accentColor }}
      ></div>
    </div>
  </div>
);


function SkillSection() {
  return (
    <div className="p-8 md:p-16 lg:p-20 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        <div className="space-y-6">
          <div className="text-sm font-semibold tracking-widest uppercase" style={{ color: accentColor }}>
            Our Skills
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Why Choose for us?
          </h2>
          <p className="text-gray-500 max-w-lg">
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even.
          </p>
          
          <div className="pt-4">
            {skillsData.map((skill) => (
              <SkillProgress key={skill.name} skill={skill} />
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end h-[450px]">
          <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'rotate(180deg)' }}>
              <defs>
                <pattern id="dotPattern" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.5" fill="#E5E7EB" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#dotPattern)" />
            </svg>
          </div>
          
          <div className="absolute top-0 right-0 w-[90%] md:w-[70%] lg:w-[80%] h-[380px] bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01] hover:shadow-3xl">
            <img 
              src="https://placehold.co/800x600/6A5ACD/ffffff?text=Beach+Resort+View" 
              alt="Pool and Beach View" 
              className="w-full h-full object-cover" 
              onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://placehold.co/800x600/4CAF50/ffffff?text=Image+Unavailable";
              }}
            />
          </div>

          <div className="absolute bottom-0 left-0 w-[60%] md:w-[45%] lg:w-[50%] h-[200px] bg-white rounded-xl shadow-xl overflow-hidden border-4 border-white transform translate-x-4 translate-y-4 transition-all duration-300 hover:shadow-2xl">
            <img 
              src="https://placehold.co/400x300/4682B4/ffffff?text=Restaurant+Bar" 
              alt="Outdoor Restaurant Bar" 
              className="w-full h-full object-cover" 
              onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://placehold.co/400x300/2196F3/ffffff?text=Image+Unavailable";
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillSection;