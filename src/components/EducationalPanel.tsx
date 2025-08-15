import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Lightbulb, Code, Zap } from 'lucide-react';

interface EducationalPanelProps {
  selectedProtocol: string | null;
}

const EducationalPanel: React.FC<EducationalPanelProps> = ({ selectedProtocol }) => {
  const [expandedSections, setExpandedSections] = useState<string[]>(['basics']);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const protocolInfo = {
    'AVR_UART': {
      title: 'UART (Universal Asynchronous Receiver-Transmitter)',
      description: 'Serial communication protocol used by AVR microcontrollers',
      details: [
        'Asynchronous communication - no shared clock signal',
        'Start bit (0) and stop bit (1) frame each data byte',
        'Common baud rates: 9600, 19200, 38400, 115200 bps',
        'Used for sensor data transmission and debugging'
      ],
      code: `// AVR UART Setup
UBRR0H = (BAUDRATE>>8);
UBRR0L = BAUDRATE;
UCSR0B = (1<<TXEN0)|(1<<RXEN0);
UCSR0C = (1<<UCSZ01)|(1<<UCSZ00);`
    },
    'AVR_SPI': {
      title: 'SPI (Serial Peripheral Interface)',
      description: 'Synchronous serial communication protocol',
      details: [
        'Master-slave architecture with shared clock (SCK)',
        'Full-duplex communication (simultaneous send/receive)',
        'Four signals: MOSI, MISO, SCK, SS',
        'Higher speed than UART, used for sensors and displays'
      ],
      code: `// AVR SPI Master Setup
DDRB |= (1<<PB3)|(1<<PB5)|(1<<PB2);
SPCR = (1<<SPE)|(1<<MSTR)|(1<<SPR0);`
    },
    'TCP': {
      title: 'TCP (Transmission Control Protocol)',
      description: 'Reliable, connection-oriented network protocol',
      details: [
        'Guarantees packet delivery and order',
        'Three-way handshake for connection establishment',
        'Flow control and congestion control',
        'Used for web browsing, email, file transfer'
      ],
      code: `// TCP Connection Example
socket(AF_INET, SOCK_STREAM, 0);
connect(sockfd, &server_addr, sizeof(server_addr));`
    },
    'UDP': {
      title: 'UDP (User Datagram Protocol)',
      description: 'Fast, connectionless network protocol',
      details: [
        'No guarantee of delivery or order',
        'Lower overhead than TCP',
        'Used for real-time applications',
        'DNS queries, video streaming, gaming'
      ],
      code: `// UDP Socket Example
socket(AF_INET, SOCK_DGRAM, 0);
sendto(sockfd, data, len, 0, &addr, sizeof(addr));`
    },
    'HTTP': {
      title: 'HTTP (Hypertext Transfer Protocol)',
      description: 'Application layer protocol for web communication',
      details: [
        'Request-response model',
        'Stateless protocol',
        'Methods: GET, POST, PUT, DELETE',
        'Status codes indicate response type'
      ],
      code: `// HTTP Request Example
GET /api/sensors HTTP/1.1
Host: example.com
Content-Type: application/json`
    }
  };

  const currentProtocol = selectedProtocol ? protocolInfo[selectedProtocol as keyof typeof protocolInfo] : null;

  return (
    <div className="fixed right-4 top-20 bg-white rounded-xl shadow-xl border p-4 w-80 max-h-[calc(100vh-200px)] overflow-y-auto z-30">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="w-5 h-5 text-blue-500" />
        <h3 className="text-lg font-semibold text-gray-800">Learning Center</h3>
      </div>

      {currentProtocol && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
          <h4 className="font-semibold text-blue-800 mb-2">{currentProtocol.title}</h4>
          <p className="text-sm text-blue-700 mb-3">{currentProtocol.description}</p>
          
          <div className="space-y-2">
            {currentProtocol.details.map((detail, index) => (
              <div key={index} className="flex items-start gap-2">
                <Lightbulb className="w-3 h-3 text-blue-500 mt-1 flex-shrink-0" />
                <span className="text-xs text-blue-700">{detail}</span>
              </div>
            ))}
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1 mb-2">
              <Code className="w-3 h-3 text-blue-600" />
              <span className="text-xs font-medium text-blue-800">Code Example:</span>
            </div>
            <pre className="text-xs bg-gray-800 text-green-400 p-2 rounded overflow-x-auto">
              {currentProtocol.code}
            </pre>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {/* Communication Basics */}
        <div>
          <button
            onClick={() => toggleSection('basics')}
            className="flex items-center gap-2 w-full text-left p-2 hover:bg-gray-50 rounded-lg"
          >
            {expandedSections.includes('basics') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
            <span className="font-medium text-gray-800">Communication Basics</span>
          </button>
          
          {expandedSections.includes('basics') && (
            <div className="ml-6 mt-2 space-y-2 text-sm text-gray-600">
              <p>• <strong>Serial vs Parallel:</strong> Serial sends data one bit at a time, parallel sends multiple bits simultaneously</p>
              <p>• <strong>Synchronous vs Asynchronous:</strong> Sync uses shared clock, async uses start/stop bits</p>
              <p>• <strong>Baud Rate:</strong> Speed of data transmission in bits per second</p>
            </div>
          )}
        </div>

        {/* AVR Communication */}
        <div>
          <button
            onClick={() => toggleSection('avr')}
            className="flex items-center gap-2 w-full text-left p-2 hover:bg-gray-50 rounded-lg"
          >
            {expandedSections.includes('avr') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
            <Zap className="w-4 h-4 text-red-500" />
            <span className="font-medium text-gray-800">AVR Protocols</span>
          </button>
          
          {expandedSections.includes('avr') && (
            <div className="ml-6 mt-2 space-y-2 text-sm text-gray-600">
              <p>• <strong>UART:</strong> Simple, reliable, good for debugging</p>
              <p>• <strong>SPI:</strong> Fast, full-duplex, master-slave</p>
              <p>• <strong>I2C:</strong> Multi-master, address-based</p>
              <p>• <strong>CAN:</strong> Automotive, error detection</p>
            </div>
          )}
        </div>

        {/* Network Protocols */}
        <div>
          <button
            onClick={() => toggleSection('network')}
            className="flex items-center gap-2 w-full text-left p-2 hover:bg-gray-50 rounded-lg"
          >
            {expandedSections.includes('network') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
            <span className="font-medium text-gray-800">Network Stack</span>
          </button>
          
          {expandedSections.includes('network') && (
            <div className="ml-6 mt-2 space-y-2 text-sm text-gray-600">
              <p>• <strong>Physical:</strong> Electrical signals, cables</p>
              <p>• <strong>Data Link:</strong> Ethernet frames, MAC addresses</p>
              <p>• <strong>Network:</strong> IP routing, addressing</p>
              <p>• <strong>Transport:</strong> TCP/UDP, ports</p>
              <p>• <strong>Application:</strong> HTTP, FTP, SMTP</p>
            </div>
          )}
        </div>

        {/* Best Practices */}
        <div>
          <button
            onClick={() => toggleSection('practices')}
            className="flex items-center gap-2 w-full text-left p-2 hover:bg-gray-50 rounded-lg"
          >
            {expandedSections.includes('practices') ? 
              <ChevronDown className="w-4 h-4" /> : 
              <ChevronRight className="w-4 h-4" />
            }
            <span className="font-medium text-gray-800">Best Practices</span>
          </button>
          
          {expandedSections.includes('practices') && (
            <div className="ml-6 mt-2 space-y-2 text-sm text-gray-600">
              <p>• Always check for communication errors</p>
              <p>• Use appropriate baud rates for your application</p>
              <p>• Implement timeouts for network operations</p>
              <p>• Consider power consumption in wireless designs</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EducationalPanel;