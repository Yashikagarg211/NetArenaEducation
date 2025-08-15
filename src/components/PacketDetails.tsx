import React from 'react';
import { X, Info, Zap, Wifi } from 'lucide-react';

interface PacketDetailsProps {
  packet: {
    id: string;
    type: 'TCP' | 'UDP' | 'AVR_UART' | 'AVR_SPI' | 'HTTP';
    source: string;
    destination: string;
    data: string;
    size: number;
    timestamp: string;
  } | null;
  onClose: () => void;
}

const PacketDetails: React.FC<PacketDetailsProps> = ({ packet, onClose }) => {
  if (!packet) return null;

  const getPacketIcon = () => {
    switch (packet.type) {
      case 'TCP':
      case 'UDP':
        return <Wifi className="w-5 h-5 text-blue-500" />;
      case 'AVR_UART':
        return <Zap className="w-5 h-5 text-red-500" />;
      case 'AVR_SPI':
        return <Zap className="w-5 h-5 text-green-500" />;
      case 'HTTP':
        return <Info className="w-5 h-5 text-purple-500" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPacketDescription = () => {
    switch (packet.type) {
      case 'TCP':
        return 'Transmission Control Protocol - Reliable, connection-oriented protocol';
      case 'UDP':
        return 'User Datagram Protocol - Fast, connectionless protocol';
      case 'AVR_UART':
        return 'Universal Asynchronous Receiver-Transmitter - Serial communication';
      case 'AVR_SPI':
        return 'Serial Peripheral Interface - Synchronous serial communication';
      case 'HTTP':
        return 'Hypertext Transfer Protocol - Web communication protocol';
      default:
        return 'Network communication packet';
    }
  };

  return (
    <div className="absolute top-20 right-4 bg-white rounded-lg shadow-xl border p-6 w-80 z-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {getPacketIcon()}
          <h3 className="text-lg font-semibold text-gray-800">{packet.type} Packet</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-600 mb-1">Description</h4>
          <p className="text-sm text-gray-800">{getPacketDescription()}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium text-gray-600">Source</h4>
            <p className="text-sm text-gray-800 font-mono">{packet.source}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-600">Destination</h4>
            <p className="text-sm text-gray-800 font-mono">{packet.destination}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-600 mb-1">Data Payload</h4>
          <div className="bg-gray-50 p-3 rounded border text-sm font-mono text-gray-800 break-all">
            {packet.data}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium text-gray-600">Size</h4>
            <p className="text-sm text-gray-800">{packet.size} bytes</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-600">Timestamp</h4>
            <p className="text-sm text-gray-800">{packet.timestamp}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacketDetails;