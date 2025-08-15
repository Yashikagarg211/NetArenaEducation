import React, { useState, useEffect } from 'react';

interface Packet {
  id: string;
  type: 'TCP' | 'UDP' | 'AVR_UART' | 'AVR_SPI' | 'HTTP';
  source: string;
  destination: string;
  data: string;
  color: string;
  x: number;
  y: number;
  progress: number;
  path: { x: number; y: number }[];
}

interface PacketVisualizationProps {
  packets: Packet[];
  onPacketComplete: (packetId: string) => void;
  onPacketClick: (packet: Packet) => void;
}

const PacketVisualization: React.FC<PacketVisualizationProps> = ({ 
  packets, 
  onPacketComplete,
  onPacketClick
}) => {
  const [animatingPackets, setAnimatingPackets] = useState<Packet[]>(packets);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatingPackets(prev => 
        prev.map(packet => {
          if (packet.progress >= 100) {
            onPacketComplete(packet.id);
            return packet;
          }
          
          const newProgress = packet.progress + 2;
          const pathIndex = Math.floor((newProgress / 100) * (packet.path.length - 1));
          const nextPathIndex = Math.min(pathIndex + 1, packet.path.length - 1);
          
          if (pathIndex < packet.path.length) {
            const currentPoint = packet.path[pathIndex];
            const nextPoint = packet.path[nextPathIndex];
            const localProgress = ((newProgress / 100) * (packet.path.length - 1)) - pathIndex;
            
            const x = currentPoint.x + (nextPoint.x - currentPoint.x) * localProgress;
            const y = currentPoint.y + (nextPoint.y - currentPoint.y) * localProgress;
            
            return { ...packet, progress: newProgress, x, y };
          }
          
          return packet;
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, [onPacketComplete]);

  useEffect(() => {
    setAnimatingPackets(packets);
  }, [packets]);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {animatingPackets.map(packet => (
        <div key={packet.id}>
          {/* Packet trail */}
          <div
            className="absolute w-2 h-2 rounded-full opacity-30 animate-pulse"
            style={{
              left: packet.x - 4,
              top: packet.y - 4,
              backgroundColor: packet.color,
            }}
          />
          
          {/* Main packet */}
          <div
            className="absolute w-4 h-4 rounded-full shadow-lg transition-all duration-75 ease-linear cursor-pointer hover:scale-125"
            style={{
              left: packet.x - 8,
              top: packet.y - 8,
              backgroundColor: packet.color,
              boxShadow: `0 0 10px ${packet.color}`,
            }}
            onClick={() => onPacketClick(packet)}
          >
            {/* Packet glow effect */}
            <div
              className="absolute inset-0 rounded-full animate-ping opacity-50"
              style={{ backgroundColor: packet.color }}
            />
          </div>
          
          {/* Packet info tooltip */}
          <div
            className="absolute bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg transform -translate-x-1/2 -translate-y-8 opacity-80"
            style={{ left: packet.x, top: packet.y }}
          >
            {packet.type}: {packet.data}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PacketVisualization;