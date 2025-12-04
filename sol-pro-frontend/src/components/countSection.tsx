import React from 'react';

// 1. Define the type for a single count item
interface CountItem {
  number: string;
  label: string;
}

// 2. Define the type for the component's props (optional, but good practice)
// Since this component doesn't take props, we use an empty interface.
interface CountSectionProps {}

const CountSection: React.FC<CountSectionProps> = () => {
  // Data for the four count items, explicitly typed as an array of CountItem
  const countsData: CountItem[] = [
    { number: '305+', label: 'Luxury Rooms' },
    { number: '650+', label: 'Regular Guests' },
    { number: '80+', label: 'Team Member' },
    { number: '75+', label: 'Beaches' },
  ];

  // The specific background color you provided
  const backgroundColor: string = '#1F8F6A';
  // A light color for the text
  const lightTextColor: string = '#FFFFFF';

  // 3. Define the styles using React.CSSProperties type for better type-checking
  const containerStyle: React.CSSProperties = {
    backgroundColor: backgroundColor,
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    color: lightTextColor,
    backgroundImage: `repeating-linear-gradient(45deg, ${backgroundColor} 0, ${backgroundColor} 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)`,
  };

  const itemStyle: React.CSSProperties = {
    textAlign: 'center',
    padding: '0 20px',
    borderRight: `1px solid rgba(255, 255, 255, 0.5)`, // Vertical separator line
  };

  const numberStyle: React.CSSProperties = {
    fontSize: '3em',
    fontWeight: '300',
    lineHeight: '1.2',
    letterSpacing: '1px',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: '1em',
    fontWeight: '400',
    marginTop: '5px',
    opacity: '0.8',
  };

  return (
    <div style={containerStyle}>
      {countsData.map((item, index) => {
        // Apply the base itemStyle and override the border for the last item
        const currentItemStyle: React.CSSProperties =
          index === countsData.length - 1
            ? { ...itemStyle, borderRight: 'none' } // No border on the last item
            : itemStyle;

        return (
          <div key={index} style={currentItemStyle}>
            <div style={numberStyle}>{item.number}</div>
            <div style={labelStyle}>{item.label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default CountSection;