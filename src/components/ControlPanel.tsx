import React from 'react';
import { Play, Pause, RotateCcw, Settings, Zap, Info } from 'lucide-react';

interface ControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  speed: number;
  packetCount: number;
  activeConnections: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isPlaying,
  onPlayPause,
  onReset,
  onSpeedChange,
  speed,
  packetCount,
  activeConnections
}) => {
  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-xl shadow-xl border p-4 z-20">
      <div className="flex items-center gap-6">
        {/* Control Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPlayPause}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start
              </>
            )}
          </button>

          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-3">
          <Zap className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-600">Speed:</span>
          <select
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
            <option value={3}>3x</option>
          </select>
        </div>

        {/* Statistics */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Settings className="w-4 h-4 text-blue-500" />
            <span className="text-gray-600">Packets:</span>
            <span className="font-medium text-gray-800">{packetCount}</span>
          </div>
          <div className="flex items-center gap-1">
            <Info className="w-4 h-4 text-green-500" />
            <span className="text-gray-600">Active:</span>
            <span className="font-medium text-gray-800">{activeConnections}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;