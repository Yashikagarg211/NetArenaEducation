import React, { useState } from 'react';
import InteractiveNode from './components/InteractiveNode';
import NetworkConnection from './components/NetworkConnection';
import PacketVisualization from './components/PacketVisualization';
import NodeInspector from './components/NodeInspector';
import PacketTracer from './components/PacketTracer';
import EducationalPanel from './components/EducationalPanel';
import ZoomControls from './components/ZoomControls';
import useNetworkSimulation from './hooks/useNetworkSimulation';
import { Network } from 'lucide-react';

function App() {
  const {
    nodes,
    connections,
    packets,
    isPlaying,
    speed,
    start,
    pause,
    reset,
    setSpeed,
    handlePacketComplete,
  } = useNetworkSimulation();

  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [tracedPacket, setTracedPacket] = useState(null);
  const [selectedProtocol, setSelectedProtocol] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showLearningPanel, setShowLearningPanel] = useState(false); // NEW STATE

  const getNodeById = (id: string) => nodes.find((node) => node.id === id);

  const getNodeDetails = (nodeId: string) => {
    const node = getNodeById(nodeId);
    if (!node) return null;

    const specs = {
      avr1: {
        processor: 'ATmega328P',
        memory: '32KB Flash, 2KB RAM',
        protocols: ['UART', 'SPI', 'I2C'],
      },
      avr2: {
        processor: 'ATmega2560',
        memory: '256KB Flash, 8KB RAM',
        protocols: ['UART', 'SPI', 'I2C', 'CAN'],
      },
      avr3: {
        processor: 'ATmega32U4',
        memory: '32KB Flash, 2.5KB RAM',
        protocols: ['UART', 'SPI', 'USB'],
      },
      router1: {
        bandwidth: '1 Gbps',
        protocols: ['Ethernet', 'WiFi', 'TCP/IP'],
      },
      router2: {
        bandwidth: '100 Mbps',
        protocols: ['Ethernet', 'WiFi', 'TCP/IP'],
      },
      server1: {
        processor: 'Intel Xeon',
        memory: '32GB RAM',
        storage: '1TB SSD',
        protocols: ['HTTP', 'HTTPS', 'TCP'],
      },
      server2: {
        processor: 'AMD EPYC',
        memory: '64GB RAM',
        storage: '2TB SSD',
        protocols: ['SQL', 'TCP', 'UDP'],
      },
      device1: {
        processor: 'ARM Cortex-A78',
        memory: '8GB RAM',
        protocols: ['HTTP', 'WebSocket', 'TCP'],
      },
      device2: {
        processor: 'Intel i7',
        memory: '16GB RAM',
        protocols: ['HTTP', 'TCP', 'UDP'],
      },
      device3: {
        processor: 'Raspberry Pi 4',
        memory: '4GB RAM',
        protocols: ['HTTP', 'MQTT', 'TCP'],
      },
    };

    return {
      ...node,
      specs: specs[nodeId as keyof typeof specs] || {},
      connections: connections
        .filter((conn) => conn.source === nodeId || conn.destination === nodeId)
        .map((conn) =>
          conn.source === nodeId ? conn.destination : conn.source
        ),
      packetCount: packets.filter(
        (p) => p.source === nodeId || p.destination === nodeId
      ).length,
    };
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(nodeId);
  };

  const handleToggleNodeStatus = (nodeId: string) => {
    console.log('Toggle status for:', nodeId);
  };

  const handleSendTestPacket = (nodeId: string) => {
    console.log('Send test packet from:', nodeId);
  };

  const handlePacketClick = (packet: any) => {
    setTracedPacket({
      ...packet,
      steps: [
        {
          nodeId: packet.source,
          action: 'send',
          timestamp: Date.now(),
          description: 'Packet created and sent',
        },
        {
          nodeId: 'router1',
          action: 'forward',
          timestamp: Date.now() + 500,
          description: 'Routing packet to destination',
        },
        {
          nodeId: packet.destination,
          action: 'receive',
          timestamp: Date.now() + 1000,
          description: 'Packet received and processed',
        },
      ],
      currentStep: 0,
    });
    setSelectedProtocol(packet.type);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev / 1.2, 0.3));
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanX(e.clientX - dragStart.x);
    setPanY(e.clientY - dragStart.y);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom((prev) => Math.max(0.3, Math.min(3, prev * delta)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative">
      {/* Header */}
      <header className="bg-white shadow-sm border-b relative z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Network className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                AVR Network Communication Visualizer
              </h1>
              <p className="text-sm text-gray-600">
                Interactive tool for understanding microcontroller and network
                packet communication
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main visualization area */}
      <div className="relative w-full h-[calc(100vh-120px)] overflow-hidden">
        <div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          {/* Zoom Controls */}
          <ZoomControls
            zoom={zoom}
            onZoomIn={handleZoomIn}
            onZoomOut={handleZoomOut}
            onResetZoom={handleResetZoom}
          />

          {/* Zoomable and pannable container */}
          <div
            className="absolute inset-0 transition-transform duration-200"
            style={{
              transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
              transformOrigin: '0 0',
            }}
          >
            {/* Background grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{ width: '200%', height: '200%' }}
            >
              <svg width="100%" height="100%">
                <defs>
                  <pattern
                    id="grid"
                    width="50"
                    height="50"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 50 0 L 0 0 0 50"
                      fill="none"
                      stroke="#D1D5DB"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            {/* Network connections */}
            <svg
              className="absolute inset-0 pointer-events-none"
              style={{ width: '200%', height: '200%' }}
            >
              {connections.map((conn) => {
                const sourceNode = getNodeById(conn.source);
                const destNode = getNodeById(conn.destination);
                if (!sourceNode || !destNode) return null;

                return (
                  <NetworkConnection
                    key={conn.id}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={destNode.x}
                    y2={destNode.y}
                    isActive={conn.isActive}
                    connectionType={conn.type}
                  />
                );
              })}
            </svg>

            {/* Network nodes */}
            {nodes.map((node) => {
              const nodeDetails = getNodeDetails(node.id);
              return (
                <InteractiveNode
                  key={node.id}
                  id={node.id}
                  type={node.type}
                  x={node.x}
                  y={node.y}
                  label={node.label}
                  isActive={node.isActive}
                  onClick={handleNodeClick}
                  isSelected={selectedNode === node.id}
                  packetCount={nodeDetails?.packetCount || 0}
                  status={node.isActive ? 'busy' : 'online'}
                />
              );
            })}

            {/* Packet visualization */}
            <PacketVisualization
              packets={packets}
              onPacketComplete={handlePacketComplete}
              onPacketClick={handlePacketClick}
            />
          </div>
        </div>

        {/* Control Panel - Fixed at bottom */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-white rounded-xl shadow-xl border p-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={isPlaying ? pause : start}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    isPlaying
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {isPlaying ? 'Pause Simulation' : 'Start Simulation'}
                </button>

                <button
                  onClick={reset}
                  className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-all"
                >
                  Reset
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600">
                  Speed:
                </span>
                <select
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={0.5}>0.5x</option>
                  <option value={1}>1x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2x</option>
                  <option value={3}>3x</option>
                </select>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-600">Packets:</span>
                  <span className="font-medium text-gray-800">
                    {packets.length}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-600">Active:</span>
                  <span className="font-medium text-gray-800">
                    {connections.filter((conn) => conn.isActive).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Node Inspector Modal */}
        <NodeInspector
          node={selectedNode ? getNodeDetails(selectedNode) : null}
          onClose={() => setSelectedNode(null)}
          onToggleStatus={handleToggleNodeStatus}
          onSendTestPacket={handleSendTestPacket}
        />

        {/* Packet Tracer */}
        <PacketTracer
          packet={tracedPacket}
          onClose={() => setTracedPacket(null)}
          onStepChange={(step) => console.log('Step:', step)}
        />

        {/* Animated Educational Panel */}
        <div
          className={`fixed top-0 right-0 h-full w-96 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
            showLearningPanel ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <EducationalPanel selectedProtocol={selectedProtocol} />
        </div>

        {/* Floating Learning Button */}
        <button
          onClick={() => setShowLearningPanel((prev) => !prev)}
          className="fixed bottom-28 right-6 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg z-50"
        >
          {showLearningPanel ? 'Close Learning' : 'Learning'}
        </button>
      </div>
    </div>
  );
}

export default App;
