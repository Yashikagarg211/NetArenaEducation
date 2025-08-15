import React from 'react';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ZoomControlsProps {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom
}) => {
  return (
    <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border p-2 flex flex-col gap-2 z-20">
      <button
        onClick={onZoomIn}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5 text-gray-700" />
      </button>
      
      <div className="text-xs text-center text-gray-600 px-1">
        {Math.round(zoom * 100)}%
      </div>
      
      <button
        onClick={onZoomOut}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5 text-gray-700" />
      </button>
      
      <div className="border-t pt-2">
        <button
          onClick={onResetZoom}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center"
          title="Reset Zoom"
        >
          <RotateCcw className="w-4 h-4 text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default ZoomControls;