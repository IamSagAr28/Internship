export const flashcards = [
  { q: "Which OSI layer adds MAC address headers?", a: "Data Link Layer (Layer 2)" },
  { q: "What is the size of an IPv6 address?", a: "128 bits (16 bytes)" },
  { q: "Does UDP have flow control?", a: "No, UDP lacks flow control and congestion control." },
  { q: "What status code is returned on a successful WebSocket upgrade?", a: "101 Switching Protocols" },
  { q: "Which port does HTTPS use by default?", a: "Port 443" },
  { q: "What is the primary routing protocol between Autonomous Systems?", a: "BGP (Border Gateway Protocol)" },
  { q: "Which layer handles encryption, decryption, and data compression in the OSI model?", a: "Presentation Layer (Layer 6)" },
  { q: "What is the subnet mask for a /26 network?", a: "255.255.255.192" },
  { q: "What is a major page fault vs a minor page fault?", a: "Major requires reading from disk; minor finds the page already in RAM but unmapped." },
  { q: "Which protocol resolves IP addresses to physical MAC addresses?", a: "ARP (Address Resolution Protocol)" },
  { q: "What algorithm does OSPF use to find the shortest path?", a: "Dijkstra's Algorithm" },
  { q: "What does the TTL field in an IP header do?", a: "Prevents packets from looping infinitely by decrementing at each hop and discarding at 0." }
];

export const comparisons = [
  {
    title: "TCP vs UDP",
    headers: ["Feature", "TCP", "UDP"],
    rows: [
      ["Connection", "Connection-oriented (Requires 3-way handshake)", "Connectionless (Send and forget)"],
      ["Reliability", "Guaranteed delivery, in-order reassembly", "Unreliable, packets can be lost/out-of-order"],
      ["Header Size", "20 to 60 bytes", "8 bytes (fixed size)"],
      ["Flow & Congestion", "Yes (Sliding window, Slow start, AIMD)", "None"],
      ["Speed", "Slower (due to overhead & checks)", "Faster (minimal latency)"],
      ["Use Cases", "Web (HTTP), Email (SMTP), Databases", "Video calls (Zoom), DNS, Gaming"]
    ]
  },
  {
    title: "OSI vs TCP/IP",
    headers: ["Metric", "OSI Model", "TCP/IP Model"],
    rows: [
      ["Origin", "Developed by ISO (Academic/Reference)", "Developed by ARPANET (Practical implementation)"],
      ["Number of Layers", "7 Layers", "4 Layers (or 5 depending on representation)"],
      ["Upper Layers", "Splits into Application, Presentation, Session", "Combines into single Application layer"],
      ["Lower Layers", "Splits into Physical and Data Link", "Combines into Network Access / Link layer"],
      ["Usage", "Theoretical model to understand flow", "Real protocol suite powering the internet"]
    ]
  },
  {
    title: "HTTP/1.1 vs HTTP/2 vs HTTP/3",
    headers: ["Feature", "HTTP/1.1", "HTTP/2", "HTTP/3"],
    rows: [
      ["Transport Protocol", "TCP", "TCP", "UDP (via QUIC)"],
      ["Multiplexing", "No (HOL blocking at application layer)", "Yes (Binary framing, single TCP connection)", "Yes (Fully independent streams)"],
      ["Header Compression", "No (Plaintext headers)", "Yes (HPACK)", "Yes (QPACK)"],
      ["Head-of-Line Blocking", "Suffers from both App & TCP HOL", "Suffers from TCP HOL on packet loss", "Completely resolved (no HOL blocking)"],
      ["Handshake Latency", "1 RTT TCP + 1 RTT TLS (2 RTT)", "1 RTT TCP + 1 RTT TLS (2 RTT)", "0 to 1 RTT (combined connection + TLS)"]
    ]
  }
];

export const faqs = [
  {
    q: "What is the difference between latency, bandwidth, and throughput?",
    a: "Bandwidth is the maximum theoretical capacity of a link (e.g. 1 Gbps fiber). Latency is the round-trip transit delay for a packet to travel (e.g. 20ms). Throughput is the actual speed of successful data delivery under current congestion and protocols."
  },
  {
    q: "What is the role of ARP, and where does it reside?",
    a: "ARP (Address Resolution Protocol) maps logical IP addresses to physical MAC hardware addresses. It sits at the boundary of Layer 2 (Data Link) and Layer 3 (Network). When a machine needs to deliver a packet locally, it broadcasts an ARP request to query which MAC matches the target IP."
  },
  {
    q: "Why does the TLS handshake encrypt with symmetric keys after using asymmetric keys?",
    a: "Asymmetric cryptography (public/private key pairs) requires heavy mathematical calculations (modular exponentiation) which would overheat CPU cores if used to encrypt every packet of a gigabyte download. Symmetric cryptography (AES/ChaCha20) is 1000x faster. TLS uses asymmetric keys initially to authenticate the server and safely generate a symmetric key, then uses that symmetric key for bulk data encryption."
  },
  {
    q: "What is the difference between a forward proxy and a reverse proxy?",
    a: "A forward proxy represents client machines, hiding client IPs and caching/filtering outgoing web traffic. A reverse proxy represents server machines, standing in front of backend servers to handle load balancing, caching, SSL/TLS termination, and web application firewall security."
  },
  {
    q: "What is NAT (Network Address Translation) and why do we use it?",
    a: "NAT is a mechanism on routers that translates multiple private local IP addresses (RFC 1918) into a single public IP address before forwarding traffic to the internet. We use it because IPv4 addresses are exhausted. NAT allows home and corporate networks to reuse millions of private IPs locally while sharing one public gateway IP."
  },
  {
    q: "Explain TCP sliding window flow control.",
    a: "Sliding window is a mechanism where the receiver advertises its current free buffer space as the 'Receive Window' (rwnd) inside TCP header ACKs. The sender is restricted to sending no more bytes than this advertised window, adjusting its transmission size dynamically to prevent buffer overflow at the receiver."
  },
  {
    q: "Explain how OSPF and BGP routing protocols differ.",
    a: "OSPF is an Interior Gateway Protocol (IGP) operating inside a single administrative domain using Dijkstra's Link-State algorithm to route via lowest cost paths. BGP is the Exterior Gateway Protocol (EGP) routing traffic across different ISPs and Autonomous Systems worldwide using path-vector policies based on AS-hops and routing rules."
  },
  {
    q: "What happens during a SYN flood attack and how do SYN cookies mitigate it?",
    a: "In a SYN flood, an attacker sends thousands of SYN packets with spoofed IPs. The server responds with SYN-ACK and allocates memory resources to track this half-open connection, running out of memory. SYN cookies mitigate this by encoding the connection parameters cryptographically inside the sequence number of the SYN-ACK, letting the server allocate zero memory until the client returns the final ACK containing the verified cookie."
  }
];

export const rapidNotes = `
### Core Memory Rules

1. **MAC Address vs IP Address**:
   * MAC address is physical, burned into the network card (NIC), and never changes. Used for local hops (Layer 2).
   * IP address is logical, assigned by the network, and changes as you move. Used for end-to-end routing (Layer 3).

2. **Sockets**:
   * A Socket is an endpoint defined by \`IP Address + Port Number\`.
   * A TCP connection is uniquely mapped to a **4-tuple**: \`(Src IP, Src Port, Dst IP, Dst Port)\`.

3. **HTTP Status Shortcuts**:
   * \`2xx\` = Success (200 OK, 201 Created)
   * \`3xx\` = Redirect (301 Permanent, 302 Temporary)
   * \`4xx\` = Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found)
   * \`5xx\` = Server Error (500 Internal Error, 502 Bad Gateway, 503 Service Unavailable)

4. **Layer Protocols**:
   * **Application**: HTTP, DNS, DHCP, SMTP, SSH, WebSockets.
   * **Transport**: TCP, UDP.
   * **Network**: IP, ICMP.
   * **Data Link**: Ethernet, Wi-Fi (802.11), ARP.
   * **Physical**: Bits, fiber optics, RJ45 ports.
`;
