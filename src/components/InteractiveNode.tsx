import React, { useState } from 'react';
import { Cpu, Wifi, Server, Smartphone, Eye, Settings, Zap } from 'lucide-react';

interface InteractiveNodeProps {
  id: string;
  type: 'avr' | 'router' | 'server' | 'device';
  x: number;
  y: number;
  label: string;
  isActive: boolean;
  onClick: (nodeId: string) => void;
  isSelected: boolean;
  packetCount: number;
  status: 'online' | 'offline' | 'busy';
}

const NodeIcon = ({ type, isActive }: { type: string; isActive: boolean }) => {
  const iconClass = `w-6 h-6 ${isActive ? 'text-white' : 'text-gray-600'}`;
  
  switch (type) {
    case 'avr':
      return <Cpu className={iconClass} />;
    case 'router':
      return <Wifi className={iconClass} />;
    case 'server':
      return <Server className={iconClass} />;
    case 'device':
      return <Smartphone className={iconClass} />;
    default:
      return <Cpu className={iconClass} />;
  }
};

const InteractiveNode: React.FC<InteractiveNodeProps> = ({ 
  id, type, x, y, label, isActive, onClick, isSelected, packetCount, status 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getNodeColor = () => {
    if (status === 'offline') return 'bg-gray-400 border-gray-500';
    
    if (isActive) {
      switch (type) {
        case 'avr':
          return 'bg-blue-500 border-blue-600';
        case 'router':
          return 'bg-green-500 border-green-600';
        case 'server':
          return 'bg-purple-500 border-purple-600';
        case 'device':
          return 'bg-orange-500 border-orange-600';
        default:
          return 'bg-gray-500 border-gray-600';
      }
    }
    return 'bg-white border-gray-300 hover:border-gray-400';
  };

  const getStatusIndicator = () => {
    switch (status) {
      case 'online':
        return 'bg-green-400';
      case 'offline':
        return 'bg-red-400';
      case 'busy':
        return 'bg-yellow-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer ${
        isActive ? 'scale-110 shadow-lg' : 'scale-100 shadow-md'
      } ${isSelected ? 'ring-4 ring-blue-300' : ''}`}
      style={{ left: x, top: y }}
      onClick={() => onClick(id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`w-20 h-20 rounded-full border-3 flex items-center justify-center relative ${getNodeColor()}`}
      >
        <NodeIcon type={type} isActive={isActive || status === 'offline'} />
        
        {/* Status indicator */}
        <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusIndicator()}`} />
        
        {/* Packet counter */}
        {packetCount > 0 && (
          <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
            {packetCount > 99 ? '99+' : packetCount}
          </div>
        )}
      </div>
      
      <div className="text-center mt-2">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        <div className="text-xs text-gray-500">{type.toUpperCase()}</div>
      </div>
      
      {/* Hover tooltip */}
      {isHovered && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-gray-800 text-white text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap z-50">
          <div className="font-semibold">{label}</div>
          <div>Status: {status}</div>
          <div>Packets: {packetCount}</div>
          <div className="text-gray-300">Click to inspect</div>
        </div>
      )}
      
      {isActive && (
        <div className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-30 -z-10"></div>
      )}
    </div>
  );
};

export default InteractiveNode;