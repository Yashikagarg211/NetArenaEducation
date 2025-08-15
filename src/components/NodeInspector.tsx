import React from 'react';
import { X, Cpu, Activity, Zap, Wifi, Database, MessageSquare } from 'lucide-react';

interface NodeInspectorProps {
  node: {
    id: string;
    type: 'avr' | 'router' | 'server' | 'device';
    label: string;
    status: 'online' | 'offline' | 'busy';
    packetCount: number;
    connections: string[];
    specs: {
      processor?: string;
      memory?: string;
      protocols?: string[];
      bandwidth?: string;
      storage?: string;
    };
  } | null;
  onClose: () => void;
  onToggleStatus: (nodeId: string) => void;
  onSendTestPacket: (nodeId: string) => void;
}

const NodeInspector: React.FC<NodeInspectorProps> = ({ 
  node, 
  onClose, 
  onToggleStatus, 
  onSendTestPacket 
}) => {
  if (!node) return null;

  const getNodeIcon = () => {
    switch (node.type) {
      case 'avr':
        return <Cpu className="w-6 h-6 text-blue-500" />;
      case 'router':
        return <Wifi className="w-6 h-6 text-green-500" />;
      case 'server':
        return <Database className="w-6 h-6 text-purple-500" />;
      case 'device':
        return <MessageSquare className="w-6 h-6 text-orange-500" />;
      default:
        return <Activity className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (node.status) {
      case 'online':
        return 'text-green-600 bg-green-100';
      case 'offline':
        return 'text-red-600 bg-red-100';
      case 'busy':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-96 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {getNodeIcon()}
            <div>
              <h2 className="text-xl font-bold text-gray-800">{node.label}</h2>
              <p className="text-sm text-gray-600">{node.type.toUpperCase()} Node</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Status Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Status & Control</h3>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
                  {node.status.toUpperCase()}
                </div>
                <span className="text-sm text-gray-600">Packets: {node.packetCount}</span>
              </div>
              <button
                onClick={() => onToggleStatus(node.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  node.status === 'offline' 
                    ? 'bg-green-500 hover:bg-green-600 text-white' 
                    : 'bg-red-500 hover:bg-red-600 text-white'
                }`}
              >
                {node.status === 'offline' ? 'Bring Online' : 'Take Offline'}
              </button>
            </div>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Specifications</h3>
            <div className="space-y-2">
              {node.specs.processor && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Processor:</span>
                  <span className="font-medium">{node.specs.processor}</span>
                </div>
              )}
              {node.specs.memory && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Memory:</span>
                  <span className="font-medium">{node.specs.memory}</span>
                </div>
              )}
              {node.specs.bandwidth && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Bandwidth:</span>
                  <span className="font-medium">{node.specs.bandwidth}</span>
                </div>
              )}
              {node.specs.storage && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Storage:</span>
                  <span className="font-medium">{node.specs.storage}</span>
                </div>
              )}
            </div>
          </div>

          {/* Protocols */}
          {node.specs.protocols && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Supported Protocols</h3>
              <div className="flex flex-wrap gap-2">
                {node.specs.protocols.map((protocol, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                  >
                    {protocol}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Connections */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Active Connections</h3>
            <div className="space-y-2">
              {node.connections.map((connection, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Zap className="w-4 h-4 text-green-500" />
                  <span className="text-sm">{connection}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Actions</h3>
            <button
              onClick={() => onSendTestPacket(node.id)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              disabled={node.status === 'offline'}
            >
              Send Test Packet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeInspector;