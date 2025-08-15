import React from 'react';

interface NetworkConnectionProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isActive: boolean;
  connectionType: 'ethernet' | 'wireless' | 'serial' | 'spi';
}

const NetworkConnection: React.FC<NetworkConnectionProps> = ({
  x1,
  y1,
  x2,
  y2,
  isActive,
  connectionType
}) => {
  const getConnectionStyle = () => {
    const baseStyle = {
      stroke: isActive ? '#3B82F6' : '#D1D5DB',
      strokeWidth: isActive ? '3' : '2',
      opacity: isActive ? '1' : '0.6'
    };

    switch (connectionType) {
      case 'wireless':
        return { ...baseStyle, strokeDasharray: '5,5' };
      case 'serial':
        return { ...baseStyle, stroke: isActive ? '#EF4444' : '#D1D5DB' };
      case 'spi':
        return { ...baseStyle, stroke: isActive ? '#10B981' : '#D1D5DB' };
      default:
        return baseStyle;
    }
  };

  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      style={getConnectionStyle()}
      className="transition-all duration-300"
    >
      {isActive && (
        <animate
          attributeName="opacity"
          values="0.6;1;0.6"
          dur="2s"
          repeatCount="indefinite"
        />
      )}
    </line>
  );
};

export default NetworkConnection;