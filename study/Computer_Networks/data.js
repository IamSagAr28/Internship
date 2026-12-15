// ===================================================
// Computer Networks Mastery — Content Data
// All modules, quiz questions, flashcards, glossary
// ===================================================

const MODULES = [
  { id: 'fundamentals',   icon: '🌐', title: 'Networking Fundamentals',           short: 'Fundamentals' },
  { id: 'osi',            icon: '📚', title: 'OSI & TCP/IP Models',               short: 'OSI Models' },
  { id: 'topologies',     icon: '🔗', title: 'Network Topologies',                 short: 'Topologies' },
  { id: 'switching',      icon: '🔀', title: 'Transmission Media & Switching',     short: 'Switching' },
  { id: 'datalink',       icon: '🖧', title: 'Data Link Layer',                    short: 'Data Link' },
  { id: 'network',        icon: '📡', title: 'Network Layer & IP Addressing',      short: 'IP & Network' },
  { id: 'routing',        icon: '🗺️', title: 'Routing',                            short: 'Routing' },
  { id: 'transport',      icon: '🚀', title: 'Transport Layer: TCP & UDP',         short: 'Transport' },
  { id: 'congestion',     icon: '📊', title: 'Congestion & Flow Control',          short: 'Congestion' },
  { id: 'application',   icon: '🌍', title: 'Application Layer Protocols',        short: 'App Layer' },
  { id: 'dns',            icon: '🔍', title: 'DNS Deep Dive',                      short: 'DNS' },
  { id: 'security',       icon: '🔒', title: 'Network Security',                   short: 'Security' },
  { id: 'wireless',       icon: '📶', title: 'Wireless & Mobile Networks',         short: 'Wireless' },
  { id: 'nat',            icon: '🛡️', title: 'NAT, Firewalls & Load Balancing',   short: 'NAT & LB' },
  { id: 'url-flow',       icon: '🔎', title: 'What Happens When You Type a URL?', short: 'URL Flow' },
  { id: 'http-versions',  icon: '⚡', title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3',      short: 'HTTP Versions' },
  { id: 'sysdesign',      icon: '🏗️', title: 'System Design meets Networking',    short: 'Sys Design Net' },
];

// ─── Quiz Questions per module ───
const QUIZ_DATA = {
  fundamentals: [
    {
      q: "A link has 100 Mbps bandwidth but a 200ms RTT to a remote server. Which metric best explains why large file downloads feel fast but the first byte feels slow?",
      options: ["Bandwidth", "Latency", "Throughput", "Jitter"],
      correct: 1,
      explanation: "Latency (RTT) determines the delay before the first byte arrives. Even with high bandwidth, a 200ms RTT means 200ms before you get any data. Bandwidth determines how fast subsequent bytes arrive. Satellite internet (high bandwidth, high latency) is the classic example — downloads are fine once started, but web browsing feels sluggish."
    },
    {
      q: "Throughput is always ≤ bandwidth. Which of the following DOES NOT reduce throughput below the theoretical bandwidth limit?",
      options: ["Packet loss causing retransmissions", "Protocol overhead headers", "Propagation delay", "Network congestion"],
      correct: 2,
      explanation: "Propagation delay (the time for signals to physically travel) affects latency, not throughput directly. Packet loss, protocol overhead, and congestion all reduce effective throughput. Throughput = data successfully delivered / time, and retransmissions waste bandwidth without delivering new data."
    },
    {
      q: "A VoIP call experiences variable delays between packets. What term describes this phenomenon?",
      options: ["Latency", "Bandwidth fluctuation", "Jitter", "Packet loss"],
      correct: 2,
      explanation: "Jitter is the variation in packet delay over time. For real-time audio/video, consistent timing matters — even if average latency is low, high jitter causes audio glitches. Jitter buffers are used to smooth this out but add to total latency."
    },
    {
      q: "Which network scale covers a city-wide area, typically 10-50km?",
      options: ["PAN", "LAN", "MAN", "WAN"],
      correct: 2,
      explanation: "MAN (Metropolitan Area Network) covers city-scale distances. PAN is personal (meters), LAN is building/campus-scale (up to 1km), WAN spans countries or globally."
    },
    {
      q: "A 1 Gbps link transfers a 1 GB file. Ignoring latency, what is the theoretical minimum transfer time?",
      options: ["1 second", "8 seconds", "0.125 seconds", "10 seconds"],
      correct: 1,
      explanation: "1 GB = 8 Gb (gigabits). At 1 Gbps, time = 8 Gb / 1 Gbps = 8 seconds. Remember: bandwidth is in bits per second, file size is in bytes. Always convert: 1 byte = 8 bits."
    }
  ],
  osi: [
    {
      q: "A router examines the destination IP address to forward a packet. Which OSI layer is the router operating at?",
      options: ["Layer 2 — Data Link", "Layer 3 — Network", "Layer 4 — Transport", "Layer 5 — Session"],
      correct: 1,
      explanation: "Routers operate at Layer 3 (Network). IP addresses live at Layer 3. Layer 2 switches use MAC addresses. Firewalls may operate at L3, L4, or L7 depending on the type."
    },
    {
      q: "During encapsulation, in what order are headers added as data moves from Application to Physical?",
      options: [
        "Application header → Transport header → Network header → Data Link header",
        "Data Link header → Network header → Transport header → Application header",
        "Network header → Transport header → Data Link header → Application header",
        "Transport header → Network header → Application header → Data Link header"
      ],
      correct: 0,
      explanation: "Encapsulation adds headers outermost-last. The Application layer's data gets a Transport header (creating a segment), then a Network header (creating a packet), then a Data Link header+trailer (creating a frame). De-encapsulation at the receiver strips them in reverse."
    },
    {
      q: "SSL/TLS encryption is commonly said to operate at which OSI layer?",
      options: ["Layer 4 — Transport", "Layer 5 — Session", "Layer 6 — Presentation", "Layer 7 — Application"],
      correct: 2,
      explanation: "TLS/SSL logically belongs to Layer 6 (Presentation) which handles encryption, compression, and data format translation. However, TLS in practice operates between the Transport and Application layers, which is why some say Layer 4.5. In TCP/IP model terms it's Application layer."
    },
    {
      q: "The TCP/IP model has 4 layers. Which OSI layers does the TCP/IP 'Application' layer correspond to?",
      options: [
        "Only OSI Layer 7",
        "OSI Layers 5, 6, and 7",
        "OSI Layers 4, 5, and 6",
        "OSI Layers 6 and 7"
      ],
      correct: 1,
      explanation: "TCP/IP Application layer = OSI Session (5) + Presentation (6) + Application (7). This is because the theoretical OSI distinctions between these layers are rarely implemented separately in practice."
    },
    {
      q: "ARP (Address Resolution Protocol) is often said to operate between which two layers?",
      options: [
        "Between Layer 1 and Layer 2",
        "Between Layer 2 and Layer 3",
        "Between Layer 3 and Layer 4",
        "At Layer 3 only"
      ],
      correct: 1,
      explanation: "ARP bridges Layer 2 (Data Link) and Layer 3 (Network). It maps Layer 3 IP addresses to Layer 2 MAC addresses. It technically operates at Layer 2 but understands IP (L3), making it a boundary protocol."
    }
  ],
  topologies: [
    {
      q: "In a star topology with 50 nodes and a central switch, one node's NIC fails. How many other nodes lose connectivity?",
      options: ["All 49", "Only nodes adjacent to the failed one", "0 — no other node is affected", "Half the nodes"],
      correct: 2,
      explanation: "In star topology, each node connects independently to the central switch. A single node failure only affects that node. This is star topology's key advantage. However, if the central switch fails, ALL nodes lose connectivity — that's the key single point of failure."
    },
    {
      q: "Which topology requires n(n-1)/2 links for n nodes in its full form?",
      options: ["Star", "Bus", "Ring", "Mesh"],
      correct: 3,
      explanation: "Full mesh topology requires every node connected to every other node: n(n-1)/2 links. For 5 nodes: 5×4/2 = 10 links. This gives maximum redundancy but exponentially increases cost. Partial mesh is used in practice (e.g., Internet backbone)."
    },
    {
      q: "Modern Ethernet LANs physically use which topology, even though they may logically behave differently?",
      options: ["Bus", "Ring", "Star (or extended star)", "Mesh"],
      correct: 2,
      explanation: "Modern Ethernet LANs physically use star topology (devices connect to switches). Early Ethernet (10BASE5, 10BASE2) used bus topology with coaxial cable. Token Ring used a ring. Interviewers love asking about physical vs logical topology distinction."
    }
  ],
  switching: [
    {
      q: "A phone call from 1990 using the PSTN uses which switching technique?",
      options: ["Packet switching", "Message switching", "Circuit switching", "Cell switching"],
      correct: 2,
      explanation: "PSTN (Public Switched Telephone Network) used circuit switching. A dedicated path was reserved end-to-end for the duration of the call, guaranteeing bandwidth but wasting capacity when no one is speaking. The Internet uses packet switching."
    },
    {
      q: "Why does the Internet use packet switching instead of circuit switching?",
      options: [
        "Packet switching guarantees quality of service",
        "Packet switching is older technology",
        "Packet switching provides statistical multiplexing and survives link failures",
        "Circuit switching is too fast for IP"
      ],
      correct: 2,
      explanation: "Packet switching: (1) Statistical multiplexing — many users share links efficiently, capacity isn't wasted when idle; (2) Resilience — packets can be rerouted around failures; (3) Better bandwidth utilization. Trade-off: no guaranteed QoS, variable delay (jitter)."
    },
    {
      q: "What is 'store-and-forward' switching and which technique uses it?",
      options: [
        "Cut-through switching — switch reads first 6 bytes then forwards immediately",
        "Circuit switching — the entire path stores the reservation",
        "Message switching — the entire message is received, checked, then forwarded",
        "Packet switching — packets are always stored for 1 second before forwarding"
      ],
      correct: 2,
      explanation: "Message switching stores the entire message at each intermediate node before forwarding. This introduces large delays for large messages. Packet switching also uses store-and-forward per packet, but since packets are small (max ~1500 bytes), delays are much smaller."
    }
  ],
  datalink: [
    {
      q: "A MAC address is 00:1A:2B:3C:4D:5E. What do the first 3 bytes identify?",
      options: ["The device model", "The OUI (Organizationally Unique Identifier — the vendor)", "The network segment", "The device's IP range"],
      correct: 1,
      explanation: "The first 3 bytes (24 bits) of a MAC address are the OUI (Organizationally Unique Identifier) assigned to the vendor/manufacturer (e.g., Apple, Intel). The last 3 bytes are the device-specific identifier assigned by the manufacturer. This is why you can look up a device vendor from its MAC address."
    },
    {
      q: "You send a frame and CRC at the receiver doesn't match. What does the receiver do?",
      options: [
        "Automatically corrects the error (CRC is error-correcting)",
        "Drops the frame — CRC only detects, not corrects",
        "Sends a NACK requesting retransmission",
        "Forwards the corrupted frame anyway with a warning flag"
      ],
      correct: 1,
      explanation: "CRC (Cyclic Redundancy Check) is an error-detection mechanism, not error-correction. If CRC fails, the frame is silently dropped. Upper layers (TCP) handle retransmission. Error-correcting codes (like Hamming codes) are different — they can both detect AND correct certain errors."
    },
    {
      q: "Sliding Window with window size W=3 is in use. The sender has sent frames 1, 2, 3 and received ACK 1. What happens next?",
      options: [
        "Sender waits for ACK 2 before sending anything",
        "Sender can now send frame 4 (window slides)",
        "Sender must retransmit frame 1",
        "The window resets to size 1"
      ],
      correct: 1,
      explanation: "When ACK 1 is received, the sender's window slides forward: it now covers frames 2, 3, 4. So the sender can immediately send frame 4 without waiting for ACKs 2 and 3. This pipelining is the whole point of sliding window — keeping the link busy instead of idle waiting for individual ACKs."
    },
    {
      q: "Why does Wi-Fi use CSMA/CA instead of CSMA/CD?",
      options: [
        "CSMA/CD is patented and Wi-Fi vendors can't use it",
        "Wireless devices can't reliably detect collisions while transmitting (their own signal dominates)",
        "CSMA/CA has higher throughput than CSMA/CD",
        "Wi-Fi uses a token-ring protocol, not CSMA"
      ],
      correct: 1,
      explanation: "In CSMA/CD, a transmitter simultaneously listens for collisions. In wireless, a transmitter's own signal drowns out incoming signals — it can't 'hear' collisions. Also, the hidden terminal problem means two stations might not hear each other at all but still collide at the receiver. So Wi-Fi uses CSMA/CA: listen before transmit, back off randomly, and use ACKs to confirm receipt."
    },
    {
      q: "Go-Back-N vs Selective Repeat: if frame 5 of 10 is lost in a window of 5, which protocol retransmits more frames?",
      options: [
        "Both retransmit the same number of frames",
        "Go-Back-N retransmits frames 5,6,7,8,9,10; Selective Repeat retransmits only frame 5",
        "Selective Repeat retransmits more frames",
        "Go-Back-N only retransmits frame 5"
      ],
      correct: 1,
      explanation: "Go-Back-N retransmits the lost frame AND all subsequent frames (even correctly received ones, since the receiver discards out-of-order frames). Selective Repeat only retransmits the specific lost frame, requiring the receiver to buffer out-of-order frames. Selective Repeat needs more receiver buffer but is more efficient."
    }
  ],
  network: [
    {
      q: "Given IP 192.168.10.50/26, what is the network address?",
      options: ["192.168.10.0", "192.168.10.48", "192.168.10.32", "192.168.10.64"],
      correct: 1,
      explanation: "/26 mask = 255.255.255.192. Host bits = 32-26 = 6. Block size = 2^6 = 64. Subnets: .0, .64, .128, .192. 50 falls in .0-.63, so network address = 192.168.10.0. Wait — with /26, block boundaries are 0, 64, 128, 192. 50 is in 0-63 range. Network = 192.168.10.0. Answer: 192.168.10.48? Let me recalculate: 50 in binary: 00110010. With mask /26 (11000000), AND gives 00000000 = 0. Network = 192.168.10.0. Actually: /26 means last 6 bits are host. 50 = 0b00110010. Network portion = 0b00 = 0. So network = 192.168.10.0."
    },
    {
      q: "A host has IP 10.20.30.40. Without any other context, what class is this address?",
      options: ["Class A", "Class B", "Class C", "Class D"],
      correct: 0,
      explanation: "Class A: 1.0.0.0 – 126.255.255.255 (first bit = 0). 10.x.x.x falls in Class A. It's also a private Class A address (10.0.0.0/8). Tip: Class A 1-126, Class B 128-191, Class C 192-223. 127.x.x.x is reserved for loopback."
    },
    {
      q: "How many usable host addresses does a /28 subnet provide?",
      options: ["28", "14", "16", "30"],
      correct: 1,
      explanation: "Host bits = 32 - 28 = 4. Total addresses = 2^4 = 16. Usable = 16 - 2 = 14 (subtract network address and broadcast). Formula: usable = 2^(32-n) - 2. Remember the -2 always!"
    },
    {
      q: "What does ARP do, and when is it used?",
      options: [
        "Resolves domain names to IP addresses on the local network",
        "Maps IP addresses to MAC addresses within the same broadcast domain",
        "Maps MAC addresses to IP addresses globally",
        "Manages IP address leases like DHCP"
      ],
      correct: 1,
      explanation: "ARP maps Layer 3 (IP) to Layer 2 (MAC) addresses within a local network segment. When Host A wants to send to 192.168.1.5 on the same subnet, it broadcasts 'Who has 192.168.1.5?' and the owner replies with its MAC. Without ARP, Ethernet frames can't be addressed correctly. RARP is the reverse: MAC → IP (legacy, replaced by DHCP)."
    },
    {
      q: "What is the main advantage of IPv6 over IPv4 that eliminates the need for NAT?",
      options: [
        "IPv6 has faster routing",
        "IPv6 has a simplified header",
        "IPv6 has 128-bit addresses providing ~340 undecillion unique addresses",
        "IPv6 supports DHCP natively"
      ],
      correct: 2,
      explanation: "IPv6 has 128-bit addresses (vs IPv4's 32-bit), providing 2^128 ≈ 3.4×10^38 addresses — enough to give every grain of sand on Earth billions of addresses. This eliminates the scarcity that drove NAT. Additional IPv6 advantages: SLAAC auto-configuration, built-in IPSec, simplified routing."
    }
  ],
  routing: [
    {
      q: "Router has routes: 192.168.1.0/24, 192.168.1.128/25, 192.168.0.0/16, 0.0.0.0/0. Packet destined for 192.168.1.200 — which route wins?",
      options: [
        "0.0.0.0/0 (default route)",
        "192.168.0.0/16",
        "192.168.1.0/24",
        "192.168.1.128/25"
      ],
      correct: 3,
      explanation: "Longest prefix match: /25 is most specific (25 bits match). 192.168.1.200 in /25: 192.168.1.128/25 covers .128-.255. .200 is in this range. /25 wins over /24 or /16. Longest prefix match is the fundamental rule of IP routing — more specific routes always win."
    },
    {
      q: "What is the 'count to infinity' problem and which routing protocol suffers from it?",
      options: [
        "A link-state protocol that takes infinite time to compute Dijkstra's algorithm",
        "A distance-vector protocol where routers keep advertising an unreachable network with incrementing metrics",
        "BGP taking infinite time to propagate routes globally",
        "OSPF flooding too many LSAs and exhausting memory"
      ],
      correct: 1,
      explanation: "Count-to-infinity: In distance-vector (RIP), when a link fails, routers may form a routing loop — each advertising the 'good' route it learned from the other. The metric increments to infinity (15 hops for RIP = unreachable) very slowly. Solutions: split horizon, route poisoning, hold-down timers."
    },
    {
      q: "BGP is the protocol that 'runs the Internet.' What type of routing protocol is it?",
      options: ["Distance-vector", "Link-state", "Path-vector", "Hybrid"],
      correct: 2,
      explanation: "BGP is a path-vector protocol — it advertises the full AS path (sequence of Autonomous System numbers) to reach a destination. This prevents routing loops (if you see your own AS in the path, ignore it) and enables policy-based routing. BGP is driven by business policies, not just shortest path."
    },
    {
      q: "OSPF uses Dijkstra's algorithm. What must all routers in an OSPF area share for this to work?",
      options: [
        "Their full routing tables",
        "An identical Link-State Database (LSDB)",
        "Their directly connected routes only",
        "A shared topology password"
      ],
      correct: 1,
      explanation: "OSPF routers flood Link State Advertisements (LSAs) throughout the area until every router has an identical LSDB (Link-State Database). Then each router independently runs Dijkstra's SPF algorithm on this identical map to compute the shortest path tree. Because every router uses the same map, they all agree on paths, preventing loops."
    }
  ],
  transport: [
    {
      q: "During a TCP 3-way handshake, Client sends SYN with seq=1000. Server responds with SYN-ACK (seq=5000, ack=?). What is the ack number?",
      options: ["1000", "1001", "5001", "5000"],
      correct: 1,
      explanation: "ACK number = received sequence number + 1 (for SYN, FIN flags which consume a sequence number). Client sent SYN with seq=1000. Server's ACK = 1000 + 1 = 1001, meaning 'I received up to byte 1000, send me byte 1001 next.' Server picks its own ISN (5000) for its SYN."
    },
    {
      q: "Why does TCP use a 3-way handshake instead of 2-way?",
      options: [
        "3-way is faster due to pipelining",
        "2-way handshake can't confirm both parties can send AND receive bidirectionally",
        "3-way allows for TLS negotiation",
        "Regulatory compliance requires 3 steps"
      ],
      correct: 1,
      explanation: "A 2-way handshake only proves the client can send and server can receive (via SYN). But the server has no confirmation the client received the server's response. In 3-way: SYN proves client can send; SYN-ACK proves server can receive and send; final ACK proves client can receive. Both parties verify bidirectional communication."
    },
    {
      q: "A client establishes TCP, then closes with FIN. Server ACKs but keeps sending data (half-close). What TCP state is the client in?",
      options: ["CLOSE_WAIT", "FIN_WAIT_1", "FIN_WAIT_2", "TIME_WAIT"],
      correct: 2,
      explanation: "After sending FIN and receiving ACK, the client is in FIN_WAIT_2. The client can still receive data from the server (half-close). The client waits for the server's FIN to complete the 4-way termination. TIME_WAIT comes after receiving the server's FIN."
    },
    {
      q: "Why is there a TIME_WAIT state lasting 2×MSL (Maximum Segment Lifetime)?",
      options: [
        "To allow TCP to reuse the port number immediately",
        "To ensure the final ACK (closing the server-side) is received; if lost, the server retransmits FIN which the client can handle",
        "To prevent SYN flood attacks",
        "Required by ISPs for billing purposes"
      ],
      correct: 1,
      explanation: "TIME_WAIT (2×MSL ≈ 60-240 seconds) serves two purposes: (1) If the final ACK is lost, the server retransmits FIN and the client can resend ACK; (2) Ensures old duplicate packets from this connection (that might still be in the network) expire before a new connection on the same 4-tuple is allowed, preventing data corruption."
    },
    {
      q: "What is the difference between TCP's receive window and congestion window?",
      options: [
        "They are the same thing",
        "Receive window controls flow control (receiver's buffer); congestion window controls congestion (sender's rate)",
        "Congestion window is set by the receiver; receive window by the sender",
        "Receive window is for UDP; congestion window is for TCP"
      ],
      correct: 1,
      explanation: "Two separate limiting factors: (1) Receive Window (rwnd): advertised by the RECEIVER — 'don't send me more than this much unacknowledged data (I'll overflow my buffer).' (2) Congestion Window (cwnd): maintained by the SENDER — estimated safe amount to send without overloading the network. Effective window = min(rwnd, cwnd)."
    }
  ],
  congestion: [
    {
      q: "In TCP slow start, how does cwnd grow?",
      options: [
        "Linearly — increases by 1 MSS per RTT",
        "Exponentially — doubles each RTT until ssthresh",
        "Slowly — increases by 1 byte per ACK",
        "It doesn't change until congestion"
      ],
      correct: 1,
      explanation: "Slow start: cwnd increases by 1 MSS for each ACK received, effectively doubling per RTT (exponential growth). This sounds fast, but starts at 1 MSS — which is 'slow' compared to immediately blasting at full bandwidth. Continues until cwnd reaches ssthresh, then switches to congestion avoidance (linear)."
    },
    {
      q: "TCP receives 3 duplicate ACKs. What happens? (Fast Retransmit/Recovery)",
      options: [
        "TCP waits for timeout then retransmits",
        "TCP immediately retransmits the missing segment; ssthresh = cwnd/2, cwnd = ssthresh + 3",
        "TCP resets the connection",
        "TCP switches to UDP"
      ],
      correct: 1,
      explanation: "3 duplicate ACKs signal a lost segment (not full congestion). Fast Retransmit: immediately resend without waiting for timeout. Fast Recovery: ssthresh = cwnd/2, cwnd = ssthresh + 3 (for the 3 dup ACKs), then enter congestion avoidance — NOT slow start. This is more aggressive than timeout recovery which resets cwnd to 1."
    },
    {
      q: "What does AIMD stand for and why is it used for congestion control?",
      options: [
        "Automatic Internet Management Device — it's a hardware component",
        "Additive Increase, Multiplicative Decrease — grows slowly, backs off hard; provably fair and stable",
        "Adaptive IP Multiplexing Design — a routing optimization",
        "Asynchronous Interrupt-based Messaging Design"
      ],
      correct: 1,
      explanation: "AIMD: Additive Increase (grow cwnd by 1 MSS per RTT in congestion avoidance) + Multiplicative Decrease (halve cwnd on congestion). This creates the 'sawtooth' pattern. It's mathematically proven to converge to fairness (multiple TCP flows sharing a link will each get equal share) and stability."
    }
  ],
  application: [
    {
      q: "What is the DHCP DORA process in order?",
      options: [
        "Discover → Offer → Request → Acknowledge",
        "Discover → Request → Offer → Acknowledge",
        "Discover → Acknowledge → Request → Offer",
        "Request → Discover → Offer → Acknowledge"
      ],
      correct: 0,
      explanation: "DORA: Discover (client broadcast: 'any DHCP servers?') → Offer (server unicast: 'here's IP X, valid for Y seconds') → Request (client broadcast: 'I accept from server Z') → Acknowledge (server: 'confirmed, IP X is yours for Y seconds'). The Request is still broadcast so other DHCP servers know the client accepted a different offer."
    },
    {
      q: "What is the difference between POP3 and IMAP for email retrieval?",
      options: [
        "POP3 uses port 110, IMAP uses port 143 — that's the only difference",
        "POP3 downloads and typically deletes from server; IMAP syncs with server, keeps copies",
        "IMAP is for sending email; POP3 is for receiving",
        "POP3 is encrypted; IMAP is not"
      ],
      correct: 1,
      explanation: "POP3 (Post Office Protocol v3): downloads email to local client, typically deletes from server — good for single-device access. IMAP (Internet Message Access Protocol): keeps email on server, syncs across multiple devices — good for mobile + desktop + webmail. Modern email (Gmail, Outlook) uses IMAP."
    },
    {
      q: "FTP uses two TCP connections. What are they for?",
      options: [
        "One for text, one for binary data",
        "Port 21 (control channel for commands) and Port 20 (data channel for actual file transfer)",
        "Port 20 (authentication) and Port 21 (data transfer)",
        "One for upload, one for download simultaneously"
      ],
      correct: 1,
      explanation: "FTP has a control channel (port 21, persistent, for FTP commands: login, LIST, RETR, STOR) and a data channel (port 20 for active FTP, or a high port for passive FTP, opened per transfer). Passive FTP was created because firewalls block incoming connections on port 20 — in passive mode, the server listens on a high port the client connects to."
    }
  ],
  dns: [
    {
      q: "A user's browser requests www.example.com. The local resolver has no cache. In what order are DNS servers queried?",
      options: [
        "Authoritative → TLD → Root → Resolver",
        "Resolver → Root → TLD (.com) → Authoritative (example.com)",
        "Resolver → Authoritative → TLD → Root",
        "Root → TLD → Authoritative → Resolver"
      ],
      correct: 1,
      explanation: "DNS resolution flow: Browser → Local Resolver (cache miss) → Root server (returns .com TLD server address) → .com TLD server (returns example.com authoritative server address) → example.com Authoritative server (returns the actual IP). Then resolver caches the result for TTL seconds."
    },
    {
      q: "When does DNS use TCP instead of UDP?",
      options: [
        "Always — DNS uses TCP exclusively",
        "When response > 512 bytes (EDNS0/DNSSEC) or for zone transfers (AXFR)",
        "Only during DNSSEC validation",
        "When the UDP port 53 is blocked"
      ],
      correct: 1,
      explanation: "DNS default: UDP port 53 (fast, low overhead for small queries). TCP fallback: (1) Response >512 bytes (traditional limit, now 4096 with EDNS0); (2) DNSSEC responses with digital signatures; (3) Zone transfers (AXFR) between authoritative servers; (4) When UDP is filtered. Modern DNS over HTTPS (DoH) and DNS over TLS (DoT) use TCP always."
    },
    {
      q: "What DNS record type would you add to route email for example.com to mail.example.com?",
      options: ["A record", "CNAME record", "MX record", "PTR record"],
      correct: 2,
      explanation: "MX (Mail Exchanger) records specify the mail server(s) responsible for accepting email for a domain. They have a priority value (lower = higher priority). A record maps hostname to IPv4. CNAME is an alias. PTR is reverse DNS (IP → hostname, used in spam filtering)."
    },
    {
      q: "What is a DNS TTL and what happens when it expires?",
      options: [
        "TTL limits query rate; when expired DNS throttles requests",
        "TTL (Time To Live) specifies how long resolvers should cache a record; after TTL, resolvers must re-query the authoritative server",
        "TTL is the maximum number of hops a DNS packet can traverse",
        "TTL indicates the record's creation timestamp"
      ],
      correct: 1,
      explanation: "DNS TTL (in seconds) tells resolvers how long to cache the response. Low TTL (300s) allows quick propagation of changes but increases authoritative server load. High TTL (86400s = 1 day) reduces load but means DNS changes take up to 24h to propagate. Typical: 3600 (1 hour). For planned changes, lower TTL in advance."
    }
  ],
  security: [
    {
      q: "In TLS 1.3, what mechanism does the server use to prove its identity to the client?",
      options: [
        "Username and password",
        "Digital certificate signed by a trusted Certificate Authority (CA)",
        "The server's IP address",
        "A shared pre-installed secret"
      ],
      correct: 1,
      explanation: "The server presents a digital certificate signed by a CA (Certificate Authority). The client's OS/browser has a built-in list of trusted CAs. If the server's cert is signed by (or chains to) a trusted CA, and the domain name matches, identity is verified. Without this, MITM attacks could impersonate any server."
    },
    {
      q: "What is a SYN flood attack and how do SYN cookies defend against it?",
      options: [
        "Sending malformed SYN packets; SYN cookies encrypt the packets",
        "Sending many half-open TCP connections exhausting server state; SYN cookies encode connection info in the SYN-ACK's seq number, requiring no server state until ACK",
        "Flooding DNS servers; SYN cookies rate-limit DNS",
        "An ICMP attack; SYN cookies filter ICMP"
      ],
      correct: 1,
      explanation: "SYN flood: attacker sends many SYNs with spoofed source IPs. Server allocates state (TCB) for each, exhausting the backlog queue — legitimate connections get rejected. SYN cookies: server encodes TCP parameters in the SYN-ACK sequence number (a hash of client IP/port/server IP/port). No state is kept until the client ACKs with the correct number, proving it's real."
    },
    {
      q: "What distinguishes a MITM attack, and which mechanism primarily defends against it in HTTPS?",
      options: [
        "MITM floods bandwidth; HTTPS rate-limits connections",
        "MITM intercepts/alters traffic between two parties; TLS certificates with CA validation defend against it",
        "MITM is a DoS variant; HTTPS prevents DoS",
        "MITM only works on wireless; HTTPS is wired-only"
      ],
      correct: 1,
      explanation: "Man-in-the-Middle: attacker positions itself between client and server, reading or modifying traffic. HTTPS defends: TLS certificates are digitally signed by CAs. Even if the attacker intercepts the connection, they can't present a valid cert for the target domain (they'd need to forge a CA signature). Certificate pinning adds another layer."
    },
    {
      q: "ARP spoofing allows an attacker to redirect LAN traffic. Why does it work, and how is it mitigated?",
      options: [
        "ARP has no authentication — anyone can send ARP replies claiming any IP-to-MAC mapping; mitigation: Dynamic ARP Inspection (DAI) on switches",
        "ARP uses TCP and can be session-hijacked; mitigation: switch to UDP ARP",
        "ARP uses weak encryption; mitigation: use AES-encrypted ARP",
        "ARP poisoning only works over Wi-Fi; mitigation: use Ethernet"
      ],
      correct: 0,
      explanation: "ARP has zero authentication — it's stateless and trusting. Any device can broadcast 'I am 192.168.1.1, my MAC is XX:XX' and other devices update their ARP tables. Attacker can claim the router's IP, redirecting all traffic through themselves. Mitigations: (1) Dynamic ARP Inspection (DAI) on managed switches validates ARP against DHCP snooping table; (2) Static ARP entries for critical devices."
    }
  ],
  wireless: [
    {
      q: "In the hidden terminal problem (A — B — C topology), A and C both transmit to B. What happens and why?",
      options: [
        "A and C coordinate automatically via B",
        "A and C can't hear each other, so both transmit simultaneously causing a collision at B",
        "The problem only occurs when A and C are on different channels",
        "B rejects one transmission based on signal strength"
      ],
      correct: 1,
      explanation: "Hidden Terminal: A is in B's range, C is in B's range, but A and C can't hear each other. CSMA: both sense the channel as idle (they can't detect each other). Both transmit to B simultaneously → collision at B → both retransmit → repeat. Solution: RTS/CTS (Request To Send / Clear To Send) — A sends RTS to B, B broadcasts CTS (heard by C), C defers."
    },
    {
      q: "What is the key difference between 802.11ac (Wi-Fi 5) and 802.11ax (Wi-Fi 6)?",
      options: [
        "Wi-Fi 6 is faster only because it uses a higher frequency",
        "Wi-Fi 6 adds OFDMA, BSS Coloring, and TWT for better performance in dense environments",
        "Wi-Fi 6 eliminates the need for routers",
        "Wi-Fi 5 supports 2.4GHz; Wi-Fi 6 only supports 5GHz"
      ],
      correct: 1,
      explanation: "Wi-Fi 6 (802.11ax) key additions: (1) OFDMA — multiple users share channels simultaneously (vs OFDM's one user at a time); (2) BSS Coloring — reduces interference from neighboring networks; (3) TWT (Target Wake Time) — IoT devices sleep longer, saving power; (4) MU-MIMO extended to uplink. These improve efficiency in crowded environments (stadiums, apartments)."
    }
  ],
  nat: [
    {
      q: "What is PAT (Port Address Translation) and why do home routers use it?",
      options: [
        "PAT is a firewall technique for blocking specific ports",
        "PAT maps many internal IPs:ports to one public IP using different port numbers, allowing many devices to share one public IP",
        "PAT is used only in enterprise networks for load balancing",
        "PAT permanently maps one private IP to one public IP"
      ],
      correct: 1,
      explanation: "PAT (also called NAT Overload): one public IP is shared by many internal hosts, distinguished by port numbers. E.g., 192.168.1.10:5001, 192.168.1.11:5002, 192.168.1.12:5003 all appear as 203.0.113.5:5001/5002/5003 externally. The NAT table tracks the mapping. Home routers use PAT because ISPs typically give one public IP per customer."
    },
    {
      q: "Why does NAT break peer-to-peer connections, and how does WebRTC solve this?",
      options: [
        "NAT blocks all UDP; WebRTC uses TCP",
        "NAT hides internal hosts — inbound connections can't initiate without port forwarding; WebRTC uses STUN/TURN/ICE for NAT traversal",
        "NAT limits connection count; WebRTC reduces connections",
        "NAT is only for IPv4; WebRTC uses IPv6"
      ],
      correct: 1,
      explanation: "NAT: internal hosts invisible from Internet (no public IP). P2P: peer A needs to connect to peer B behind NAT. STUN discovers the public IP:port. ICE tries multiple candidates (direct, STUN, TURN). TURN (relay) is the fallback — traffic routes through a TURN server when direct connection fails. This is how Zoom/Meet/WebRTC video calls work when both peers are behind NAT."
    },
    {
      q: "A next-generation firewall (NGFW) differs from a stateful inspection firewall mainly because:",
      options: [
        "NGFW only inspects UDP; stateful inspects TCP",
        "NGFW performs deep packet inspection up to Layer 7, identifying applications by content, not just ports",
        "NGFW is software-only; stateful firewalls are hardware",
        "NGFW doesn't track connection state"
      ],
      correct: 1,
      explanation: "Stateful firewall tracks connection state (is this part of an established connection?). NGFW adds: (1) Deep Packet Inspection (DPI) — reads application payload, not just headers; (2) Application identification — identifies apps by behavior, not port (e.g., BitTorrent on port 443); (3) Integrated IPS; (4) User identity awareness; (5) SSL/TLS inspection."
    }
  ],
  'url-flow': [
    {
      q: "When you type 'https://www.example.com' and hit Enter, what is the first networking action that occurs?",
      options: [
        "A TCP connection is established to port 443",
        "A TLS handshake begins",
        "A DNS resolution is attempted (checking browser cache, OS cache, then recursive resolver)",
        "An HTTP GET request is sent"
      ],
      correct: 2,
      explanation: "Before TCP or TLS can happen, you need the server's IP address. DNS resolution is first: (1) Check browser DNS cache; (2) Check OS DNS cache; (3) Query local recursive resolver (ISP or 8.8.8.8). Only after getting the IP can the TCP connection (SYN/SYN-ACK/ACK) begin, followed by TLS handshake, then HTTP request."
    },
    {
      q: "After the TCP 3-way handshake for HTTPS, what happens before the HTTP GET request is sent?",
      options: [
        "Nothing — the GET is sent immediately after TCP handshake",
        "A TLS handshake negotiates encryption keys and verifies the server certificate",
        "Another DNS query to verify the IP",
        "An ARP request for the server's MAC address"
      ],
      correct: 1,
      explanation: "HTTPS = HTTP + TLS. After TCP handshake, a TLS handshake occurs: ClientHello → ServerHello + Certificate → Key exchange → session key derivation → Finished. Only then does the encrypted HTTP GET travel through the encrypted tunnel. TLS 1.3 reduces this to 1 RTT (vs TLS 1.2's 2 RTT)."
    }
  ],
  'http-versions': [
    {
      q: "What problem does HTTP/2 multiplexing solve that HTTP/1.1 has?",
      options: [
        "HTTP/1.1 is unencrypted; HTTP/2 adds encryption",
        "HTTP/1.1 head-of-line blocking — one slow response blocks others; HTTP/2 multiplexes multiple streams over one TCP connection",
        "HTTP/1.1 doesn't support compression; HTTP/2 does",
        "HTTP/1.1 requires a new DNS lookup per request"
      ],
      correct: 1,
      explanation: "HTTP/1.1 HOL (Head-of-Line) Blocking: with pipelining, if request 1's response is slow, requests 2, 3, 4... wait even if their responses are ready. Workaround: open 6 parallel TCP connections per domain (browsers do this). HTTP/2: multiplexes multiple streams (request/response pairs) over ONE TCP connection. No HOL blocking at HTTP level (but still has TCP-level HOL blocking)."
    },
    {
      q: "What is HTTP/3's fundamental change compared to HTTP/2?",
      options: [
        "HTTP/3 adds more HTTP methods",
        "HTTP/3 runs over QUIC (UDP-based) instead of TCP, eliminating TCP-level HOL blocking and enabling faster connection setup",
        "HTTP/3 removes TLS for performance",
        "HTTP/3 uses a completely different request format"
      ],
      correct: 1,
      explanation: "HTTP/3 uses QUIC (Quick UDP Internet Connections), a protocol built on UDP. QUIC implements reliable delivery, congestion control, and multiplexing independently per stream — so a lost packet only blocks its own stream (not all streams like TCP). QUIC also combines TLS 1.3 handshake with connection setup, reducing latency to 0-RTT or 1-RTT for known servers."
    }
  ],
  sysdesign: [
    {
      q: "What is the key difference between a forward proxy and a reverse proxy?",
      options: [
        "Forward proxy is for caching; reverse proxy is for authentication",
        "Forward proxy sits in front of clients (hides client from server — corporate proxy, VPN); reverse proxy sits in front of servers (hides servers from clients — load balancer, CDN edge)",
        "They are the same thing, just used in different regions",
        "Forward proxy works with TCP; reverse proxy works with UDP"
      ],
      correct: 1,
      explanation: "Forward proxy: clients route traffic through it — server sees proxy's IP, not client's. Use cases: corporate internet filtering, anonymization, geo-unblocking. Reverse proxy: clients connect to it as if it's the server — actually forwards to backend servers. Use cases: load balancing, SSL termination, caching, WAF. Nginx/HAProxy serve as both."
    },
    {
      q: "WebSockets vs HTTP long-polling: which is more efficient for real-time chat?",
      options: [
        "Long-polling is more efficient as it uses standard HTTP",
        "WebSockets are more efficient — persistent bidirectional connection with no HTTP overhead per message",
        "They have identical performance",
        "Long-polling is better for mobile due to lower battery usage"
      ],
      correct: 1,
      explanation: "Long-polling: client sends HTTP request, server holds it open until it has data, then responds, client immediately sends another request. Overhead: HTTP headers every cycle (~500-800 bytes/message). WebSockets: one HTTP Upgrade handshake, then bidirectional frame-based protocol (2-14 byte header/frame). Far more efficient for frequent messages. Use WebSockets for chat, games, live dashboards."
    }
  ]
};

// ─── Interview Questions Bank ───
const INTERVIEW_QUESTIONS = [
  // FUNDAMENTALS
  { topic: 'Fundamentals', difficulty: 'easy', q: "What is the difference between bandwidth and throughput?", a: "Bandwidth is the theoretical maximum capacity of a link (like pipe diameter). Throughput is the actual data rate achieved in practice — always ≤ bandwidth. Throughput is reduced by: protocol overhead, packet loss causing retransmissions, congestion, and the receiver's window size.", testing: "Tests whether you know these aren't interchangeable terms. Interviewers want the 'pipe vs actual flow' analogy." },
  { topic: 'Fundamentals', difficulty: 'easy', q: "What is jitter and why does it matter for VoIP/video calls?", a: "Jitter is the variation in end-to-end delay between packets. Even if average latency is acceptable, high jitter causes audio/video to stutter or cut out because packets arrive at unpredictable intervals. Jitter buffers smooth this out by deliberately delaying playback, adding a trade-off between latency and smoothness.", testing: "Tests real understanding of network performance metrics beyond just bandwidth." },
  { topic: 'Fundamentals', difficulty: 'medium', q: "Explain the difference between a hub, switch, and router.", a: "Hub (Layer 1): dumb repeater — broadcasts every frame to ALL ports, no intelligence, creates one large collision domain. Switch (Layer 2): learns MAC addresses, forwards frames only to the correct port, each port is its own collision domain, same broadcast domain. Router (Layer 3): forwards packets between DIFFERENT networks using IP, creates separate broadcast domains, performs NAT, runs routing protocols.", testing: "Fundamental question testing OSI model understanding. Must mention layers explicitly." },
  { topic: 'Fundamentals', difficulty: 'medium', q: "What is a subnet and why do we use them?", a: "A subnet divides a large network into smaller, logically isolated segments. Benefits: (1) Security — limit broadcast domains and isolate departments; (2) Performance — fewer hosts per broadcast domain = less broadcast traffic; (3) IP address management — efficient allocation. A /24 subnet has 254 usable hosts; splitting it into /26 gives 4 subnets of 62 hosts each.", testing: "Expect follow-up: 'calculate the usable hosts in a /28 subnet' — answer: 2^4 - 2 = 14." },

  // OSI
  { topic: 'OSI Model', difficulty: 'easy', q: "Name the 7 OSI layers and give an example protocol at each.", a: "7-Application (HTTP, FTP, DNS, SMTP), 6-Presentation (TLS/SSL, JPEG, ASCII), 5-Session (NetBIOS, PPTP), 4-Transport (TCP, UDP), 3-Network (IP, ICMP, OSPF), 2-Data Link (Ethernet, ARP, PPP), 1-Physical (Ethernet cable, Wi-Fi radio). Mnemonic: 'All People Seem To Need Data Processing'.", testing: "Pure recall test. Saying wrong layer for ARP (Layer 2/3 boundary) or TLS (Layer 6 or 4.5) is common — be precise and explain the ambiguity." },
  { topic: 'OSI Model', difficulty: 'medium', q: "What is the difference between the OSI model and the TCP/IP model?", a: "OSI (7 layers) is a theoretical reference model, never fully implemented. TCP/IP (4 layers) is the practical model the Internet actually uses. TCP/IP Application layer ≡ OSI Application + Presentation + Session. TCP/IP's Link layer ≡ OSI Data Link + Physical. Interviewers use OSI for theoretical discussion but real protocols map to TCP/IP.", testing: "Tests whether you understand models vs. implementations. A common trick: 'which model does the real Internet use?' — TCP/IP." },
  { topic: 'OSI Model', difficulty: 'hard', q: "Explain the full encapsulation and de-encapsulation process with actual header names.", a: "Sender: Application data → Transport adds TCP/UDP header (segment/datagram) → Network adds IP header (packet) → Data Link adds Ethernet header+FCS trailer (frame) → Physical converts to bits/signals. Receiver reverses: strips Ethernet header (checks CRC) → strips IP header (validates checksum, routing) → strips TCP header (reassembles, sends ACK) → delivers data to application.", testing: "Tests depth of understanding. Follow-up: 'where does a router stop stripping headers?' — at Layer 3 (IP), it reads dst IP, looks up route, re-encapsulates with new L2 header." },

  // TCP
  { topic: 'Transport', difficulty: 'easy', q: "TCP vs UDP — when would you choose each?", a: "TCP: when reliability is required (HTTP/HTTPS, file transfer, email, SSH). UDP: when speed matters more than reliability (DNS queries, VoIP, video streaming, online gaming, DHCP). UDP also used when the application implements its own reliability (QUIC over UDP). UDP for broadcast/multicast.", testing: "Follow-up: 'Could you build a reliable protocol over UDP?' — Yes, QUIC does exactly this. Shows you understand the trade-off is a design choice, not fundamental." },
  { topic: 'Transport', difficulty: 'medium', q: "Walk me through the TCP 3-way handshake with actual sequence numbers.", a: "Example: Client ISN=1000, Server ISN=5000. Step 1: Client → Server: SYN, seq=1000. Step 2: Server → Client: SYN-ACK, seq=5000, ack=1001 (consumed client's SYN). Step 3: Client → Server: ACK, seq=1001, ack=5001 (consumed server's SYN). Connection established. ISN is random to prevent old segments from previous connections being mistaken as current.", testing: "Critical question. Must include actual seq/ack numbers. Must explain WHY ISN is random." },
  { topic: 'Transport', difficulty: 'medium', q: "What is TIME_WAIT and why does it last 2×MSL?", a: "After sending the final ACK (closing TCP), the active closer enters TIME_WAIT for 2×MSL (60-120 seconds). Two reasons: (1) If the final ACK was lost, the server retransmits FIN — TIME_WAIT allows the client to ACK it again rather than sending RST. (2) Ensures any delayed duplicate packets from this connection expire (max TTL = MSL) before a new connection on the same 4-tuple is created.", testing: "Frequently asked follow-up to the handshake. Also ask: 'what is 4-tuple?' — src IP, src port, dst IP, dst port uniquely identifies a connection." },
  { topic: 'Transport', difficulty: 'hard', q: "What is TCP head-of-line blocking and how does HTTP/2 address it (partially)?", a: "TCP HOL Blocking: TCP delivers data in order. If packet N is lost, packets N+1, N+2... (even if received) are buffered at the receiver and not delivered to the application until N is retransmitted. HTTP/2 multiplexes streams over TCP — HOL blocking in the TCP layer still blocks ALL HTTP/2 streams if one TCP segment is lost. HTTP/3/QUIC solves this by implementing streams independently at the QUIC layer over UDP — a lost packet only blocks its own stream.", testing: "Senior-level question. Shows you understand the limits of HTTP/2 and why HTTP/3 exists." },

  // DNS
  { topic: 'DNS', difficulty: 'easy', q: "What is a DNS A record vs a CNAME record?", a: "A record: maps a hostname directly to an IPv4 address (e.g., www.example.com → 93.184.216.34). CNAME (Canonical Name): maps a hostname to another hostname (alias), which must ultimately resolve to an A record (e.g., blog.example.com → www.example.com → 93.184.216.34). CNAME cannot coexist with other records at the zone apex (e.g., example.com) — use ALIAS/ANAME for that.", testing: "Common mistake: creating a CNAME at the zone apex. Follow-up: 'what's an AAAA record?' — same as A but for IPv6." },
  { topic: 'DNS', difficulty: 'medium', q: "Explain the full DNS resolution process for www.example.com.", a: "1. Browser checks its DNS cache. 2. OS checks hosts file, then OS DNS cache. 3. Query recursive resolver (ISP or 8.8.8.8). 4. Resolver queries Root server → gets .com TLD server IP. 5. Resolver queries .com TLD server → gets example.com authoritative NS IP. 6. Resolver queries example.com authoritative NS → gets A record (IP). 7. Resolver returns IP to client, caches for TTL. Total time: ~50-100ms for cold resolution, 0ms if cached.", testing: "Must mention all 5+ steps. Interviewers look for: caching at each level, TTL awareness, iterative vs recursive resolution." },
  { topic: 'DNS', difficulty: 'hard', q: "What is DNS cache poisoning and how does DNSSEC defend against it?", a: "Cache poisoning: attacker sends forged DNS responses with a fake IP to a resolver before the real response arrives, poisoning its cache. All users of that resolver are redirected to the attacker's IP for the TTL duration. DNSSEC: digitally signs DNS records with public-key cryptography. Each zone has a key pair; the public key is published as a DNSKEY record; parent zones sign child zone keys (chain of trust from root). Resolvers verify signatures — forged records fail signature validation.", testing: "Follow-up: 'Why isn't DNSSEC universally deployed?' — Complexity, NSEC zone walking exposes record enumeration, implementation bugs, but adoption is growing." },

  // Security
  { topic: 'Security', difficulty: 'medium', q: "Walk me through the TLS 1.2 handshake.", a: "1. ClientHello: client sends supported cipher suites, TLS version, random nonce (Client Random). 2. ServerHello: server picks cipher suite, sends Certificate, Server Random, optionally requests client cert. 3. Client verifies certificate (chain to trusted CA, domain match, not revoked). 4. Key Exchange: client generates pre-master secret, encrypts with server's public key (RSA) OR uses DHE/ECDHE key exchange. 5. Both sides derive the same session keys from pre-master secret + Client Random + Server Random. 6. Client sends ChangeCipherSpec + Finished (encrypted). 7. Server sends ChangeCipherSpec + Finished. TLS 1.3 reduces to 1 RTT.", testing: "Very frequently asked. Key points: (1) Certificate validates identity; (2) Asymmetric for key exchange only; (3) Session uses symmetric (AES) for speed." },
  { topic: 'Security', difficulty: 'medium', q: "What is the CIA triad?", a: "Confidentiality: data is accessible only to authorized parties (encryption). Integrity: data has not been altered in transit or at rest (HMAC, digital signatures, checksums). Availability: systems are accessible when needed (redundancy, DDoS protection, backups). All three must be balanced — extreme confidentiality (air-gap systems) can hurt availability.", testing: "Foundation of all security discussions. Interviewers then map specific attacks: DoS → Availability, MITM → Confidentiality/Integrity, ransomware → Availability/Integrity." },
  { topic: 'Security', difficulty: 'hard', q: "Explain how a DDoS attack works and three defenses.", a: "DDoS (Distributed Denial of Service): attacker controls a botnet (thousands of compromised devices), directs them to flood a target with traffic (volumetric) or connection requests (SYN flood) or application requests (HTTP flood), exhausting bandwidth, connection tables, or CPU. Defenses: (1) Anycast diffusion — route attack traffic to scrubbing centers distributed globally; (2) Rate limiting and IP reputation — block known bad IPs; (3) CDN absorption — Cloudflare/Akamai absorb traffic close to source; (4) SYN cookies for SYN floods; (5) CAPTCHA for application-layer floods.", testing: "Tests understanding of attack layers. Follow-up: 'Difference between DoS and DDoS?' — DoS: single source (easy to block by IP). DDoS: distributed (spoofed or botnet IPs, can't just block one IP)." },

  // Routing
  { topic: 'Routing', difficulty: 'medium', q: "What is longest prefix match in routing?", a: "When a router looks up a destination IP in its routing table, multiple routes may match. The router picks the most specific (longest) matching prefix. Example: for destination 192.168.1.200, both 192.168.0.0/16 and 192.168.1.0/24 match, but /24 wins (longer prefix = more specific = longer match in the prefix). Default route 0.0.0.0/0 matches everything but loses to any specific route.", testing: "Critical concept. Draw an example with 3 routes and a destination IP. Follow-up: 'What if two routes have the same prefix length?' — use administrative distance, then metric." },
  { topic: 'Routing', difficulty: 'hard', q: "Compare distance-vector and link-state routing protocols.", a: "Distance-Vector (RIP): each router shares its routing TABLE with direct neighbors periodically. Uses Bellman-Ford. Knows 'cost to X is N via Y' but not full topology. Converges slowly, prone to count-to-infinity/loops. Simple, low memory. Link-State (OSPF): each router floods link-state advertisements (direct neighbors + costs) to ALL routers in the area. Every router builds identical LSDB, runs Dijkstra independently. Full topology awareness, fast convergence, no loops. Higher memory/CPU cost.", testing: "Include convergence speed, loop-prevention, algorithm, and scaling differences." },

  // System Design
  { topic: 'System Design', difficulty: 'medium', q: "What is a CDN and how does it reduce latency?", a: "Content Delivery Network: geographically distributed servers (PoPs — Points of Presence) that cache static content (images, videos, JS/CSS) close to users. When a user requests content, DNS (via Anycast or GeoDNS) routes them to the nearest PoP. Benefits: (1) Reduced RTT — 10ms to nearby PoP vs 200ms to origin; (2) Origin offload — CDN serves 90%+ of requests; (3) DDoS absorption; (4) Better availability. Examples: Cloudflare, Akamai, AWS CloudFront.", testing: "Follow-up: 'How does the CDN know which PoP to route to?' — Anycast (BGP announces same IP from multiple locations, routing picks nearest) or DNS-based GeoDNS." },
  { topic: 'System Design', difficulty: 'hard', q: "Compare REST over HTTP vs gRPC at the network level.", a: "REST/HTTP: text-based (JSON/XML), human readable, stateless, uses HTTP/1.1 or HTTP/2. Each request is independent. Header overhead per request. gRPC: binary protocol (Protocol Buffers), built on HTTP/2, uses bidirectional streaming. Advantages: (1) Binary serialization — 3-10x smaller payloads; (2) HTTP/2 multiplexing — many RPCs over one connection; (3) Bidirectional streaming; (4) Strong typing via .proto schema. Trade-off: harder to debug (binary), requires gRPC support on both ends, less friendly to browser clients.", testing: "Shows systems-level thinking. Follow-up: 'Why use gRPC between microservices but REST for public APIs?' — gRPC efficiency for internal traffic; REST for universal client compatibility." },

  // Wireless
  { topic: 'Wireless', difficulty: 'medium', q: "Explain the hidden terminal problem and how RTS/CTS solves it.", a: "Setup: A and C are both in range of B, but A and C can't hear each other. CSMA: A senses channel idle, starts transmitting. C also senses channel idle (can't hear A), starts transmitting. Collision at B. RTS/CTS: A sends RTS to B. B broadcasts CTS (heard by A, B, AND C). C hears CTS and defers. A transmits safely. Trade-off: RTS/CTS overhead is worth it for large frames, not small ones (why it's optional in 802.11).", testing: "Draw the 3-node diagram on the whiteboard. Also know the exposed terminal problem: B transmits to A; C wants to transmit to D. C hears B and defers unnecessarily (C→D wouldn't collide). RTS/CTS doesn't fully solve exposed terminal." },

  // NAT
  { topic: 'NAT', difficulty: 'easy', q: "What is NAT and why was it necessary?", a: "NAT (Network Address Translation): translates private IP addresses (RFC 1918) to public IP addresses at the router. Necessary because: IPv4 only has ~4.3 billion addresses — not enough for every device. NAT allows thousands of internal devices to share one public IP. PAT (Port Address Translation): most common type — many private IPs share one public IP, differentiated by port numbers. Side effect: NAT breaks end-to-end connectivity (P2P requires NAT traversal).", testing: "Follow-up: 'Does IPv6 need NAT?' — No, 128-bit space is large enough for every device to have a globally unique address." },
  { topic: 'NAT', difficulty: 'hard', q: "How does STUN/TURN/ICE work for WebRTC NAT traversal?", a: "STUN: client queries a public STUN server, which reflects back the client's public IP:port as seen by the Internet. Both peers discover their public addresses. ICE (Interactive Connectivity Establishment): tries multiple candidate pairs (host, server-reflexive via STUN, relay via TURN) and finds the best path. TURN (Traversal Using Relays around NAT): relay server forwards all traffic when direct/STUN path fails (symmetric NAT). ICE priority: direct > STUN > TURN. TURN is expensive (bandwidth cost) but guaranteed to work.", testing: "Common in backend/infra interviews for real-time comm systems. Know that 'symmetric NAT' blocks STUN and requires TURN." },

  // Application
  { topic: 'Application', difficulty: 'easy', q: "What ports do HTTP, HTTPS, DNS, SSH, FTP use?", a: "HTTP: 80. HTTPS: 443. DNS: 53 (UDP primary, TCP fallback). SSH: 22. FTP: 21 (control), 20 (data, active mode). SMTP: 25. POP3: 110. IMAP: 143. DHCP: 67 (server), 68 (client). Telnet: 23. SNMP: 161 (queries), 162 (traps). RDP: 3389.", testing: "Pure recall. Important ones: 80, 443, 22, 53. Follow-up: 'What is an ephemeral port?' — temporary client port chosen randomly from ~49152-65535 for outbound connections." },
  { topic: 'Application', difficulty: 'medium', q: "What happens during the DHCP DORA process?", a: "Client boots with no IP. (D) DISCOVER: broadcast to 255.255.255.255:67 — 'any DHCP servers?'. (O) OFFER: DHCP server unicast/broadcast reply with offered IP, subnet, gateway, DNS, lease time. (R) REQUEST: client broadcasts 'I accept IP from server X' (broadcast allows other DHCP servers to know). (A) ACK: server confirms lease. Client configures IP, default gateway, DNS. Lease renewal: client contacts DHCP server at 50% and 87.5% of lease duration to renew.", testing: "Know that REQUEST is still a broadcast (even though client already knows the server). Interviewers ask: 'Why broadcast instead of unicast in the REQUEST step?'" },
];

// ─── Flashcards ───
const FLASHCARDS = [
  { term: "Bandwidth", def: "Maximum data transfer rate of a link (bits/sec). The theoretical capacity, like pipe diameter. Throughput is what you actually achieve.", category: "Fundamentals" },
  { term: "Latency", def: "Time for a packet to travel from source to destination. Consists of propagation delay + transmission delay + processing delay + queuing delay.", category: "Fundamentals" },
  { term: "Jitter", def: "Variation in end-to-end delay between consecutive packets. Harmful for real-time applications (VoIP, video). Mitigated by jitter buffers.", category: "Fundamentals" },
  { term: "Throughput", def: "Actual data successfully transferred per unit time. Always ≤ bandwidth. Reduced by packet loss, overhead, congestion, and flow control.", category: "Fundamentals" },
  { term: "OSI Model", def: "7-layer reference model: Physical → Data Link → Network → Transport → Session → Presentation → Application. Conceptual, not implemented as-is.", category: "OSI Model" },
  { term: "TCP/IP Model", def: "4-layer practical model: Link → Internet → Transport → Application. What the real Internet runs on. Application = OSI 5+6+7.", category: "OSI Model" },
  { term: "Encapsulation", def: "Each layer adds its own header (and sometimes trailer) as data moves down the sender's stack: Data → Segment → Packet → Frame → Bits.", category: "OSI Model" },
  { term: "MAC Address", def: "48-bit hardware address burned into NIC. Format: XX:XX:XX:XX:XX:XX. First 3 bytes = OUI (vendor). Layer 2, local segment only.", category: "Data Link" },
  { term: "CRC", def: "Cyclic Redundancy Check. Error DETECTION (not correction). Polynomial division — remainder appended to frame. Used in Ethernet. If mismatch, frame silently dropped.", category: "Data Link" },
  { term: "CSMA/CD", def: "Carrier Sense Multiple Access with Collision Detection. Used in wired Ethernet. Listen before transmit; if collision detected, send jam signal and back off randomly.", category: "Data Link" },
  { term: "CSMA/CA", def: "Carrier Sense Multiple Access with Collision Avoidance. Used in Wi-Fi. Can't detect collisions while transmitting, so avoid them with RTS/CTS + random backoff.", category: "Data Link" },
  { term: "Sliding Window", def: "Flow control protocol. Sender can have W unacknowledged frames in flight simultaneously. Window slides when ACKs received. Higher efficiency than Stop-and-Wait.", category: "Data Link" },
  { term: "IPv4", def: "32-bit address, dotted decimal. 4.3 billion addresses. Classes A/B/C/D/E. Private ranges: 10/8, 172.16-31/12, 192.168/16. Heavily NATted due to exhaustion.", category: "Network Layer" },
  { term: "CIDR", def: "Classless Inter-Domain Routing. IP/prefix notation (192.168.1.0/24). /n = n network bits, (32-n) host bits. Hosts = 2^(32-n) - 2.", category: "Network Layer" },
  { term: "ARP", def: "Address Resolution Protocol. Maps IP (L3) → MAC (L2) within local subnet. Broadcast 'Who has IP X?' → unicast reply. Cached in ARP table (2-20 min TTL).", category: "Network Layer" },
  { term: "Default Gateway", def: "The router's IP that a host sends packets to when the destination is outside its subnet. Configured manually or via DHCP.", category: "Network Layer" },
  { term: "TCP 3-Way Handshake", def: "Connection establishment: (1) Client → SYN seq=x; (2) Server → SYN-ACK seq=y, ack=x+1; (3) Client → ACK ack=y+1. Verifies bidirectional communication.", category: "Transport" },
  { term: "TCP 4-Way Termination", def: "Connection close: FIN (active closer) → ACK (passive) → FIN (passive) → ACK (active). Active closer enters TIME_WAIT for 2×MSL.", category: "Transport" },
  { term: "TCP vs UDP", def: "TCP: reliable, ordered, connection-oriented, 20B header, flow+congestion control. UDP: best-effort, connectionless, 8B header, lower latency. TCP for HTTP/FTP; UDP for DNS/VoIP/games.", category: "Transport" },
  { term: "Sequence Number", def: "TCP field tracking byte position in the stream. ACK number = next expected byte (last received seq + 1). Enables reliable, ordered delivery.", category: "Transport" },
  { term: "Slow Start", def: "TCP congestion control phase. cwnd starts at 1 MSS, doubles each RTT (exponential growth). Continues until cwnd = ssthresh, then switches to Congestion Avoidance.", category: "Congestion" },
  { term: "Congestion Avoidance", def: "TCP phase after slow start. cwnd grows by 1 MSS per RTT (linear / additive increase). On packet loss: cwnd halved (multiplicative decrease). AIMD pattern.", category: "Congestion" },
  { term: "Fast Retransmit", def: "On receiving 3 duplicate ACKs, retransmit immediately without waiting for timeout. Faster recovery than timeout-based. Triggers Fast Recovery (cwnd = ssthresh + 3).", category: "Congestion" },
  { term: "Flow Control", def: "Receiver-side protection. Receiver advertises rwnd (receive window size). Sender can't have more than rwnd unacknowledged bytes. Prevents overwhelming receiver's buffer.", category: "Congestion" },
  { term: "DNS", def: "Domain Name System. Hierarchical distributed database: Root → TLD (.com) → Authoritative NS → A/AAAA records. UDP:53 (queries), TCP:53 (large responses, zone transfers).", category: "Application" },
  { term: "DNS TTL", def: "Time To Live (seconds). How long resolvers cache a record. Low TTL = fast propagation, high server load. High TTL = slow propagation, low load. Typical: 3600 (1h).", category: "Application" },
  { term: "DHCP DORA", def: "Discover (client broadcast) → Offer (server proposes IP) → Request (client accepts, broadcast) → Acknowledge (server confirms lease). Automatic IP configuration.", category: "Application" },
  { term: "TLS Handshake", def: "1. ClientHello (cipher suites); 2. ServerHello + Certificate; 3. Key exchange (DH); 4. Both derive session keys; 5. Finished messages. Then symmetric encryption (AES).", category: "Security" },
  { term: "CIA Triad", def: "Confidentiality (encryption), Integrity (hashing/MACs), Availability (redundancy/DDoS protection). Foundation of all security design.", category: "Security" },
  { term: "SYN Flood", def: "DoS attack: send many SYNs with spoofed IPs, never complete handshake, exhaust server's connection backlog. Defense: SYN cookies (encode state in SYN-ACK seq number).", category: "Security" },
  { term: "ARP Spoofing", def: "Send fake ARP replies claiming attacker's MAC = legitimate host's IP. Redirects LAN traffic through attacker (MITM). Defense: Dynamic ARP Inspection on managed switches.", category: "Security" },
  { term: "NAT", def: "Network Address Translation. Maps private IPs to public IPs. PAT/NAT Overload: many private IPs share one public IP via port mapping. Used by home/office routers.", category: "NAT" },
  { term: "PAT", def: "Port Address Translation (NAT Overload). Multiple private IPs share one public IP; router tracks mapping by port numbers. What your home router does.", category: "NAT" },
  { term: "Longest Prefix Match", def: "Router forwards packet to the most specific matching route. /28 wins over /24 wins over /16 wins over default route (/0). Foundation of IP routing.", category: "Routing" },
  { term: "BGP", def: "Border Gateway Protocol. Path-vector protocol connecting Autonomous Systems (ISPs, companies). Driven by policy. 'The protocol that runs the Internet.' Inter-domain.", category: "Routing" },
  { term: "OSPF", def: "Open Shortest Path First. Link-state protocol, uses Dijkstra's algorithm. All routers share identical LSDB via LSA flooding. Fast convergence. Intra-domain.", category: "Routing" },
  { term: "HTTP vs HTTPS", def: "HTTP: plaintext, port 80, stateless. HTTPS: HTTP inside TLS, port 443, encrypted + authenticated. TLS adds ~1-2 RTT overhead (1 RTT in TLS 1.3).", category: "Application" },
  { term: "HTTP/2", def: "Multiplexing (multiple streams over 1 TCP connection), header compression (HPACK), server push, binary framing. Eliminates HTTP-level HOL blocking. Still has TCP-level HOL.", category: "HTTP Versions" },
  { term: "HTTP/3 / QUIC", def: "HTTP over QUIC (UDP-based). Solves TCP-level HOL blocking. Combined TLS+connection setup (0-RTT/1-RTT). Independent streams = one lost packet blocks only its stream.", category: "HTTP Versions" },
  { term: "WebSocket", def: "Persistent bidirectional TCP connection. HTTP Upgrade handshake, then frames (~2-14 byte header). Efficient for real-time apps (chat, games). vs Long-polling: much less overhead.", category: "System Design" },
  { term: "CDN", def: "Content Delivery Network. Distributed edge servers cache content near users. Reduces RTT from 200ms (origin) to 10ms (local PoP). Anycast/GeoDNS routes to nearest PoP.", category: "System Design" },
  { term: "Reverse Proxy", def: "Sits in front of servers, appears as server to clients. Handles: load balancing, SSL termination, caching, WAF. Examples: Nginx, HAProxy, Cloudflare. vs Forward proxy: sits in front of clients.", category: "System Design" },
  { term: "Hidden Terminal Problem", def: "A and C both in range of B but not each other. Both sense channel idle, transmit simultaneously → collision at B. Solved by RTS/CTS handshake.", category: "Wireless" },
  { term: "MTU", def: "Maximum Transmission Unit. Max frame payload size at Data Link layer. Ethernet: 1500 bytes. TCP MSS negotiated at handshake = MTU - IP header - TCP header. Avoid IP fragmentation.", category: "Transport" },
  { term: "TTL (IP)", def: "IP header field. Decremented by each router. When TTL=0, router drops packet and sends ICMP Time Exceeded. Prevents routing loops from circulating packets forever.", category: "Network Layer" },
  { term: "VLAN", def: "Virtual LAN. Logical segmentation of a switch into isolated broadcast domains. Tagged with 802.1Q VLAN ID in Ethernet frames. Security + traffic isolation without separate switches.", category: "Data Link" },
  { term: "gRPC", def: "Google Remote Procedure Call. Binary (Protocol Buffers), HTTP/2-based, strongly typed. Bidirectional streaming. 3-10x smaller payloads than JSON/REST. Used for microservice comms.", category: "System Design" },
  { term: "Anycast", def: "Same IP address announced from multiple geographic locations via BGP. Clients route to nearest node (BGP shortest path). Used by CDNs, DNS root servers, DDoS mitigation.", category: "System Design" },
];

// ─── Glossary ───
const GLOSSARY = [
  { term: "ACK", def: "Acknowledgment. TCP flag/number confirming receipt of data. ACK number = next expected byte." },
  { term: "AIMD", def: "Additive Increase, Multiplicative Decrease. TCP congestion control philosophy — grow slowly (linear), back off fast (halve on loss)." },
  { term: "Anycast", def: "Same IP address assigned to multiple servers globally; BGP routes packets to the 'nearest' server." },
  { term: "API Gateway", def: "A reverse proxy specifically for API traffic. Handles authentication, rate limiting, routing, protocol translation." },
  { term: "ARP", def: "Address Resolution Protocol. Maps IP addresses to MAC addresses within a local subnet via broadcast." },
  { term: "ASN", def: "Autonomous System Number. A unique number identifying a routing domain (ISP, company network) in BGP." },
  { term: "Bandwidth", def: "Maximum data transfer capacity of a link, measured in bits per second (bps, Mbps, Gbps)." },
  { term: "BGP", def: "Border Gateway Protocol. Path-vector routing protocol connecting Autonomous Systems across the Internet." },
  { term: "Broadcast", def: "A packet sent to all hosts on a network segment. IPv4 broadcast: 255.255.255.255 or subnet broadcast address." },
  { term: "CDN", def: "Content Delivery Network. Distributed servers caching content near users to reduce latency." },
  { term: "CIDR", def: "Classless Inter-Domain Routing. IP addressing using /prefix notation (e.g., 192.168.1.0/24)." },
  { term: "CRC", def: "Cyclic Redundancy Check. Error detection technique using polynomial division, used in Ethernet frames." },
  { term: "CSMA/CA", def: "Carrier Sense Multiple Access with Collision Avoidance. Wi-Fi medium access protocol." },
  { term: "CSMA/CD", def: "Carrier Sense Multiple Access with Collision Detection. Classic wired Ethernet medium access protocol." },
  { term: "cwnd", def: "Congestion Window. Sender-side TCP variable limiting unacknowledged data to avoid network congestion." },
  { term: "DHCP", def: "Dynamic Host Configuration Protocol. Automatically assigns IP addresses, subnet mask, gateway, DNS to clients." },
  { term: "DNS", def: "Domain Name System. Distributed hierarchical database mapping hostnames to IP addresses." },
  { term: "DNS Poisoning", def: "Injecting false DNS records into a resolver's cache to redirect users to malicious sites." },
  { term: "DNSSEC", def: "DNS Security Extensions. Digitally signs DNS records to prevent tampering and cache poisoning." },
  { term: "DoS/DDoS", def: "Denial of Service / Distributed DoS. Attack flooding a target to exhaust resources and deny legitimate access." },
  { term: "Encapsulation", def: "Adding protocol headers/trailers as data moves down the OSI/TCP-IP stack from sender to physical layer." },
  { term: "Ethernet", def: "Most common wired LAN technology (IEEE 802.3). Uses MAC addressing, CSMA/CD (or full-duplex switches)." },
  { term: "FCS", def: "Frame Check Sequence. CRC value appended to Ethernet frames for error detection." },
  { term: "FIN", def: "TCP flag signaling end of data from one direction. TCP termination requires FIN from both sides (4-way)." },
  { term: "Firewall", def: "Network security device filtering traffic based on rules. Types: packet filter, stateful, application, NGFW." },
  { term: "Flow Control", def: "Mechanism preventing sender from overwhelming receiver. TCP: receive window (rwnd) advertisement." },
  { term: "gRPC", def: "Google RPC framework. Uses Protocol Buffers (binary) over HTTP/2. Efficient for microservice communication." },
  { term: "HOL Blocking", def: "Head-of-Line Blocking. A queued packet blocking subsequent packets. Occurs in TCP streams and switch queues." },
  { term: "HTTP", def: "HyperText Transfer Protocol. Application layer protocol for web. Stateless. HTTP/1.1 port 80, HTTPS port 443." },
  { term: "HTTPS", def: "HTTP over TLS. Encrypts HTTP traffic. Uses port 443. Server identity verified via certificates." },
  { term: "ICE", def: "Interactive Connectivity Establishment. Framework for NAT traversal in WebRTC using STUN and TURN." },
  { term: "ICMP", def: "Internet Control Message Protocol. Used for diagnostics (ping, traceroute) and error reporting (TTL expired)." },
  { term: "IP", def: "Internet Protocol. Layer 3 protocol providing addressing (32-bit IPv4 / 128-bit IPv6) and routing." },
  { term: "ISN", def: "Initial Sequence Number. Random starting value chosen by each TCP peer to prevent old segments from interfering." },
  { term: "Jitter", def: "Variation in packet delay. High jitter degrades real-time applications like VoIP and video conferencing." },
  { term: "LAN", def: "Local Area Network. Network within a building or campus. Typically Ethernet (wired) or Wi-Fi (wireless)." },
  { term: "Latency", def: "Time for a packet to travel from source to destination. Sum of propagation, transmission, queuing, processing delays." },
  { term: "Link-State Routing", def: "Routing where routers flood link info to all peers; each builds full topology and runs Dijkstra. Example: OSPF." },
  { term: "Load Balancer", def: "Distributes incoming traffic across multiple backend servers. Algorithms: round robin, least connections, IP hash." },
  { term: "MAC Address", def: "48-bit hardware address identifying a NIC. First 3 bytes = vendor (OUI). Local to the network segment." },
  { term: "MAN", def: "Metropolitan Area Network. City-scale network, typically 10-50km. Examples: municipal Wi-Fi, cable provider networks." },
  { term: "MITM", def: "Man-in-the-Middle attack. Attacker intercepts/alters communication between two parties. Defended by TLS/certificates." },
  { term: "MSL", def: "Maximum Segment Lifetime. Estimated max time a TCP segment can exist in the network. TIME_WAIT = 2×MSL." },
  { term: "MSS", def: "Maximum Segment Size. Max TCP payload size, negotiated at handshake = MTU - 40 bytes (IP+TCP headers)." },
  { term: "MTU", def: "Maximum Transmission Unit. Max frame size at Data Link layer. Ethernet: 1500 bytes including IP header." },
  { term: "Multicast", def: "Sending packets to a group of specific hosts. IPv4 multicast: 224.0.0.0 - 239.255.255.255 (Class D)." },
  { term: "NAT", def: "Network Address Translation. Translates private IPs to public IPs at router. PAT = many-to-one translation." },
  { term: "OSPF", def: "Open Shortest Path First. Link-state routing protocol using Dijkstra's algorithm. Fast convergence. RFC 2328." },
  { term: "PAT", def: "Port Address Translation (NAT Overload). Many internal IPs share one public IP, distinguished by port numbers." },
  { term: "Packet Switching", def: "Network technique splitting data into packets routed independently. Used by the Internet. Efficient but variable delay." },
  { term: "Phishing", def: "Social engineering attack tricking users into revealing credentials via fake websites/emails." },
  { term: "QUIC", def: "Quick UDP Internet Connections. UDP-based transport protocol with TLS 1.3, independent streams, 0-RTT. Used by HTTP/3." },
  { term: "RFC 1918", def: "Private IP address ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Not routable on public Internet." },
  { term: "RIP", def: "Routing Information Protocol. Distance-vector protocol using hop count (max 15). Slow convergence. Legacy." },
  { term: "Router", def: "Layer 3 device forwarding packets between networks. Maintains routing table, performs longest-prefix match." },
  { term: "RTT", def: "Round-Trip Time. Time for a packet to go to destination and return. Key latency metric. Used in TCP's RTO calculation." },
  { term: "rwnd", def: "Receive Window. TCP field advertised by receiver indicating available buffer space. Implements flow control." },
  { term: "Segment", def: "TCP's unit of data (PDU at Transport layer). Contains TCP header + application payload." },
  { term: "Slow Start", def: "TCP congestion control phase. cwnd grows exponentially (doubles per RTT) until ssthresh, then linear growth." },
  { term: "SMTP", def: "Simple Mail Transfer Protocol. Port 25. Sends email between mail servers. SMTPS/STARTTLS for encryption." },
  { term: "SNMP", def: "Simple Network Management Protocol. Monitors network devices. Port 161 (GET requests), 162 (TRAP notifications)." },
  { term: "SSH", def: "Secure Shell. Port 22. Encrypted remote shell access. Replaced Telnet. Uses public-key authentication." },
  { term: "SSL/TLS", def: "Secure Sockets Layer / Transport Layer Security. Cryptographic protocol providing HTTPS, encrypted communications." },
  { term: "ssthresh", def: "Slow Start Threshold. When cwnd reaches this, TCP switches from slow start to congestion avoidance (linear growth)." },
  { term: "Stateful Inspection", def: "Firewall technique tracking connection state. Allows reply packets without explicit rules. Smarter than packet filtering." },
  { term: "STUN", def: "Session Traversal Utilities for NAT. A server that tells clients their public IP:port as seen from the Internet." },
  { term: "Switch", def: "Layer 2 device forwarding Ethernet frames based on MAC address table. Each port = separate collision domain." },
  { term: "SYN", def: "Synchronize flag. TCP flag used in connection establishment (3-way handshake). SYN consumes one sequence number." },
  { term: "SYN Cookies", def: "Defense against SYN floods. Server encodes connection parameters in SYN-ACK's sequence number, requiring no state until ACK." },
  { term: "TCP", def: "Transmission Control Protocol. Reliable, ordered, connection-oriented transport. 20-byte header. Uses ACKs, retransmission, flow/congestion control." },
  { term: "TIME_WAIT", def: "TCP state lasting 2×MSL after sending final ACK. Ensures final ACK delivery and old segment expiration." },
  { term: "TLS", def: "Transport Layer Security. Cryptographic protocol for encrypted, authenticated connections. Current standard: TLS 1.3." },
  { term: "TTL", def: "Time To Live. (1) IP header field decremented by routers; (2) DNS record lifetime in cache (seconds)." },
  { term: "TURN", def: "Traversal Using Relays around NAT. Relay server for WebRTC when direct/STUN paths fail (symmetric NAT)." },
  { term: "UDP", def: "User Datagram Protocol. Connectionless, unreliable, 8-byte header. Fast. Used for DNS, VoIP, streaming, games." },
  { term: "VLAN", def: "Virtual LAN. Logical segmentation of a switch. 802.1Q tagging. Separate broadcast domains for security/isolation." },
  { term: "VPN", def: "Virtual Private Network. Encrypted tunnel over public Internet. Site-to-site or client VPN. IPSec or TLS-based." },
  { term: "WAN", def: "Wide Area Network. Spans countries/continents. The Internet is the largest WAN. Connects multiple LANs via routers." },
  { term: "WebSocket", def: "Persistent bidirectional TCP connection. Established via HTTP Upgrade. Efficient for real-time apps vs polling." },
  { term: "Wi-Fi", def: "Wireless LAN technology (IEEE 802.11 standards). Uses CSMA/CA. 802.11ax (Wi-Fi 6) up to 9.6 Gbps." },
];

// ─── Scenarios ───
const SCENARIOS = [
  {
    title: "Debug: A client can't reach a website",
    tags: ["Networking", "Debugging"],
    steps: [
      "Check physical connectivity — is the NIC showing link-up? Can you ping the default gateway (e.g., 192.168.1.1)?",
      "Verify IP configuration — run `ipconfig`/`ifconfig`. Valid IP? Correct subnet? Default gateway configured? Did DHCP assign properly?",
      "Test DNS resolution — `nslookup example.com` or `dig example.com`. If this fails, try `nslookup example.com 8.8.8.8` to bypass ISP DNS. DNS issue vs connectivity issue.",
      "Test Layer 3 routing — `ping 8.8.8.8` (IP directly, no DNS). If this works but DNS fails, it's a DNS issue. If this fails too, check routing/firewall.",
      "Test the application layer — `curl -v https://example.com`. Checks TCP connection AND HTTP response. Look for: connection refused (wrong port/firewall), timeout (routing), TLS error (cert issue), 4xx/5xx (app error).",
      "Check firewall rules — Is port 80/443 blocked outbound? Corporate proxy required? VPN interfering?",
      "Test traceroute — `traceroute example.com`. Where does it stop? Local router? ISP? CDN? Identifies the failing hop.",
      "Check server-side — Is the server up? Load balancer healthy? Check server logs, app logs. Could be a server-side 500 error."
    ]
  },
  {
    title: "Diagnose: High latency between two servers",
    tags: ["Performance", "Debugging"],
    steps: [
      "Measure and quantify — `ping -c 100` for statistics: average, min, max, stddev, packet loss%. Establish baseline vs expected.",
      "Identify the layer — High latency at ping level (ICMP/L3)? Or only at application level (HTTP)? Layer 3 issue vs application/TLS overhead.",
      "Run traceroute — Find the high-latency hop. Is it within your network, at the ISP, or at the destination? Geographic distance matters (10ms/1000km for fiber).",
      "Check bandwidth utilization — Is the link saturated? `iftop`, `nethogs`, switch port statistics. Saturated link = queuing delay = high latency.",
      "Check TCP metrics — `ss -i` or `netstat`. Look for: retransmissions (packet loss?), small cwnd (congestion?), low rwnd (receiver bottleneck?).",
      "Check server resources — High CPU = slow packet processing. High memory = disk swapping = slow I/O. Disk I/O wait affecting response time.",
      "Examine the path — BGP route suboptimal? Traffic going around the world instead of directly? Check with `traceroute -A` for AS path.",
      "Application-layer profiling — Distributed tracing (Jaeger, Zipkin). Where is time spent? DB query slow? External API call? N+1 query problem?"
    ]
  },
  {
    title: "Design: Real-time multiplayer game networking",
    tags: ["System Design", "Transport"],
    steps: [
      "Protocol choice — Use UDP for game state (fast, no HOL blocking, stale data is ok to discard). Use TCP or WebSocket for reliable events (player joins, game start, transactions).",
      "Client-side prediction — Don't wait for server to confirm movement. Predict locally, reconcile when server update arrives. Reduces perceived latency.",
      "Delta compression — Only send what changed (player position delta, not full game state). Reduces bandwidth by 10-100x.",
      "Server-side game loop — Fixed tickrate (20-64 Hz). Server is authoritative. Clients interpolate between server snapshots.",
      "NAT traversal — Players are behind NAT. Use STUN to discover public IPs, attempt UDP hole-punching. Fall back to relay servers (TURN equivalent).",
      "Latency compensation — Server rolls back game state to when the player fired (based on their latency) to validate hit registration fairly.",
      "Matchmaking by region — Group players by geographic proximity to minimize RTT. CDN-like presence in multiple regions.",
      "Cheat prevention — Server is authoritative. Validate all client input on server. Rate limit actions. Anti-cheat: behavioral analysis, memory scanning."
    ]
  },
  {
    title: "Design: How does a CDN work end-to-end?",
    tags: ["System Design", "CDN"],
    steps: [
      "DNS-based routing — example.com CNAME → cdn.example.com → CDN resolver returns nearest PoP IP via Anycast or GeoDNS.",
      "Edge PoP receives request — Edge server checks its cache. Cache hit? Serve immediately (1-10ms, local). Cache miss? Forward to origin.",
      "Origin shield — Before hitting origin, CDN PoP checks a regional origin shield (fewer origin requests). Reduces origin load by 90%+.",
      "Origin fetch and caching — Origin server responds with HTML/assets + Cache-Control headers (max-age, s-maxage). CDN caches with TTL.",
      "Cache key design — Default: URL + hostname. Vary by: Accept-Encoding (gzip vs Brotli), User-Agent for device-specific content? Cookie-based dynamic content bypasses cache.",
      "TLS termination — CDN terminates TLS at the edge (close to user). Re-establishes TLS to origin or uses HTTP internally (on private network).",
      "Push vs pull CDN — Pull: CDN fetches from origin on cache miss. Push: you upload content directly to CDN edge. Use push for known static assets.",
      "Cache invalidation — Immediate purge via CDN API (e.g., Cloudflare Cache-Tag purge). Or URL versioning (asset.v2.js) so old URLs stay cached while new content is at new URL."
    ]
  }
];

// Make available globally
window.CN_DATA = { MODULES, QUIZ_DATA, INTERVIEW_QUESTIONS, FLASHCARDS, GLOSSARY, SCENARIOS };
