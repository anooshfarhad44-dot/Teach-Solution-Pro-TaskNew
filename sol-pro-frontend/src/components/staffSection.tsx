import React, { useEffect, useState } from "react";

interface StaffMember {
  _id: string;
  name: string;
  profession: string;
  age?: number;
  image: string;
}

interface StaffCardProps {
  member: StaffMember;
}

const accentColor = "#1F8F6A";

const StaffCard: React.FC<StaffCardProps> = ({ member }) => (
  <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
    <div className="relative h-64 overflow-hidden rounded-t-xl">
      <img
        src={member.image}
        alt={member.name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = `https://placehold.co/400x500/9CA3AF/ffffff?text=${member.name}`;
        }}
      />
      <button
        className="absolute bottom-4 right-4 w-10 h-10 text-lg rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:opacity-80"
        style={{ backgroundColor: accentColor, color: "#FFFFFF" }}
        aria-label={`View details for ${member.name}`}
      >
        +
      </button>
    </div>
    <div className="text-center py-6 px-4">
      <h3 className="flex justify-center items-center text-lg font-semibold text-gray-900 mb-1">
        <span className="w-4 h-0.5 mr-2" style={{ backgroundColor: accentColor }}></span>
        {member.name}
      </h3>
      <p className="text-sm text-gray-500">{member.profession}</p>
    </div>
  </div>
);

interface StaffSectionProps {}

const StaffSection: React.FC<StaffSectionProps> = () => {
  const [staffData, setStaffData] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/staff");
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to fetch staff data");

        const staffWithFullImage = data.data.map((staff: StaffMember) => ({
          ...staff,
          image: `http://localhost:5000/uploads/${staff.image}`,
        }));

        setStaffData(staffWithFullImage);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, []);

  if (loading) return <p className="text-center py-10">Loading staff...</p>;
  if (error) return <p className="text-center py-10 text-red-500">Error: {error}</p>;

  return (
    <div className="p-8 md:p-16 lg:p-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-sm font-semibold tracking-widest uppercase mb-2" style={{ color: accentColor }}>
            FIXYLAND STAFF
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Expert Staff Persons
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {staffData.map((member) => (
            <StaffCard key={member._id} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StaffSection;
