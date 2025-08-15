import { useState, useEffect, useCallback } from 'react';

export interface NetworkNode {
  id: string;
  type: 'avr' | 'router' | 'server' | 'device';
  x: number;
  y: number;
  label: string;
  isActive: boolean;
}

export interface NetworkConnection {
  id: string;
  source: string;
  destination: string;
  type: 'ethernet' | 'wireless' | 'serial' | 'spi';
  isActive: boolean;
}

export interface Packet {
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
  size: number;
  timestamp: string;
}

const useNetworkSimulation = () => {
  const [nodes, setNodes] = useState<NetworkNode[]>([
    { id: 'avr1', type: 'avr', x: 300, y: 200, label: 'AVR-1', isActive: false },
    { id: 'avr2', type: 'avr', x: 300, y: 400, label: 'AVR-2', isActive: false },
    { id: 'avr3', type: 'avr', x: 300, y: 600, label: 'AVR-3', isActive: false },
    { id: 'router1', type: 'router', x: 600, y: 300, label: 'Router-1', isActive: false },
    { id: 'router2', type: 'router', x: 600, y: 500, label: 'Router-2', isActive: false },
    { id: 'server1', type: 'server', x: 900, y: 200, label: 'Web Server', isActive: false },
    { id: 'server2', type: 'server', x: 900, y: 400, label: 'DB Server', isActive: false },
    { id: 'device1', type: 'device', x: 900, y: 600, label: 'Mobile App', isActive: false },
    { id: 'device2', type: 'device', x: 1200, y: 300, label: 'Dashboard', isActive: false },
    { id: 'device3', type: 'device', x: 1200, y: 500, label: 'Monitor', isActive: false },
  ]);

  const [connections, setConnections] = useState<NetworkConnection[]>([
    { id: 'conn1', source: 'avr1', destination: 'router1', type: 'serial', isActive: false },
    { id: 'conn2', source: 'avr2', destination: 'router1', type: 'spi', isActive: false },
    { id: 'conn3', source: 'avr3', destination: 'router2', type: 'serial', isActive: false },
    { id: 'conn4', source: 'router1', destination: 'router2', type: 'ethernet', isActive: false },
    { id: 'conn5', source: 'router1', destination: 'server1', type: 'ethernet', isActive: false },
    { id: 'conn6', source: 'router2', destination: 'server2', type: 'ethernet', isActive: false },
    { id: 'conn7', source: 'router2', destination: 'device1', type: 'wireless', isActive: false },
    { id: 'conn8', source: 'server1', destination: 'device2', type: 'ethernet', isActive: false },
    { id: 'conn9', source: 'server2', destination: 'device3', type: 'wireless', isActive: false },
  ]);

  const [packets, setPackets] = useState<Packet[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const getNodeById = (id: string) => nodes.find(node => node.id === id);

  const createPacket = useCallback((
    source: string,
    destination: string,
    type: 'TCP' | 'UDP' | 'AVR_UART' | 'AVR_SPI' | 'HTTP',
    data: string
  ): Packet => {
    const sourceNode = getNodeById(source);
    const destNode = getNodeById(destination);
    
    if (!sourceNode || !destNode) {
      throw new Error('Source or destination node not found');
    }

    const colors = {
      TCP: '#3B82F6',
      UDP: '#3B82F6', 
      AVR_UART: '#EF4444',
      AVR_SPI: '#10B981',
      HTTP: '#8B5CF6'
    };

    const path = [
      { x: sourceNode.x, y: sourceNode.y },
      { x: destNode.x, y: destNode.y }
    ];

    return {
      id: Math.random().toString(36).substr(2, 9),
      type,
      source,
      destination,
      data,
      color: colors[type],
      x: sourceNode.x,
      y: sourceNode.y,
      progress: 0,
      path,
      size: Math.floor(Math.random() * 1000) + 64,
      timestamp: new Date().toLocaleTimeString()
    };
  }, [nodes]);

  const generateRandomPacket = useCallback(() => {
    const scenarios = [
      { source: 'avr1', dest: 'router1', type: 'AVR_UART' as const, data: 'Temperature: 25.6°C' },
      { source: 'avr2', dest: 'router1', type: 'AVR_SPI' as const, data: 'Humidity: 65%' },
      { source: 'avr3', dest: 'router2', type: 'AVR_UART' as const, data: 'Motion detected' },
      { source: 'device1', dest: 'server1', type: 'HTTP' as const, data: 'GET /api/sensors HTTP/1.1' },
      { source: 'device2', dest: 'server2', type: 'HTTP' as const, data: 'POST /api/data HTTP/1.1' },
      { source: 'router1', dest: 'server1', type: 'TCP' as const, data: 'Sensor data relay' },
      { source: 'router2', dest: 'server2', type: 'TCP' as const, data: 'Control commands' },
      { source: 'server1', dest: 'device2', type: 'UDP' as const, data: 'Real-time updates' },
      { source: 'server2', dest: 'device3', type: 'UDP' as const, data: 'Status monitoring' },
    ];

    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    return createPacket(scenario.source, scenario.dest, scenario.type, scenario.data);
  }, [createPacket]);

  const handlePacketComplete = useCallback((packetId: string) => {
    setPackets(prev => prev.filter(p => p.id !== packetId));
  }, []);

  const activateNode = useCallback((nodeId: string) => {
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, isActive: true } : node
    ));
    
    setTimeout(() => {
      setNodes(prev => prev.map(node => 
        node.id === nodeId ? { ...node, isActive: false } : node
      ));
    }, 1000);
  }, []);

  const activateConnection = useCallback((sourceId: string, destId: string) => {
    setConnections(prev => prev.map(conn => 
      (conn.source === sourceId && conn.destination === destId) ||
      (conn.source === destId && conn.destination === sourceId)
        ? { ...conn, isActive: true } 
        : conn
    ));
    
    setTimeout(() => {
      setConnections(prev => prev.map(conn => 
        (conn.source === sourceId && conn.destination === destId) ||
        (conn.source === destId && conn.destination === sourceId)
          ? { ...conn, isActive: false } 
          : conn
      ));
    }, 2000);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const packet = generateRandomPacket();
      setPackets(prev => [...prev, packet]);
      
      activateNode(packet.source);
      activateNode(packet.destination);
      activateConnection(packet.source, packet.destination);
    }, Math.max(1000 / speed, 500));

    return () => clearInterval(interval);
  }, [isPlaying, speed, generateRandomPacket, activateNode, activateConnection]);

  const start = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);
  const reset = () => {
    setIsPlaying(false);
    setPackets([]);
    setNodes(prev => prev.map(node => ({ ...node, isActive: false })));
    setConnections(prev => prev.map(conn => ({ ...conn, isActive: false })));
  };

  return {
    nodes,
    connections,
    packets,
    isPlaying,
    speed,
    start,
    pause,
    reset,
    setSpeed,
    handlePacketComplete
  };
};

export default useNetworkSimulation;