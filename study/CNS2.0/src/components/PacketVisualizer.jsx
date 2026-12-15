import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';

export default function PacketVisualizer({ type }) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const getStepsCount = () => {
    switch (type) {
      case 'packet-flow': return 4;
      case 'tcp-handshake': return 3;
      case 'dns-lookup': return 7;
      case 'tls-handshake': return 4;
      case 'cdn-lb-flow': return 3;
      case 'websocket-upgrade': return 3;
      default: return 3;
    }
  };

  const stepsCount = getStepsCount();

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setStep((prev) => {
          if (prev >= stepsCount - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, stepsCount]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleReset = () => {
    setStep(0);
    setIsPlaying(false);
  };
  const handleNext = () => {
    setStep((prev) => (prev < stepsCount - 1 ? prev + 1 : 0));
  };

  // Render animation contents based on type
  const renderVisual = () => {
    switch (type) {
      case 'packet-flow':
        return renderPacketFlow();
      case 'tcp-handshake':
        return renderTcpHandshake();
      case 'dns-lookup':
        return renderDnsLookup();
      case 'tls-handshake':
        return renderTlsHandshake();
      case 'cdn-lb-flow':
        return renderCdnLbFlow();
      case 'websocket-upgrade':
        return renderWebsocketUpgrade();
      default:
        return <div style={{ color: 'var(--text-muted)' }}>Animation Loading...</div>;
    }
  };

  // 1. Packet Flow Animation
  const renderPacketFlow = () => {
    const positions = [
      { x: 60, label: 'Client', ip: '192.168.1.10', mac: 'AA:BB:CC:11' },
      { x: 190, label: 'Gateway Router', ip: '192.168.1.1 / 8.8.8.8', mac: 'DD:EE:FF:22' },
      { x: 320, label: 'ISP Hop Router', ip: '12.4.5.6', mac: '11:22:33:44' },
      { x: 450, label: 'Target Server', ip: '104.20.12.5', mac: '55:66:77:88' }
    ];

    let packetX = positions[0].x;
    let desc = 'Segment created. Client wraps payload in TCP/IP header.';
    let srcMac = positions[0].mac;
    let dstMac = positions[1].mac;

    if (step === 1) {
      packetX = (positions[0].x + positions[1].x) / 2;
      desc = 'Packet crossing local link. Src MAC: Client, Dst MAC: Gateway Router. Src/Dst IP remains constant.';
    } else if (step === 2) {
      packetX = positions[1].x;
      desc = 'Gateway Router decapsulates frame, checks IP routing table, changes Src MAC to its WAN interface and Dst MAC to ISP hop.';
      srcMac = positions[1].mac;
      dstMac = positions[2].mac;
    } else if (step === 3) {
      packetX = positions[3].x;
      desc = 'Packet successfully delivered. Server decapsulates Frame and Packet headers, delivering raw payload to Application layer (Port 80).';
      srcMac = positions[2].mac;
      dstMac = positions[3].mac;
    }

    return (
      <svg viewBox="0 0 520 200" style={{ width: '100%', height: '100%' }}>
        {/* Connection paths */}
        <line x1="60" y1="90" x2="450" y2="90" stroke="#cbd5e1" strokeWidth="4" />
        <line x1="60" y1="90" x2="packetX" y2="90" stroke="var(--color-cyan)" strokeWidth="4" strokeDasharray="6 4" />

        {/* Nodes */}
        {positions.map((pos, i) => (
          <g key={i}>
            <circle cx={pos.x} cy={90} r="20" fill={pos.x === packetX || (step === 1 && i === 0) || (step === 3 && i === 3) ? 'rgba(6, 182, 212, 0.15)' : '#ffffff'} stroke={pos.x === packetX ? 'var(--color-cyan)' : '#cbd5e1'} strokeWidth="2" />
            <text x={pos.x} y={130} fill="#1e293b" fontSize="9" textAnchor="middle" fontFamily="var(--font-heading)" fontWeight="600">{pos.label}</text>
            <text x={pos.x} y={145} fill="var(--text-secondary)" fontSize="7" textAnchor="middle" fontFamily="var(--font-mono)">IP: {pos.ip}</text>
            <text x={pos.x} y={158} fill="var(--text-muted)" fontSize="7" textAnchor="middle" fontFamily="var(--font-mono)">MAC: {pos.mac}</text>
          </g>
        ))}

        {/* Animated Packet */}
        <g transform={`translate(${packetX - 12}, 78)`} className={isPlaying ? 'pulse-packet' : ''}>
          <rect width="24" height="24" rx="6" fill="var(--color-purple)" stroke="white" strokeWidth="1" />
          <text x="12" y="15" fill="white" fontSize="8" fontWeight="bold" textAnchor="middle">✉</text>
        </g>

        {/* Packet Header Info Overlay */}
        <rect x="100" y="15" width="320" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1" />
        <text x="260" y="28" fill="var(--color-cyan)" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">
          [Frame headers] Src MAC: {srcMac} | Dst MAC: {dstMac}
        </text>
        <text x="260" y="42" fill="#1e293b" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">
          [Packet headers] Src IP: {positions[0].ip} | Dst IP: {positions[3].ip}
        </text>

        {/* Console logger */}
        <text x="260" y="185" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>
      </svg>
    );
  };

  // 2. TCP Handshake Animation
  const renderTcpHandshake = () => {
    let clientState = 'CLOSED';
    let serverState = 'LISTEN';
    let line1Glow = '#cbd5e1';
    let line2Glow = '#cbd5e1';
    let line3Glow = '#cbd5e1';
    let desc = 'Client initiates connection.';

    if (step === 0) {
      clientState = 'SYN-SENT';
      line1Glow = 'var(--color-cyan)';
      desc = 'Step 1: Client sends [SYN, Seq=100] packet. Syncing sequence numbers.';
    } else if (step === 1) {
      clientState = 'SYN-SENT';
      serverState = 'SYN-RECEIVED';
      line2Glow = 'var(--color-purple)';
      desc = 'Step 2: Server responds with [SYN-ACK, Seq=500, Ack=101]. Acknowledging Client Seq + 1.';
    } else if (step === 2) {
      clientState = 'ESTABLISHED';
      serverState = 'ESTABLISHED';
      line3Glow = 'var(--color-green)';
      desc = 'Step 3: Client sends final [ACK, Seq=101, Ack=501]. Connection is now fully established (Full Duplex).';
    }

    return (
      <svg viewBox="0 0 520 220" style={{ width: '100%', height: '100%' }}>
        {/* Nodes */}
        <rect x="30" y="30" width="80" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="70" y="52" fill="#1e293b" fontSize="10" textAnchor="middle" fontWeight="bold">Client</text>
        <text x="70" y="68" fill="var(--color-cyan)" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">{clientState}</text>

        <rect x="410" y="30" width="80" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1" />
        <text x="450" y="52" fill="#1e293b" fontSize="10" textAnchor="middle" fontWeight="bold">Server</text>
        <text x="450" y="68" fill="var(--color-purple)" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">{serverState}</text>

        {/* Channels */}
        <line x1="70" y1="90" x2="70" y2="190" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="450" y1="90" x2="450" y2="190" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />

        {/* Messages */}
        <g>
          <line x1="70" y1="100" x2="450" y2="130" stroke={line1Glow} strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="260" y="112" fill={step === 0 ? 'var(--color-cyan)' : 'var(--text-secondary)'} fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">1. [SYN] Seq=100</text>
        </g>

        <g>
          <line x1="450" y1="130" x2="70" y2="160" stroke={line2Glow} strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="260" y="142" fill={step === 1 ? 'var(--color-purple)' : 'var(--text-secondary)'} fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">2. [SYN-ACK] Seq=500, Ack=101</text>
        </g>

        <g>
          <line x1="70" y1="160" x2="450" y2="185" stroke={line3Glow} strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="260" y="172" fill={step === 2 ? 'var(--color-green)' : 'var(--text-secondary)'} fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">3. [ACK] Seq=101, Ack=501</text>
        </g>

        <text x="260" y="210" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>

        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
          </marker>
        </defs>
      </svg>
    );
  };

  // 3. DNS Lookup Animation
  const renderDnsLookup = () => {
    const nodes = [
      { x: 50, y: 150, label: 'Browser' },
      { x: 170, y: 150, label: 'Recursive Resolver' },
      { x: 300, y: 40, label: 'Root Server' },
      { x: 380, y: 90, label: 'TLD Server (.com)' },
      { x: 450, y: 140, label: 'Auth Server' }
    ];

    let path = [];
    let desc = '';

    if (step === 0) {
      path = [0, 1];
      desc = 'Step 1: Browser asks Resolver: "What is IP of google.com?" (Recursive query)';
    } else if (step === 1) {
      path = [1, 2];
      desc = 'Step 2: Resolver queries Root ("."): "Do you know google.com?"';
    } else if (step === 2) {
      path = [2, 1];
      desc = 'Step 3: Root says: "I do not know, but here is the IP for .com TLD server."';
    } else if (step === 3) {
      path = [1, 3];
      desc = 'Step 4: Resolver queries .com TLD: "Do you know google.com?"';
    } else if (step === 4) {
      path = [3, 1];
      desc = 'Step 5: TLD says: "Go ask the Authoritative DNS server at this IP."';
    } else if (step === 5) {
      path = [1, 4];
      desc = 'Step 6: Resolver queries Authoritative Server: "Give me google.com A Record."';
    } else if (step === 6) {
      path = [4, 1, 0];
      desc = 'Step 7: Auth replies A Record: "142.250.190.46". Resolver caches and returns to Browser.';
    }

    return (
      <svg viewBox="0 0 520 200" style={{ width: '100%', height: '100%' }}>
        {/* Node connections */}
        {nodes.slice(1).map((node, i) => (
          <line key={i} x1={nodes[1].x} y1={nodes[1].y} x2={node.x} y2={node.y} stroke="#cbd5e1" strokeWidth="2" />
        ))}
        <line x1={nodes[0].x} y1={nodes[0].y} x2={nodes[1].x} y2={nodes[1].y} stroke="#cbd5e1" strokeWidth="2" />

        {/* Active Query paths */}
        {path.length > 1 && (
          <path 
            d={`M ${nodes[path[0]].x} ${nodes[path[0]].y} ${path.slice(1).map(idx => `L ${nodes[idx].x} ${nodes[idx].y}`).join(' ')}`}
            fill="none" 
            stroke="var(--color-cyan)" 
            strokeWidth="3" 
            strokeDasharray="5 3"
          />
        )}

        {/* Draw Nodes */}
        {nodes.map((node, i) => {
          const isActive = path.includes(i);
          return (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r="18" fill={isActive ? 'rgba(6, 182, 212, 0.15)' : '#ffffff'} stroke={isActive ? 'var(--color-cyan)' : '#cbd5e1'} strokeWidth="2" />
              <text x={node.x} y={node.y - 24} fill="#1e293b" fontSize="8" textAnchor="middle" fontWeight="bold" fontFamily="var(--font-heading)">{node.label}</text>
            </g>
          );
        })}

        <text x="260" y="192" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>
      </svg>
    );
  };

  // 4. TLS Handshake Animation
  const renderTlsHandshake = () => {
    let clientMsg = '';
    let serverMsg = '';
    let desc = '';
    let cryptState = 'Plaintext (unencrypted TCP connection)';

    if (step === 0) {
      clientMsg = 'Client Hello + Key Share';
      desc = 'Step 1: Client sends supported cipher suites and public key share parameters (Diffie-Hellman guess).';
    } else if (step === 1) {
      serverMsg = 'Server Hello + Cert + Key Share';
      desc = 'Step 2: Server sends chosen ciphers, its key share, and a signed digital certificate proving server identity.';
    } else if (step === 2) {
      desc = 'Step 3: Client verifies the certificate against local Root CAs. Both sides compute the Shared Symmetric Session Key locally (Diffie-Hellman).';
      cryptState = 'Cryptographic keys calculated on both sides!';
    } else if (step === 3) {
      clientMsg = 'Finished (Encrypted)';
      serverMsg = 'Finished (Encrypted)';
      desc = 'Step 4: Verification messages exchanged. All subsequent packets are encrypted using the symmetric Session Key.';
      cryptState = 'Secure HTTPS Connection Active (AES-GCM)';
    }

    return (
      <svg viewBox="0 0 520 220" style={{ width: '100%', height: '100%' }}>
        {/* Nodes */}
        <circle cx="80" cy="80" r="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <text x="80" y="83" fill="#1e293b" fontSize="9" textAnchor="middle" fontWeight="bold">Browser</text>

        <circle cx="440" cy="80" r="22" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <text x="440" y="83" fill="#1e293b" fontSize="9" textAnchor="middle" fontWeight="bold">Server</text>

        {/* Lines */}
        <line x1="80" y1="110" x2="80" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="440" y1="110" x2="440" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

        {clientMsg && (
          <g>
            <line x1="80" y1="120" x2="440" y2="140" stroke="var(--color-cyan)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="260" y="125" fill="var(--color-cyan)" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">{clientMsg}</text>
          </g>
        )}

        {serverMsg && (
          <g>
            <line x1="440" y1="140" x2="80" y2="160" stroke="var(--color-purple)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="260" y="152" fill="var(--color-purple)" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="600">{serverMsg}</text>
          </g>
        )}

        {/* Encryption State Box */}
        <rect x="120" y="10" width="280" height="30" rx="8" fill="rgba(5, 150, 105, 0.05)" stroke="rgba(5, 150, 105, 0.2)" />
        <text x="260" y="28" fill="var(--color-green)" fontSize="8" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="700">
          Shield: {cryptState}
        </text>

        <text x="260" y="200" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>
      </svg>
    );
  };

  // 5. CDN vs Load Balancer Flow
  const renderCdnLbFlow = () => {
    let desc = '';

    if (step === 0) {
      desc = 'Static Assets: Client requests image/css. Request is routed to the closest CDN Edge Server (Cache HIT). CDN returns asset instantly (10ms).';
    } else if (step === 1) {
      desc = 'Dynamic Request: Client submits checkout. Request passes through CDN (un-cacheable) and hits the Load Balancer.';
    } else if (step === 2) {
      desc = 'LB routes dynamic request to Backend Server A based on Round Robin algorithm, keeping load balanced.';
    }

    return (
      <svg viewBox="0 0 520 200" style={{ width: '100%', height: '100%' }}>
        {/* Nodes */}
        <circle cx="50" cy="100" r="18" fill="#ffffff" stroke="#cbd5e1" />
        <text x="50" y="130" fill="#1e293b" fontSize="8" textAnchor="middle" fontWeight="bold">Client</text>

        <rect x="200" y="20" width="100" height="35" rx="8" fill="#e0f2fe" stroke="var(--color-cyan)" />
        <text x="250" y="42" fill="var(--color-cyan)" fontSize="8" textAnchor="middle" fontWeight="bold">CDN Edge Cache</text>

        <rect x="200" y="110" width="100" height="35" rx="8" fill="#f3e8ff" stroke="var(--color-purple)" />
        <text x="250" y="132" fill="var(--color-purple)" fontSize="8" textAnchor="middle" fontWeight="bold">Load Balancer</text>

        <rect x="380" y="80" width="100" height="30" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text x="430" y="98" fill="#1e293b" fontSize="8" textAnchor="middle" fontWeight="bold">Server A</text>

        <rect x="380" y="130" width="100" height="30" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text x="430" y="148" fill="#1e293b" fontSize="8" textAnchor="middle" fontWeight="bold">Server B</text>

        {/* Path drawings */}
        {step === 0 && (
          <line x1="68" y1="90" x2="200" y2="40" stroke="var(--color-cyan)" strokeWidth="3" markerEnd="url(#arrow)" />
        )}
        {step === 1 && (
          <line x1="68" y1="102" x2="200" y2="125" stroke="var(--color-purple)" strokeWidth="3" markerEnd="url(#arrow)" />
        )}
        {step === 2 && (
          <>
            <line x1="68" y1="102" x2="200" y2="125" stroke="var(--color-purple)" strokeWidth="3" />
            <line x1="300" y1="120" x2="380" y2="95" stroke="var(--color-green)" strokeWidth="3" markerEnd="url(#arrow)" />
          </>
        )}

        <text x="260" y="185" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>
      </svg>
    );
  };

  // 6. WebSocket Upgrade Animation
  const renderWebsocketUpgrade = () => {
    let desc = '';
    let protocol = 'HTTP/1.1 (Standard half-duplex)';
    let channelState = '#cbd5e1';

    if (step === 0) {
      desc = 'Step 1: Client issues HTTP GET requesting Upgrade: websocket.';
    } else if (step === 1) {
      desc = 'Step 2: Server responds with HTTP/1.1 101 Switching Protocols. Agrees to switch.';
      protocol = 'Handshake Upgrade success (101)';
    } else if (step === 2) {
      desc = 'Step 3: Web socket tunnel active. Both sides send bidirectional data frames without HTTP headers.';
      protocol = 'Full-Duplex Socket open! (ws/wss)';
      channelState = 'var(--color-green)';
    }

    return (
      <svg viewBox="0 0 520 200" style={{ width: '100%', height: '100%' }}>
        <circle cx="80" cy="100" r="20" fill="#ffffff" stroke="#cbd5e1" />
        <text x="80" y="135" fill="#1e293b" fontSize="9" textAnchor="middle" fontWeight="bold">Client</text>

        <circle cx="440" cy="100" r="20" fill="#ffffff" stroke="#cbd5e1" />
        <text x="440" y="135" fill="#1e293b" fontSize="9" textAnchor="middle" fontWeight="bold">Server</text>

        {/* State tunnel */}
        <rect x="130" y="80" width="260" height="40" rx="10" fill="none" stroke={channelState} strokeWidth="3" strokeDasharray={step === 2 ? 'none' : '5 5'} />
        <text x="260" y="104" fill={step === 2 ? 'var(--color-green)' : 'var(--text-secondary)'} fontSize="9" textAnchor="middle" fontWeight="bold">
          {step === 2 ? '⚡ Websocket Persistent Connection ⚡' : 'Plaintext TCP Channel'}
        </text>

        {step === 0 && (
          <path d="M 100 90 L 420 90" stroke="var(--color-cyan)" strokeWidth="3" markerEnd="url(#arrow)" />
        )}
        {step === 1 && (
          <path d="M 420 110 L 100 110" stroke="var(--color-purple)" strokeWidth="3" markerEnd="url(#arrow)" />
        )}

        <text x="260" y="30" fill="var(--color-cyan)" fontSize="9" textAnchor="middle" fontFamily="var(--font-mono)" fontWeight="700">
          State: {protocol}
        </text>

        <text x="260" y="175" fill="var(--text-secondary)" fontSize="8" textAnchor="middle" fontStyle="italic">{desc}</text>
      </svg>
    );
  };

  return (
    <div className="glass-panel" style={{
      padding: '1.25rem',
      borderRadius: '20px',
      backgroundColor: 'rgba(255,255,255,0.7)',
      marginTop: '1.5rem',
      boxShadow: 'none',
      border: '1px solid var(--border-color)',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1rem',
      }}>
        <span style={{
          fontSize: '0.75rem',
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          color: 'var(--color-blue)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          Interactive Flow Visualization
        </span>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
        }}>
          <button 
            onClick={handlePlayPause}
            className="btn-secondary"
            style={{ padding: '0.4rem 0.75rem', borderRadius: '8px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button 
            onClick={handleNext}
            className="btn-secondary"
            style={{ padding: '0.4rem 0.75rem', borderRadius: '8px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
          >
            <ChevronRight size={12} />
            Step Next
          </button>
          <button 
            onClick={handleReset}
            className="btn-secondary"
            style={{ padding: '0.4rem', borderRadius: '8px' }}
            title="Reset Animation"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div style={{
        height: '220px',
        backgroundColor: '#f1f5f9',
        borderRadius: '14px',
        border: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {renderVisual()}
      </div>
    </div>
  );
}
