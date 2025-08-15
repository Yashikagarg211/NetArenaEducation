import React from 'react';
import { Cpu, Wifi, Server, Smartphone, Zap } from 'lucide-react';

const LegendPanel: React.FC = () => {
  return (
    <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg border p-4 w-64 z-20">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Network Legend</h3>
      
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Node Types</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700">AVR Microcontroller</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <Wifi className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700">Network Router</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <Server className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700">Server</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700">Client Device</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Packet Types</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-700">TCP/UDP</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-700">AVR UART</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700">AVR SPI</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-700">HTTP</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Connections</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-6 h-0.5 bg-gray-400"></div>
              <span className="text-sm text-gray-700">Ethernet</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-0.5 bg-gray-400 border-dashed border-t-2 bg-transparent"></div>
              <span className="text-sm text-gray-700">Wireless</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-0.5 bg-red-400"></div>
              <span className="text-sm text-gray-700">Serial</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Navigation</h4>
          <div className="space-y-1 text-xs text-gray-600">
            <p>• Mouse wheel: Zoom in/out</p>
            <p>• Click & drag: Pan around</p>
            <p>• Zoom controls: Top right</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegendPanel;