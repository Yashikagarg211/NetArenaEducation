import React from 'react';
import { Cpu, Wifi, Server, Smartphone } from 'lucide-react';

interface NetworkNodeProps {
  id: string;
  type: 'avr' | 'router' | 'server' | 'device';
  x: number;
  y: number;
  label: string;
  isActive: boolean;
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

const NetworkNode: React.FC<NetworkNodeProps> = ({ id, type, x, y, label, isActive }) => {
  const getNodeColor = () => {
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
    return 'bg-gray-100 border-gray-300';
  };

  return (
    <div
      className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
        isActive ? 'scale-110 shadow-lg' : 'scale-100 shadow-md'
      }`}
      style={{ left: x, top: y }}
    >
      <div
        className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${getNodeColor()}`}
      >
        <NodeIcon type={type} isActive={isActive} />
      </div>
      <div className="text-center mt-2">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        <div className="text-xs text-gray-500">{type.toUpperCase()}</div>
      </div>
      {isActive && (
        <div className="absolute inset-0 rounded-full animate-ping bg-blue-400 opacity-30 -z-10"></div>
      )}
    </div>
  );
};

export default NetworkNode;