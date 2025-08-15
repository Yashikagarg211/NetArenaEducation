import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Eye } from 'lucide-react';

interface PacketStep {
  nodeId: string;
  action: 'send' | 'receive' | 'process' | 'forward';
  timestamp: number;
  description: string;
}

interface TracedPacket {
  id: string;
  type: string;
  source: string;
  destination: string;
  data: string;
  steps: PacketStep[];
  currentStep: number;
}

interface PacketTracerProps {
  packet: TracedPacket | null;
  onClose: () => void;
  onStepChange: (step: number) => void;
}

const PacketTracer: React.FC<PacketTracerProps> = ({ packet, onClose, onStepChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!packet || !isPlaying) return;

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        const nextStep = prev + 1;
        if (nextStep >= packet.steps.length) {
          setIsPlaying(false);
          return prev;
        }
        onStepChange(nextStep);
        return nextStep;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, packet, onStepChange]);

  if (!packet) return null;

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
    onStepChange(step);
  };

  const currentStepData = packet.steps[currentStep];

  return (
    <div className="fixed bottom-4 left-4 bg-white rounded-xl shadow-2xl border p-6 w-96 z-40">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-800">Packet Tracer</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          ×
        </button>
      </div>

      <div className="space-y-4">
        {/* Packet Info */}
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm font-medium text-gray-800">{packet.type} Packet</div>
          <div className="text-xs text-gray-600">{packet.source} → {packet.destination}</div>
          <div className="text-xs text-gray-600 mt-1">{packet.data}</div>
        </div>

        {/* Current Step */}
        <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
          <div className="text-sm font-medium text-blue-800">
            Step {currentStep + 1} of {packet.steps.length}
          </div>
          <div className="text-sm text-blue-700 mt-1">
            {currentStepData?.description}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleStepChange(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="p-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 rounded-lg"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2 rounded-lg ${
                isPlaying ? 'bg-red-100 hover:bg-red-200' : 'bg-green-100 hover:bg-green-200'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            
            <button
              onClick={() => handleStepChange(Math.min(packet.steps.length - 1, currentStep + 1))}
              disabled={currentStep === packet.steps.length - 1}
              className="p-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 rounded-lg"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="text-xs text-gray-500">
            {Math.round(((currentStep + 1) / packet.steps.length) * 100)}% Complete
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / packet.steps.length) * 100}%` }}
          />
        </div>

        {/* Step List */}
        <div className="max-h-32 overflow-y-auto">
          <div className="space-y-1">
            {packet.steps.map((step, index) => (
              <div
                key={index}
                className={`text-xs p-2 rounded cursor-pointer transition-colors ${
                  index === currentStep
                    ? 'bg-blue-100 text-blue-800'
                    : index < currentStep
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
                onClick={() => handleStepChange(index)}
              >
                <div className="font-medium">{step.nodeId}</div>
                <div>{step.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacketTracer;