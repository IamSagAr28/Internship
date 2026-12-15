// ===================================================
// Computer Networks Mastery — Module Content
// Rich HTML content for each learning module
// ===================================================

// ─── FUNDAMENTALS ───
function renderFundamentals() {
  return `
    <h2>What is a Computer Network?</h2>
    <p>A <strong>computer network</strong> is a collection of interconnected devices (nodes) that communicate using agreed-upon rules called <em>protocols</em>. Understanding networks means understanding the language computers speak to each other.</p>

    <div class="callout tip">
      <div class="callout-title">💡 The Road Analogy</div>
      <p>Think of a network like a highway system. <strong>Bandwidth</strong> = number of lanes (capacity). <strong>Latency</strong> = speed limit + traffic lights (delay). <strong>Throughput</strong> = actual cars flowing per hour (real output). High bandwidth with high latency is like a 10-lane highway with a 200ms red light at every junction — capacity is there, but you can't use it efficiently.</p>
    </div>

    <h2>Core Metrics</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Metric</th><th>Definition</th><th>Unit</th><th>Interview Gotcha</th></tr></thead>
        <tbody>
          <tr><td><strong>Bandwidth</strong></td><td>Theoretical max capacity of a link</td><td>bps, Mbps, Gbps</td><td>It's a CAPACITY, not a speed</td></tr>
          <tr><td><strong>Latency</strong></td><td>Time for one packet to travel source → destination</td><td>milliseconds (ms)</td><td>Sum of 4 delays (see below)</td></tr>
          <tr><td><strong>Throughput</strong></td><td>Actual data delivered per unit time</td><td>bps (actual)</td><td>Always ≤ bandwidth. Reduced by loss/overhead</td></tr>
          <tr><td><strong>Jitter</strong></td><td>Variation in packet delay over time</td><td>ms (stddev)</td><td>Kills VoIP even with low avg latency</td></tr>
          <tr><td><strong>Packet Loss</strong></td><td>% of packets that don't reach destination</td><td>%</td><td>TCP retransmits; UDP just drops</td></tr>
          <tr><td><strong>RTT</strong></td><td>Round-Trip Time (ping + pong)</td><td>ms</td><td>= 2× one-way latency (approximately)</td></tr>
        </tbody>
      </table>
    </div>

    <h3>The 4 Components of Latency</h3>
    <div class="card">
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;">
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 16px;">
          <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">1. Propagation Delay</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Time for signal to travel distance. Speed of light in fiber ≈ 2×10⁸ m/s. NYC→London ≈ 35ms minimum.</div>
        </div>
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 16px;">
          <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 8px;">2. Transmission Delay</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Time to push all packet bits onto the wire. = Packet size / Bandwidth. 1 MB packet on 1 Mbps link = 8 seconds!</div>
        </div>
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 16px;">
          <div style="font-weight: 700; color: var(--amber); margin-bottom: 8px;">3. Queuing Delay</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Time waiting in router queue. Variable, depends on congestion. Can spike from 0 to seconds during load.</div>
        </div>
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 16px;">
          <div style="font-weight: 700; color: var(--green); margin-bottom: 8px;">4. Processing Delay</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Time for router to read header, look up routing table, error-check. Usually microseconds.</div>
        </div>
      </div>
    </div>

    <h3>Worked Example: Bandwidth-Delay Product</h3>
    <div class="card">
      <p>The <strong>bandwidth-delay product (BDP)</strong> = bandwidth × RTT. It tells you how much data is "in flight" at any moment:</p>
      <pre><code>BDP = 100 Mbps × 0.040s (40ms RTT)
    = 4,000,000 bits = 500 KB

This means your TCP window must be at least 500 KB
to fully utilize a 100 Mbps link with 40ms RTT.
A 64 KB window (old TCP default) leaves 87% of bandwidth unused!</code></pre>
      <p>This is why TCP window scaling and modern congestion control algorithms matter for high-bandwidth, long-distance links.</p>
    </div>

    <h2>Network Types by Scale</h2>
    <div class="viz-container" id="network-scale-viz">
      <div class="viz-title">Network Scale Comparison</div>
      <div style="display: flex; align-items: flex-end; gap: 16px; flex-wrap: wrap;">
        ${[
          { label: 'PAN', full: 'Personal Area Network', range: 'Meters', example: 'Bluetooth headset, USB', color: '#6366f1', h: 60 },
          { label: 'LAN', full: 'Local Area Network', range: 'Up to 1 km', example: 'Office Ethernet, Wi-Fi', color: '#22d3ee', h: 120 },
          { label: 'MAN', full: 'Metropolitan Area Network', range: '~50 km', example: 'City-wide ISP, cable TV', color: '#10b981', h: 190 },
          { label: 'WAN', full: 'Wide Area Network', range: 'Unlimited', example: 'The Internet, MPLS', color: '#f59e0b', h: 250 },
        ].map(n => `
          <div style="text-align: center; flex: 1; min-width: 120px;">
            <div style="height: ${n.h}px; background: linear-gradient(0deg, ${n.color}40, ${n.color}20); border: 1.5px solid ${n.color}; border-radius: var(--radius-md) var(--radius-md) 0 0; display: flex; align-items: center; justify-content: center;">
              <span style="font-size: 1.5rem; font-weight: 900; color: ${n.color};">${n.label}</span>
            </div>
            <div style="background: var(--bg-elevated); border: 1px solid var(--border); border-top: none; border-radius: 0 0 var(--radius-md) var(--radius-md); padding: 10px; font-size: 0.78rem;">
              <div style="font-weight: 600; color: var(--text-secondary); margin-bottom: 4px;">${n.full}</div>
              <div style="color: ${n.color}; font-weight: 700; margin-bottom: 4px;">${n.range}</div>
              <div style="color: var(--text-muted);">${n.example}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is the difference between bandwidth and latency? Give a real-world example where high bandwidth still feels slow."</li>
        <li>"You have a 1 Gbps link to a server 200ms away. What is the maximum theoretical throughput of a single TCP connection with a 64 KB receive window?"</li>
        <li>"Explain jitter and why it matters more for a Zoom call than for downloading a file."</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>"Bandwidth and speed are the same thing" — No! Speed implies rate, bandwidth is capacity. A busy highway (high bandwidth/lanes) can still be slow (congested).</li>
        <li>Confusing latency with throughput — latency is ONE packet's delay; throughput is the rate of MANY packets.</li>
        <li>Forgetting that 1 byte = 8 bits when calculating transfer times.</li>
      </ul>
    </div>
  `;
}

// ─── OSI MODEL ───
function renderOSI() {
  return `
    <h2>Why Two Models?</h2>
    <p>The <strong>OSI Model</strong> (Open Systems Interconnection) was designed by ISO as a universal reference for how networks should work. It has 7 layers — more conceptually clean, rarely implemented exactly. The <strong>TCP/IP Model</strong> is what the real Internet runs. It was built pragmatically around actual protocols (IP, TCP).</p>

    <div class="callout tip">
      <div class="callout-title">💡 Quick Mnemonic</div>
      <p><strong>Bottom-up:</strong> "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application)<br>
      <strong>Top-down:</strong> "All People Seem To Need Data Processing"</p>
    </div>

    <h2>Interactive OSI Layer Stack</h2>
    <div class="viz-container">
      <div class="viz-title">OSI Model — Click any layer to expand</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; align-items: start;">
        <div>
          <div style="text-align: center; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-bottom: 8px;">OSI Model (7 Layers)</div>
          <div class="osi-stack" id="osi-stack">
            ${[
              { n:7, name:'Application', pdu:'Data', color:'#3b82f6', protocols:'HTTP, HTTPS, FTP, SMTP, DNS, SSH', detail:'Provides network services directly to applications. Defines the protocol apps use to communicate. Does NOT include the application itself.' },
              { n:6, name:'Presentation', pdu:'Data', color:'#6366f1', protocols:'TLS/SSL, JPEG, ASCII, Encryption, Compression', detail:'Data translation, encryption, and compression. Ensures data from one system can be read by another regardless of format differences.' },
              { n:5, name:'Session', pdu:'Data', color:'#8b5cf6', protocols:'NetBIOS, PPTP, RPC', detail:'Manages sessions (connections) between applications. Establishes, maintains, and terminates sessions. Think: login sessions, checkpointing.' },
              { n:4, name:'Transport', pdu:'Segment/Datagram', color:'#10b981', protocols:'TCP, UDP, SCTP', detail:'End-to-end delivery, error recovery, flow control, congestion control. TCP = reliable, ordered. UDP = fast, best-effort. Port numbers live here.' },
              { n:3, name:'Network', pdu:'Packet', color:'#f59e0b', protocols:'IP, ICMP, OSPF, BGP, ARP', detail:'Logical addressing (IP), routing across multiple networks. Routers operate here. Responsible for end-to-end packet delivery across internetworks.' },
              { n:2, name:'Data Link', pdu:'Frame', color:'#f97316', protocols:'Ethernet, Wi-Fi (802.11), PPP, ARP', detail:'Node-to-node delivery within a local network. MAC addressing, framing, error detection (CRC), access control (CSMA/CD, CSMA/CA). Switches operate here.' },
              { n:1, name:'Physical', pdu:'Bits', color:'#ef4444', protocols:'Ethernet cables, Wi-Fi radio, Fiber, USB', detail:'Raw bit transmission — electrical signals, light pulses, or radio waves. Defines voltage levels, pin layouts, cable specs, modulation.' },
            ].map(l => `
              <div class="osi-layer" style="background: ${l.color}20; border-left: 4px solid ${l.color};" onclick="this.classList.toggle('active')">
                <div class="osi-layer-num" style="background: ${l.color}; color: white; width: 32px; text-align: center; padding: 14px 6px;">${l.n}</div>
                <div class="osi-layer-name">${l.name}</div>
                <div class="osi-layer-pdu">${l.pdu}</div>
                <div class="osi-layer-detail">
                  <strong>Protocols:</strong> ${l.protocols}<br>
                  <strong>Function:</strong> ${l.detail}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div>
          <div style="text-align: center; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-bottom: 8px;">TCP/IP Model (4 Layers)</div>
          <div style="display: flex; flex-direction: column; gap: 4px;">
            ${[
              { name: 'Application', span: '(OSI 5+6+7)', color: '#3b82f6', examples: 'HTTP, DNS, SMTP, FTP', h: '108px' },
              { name: 'Transport', span: '(OSI 4)', color: '#10b981', examples: 'TCP, UDP', h: '52px' },
              { name: 'Internet', span: '(OSI 3)', color: '#f59e0b', examples: 'IP, ICMP, ARP', h: '52px' },
              { name: 'Link', span: '(OSI 1+2)', color: '#f97316', examples: 'Ethernet, Wi-Fi, PPP', h: '76px' },
            ].map(l => `
              <div style="background: ${l.color}20; border: 1.5px solid ${l.color}; border-radius: var(--radius-sm); padding: 12px 16px; height: ${l.h}; display: flex; flex-direction: column; justify-content: center;">
                <div style="font-weight: 700; color: ${l.color};">${l.name} <span style="font-size: 0.72rem; color: var(--text-muted);">${l.span}</span></div>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">${l.examples}</div>
              </div>
            `).join('')}
          </div>
          <div style="margin-top: 16px; padding: 12px; background: var(--bg-elevated); border-radius: var(--radius-md); font-size: 0.82rem; color: var(--text-muted);">
            <strong style="color: var(--text-secondary);">Key mapping:</strong><br>
            TCP/IP Application = OSI 7+6+5<br>
            TCP/IP Transport = OSI 4<br>
            TCP/IP Internet = OSI 3<br>
            TCP/IP Link = OSI 2+1
          </div>
        </div>
      </div>
    </div>

    <h2>Encapsulation — The Real Journey of Data</h2>
    <div class="viz-container" id="encap-viz">
      <div class="viz-title">Packet Encapsulation (Sender → Receiver)</div>
      <div id="encap-anim" style="overflow-x: auto; padding: 8px 0;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="runEncapAnimation()">▶ Animate</button>
      </div>
    </div>

    <h3>Layer-by-Layer with Headers</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Layer</th><th>PDU Name</th><th>Header Added</th><th>Example Content</th></tr></thead>
        <tbody>
          <tr><td><span style="color: var(--l7);">Layer 7 — Application</span></td><td>Message / Data</td><td>HTTP headers (method, path, host, cookies)</td><td>GET /index.html HTTP/1.1</td></tr>
          <tr><td><span style="color: var(--l4);">Layer 4 — Transport</span></td><td>Segment (TCP) / Datagram (UDP)</td><td>Src/Dst Port, Seq/Ack #, Flags, Window</td><td>src:54321 dst:443 SYN seq=1000</td></tr>
          <tr><td><span style="color: var(--l3);">Layer 3 — Network</span></td><td>Packet</td><td>Src/Dst IP, TTL, Protocol, Checksum</td><td>src:192.168.1.5 dst:93.184.216.34</td></tr>
          <tr><td><span style="color: var(--l2);">Layer 2 — Data Link</span></td><td>Frame</td><td>Src/Dst MAC, EtherType (header) + FCS/CRC (trailer)</td><td>src:AA:BB:CC dst:00:11:22 + CRC</td></tr>
          <tr><td><span style="color: var(--l1);">Layer 1 — Physical</span></td><td>Bits</td><td>No header — just encoding scheme</td><td>01101001 01110100… (electrical/optical/radio)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"At which OSI layer does a router operate? A switch?"</li>
        <li>"Where does TLS operate in the OSI model?"</li>
        <li>"Walk me through what happens when an Ethernet frame arrives at a router."</li>
        <li>"Why do we need two models — OSI and TCP/IP?"</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>Saying "routers are Layer 3 only" — modern routers/firewalls inspect up to Layer 7.</li>
        <li>Placing ARP strictly at Layer 2 or Layer 3 — it straddles both (uses L3 IP addresses, operates at L2 with broadcasts).</li>
        <li>Confusing SSL (deprecated) with TLS (current). In interviews say TLS, not SSL.</li>
      </ul>
    </div>
  `;
}

// ─── TOPOLOGIES ───
function renderTopologies() {
  return `
    <h2>Network Topologies</h2>
    <p>A network topology defines how nodes are physically or logically connected. The physical topology is how cables/signals actually run. The logical topology is how data flows.</p>

    <div class="viz-container">
      <div class="viz-title">Interactive Topology Diagram</div>
      <div class="topo-tabs">
        <button class="topo-tab active" onclick="showTopo('star', this)">⭐ Star</button>
        <button class="topo-tab" onclick="showTopo('bus', this)">🚌 Bus</button>
        <button class="topo-tab" onclick="showTopo('ring', this)">💍 Ring</button>
        <button class="topo-tab" onclick="showTopo('mesh', this)">🕸️ Mesh</button>
        <button class="topo-tab" onclick="showTopo('hybrid', this)">🔀 Hybrid</button>
      </div>
      <div id="topo-canvas" style="height: 300px; position: relative; margin-bottom: 16px;"></div>
      <div id="topo-info" class="card" style="margin: 0;"></div>
    </div>

    <h2>Comparison Table</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Topology</th><th>Pros</th><th>Cons</th><th>Real-world Use</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Star</strong></td>
            <td>Easy to manage; single node failure doesn't affect others; easy to add nodes; high performance with switch</td>
            <td>Central switch = single point of failure for entire LAN; more cable than bus</td>
            <td>Modern office LAN (Ethernet switches); Wi-Fi (all devices → AP)</td>
          </tr>
          <tr>
            <td><strong>Bus</strong></td>
            <td>Cheap, minimal cabling; easy to add nodes</td>
            <td>Backbone failure = all down; collisions; hard to troubleshoot; limited length</td>
            <td>Legacy 10BASE5/10BASE2 Ethernet (1980s–90s)</td>
          </tr>
          <tr>
            <td><strong>Ring</strong></td>
            <td>Predictable performance; no collisions (token); equal access</td>
            <td>Single break disrupts ring; slower to add nodes; troubleshoot harder</td>
            <td>Token Ring (legacy); SONET/SDH (dual ring for redundancy)</td>
          </tr>
          <tr>
            <td><strong>Mesh (Full)</strong></td>
            <td>Extremely fault-tolerant; multiple paths; no single point of failure</td>
            <td>n(n-1)/2 links = very expensive; complex management; overkill for most LANs</td>
            <td>Internet backbone; critical military/financial networks; partial mesh in ISPs</td>
          </tr>
          <tr>
            <td><strong>Hybrid</strong></td>
            <td>Best of multiple topologies; scalable</td>
            <td>Complex design and management</td>
            <td>Enterprise networks: star-of-stars (access→distribution→core)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>Physical vs Logical Topology</h3>
    <div class="card">
      <p><strong>Physical topology:</strong> How cables actually run.</p>
      <p><strong>Logical topology:</strong> How data flows.</p>
      <p>Example: Modern Ethernet with switches is <em>physically star</em> (all cables run to a switch) but <em>logically behaves like a switched-bus</em> (shared broadcast domain). Token Ring was physically ring but the token circulated logically in a ring. This distinction comes up in interviews!</p>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"In a star topology, what happens if the central switch fails?"</li>
        <li>"How many links does a full mesh of 10 nodes require?" (Answer: 10×9/2 = 45)</li>
        <li>"What topology does the Internet use?" (Partial mesh at the core; hierarchical star for users)</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>Saying modern Ethernet is a bus — it's a <em>physical</em> star (switch-based), even though historically it was a shared bus.</li>
        <li>Forgetting that mesh has O(n²) link complexity.</li>
      </ul>
    </div>
  `;
}

// ─── SWITCHING ───
function renderSwitching() {
  return `
    <h2>Transmission Media</h2>
    <h3>Guided (Wired) Media</h3>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Medium</th><th>Max Speed</th><th>Max Distance</th><th>Pros</th><th>Cons</th></tr></thead>
        <tbody>
          <tr><td><strong>UTP Cat5e</strong></td><td>1 Gbps</td><td>100m</td><td>Cheap, common</td><td>Susceptible to EMI, short range</td></tr>
          <tr><td><strong>UTP Cat6a</strong></td><td>10 Gbps</td><td>100m</td><td>Fast, affordable</td><td>Thicker, less flexible</td></tr>
          <tr><td><strong>Coaxial</strong></td><td>10 Gbps</td><td>500m+</td><td>Better shielding</td><td>Stiffer, heavier</td></tr>
          <tr><td><strong>Single-mode Fiber</strong></td><td>100+ Gbps</td><td>80+ km</td><td>Massive bandwidth, immune to EMI</td><td>Expensive, fragile</td></tr>
          <tr><td><strong>Multi-mode Fiber</strong></td><td>10 Gbps</td><td>550m</td><td>Cheaper than SM fiber, fast</td><td>Modal dispersion limits range</td></tr>
        </tbody>
      </table>
    </div>

    <h2>Switching Techniques</h2>
    <div class="viz-container">
      <div class="viz-title">Switching Methods Comparison</div>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px;">
        <div class="card" style="border-color: var(--cyan); margin: 0;">
          <div style="color: var(--cyan); font-weight: 700; margin-bottom: 10px;">⚡ Circuit Switching</div>
          <p style="font-size: 0.88rem; color: var(--text-muted);">A dedicated physical path is reserved from sender to receiver for the entire duration of communication.</p>
          <ul style="font-size: 0.85rem; color: var(--text-secondary); margin-left: 16px;">
            <li>Example: Traditional PSTN phone calls</li>
            <li>✅ Guaranteed bandwidth, no delay variation</li>
            <li>❌ Wasteful when no data — reserved capacity goes unused</li>
            <li>❌ Setup time required before communication</li>
          </ul>
        </div>
        <div class="card" style="border-color: var(--green); margin: 0;">
          <div style="color: var(--green); font-weight: 700; margin-bottom: 10px;">📦 Packet Switching</div>
          <p style="font-size: 0.88rem; color: var(--text-muted);">Data is broken into packets routed independently, potentially via different paths, reassembled at destination.</p>
          <ul style="font-size: 0.85rem; color: var(--text-secondary); margin-left: 16px;">
            <li>Example: The Internet (IP)</li>
            <li>✅ Efficient (statistical multiplexing), resilient</li>
            <li>✅ No wasted reserved capacity</li>
            <li>❌ Variable delay (jitter), no QoS guarantee</li>
          </ul>
        </div>
        <div class="card" style="border-color: var(--amber); margin: 0;">
          <div style="color: var(--amber); font-weight: 700; margin-bottom: 10px;">📨 Message Switching</div>
          <p style="font-size: 0.88rem; color: var(--text-muted);">The entire message is stored at each intermediate node, then forwarded ("store-and-forward" for whole messages).</p>
          <ul style="font-size: 0.85rem; color: var(--text-secondary); margin-left: 16px;">
            <li>Example: Early email systems, telegraph</li>
            <li>✅ No path needs to be pre-established</li>
            <li>❌ Very high latency for large messages</li>
            <li>❌ Requires large storage at each node</li>
          </ul>
        </div>
      </div>
    </div>

    <h3>Why the Internet Chose Packet Switching</h3>
    <div class="card">
      <p>The Internet's designers faced a choice. They chose packet switching for compelling reasons:</p>
      <ol style="color: var(--text-secondary); margin-left: 20px;">
        <li style="margin-bottom: 8px;"><strong>Statistical Multiplexing:</strong> Many users share the same link. When one user is idle (reading an email), others can use the capacity. Circuit switching wastes this.</li>
        <li style="margin-bottom: 8px;"><strong>Resilience:</strong> If a link fails, packets can be rerouted automatically. Arpanet was designed to survive nuclear attacks — packet routing makes this possible.</li>
        <li style="margin-bottom: 8px;"><strong>Incremental scaling:</strong> Add more links/routers and the network grows without coordinated capacity planning.</li>
        <li style="margin-bottom: 8px;"><strong>No call setup delay:</strong> Send the first packet immediately, no need to reserve a path first.</li>
      </ol>
      <p>Trade-off: No guaranteed QoS. Solutions: MPLS traffic engineering, Differentiated Services (DiffServ), QoS queuing — all layer QoS on top of packet switching.</p>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Why does the Internet use packet switching instead of circuit switching?"</li>
        <li>"What is store-and-forward switching? Where is it used?"</li>
        <li>"What is MPLS and how does it bridge packet and circuit switching?" (Advanced)</li>
      </ul>
    </div>
  `;
}

// ─── DATA LINK ───
function renderDataLink() {
  return `
    <h2>Data Link Layer Responsibilities</h2>
    <p>The Data Link Layer (Layer 2) handles <strong>node-to-node delivery</strong> within a local network segment. It's what makes Ethernet and Wi-Fi work. Think of it as the "local delivery" layer — it gets your frame from one device to the next device (not necessarily the final destination).</p>

    <div class="card">
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px;">
        ${['🖧 Framing — Organize bits into frames with clear start/end', '📍 MAC Addressing — Hardware addresses for local delivery', '🔍 Error Detection — CRC/parity catch corrupted frames', '🚦 Flow Control — Prevent sender from overwhelming receiver', '📡 Media Access — Who transmits when (CSMA/CD, CSMA/CA)'].map(item => `
          <div style="background: var(--bg-elevated); border-radius: var(--radius-sm); padding: 12px; font-size: 0.85rem; color: var(--text-secondary);">${item}</div>
        `).join('')}
      </div>
    </div>

    <h2>MAC Addressing</h2>
    <div class="viz-container">
      <div class="viz-title">MAC Address Structure</div>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 1.1rem; text-align: center; margin: 16px 0;">
        <span style="background: rgba(99,102,241,0.2); border: 1px solid var(--accent); padding: 6px 12px; border-radius: 4px; color: var(--accent-light);">00:1A:2B</span>
        <span style="color: var(--text-muted); padding: 0 8px;">:</span>
        <span style="background: rgba(34,211,238,0.15); border: 1px solid var(--cyan); padding: 6px 12px; border-radius: 4px; color: var(--cyan);">3C:4D:5E</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; text-align: center; font-size: 0.85rem; color: var(--text-muted);">
        <div><span style="color: var(--accent-light); font-weight: 700;">OUI (Bytes 1-3)</span><br>Organizationally Unique Identifier<br>Assigned to vendor by IEEE<br>e.g., Apple, Intel, Cisco</div>
        <div><span style="color: var(--cyan); font-weight: 700;">Device ID (Bytes 4-6)</span><br>Assigned by manufacturer<br>Globally unique per device<br>Burned into NIC (can be spoofed)</div>
      </div>
    </div>

    <h2>Error Detection</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Technique</th><th>How It Works</th><th>Detects</th><th>Corrects?</th><th>Used In</th></tr></thead>
        <tbody>
          <tr><td><strong>Parity Bit</strong></td><td>Add 1 bit to make total 1s even (even parity) or odd</td><td>Single-bit errors only</td><td>❌ No</td><td>Simple serial comms</td></tr>
          <tr><td><strong>Checksum</strong></td><td>Sum all data bytes, take 1's complement, append</td><td>Most bit errors (some miss)</td><td>❌ No</td><td>TCP, UDP, IP headers</td></tr>
          <tr><td><strong>CRC (Ethernet)</strong></td><td>Polynomial division — append remainder</td><td>Burst errors very reliably</td><td>❌ No</td><td>Ethernet, Wi-Fi</td></tr>
          <tr><td><strong>Hamming Code</strong></td><td>Multiple redundant parity bits at power-of-2 positions</td><td>Single + double bit errors</td><td>✅ Single-bit errors</td><td>ECC RAM, some storage</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout tip">
      <div class="callout-title">💡 CRC vs Checksum</div>
      <p>CRC catches burst errors that checksums miss. If bits 5, 6, 7, 8 are all corrupted, the errors might cancel out in a checksum (e.g., +1 and -1 = 0). CRC polynomial division catches these patterns reliably. That's why Ethernet uses CRC-32, not a checksum.</p>
    </div>

    <h2>Flow Control Protocols</h2>
    <div class="viz-container" id="flow-viz">
      <div class="viz-title">Stop-and-Wait vs Sliding Window</div>
      <div class="topo-tabs">
        <button class="topo-tab active" onclick="showFlowViz('saw', this)">Stop-and-Wait</button>
        <button class="topo-tab" onclick="showFlowViz('sw', this)">Sliding Window (GBN)</button>
        <button class="topo-tab" onclick="showFlowViz('sr', this)">Selective Repeat</button>
      </div>
      <div id="flow-content"></div>
    </div>

    <h3>Efficiency Formula</h3>
    <div class="card">
      <pre><code>Stop-and-Wait efficiency = 1 / (1 + 2a)   where a = propagation delay / transmission delay
Sliding Window efficiency = W / (1 + 2a)   where W = window size

Example: W=10, a=5 → efficiency = 10/11 = 90.9%
vs Stop-and-Wait: 1/11 = 9.1% — 10× improvement!</code></pre>
    </div>

    <h2>CSMA/CD vs CSMA/CA</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 12px;">CSMA/CD — Wired Ethernet</div>
        <ol style="color: var(--text-secondary); font-size: 0.87rem; margin-left: 16px;">
          <li>Carrier Sense: listen before transmit</li>
          <li>Multiple Access: all share medium</li>
          <li>Collision Detection: listen while transmitting</li>
          <li>If collision: jam signal + random exponential backoff</li>
          <li>Retry after backoff delay</li>
        </ol>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 10px 0 0;">Modern Ethernet with full-duplex switches eliminates collisions — CSMA/CD is mostly legacy now.</p>
      </div>
      <div class="card" style="border-color: var(--amber);">
        <div style="font-weight: 700; color: var(--amber); margin-bottom: 12px;">CSMA/CA — Wi-Fi (802.11)</div>
        <ol style="color: var(--text-secondary); font-size: 0.87rem; margin-left: 16px;">
          <li>Carrier Sense: listen before transmit</li>
          <li>If idle: wait DIFS + random backoff</li>
          <li>Send RTS (Request To Send) to AP</li>
          <li>AP broadcasts CTS (Clear To Send)</li>
          <li>All stations defer; sender transmits</li>
          <li>Receiver sends ACK</li>
        </ol>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 10px 0 0;">Can't detect collisions while transmitting — own signal dominates. Avoid, don't detect.</p>
      </div>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Why doesn't Wi-Fi use CSMA/CD like Ethernet?"</li>
        <li>"A MAC address is XX:XX:XX:YY:YY:YY. What do the first 3 bytes identify?"</li>
        <li>"Explain Go-Back-N vs Selective Repeat. When would you prefer SR?"</li>
        <li>"What does CRC detect? Can it correct errors?"</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>Saying CRC "corrects" errors — it only DETECTS. Corrupted frames are dropped silently.</li>
        <li>Confusing flow control (receiver-based) with congestion control (network-based).</li>
        <li>Forgetting that Go-Back-N retransmits ALL frames from the lost one, not just the lost one.</li>
      </ul>
    </div>
  `;
}

// ─── NETWORK LAYER ───
function renderNetworkLayer() {
  return `
    <h2>Network Layer Responsibilities</h2>
    <p>The Network Layer (Layer 3) handles <strong>end-to-end routing</strong> across multiple networks. Unlike Layer 2 which handles local delivery, Layer 3 can route packets across the entire Internet using logical (IP) addresses.</p>

    <h2>IPv4 Address Structure</h2>
    <div class="viz-container">
      <div class="viz-title">IPv4 Address Anatomy</div>
      <div style="font-family: 'JetBrains Mono', monospace; font-size: 1.2rem; text-align: center; margin: 20px 0; letter-spacing: 2px;">
        <span style="background: rgba(99,102,241,0.2); border: 1px solid var(--accent); padding: 8px 12px; border-radius: 4px; color: var(--accent-light);">192.168</span>
        <span style="color: var(--text-muted);">.</span>
        <span style="background: rgba(34,211,238,0.15); border: 1px solid var(--cyan); padding: 8px 12px; border-radius: 4px; color: var(--cyan);">1</span>
        <span style="color: var(--text-muted);">.</span>
        <span style="background: rgba(16,185,129,0.15); border: 1px solid var(--green); padding: 8px 12px; border-radius: 4px; color: var(--green);">10</span>
        <span style="color: var(--text-muted); padding: 0 8px;">/24</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; text-align: center; font-size: 0.82rem;">
        <div><span style="color: var(--accent-light); font-weight: 700;">Network portion</span><br><span style="color: var(--text-muted);">First 24 bits (with /24)</span></div>
        <div><span style="color: var(--cyan); font-weight: 700;">Subnet ID</span><br><span style="color: var(--text-muted);">Can be subdivided</span></div>
        <div><span style="color: var(--green); font-weight: 700;">Host ID</span><br><span style="color: var(--text-muted);">Last 8 bits (with /24)</span></div>
      </div>
    </div>

    <h2>IPv4 Address Classes (Legacy but still tested)</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Class</th><th>First Bits</th><th>Range</th><th>Default Mask</th><th>Max Hosts</th><th>Use</th></tr></thead>
        <tbody>
          <tr><td><strong>A</strong></td><td>0xxxxxxx</td><td>1.0.0.0 – 126.x.x.x</td><td>/8 (255.0.0.0)</td><td>16,777,214</td><td>Large organizations</td></tr>
          <tr><td><strong>B</strong></td><td>10xxxxxx</td><td>128.0.0.0 – 191.255.x.x</td><td>/16 (255.255.0.0)</td><td>65,534</td><td>Medium organizations</td></tr>
          <tr><td><strong>C</strong></td><td>110xxxxx</td><td>192.0.0.0 – 223.255.255.x</td><td>/24 (255.255.255.0)</td><td>254</td><td>Small networks</td></tr>
          <tr><td><strong>D</strong></td><td>1110xxxx</td><td>224.0.0.0 – 239.255.255.255</td><td>—</td><td>—</td><td>Multicast groups</td></tr>
          <tr><td><strong>E</strong></td><td>1111xxxx</td><td>240.0.0.0 – 255.255.255.255</td><td>—</td><td>—</td><td>Reserved/Experimental</td></tr>
        </tbody>
      </table>
    </div>

    <h2>🧮 Interactive Subnetting Calculator</h2>
    <div class="viz-container" id="subnet-calc">
      <div class="viz-title">CIDR Subnetting Calculator</div>
      <div class="calc-input-row">
        <input type="text" class="calc-input" id="ip-input" value="192.168.1.0" placeholder="IP Address" oninput="calcSubnet()">
        <span style="color: var(--text-muted); font-weight: 700; font-family: monospace; font-size: 1.2rem;">/</span>
        <input type="number" class="calc-input" id="cidr-input" value="24" min="0" max="32" style="max-width: 80px;" oninput="calcSubnet()">
      </div>
      <input type="range" class="cidr-slider" id="cidr-slider" min="0" max="32" value="24" oninput="document.getElementById('cidr-input').value=this.value; calcSubnet()">
      <div class="calc-grid" id="subnet-results"></div>
      <div id="subnet-binary" style="margin-top: 16px; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem; color: var(--text-muted); word-break: break-all;"></div>
    </div>

    <h3>Subnetting Worked Example</h3>
    <div class="card">
      <p><strong>Problem:</strong> Divide 192.168.1.0/24 into 4 equal subnets.</p>
      <pre><code>Need 4 subnets → 2² = 4 → borrow 2 bits from host portion
New mask: /24 + 2 = /26 (255.255.255.192)
Block size: 2^(32-26) = 64 addresses per subnet

Subnet 1: 192.168.1.0/26   → Network: .0  | Hosts: .1–.62  | Broadcast: .63
Subnet 2: 192.168.1.64/26  → Network: .64 | Hosts: .65–.126 | Broadcast: .127
Subnet 3: 192.168.1.128/26 → Network: .128| Hosts: .129–.190| Broadcast: .191
Subnet 4: 192.168.1.192/26 → Network: .192| Hosts: .193–.254| Broadcast: .255

Each subnet has 64 - 2 = 62 usable host addresses.</code></pre>
    </div>

    <h2>Private IP Ranges (RFC 1918)</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Class</th><th>Private Range</th><th>CIDR Block</th><th>Total Addresses</th></tr></thead>
        <tbody>
          <tr><td>A</td><td>10.0.0.0 – 10.255.255.255</td><td>10.0.0.0/8</td><td>16,777,216</td></tr>
          <tr><td>B</td><td>172.16.0.0 – 172.31.255.255</td><td>172.16.0.0/12</td><td>1,048,576</td></tr>
          <tr><td>C</td><td>192.168.0.0 – 192.168.255.255</td><td>192.168.0.0/16</td><td>65,536</td></tr>
        </tbody>
      </table>
    </div>
    <p>Private IPs are <strong>not routable</strong> on the public Internet. Routers drop packets with private IP destinations. NAT translates private → public at the boundary.</p>

    <h2>ARP — The Glue Between Layer 2 and Layer 3</h2>
    <div class="viz-container">
      <div class="viz-title">ARP Resolution Process</div>
      <div id="arp-viz" style="min-height: 200px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="animateARP()">▶ Animate ARP</button>
      </div>
    </div>

    <h2>IPv4 vs IPv6</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Feature</th><th>IPv4</th><th>IPv6</th></tr></thead>
        <tbody>
          <tr><td>Address size</td><td>32 bits</td><td>128 bits</td></tr>
          <tr><td>Format</td><td>192.168.1.1 (dotted decimal)</td><td>2001:db8::1 (hex, colon-separated)</td></tr>
          <tr><td>Total addresses</td><td>~4.3 billion (2³²)</td><td>~340 undecillion (2¹²⁸)</td></tr>
          <tr><td>Header size</td><td>20–60 bytes (variable)</td><td>40 bytes (fixed!)</td></tr>
          <tr><td>Checksum</td><td>In header (adds processing)</td><td>Removed (L4 handles it)</td></tr>
          <tr><td>Configuration</td><td>DHCP or manual</td><td>SLAAC (stateless auto) + DHCPv6</td></tr>
          <tr><td>NAT</td><td>Required (address exhaustion)</td><td>Not needed (huge space)</td></tr>
          <tr><td>Security</td><td>IPSec optional</td><td>IPSec built-in (mandatory in spec)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is the network address and broadcast address for 10.0.0.5/28?"</li>
        <li>"How many usable hosts are in a /21 subnet?"</li>
        <li>"What's the difference between a private IP and a public IP? Can you ping a private IP from the Internet?"</li>
        <li>"Walk me through what ARP does and when it's triggered."</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>Forgetting to subtract 2 for usable hosts (network address + broadcast address).</li>
        <li>127.0.0.0/8 is NOT Class A public space — it's loopback (localhost).</li>
        <li>Saying ARP resolves domain names — ARP resolves IP→MAC, DNS resolves domain→IP.</li>
      </ul>
    </div>
  `;
}

// ─── ROUTING ───
function renderRouting() {
  return `
    <h2>How Routing Works</h2>
    <p>Routing is the process of selecting paths for network traffic. Every router maintains a <strong>routing table</strong> — a list of destination networks and how to reach them. When a packet arrives, the router looks up the destination IP and forwards accordingly.</p>

    <h3>The Routing Decision</h3>
    <div class="viz-container">
      <div class="viz-title">Router Packet Forwarding Logic</div>
      <div id="routing-flowchart" style="min-height: 200px; padding: 12px;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 0.85rem;">
          ${[
            { text: 'Packet Arrives at Router Interface', type: 'start' },
            { text: 'Extract Destination IP Address', type: 'process' },
            { text: 'Look up Routing Table — Longest Prefix Match', type: 'decision' },
            { text: 'Match Found', type: 'yes', action: '→ Forward out matching interface, decrement TTL, rewrite L2 header' },
            { text: 'No Match', type: 'no', action: '→ Check for default route (0.0.0.0/0)' },
            { text: 'Default Route', type: 'yes', action: '→ Forward to default gateway (next-hop router)' },
            { text: 'No Default Route', type: 'no', action: '→ Drop packet, send ICMP Destination Unreachable to source' },
          ].map(step => `
            <div style="background: ${step.type === 'start' ? 'var(--accent)' : step.type === 'process' ? 'var(--bg-elevated)' : step.type === 'decision' ? 'rgba(245,158,11,0.2)' : step.type === 'yes' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}; border: 1px solid ${step.type === 'start' ? 'var(--accent)' : step.type === 'decision' ? 'var(--amber)' : step.type === 'yes' ? 'var(--green)' : step.type === 'no' ? 'var(--red)' : 'var(--border)'}; border-radius: var(--radius-sm); padding: 8px 20px; min-width: 200px; text-align: center; color: ${step.type === 'start' ? 'white' : 'var(--text-secondary)'};">
              ${step.text}
              ${step.action ? `<div style="font-size: 0.75rem; margin-top: 4px; color: var(--text-muted);">${step.action}</div>` : ''}
            </div>
            ${step !== [].at(-1) ? '<div style="width:2px; height:12px; background: var(--border);"></div>' : ''}
          `).join('')}
        </div>
      </div>
    </div>

    <h3>Longest Prefix Match — Worked Example</h3>
    <div class="card">
      <p><strong>Router's table:</strong></p>
      <div class="table-wrap" style="margin: 0 0 12px;">
        <table>
          <thead><tr><th>Network</th><th>Next Hop</th></tr></thead>
          <tbody>
            <tr><td>0.0.0.0/0</td><td>ISP (default route)</td></tr>
            <tr><td>192.168.0.0/16</td><td>Internal core switch</td></tr>
            <tr><td>192.168.1.0/24</td><td>Floor 1 switch</td></tr>
            <tr><td><strong>192.168.1.128/25</strong></td><td>Server VLAN switch</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Packet destined for 192.168.1.200:</strong></p>
      <ul style="color: var(--text-secondary); font-size: 0.9rem;">
        <li>0.0.0.0/0 matches? ✅ (but only /0 = 0 bits match)</li>
        <li>192.168.0.0/16 matches? ✅ (16 bits match)</li>
        <li>192.168.1.0/24 matches? ✅ (24 bits match)</li>
        <li>192.168.1.128/25 matches? ✅ (25 bits match — 192.168.1.128 = 11000000.10101000.00000001.1xxxxxxx, .200 = 11000000.10101000.00000001.11001000 → first 25 bits match)</li>
      </ul>
      <p><strong>Winner: /25</strong> — most specific (longest prefix). Packet goes to Server VLAN switch.</p>
    </div>

    <h2>Static vs Dynamic Routing</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">Static Routing</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Manually configured by admin</li>
          <li>✅ No overhead, predictable, secure</li>
          <li>❌ Doesn't adapt to failures</li>
          <li>❌ Doesn't scale (imagine configuring 10,000 routes!)</li>
          <li>Use: simple networks, default routes, stub networks</li>
        </ul>
      </div>
      <div class="card" style="border-color: var(--green);">
        <div style="font-weight: 700; color: var(--green); margin-bottom: 8px;">Dynamic Routing</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Routers exchange topology info via protocols</li>
          <li>✅ Auto-adapts to failures (converges)</li>
          <li>✅ Scales to large networks</li>
          <li>❌ Protocol overhead, convergence time</li>
          <li>Use: enterprise networks, ISPs, the Internet</li>
        </ul>
      </div>
    </div>

    <h2>Routing Protocols — Animated Comparison</h2>
    <div class="viz-container">
      <div class="viz-title">Distance-Vector vs Link-State</div>
      <div id="routing-viz-container" style="min-height: 320px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="runRoutingAnimation('dv')">▶ Distance-Vector (RIP)</button>
        <button class="btn btn-secondary btn-sm" onclick="runRoutingAnimation('ls')">▶ Link-State (OSPF)</button>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>Aspect</th><th>Distance-Vector (RIP)</th><th>Link-State (OSPF)</th><th>Path-Vector (BGP)</th></tr></thead>
        <tbody>
          <tr><td>Info shared</td><td>Full routing table to neighbors</td><td>Link costs flooded to ALL</td><td>AS path to ALL</td></tr>
          <tr><td>Algorithm</td><td>Bellman-Ford</td><td>Dijkstra's SPF</td><td>Best path selection</td></tr>
          <tr><td>Convergence</td><td>Slow (15-hop limit for RIP)</td><td>Fast</td><td>Variable (policy-driven)</td></tr>
          <tr><td>Metric</td><td>Hop count (RIP)</td><td>Cost (bandwidth-based)</td><td>Policy (AS path, local pref)</td></tr>
          <tr><td>Loop prevention</td><td>Split horizon, route poisoning</td><td>SPF algorithm (no loops)</td><td>AS path (own AS = drop)</td></tr>
          <tr><td>Scope</td><td>Intra-domain (IGP)</td><td>Intra-domain (IGP)</td><td>Inter-domain (EGP)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is longest prefix match and how does it work?" (Must demonstrate with an example)</li>
        <li>"What is BGP and why does the Internet need it?"</li>
        <li>"Explain the count-to-infinity problem in distance-vector routing."</li>
        <li>"If two routes have the same prefix length, how does a router choose?" (Admin distance, then metric)</li>
      </ul>
    </div>
  `;
}

// ─── TRANSPORT ───
function renderTransport() {
  return `
    <h2>TCP vs UDP</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Feature</th><th>TCP</th><th>UDP</th></tr></thead>
        <tbody>
          <tr><td>Connection</td><td>Connection-oriented (3-way handshake)</td><td>Connectionless (no setup)</td></tr>
          <tr><td>Reliability</td><td>Guaranteed delivery (ACK + retransmit)</td><td>Best-effort (no ACK)</td></tr>
          <tr><td>Ordering</td><td>In-order delivery guaranteed</td><td>No order guarantee</td></tr>
          <tr><td>Flow control</td><td>✅ Receive window (rwnd)</td><td>❌ None</td></tr>
          <tr><td>Congestion control</td><td>✅ Slow start, AIMD</td><td>❌ None</td></tr>
          <tr><td>Header size</td><td>20 bytes minimum</td><td>8 bytes (fixed)</td></tr>
          <tr><td>Use cases</td><td>HTTP/HTTPS, FTP, SSH, email</td><td>DNS, VoIP, streaming, gaming, DHCP</td></tr>
          <tr><td>Analogy</td><td>Certified mail with receipt</td><td>Dropping a flyer in a mailbox</td></tr>
        </tbody>
      </table>
    </div>

    <h2>🎬 TCP 3-Way Handshake — Step-Through Animation</h2>
    <div class="viz-container" id="handshake-viz">
      <div class="viz-title">TCP Connection Establishment</div>
      <div id="hs-container" style="min-height: 320px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" id="hs-play" onclick="tcpHSPlay()">▶ Play</button>
        <button class="btn btn-secondary btn-sm" onclick="tcpHSStep()">⏭ Step</button>
        <button class="btn btn-secondary btn-sm" onclick="tcpHSReset()">↺ Reset</button>
        <span id="hs-step-label" style="font-size: 0.8rem; color: var(--text-muted); align-self: center;"></span>
      </div>
    </div>

    <h2>TCP 4-Way Termination</h2>
    <div class="viz-container">
      <div class="viz-title">TCP Connection Termination</div>
      <div id="term-container" style="min-height: 280px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="tcpTermPlay()">▶ Animate</button>
        <button class="btn btn-secondary btn-sm" onclick="tcpTermReset()">↺ Reset</button>
      </div>
    </div>

    <h3>Why TIME_WAIT?</h3>
    <div class="card">
      <p>After sending the final ACK, the client stays in <code>TIME_WAIT</code> for <strong>2×MSL</strong> (Maximum Segment Lifetime, typically 30-120 seconds). Two reasons:</p>
      <ol style="color: var(--text-secondary);">
        <li><strong>Lost final ACK:</strong> If the server's last FIN is ACKed but the ACK is lost, the server retransmits FIN. TIME_WAIT lets the client send a new ACK rather than sending RST (which would confuse the server).</li>
        <li><strong>Stale segment prevention:</strong> Old duplicate packets from the previous connection must expire (age ≤ 1 MSL) before a new connection on the same 4-tuple (src IP:port, dst IP:port) is allowed. Otherwise, a delayed old segment could corrupt the new connection.</li>
      </ol>
    </div>

    <h2>TCP State Machine</h2>
    <div class="viz-container">
      <div class="viz-title">TCP State Machine (Simplified)</div>
      <div id="state-machine-viz" style="min-height: 300px; overflow-x: auto;"></div>
    </div>

    <h2>TCP Header Fields</h2>
    <div class="viz-container">
      <div class="viz-title">TCP Segment Header (20 bytes minimum)</div>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; text-align: center;">
        ${[
          { name: 'Source Port (16)', color: '#6366f1', cols: 2 },
          { name: 'Destination Port (16)', color: '#3b82f6', cols: 2 },
          { name: 'Sequence Number (32)', color: '#10b981', cols: 4 },
          { name: 'Acknowledgment Number (32)', color: '#f59e0b', cols: 4 },
          { name: 'Data Offset', color: '#8b5cf6', cols: 1 },
          { name: 'Reserved', color: '#64748b', cols: 1 },
          { name: 'Flags: URG ACK PSH RST SYN FIN', color: '#ef4444', cols: 1 },
          { name: 'Window Size (16)', color: '#22d3ee', cols: 1 },
          { name: 'Checksum (16)', color: '#f97316', cols: 2 },
          { name: 'Urgent Pointer (16)', color: '#8b5cf6', cols: 2 },
          { name: 'Options (variable)', color: '#64748b', cols: 3 },
          { name: 'Padding', color: '#64748b', cols: 1 },
        ].map(field => `
          <div style="background: ${field.color}20; border: 1px solid ${field.color}; padding: 8px 4px; grid-column: span ${field.cols}; color: ${field.color};">
            ${field.name}
          </div>
        `).join('')}
      </div>
      <div style="margin-top: 16px; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; font-size: 0.82rem;">
        ${[
          ['Sequence Number', 'Byte offset of first data byte in this segment. Used for ordering and ACKs.'],
          ['ACK Number', 'Next byte expected from sender. = last received seq + 1 (implicit CUMULATIVE ACK).'],
          ['Window Size', 'Receive buffer space available (flow control). rwnd field.'],
          ['Flags', 'SYN: connection setup. ACK: acknowledgment. FIN: close. RST: reset/abort. PSH: deliver immediately. URG: urgent pointer valid.'],
        ].map(([field, desc]) => `
          <div style="background: var(--bg-elevated); border-radius: var(--radius-sm); padding: 10px;">
            <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">${field}</div>
            <div style="color: var(--text-muted);">${desc}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Walk me through the TCP 3-way handshake with actual sequence numbers."</li>
        <li>"Why does TCP use a 3-way handshake and not a 2-way handshake?"</li>
        <li>"What is TIME_WAIT and why does it exist?"</li>
        <li>"What's the difference between TCP's receive window and congestion window?"</li>
        <li>"When would you use UDP over TCP?"</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>"TCP guarantees delivery" — No! TCP provides best-effort RELIABLE delivery with retransmissions, but the application can time out and give up. The network can still partition.</li>
        <li>Forgetting that SYN and FIN consume sequence numbers (like data bytes) — ACK = received_seq + 1.</li>
        <li>Confusing flow control (receiver's rwnd) with congestion control (sender's cwnd).</li>
      </ul>
    </div>
  `;
}

// ─── CONGESTION CONTROL ───
function renderCongestion() {
  return `
    <h2>Flow Control vs Congestion Control</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;">
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">Flow Control</div>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">Protects the <strong>RECEIVER</strong> from being overwhelmed. The receiver advertises its available buffer size (rwnd — receive window) in every ACK. Sender can't have more than rwnd bytes unacknowledged.</p>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Mechanism: TCP receive window (rwnd field in TCP header)</p>
      </div>
      <div class="card" style="border-color: var(--amber);">
        <div style="font-weight: 700; color: var(--amber); margin-bottom: 8px;">Congestion Control</div>
        <p style="font-size: 0.88rem; color: var(--text-secondary);">Protects the <strong>NETWORK</strong> from being overwhelmed. The SENDER maintains a congestion window (cwnd) based on inferred network conditions. Sender can't exceed min(rwnd, cwnd).</p>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Mechanism: Slow start, congestion avoidance, fast retransmit/recovery</p>
      </div>
    </div>

    <h2>TCP Congestion Control Phases</h2>
    <div class="viz-container">
      <div class="viz-title">Congestion Window (cwnd) Over Time — The Sawtooth Pattern</div>
      <canvas id="cwnd-canvas" height="280"></canvas>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="drawCWNDChart()">▶ Animate Chart</button>
        <button class="btn btn-secondary btn-sm" onclick="resetCWNDChart()">↺ Reset</button>
      </div>
    </div>

    <div class="table-wrap">
      <table>
        <thead><tr><th>Phase</th><th>Trigger</th><th>Behavior</th><th>Formula</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Slow Start</strong></td>
            <td>Connection start or timeout</td>
            <td>cwnd doubles each RTT (exponential)</td>
            <td>cwnd += 1 MSS per ACK received</td>
          </tr>
          <tr>
            <td><strong>Congestion Avoidance</strong></td>
            <td>cwnd ≥ ssthresh</td>
            <td>cwnd grows linearly (AIMD additive)</td>
            <td>cwnd += MSS²/cwnd per ACK (≈ +1 MSS/RTT)</td>
          </tr>
          <tr>
            <td><strong>Fast Retransmit</strong></td>
            <td>3 duplicate ACKs received</td>
            <td>Resend missing segment immediately</td>
            <td>No cwnd change during retransmit itself</td>
          </tr>
          <tr>
            <td><strong>Fast Recovery</strong></td>
            <td>After fast retransmit</td>
            <td>ssthresh = cwnd/2; cwnd = ssthresh + 3; enter CA</td>
            <td>Skip slow start (congestion less severe than timeout)</td>
          </tr>
          <tr>
            <td><strong>Timeout (RTO)</strong></td>
            <td>Retransmission timeout fires</td>
            <td>ssthresh = cwnd/2; cwnd = 1 MSS; restart slow start</td>
            <td>Most aggressive response (severe congestion)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>AIMD — Why It Works</h3>
    <div class="card">
      <p><strong>Additive Increase, Multiplicative Decrease</strong> is mathematically proven to converge to fairness and efficiency:</p>
      <ul style="color: var(--text-secondary);">
        <li><strong>Additive Increase:</strong> cwnd += 1 MSS per RTT. Cautious growth — doesn't risk overwhelming network too quickly.</li>
        <li><strong>Multiplicative Decrease:</strong> cwnd = cwnd/2 on loss. Fast reaction to congestion signal — reduces load aggressively.</li>
        <li><strong>Fairness:</strong> If two TCP flows share a link, AIMD drives them to equal sharing over time (any unfair allocation converges toward equality).</li>
        <li><strong>Stability:</strong> The sawtooth pattern oscillates around the "fair" bandwidth allocation — not random noise.</li>
      </ul>
    </div>

    <h3>cwnd vs ssthresh — Worked Example</h3>
    <div class="card">
      <pre><code>MSS = 1 KB. Start: cwnd=1, ssthresh=32

RTT 1 (Slow Start): cwnd=2 (got ACK for 1, cwnd += 1 per ACK → doubles)
RTT 2 (Slow Start): cwnd=4
RTT 3 (Slow Start): cwnd=8
RTT 4 (Slow Start): cwnd=16
RTT 5 (Slow Start): cwnd=32 = ssthresh → switch to Congestion Avoidance
RTT 6 (CA): cwnd=33 (approximate +1 per RTT)
RTT 7 (CA): cwnd=34
...

Timeout at cwnd=40:
  ssthresh = 40/2 = 20
  cwnd = 1 → restart slow start

3 Dup ACKs at cwnd=34:
  ssthresh = 34/2 = 17
  cwnd = 17 + 3 = 20 → enter Congestion Avoidance (no slow start!)</code></pre>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is AIMD and why is it used?"</li>
        <li>"What triggers fast retransmit vs a timeout? How does the response differ?"</li>
        <li>"What's the difference between cwnd and rwnd?"</li>
        <li>"Why does TCP slow start have 'slow' in the name if cwnd grows exponentially?"</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>"Slow start is slow because it grows slowly" — False! It grows EXPONENTIALLY (doubles per RTT). It's called 'slow' because it starts at 1 MSS instead of immediately blasting at full bandwidth.</li>
        <li>Confusing timeout recovery (cwnd → 1, slow start) with 3-dup-ACK recovery (fast recovery, no slow start).</li>
        <li>Thinking rwnd and cwnd are the same field — rwnd is the receiver's buffer; cwnd is the sender's estimate of network capacity.</li>
      </ul>
    </div>
  `;
}

// ─── APPLICATION LAYER ───
function renderApplication() {
  return `
    <h2>Application Layer Overview</h2>
    <p>The Application Layer is where network protocols directly serve user applications. It defines the rules for how apps communicate — everything from loading a web page to sending an email.</p>

    <h2>Port Number Reference Table</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Protocol</th><th>Port(s)</th><th>Transport</th><th>Purpose</th></tr></thead>
        <tbody>
          ${[
            ['HTTP', '80', 'TCP', 'Web page transfer (plaintext)'],
            ['HTTPS', '443', 'TCP', 'HTTP over TLS (encrypted)'],
            ['FTP (control)', '21', 'TCP', 'FTP command channel'],
            ['FTP (data)', '20', 'TCP', 'FTP data transfer (active mode)'],
            ['SSH', '22', 'TCP', 'Secure remote shell access'],
            ['Telnet', '23', 'TCP', 'Remote access (unencrypted — legacy)'],
            ['SMTP', '25', 'TCP', 'Sending email between servers'],
            ['DNS', '53', 'UDP+TCP', 'Domain name resolution'],
            ['DHCP (server)', '67', 'UDP', 'DHCP server listens here'],
            ['DHCP (client)', '68', 'UDP', 'DHCP client response port'],
            ['POP3', '110', 'TCP', 'Email retrieval (downloads to client)'],
            ['IMAP', '143', 'TCP', 'Email retrieval (syncs with server)'],
            ['SNMP', '161', 'UDP', 'Network device monitoring queries'],
            ['SNMP Trap', '162', 'UDP', 'Async device notifications'],
            ['LDAP', '389', 'TCP', 'Directory services (Active Directory)'],
            ['SMB/CIFS', '445', 'TCP', 'Windows file sharing'],
            ['SMTPS', '465/587', 'TCP', 'SMTP with TLS encryption'],
            ['IMAPS', '993', 'TCP', 'IMAP over TLS'],
            ['POP3S', '995', 'TCP', 'POP3 over TLS'],
            ['RDP', '3389', 'TCP', 'Windows Remote Desktop'],
          ].map(([p, port, t, desc]) => `<tr><td><strong>${p}</strong></td><td><code>${port}</code></td><td><span class="tag ${t === 'TCP' ? 'tag-blue' : t === 'UDP' ? 'tag-green' : 'tag-orange'}">${t}</span></td><td>${desc}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>

    <h2>DHCP — Dynamic IP Assignment (DORA)</h2>
    <div class="viz-container">
      <div class="viz-title">DHCP DORA Process</div>
      <div id="dhcp-viz" style="min-height: 220px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="animateDHCP()">▶ Animate DORA</button>
      </div>
    </div>

    <div class="card">
      <p><strong>DORA Details:</strong></p>
      <ol style="color: var(--text-secondary);">
        <li><strong>Discover:</strong> Client broadcasts to 255.255.255.255 (port 67). "Is there a DHCP server?"</li>
        <li><strong>Offer:</strong> DHCP server replies with: proposed IP, subnet mask, default gateway, DNS servers, lease duration.</li>
        <li><strong>Request:</strong> Client broadcasts acceptance (still broadcast — other DHCP servers must know the offer was accepted). "I'll take the IP from Server X."</li>
        <li><strong>Acknowledge:</strong> DHCP server confirms. Client configures its network stack.</li>
      </ol>
      <p><strong>Lease renewal:</strong> At 50% of lease time, client unicasts Renew to original server. At 87.5%, if no response, broadcasts Rebind to any server.</p>
    </div>

    <h2>HTTP Request/Response</h2>
    <div class="card">
      <pre><code>→ Request:
GET /api/users HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer eyJhbGci...
Connection: keep-alive

← Response:
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 1284
Cache-Control: max-age=3600
X-Request-Id: abc-123

{"users": [...]}
</code></pre>
    </div>

    <h2>FTP — Dual Channel Architecture</h2>
    <div class="card">
      <p>FTP is unique: it uses <strong>two separate TCP connections</strong>:</p>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px;">
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 14px;">
          <div style="font-weight: 700; color: var(--cyan); margin-bottom: 6px;">Control Channel (Port 21)</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Persistent throughout session. Carries FTP commands: USER, PASS, LIST, RETR, STOR, QUIT. Text-based.</div>
        </div>
        <div style="background: var(--bg-elevated); border-radius: var(--radius-md); padding: 14px;">
          <div style="font-weight: 700; color: var(--green); margin-bottom: 6px;">Data Channel (Port 20 or negotiated)</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">Opened per transfer. Active: server connects to client:20. Passive: server tells client a port to connect to (firewall-friendly).</div>
        </div>
      </div>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What port does X use?" (Must memorize key ports above)</li>
        <li>"What is the difference between POP3 and IMAP?"</li>
        <li>"What is the DHCP DORA process?"</li>
        <li>"Why does FTP use two connections?"</li>
      </ul>
    </div>
  `;
}

// ─── DNS ───
function renderDNS() {
  return `
    <h2>DNS — The Internet's Phone Book</h2>
    <p>DNS (Domain Name System) translates human-readable domain names (www.example.com) into IP addresses (93.184.216.34). Without DNS, you'd need to remember numeric IP addresses for every website.</p>

    <div class="callout tip">
      <div class="callout-title">💡 DNS is Hierarchical and Distributed</div>
      <p>No single DNS server knows all domains. The hierarchy delegates responsibility: the root knows TLD servers, TLD servers know authoritative servers, authoritative servers know the actual records. This scales to billions of domains.</p>
    </div>

    <h2>DNS Hierarchy</h2>
    <div class="viz-container">
      <div class="viz-title">DNS Name Space Hierarchy</div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 16px;">
        <div style="background: var(--accent-glow); border: 1.5px solid var(--accent); border-radius: var(--radius-md); padding: 12px 32px; text-align: center;">
          <div style="font-weight: 800; color: var(--accent-light);">Root (.) — 13 root server clusters</div>
          <div style="font-size: 0.78rem; color: var(--text-muted);">Knows TLD server addresses. a.root-servers.net through m.root-servers.net</div>
        </div>
        <div style="width: 2px; height: 20px; background: var(--border);"></div>
        <div style="display: flex; gap: 24px; justify-content: center; flex-wrap: wrap;">
          ${['.com', '.org', '.net', '.uk', '.io'].map(t => `
            <div style="background: rgba(34,211,238,0.1); border: 1px solid var(--cyan); border-radius: var(--radius-sm); padding: 8px 16px; text-align: center; font-family: monospace; color: var(--cyan);">
              TLD: ${t}
            </div>
          `).join('')}
        </div>
        <div style="width: 2px; height: 20px; background: var(--border);"></div>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          ${['example.com', 'google.com', 'github.com'].map(d => `
            <div style="background: rgba(16,185,129,0.1); border: 1px solid var(--green); border-radius: var(--radius-sm); padding: 8px 16px; text-align: center; font-family: monospace; color: var(--green);">
              Authoritative NS:<br>${d}
            </div>
          `).join('')}
        </div>
        <div style="width: 2px; height: 20px; background: var(--border);"></div>
        <div style="background: rgba(245,158,11,0.1); border: 1px solid var(--amber); border-radius: var(--radius-sm); padding: 8px 24px; font-family: monospace; color: var(--amber);">
          Actual Records: A, AAAA, CNAME, MX, TXT...
        </div>
      </div>
    </div>

    <h2>🎬 Animated DNS Resolution</h2>
    <div class="viz-container" id="dns-viz">
      <div class="viz-title">Full DNS Resolution Trace for www.example.com</div>
      <div class="dns-timer" id="dns-timer">0 ms</div>
      <div class="dns-timeline" id="dns-timeline">
        ${[
          { n: 1, title: 'Check Browser Cache', detail: 'Cache hit? Return immediately. Cold start: 0ms.' },
          { n: 2, title: 'Check OS Cache & /etc/hosts', detail: 'OS-level DNS cache. ~0ms if cached. Hosts file takes priority.' },
          { n: 3, title: 'Query Local Recursive Resolver', detail: 'Sent to ISP DNS or 8.8.8.8. +5ms network hop.' },
          { n: 4, title: 'Resolver → Root Server', detail: '"Where is .com?" Root returns TLD server IP. +15ms RTT.' },
          { n: 5, title: 'Resolver → .com TLD Server', detail: '"Where is example.com?" TLD returns authoritative NS IP. +20ms RTT.' },
          { n: 6, title: 'Resolver → Authoritative NS', detail: '"What is www.example.com?" Authoritative returns A record (IP). +25ms RTT.' },
          { n: 7, title: 'Resolver Returns & Caches', detail: 'IP returned to client, cached for TTL seconds. Total: ~65-100ms cold.' },
        ].map((step, i) => `
          <div class="dns-step" id="dns-step-${i}" style="position: relative;">
            <div class="dns-step-line"></div>
            <div class="dns-step-dot">${step.n}</div>
            <div class="dns-step-content">
              <div class="dns-step-title">${step.title}</div>
              <div class="dns-step-detail">${step.detail}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" onclick="animateDNS()">▶ Trace DNS Resolution</button>
        <button class="btn btn-secondary btn-sm" onclick="resetDNS()">↺ Reset</button>
      </div>
    </div>

    <h2>DNS Record Types</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Record</th><th>Purpose</th><th>Example</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td><strong>A</strong></td><td>Hostname → IPv4 address</td><td>example.com → 93.184.216.34</td><td>Most common</td></tr>
          <tr><td><strong>AAAA</strong></td><td>Hostname → IPv6 address</td><td>example.com → 2606:2800::1</td><td>IPv6 quad-A</td></tr>
          <tr><td><strong>CNAME</strong></td><td>Alias → another hostname</td><td>www → example.com</td><td>Can't be at zone apex</td></tr>
          <tr><td><strong>MX</strong></td><td>Mail server for domain</td><td>example.com MX mail.example.com (priority 10)</td><td>Lower priority # = higher priority</td></tr>
          <tr><td><strong>NS</strong></td><td>Authoritative nameservers</td><td>example.com NS ns1.example.com</td><td>Delegates to authoritative</td></tr>
          <tr><td><strong>TXT</strong></td><td>Arbitrary text</td><td>example.com TXT "v=spf1 include:..."</td><td>SPF, DKIM, domain verification</td></tr>
          <tr><td><strong>PTR</strong></td><td>IP → hostname (reverse DNS)</td><td>34.216.184.93.in-addr.arpa → example.com</td><td>Used in spam filtering</td></tr>
          <tr><td><strong>SOA</strong></td><td>Start of Authority</td><td>Zone metadata, primary NS, serial number</td><td>Required in every zone</td></tr>
          <tr><td><strong>SRV</strong></td><td>Service location</td><td>_http._tcp.example.com SRV 80 server.example.com</td><td>SIP, XMPP, game servers</td></tr>
        </tbody>
      </table>
    </div>

    <h2>DNS Transport: TCP or UDP?</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">UDP Port 53 (Default)</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Low overhead, no connection setup</li>
          <li>Response ≤ 512 bytes (traditional limit)</li>
          <li>Standard forward queries</li>
          <li>Resolver retries on no response</li>
        </ul>
      </div>
      <div class="card" style="border-color: var(--amber);">
        <div style="font-weight: 700; color: var(--amber); margin-bottom: 8px;">TCP Port 53 (Fallback)</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Response > 512 bytes (DNSSEC, EDNS0 up to 4096)</li>
          <li>Zone transfers (AXFR) between NS servers</li>
          <li>Reliably large queries</li>
          <li>DoH (DNS over HTTPS) uses TCP always</li>
        </ul>
      </div>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Is DNS TCP or UDP? When does it use TCP?" (KEY question — know both answers)</li>
        <li>"Walk me through the complete DNS resolution process for www.google.com."</li>
        <li>"What is a CNAME vs an A record? When would you use each?"</li>
        <li>"What is DNS TTL and what are the trade-offs of low vs high TTL?"</li>
        <li>"What is DNS cache poisoning and how does DNSSEC defend against it?"</li>
      </ul>
    </div>

    <div class="callout mistake">
      <div class="callout-title">⚠️ Common Mistakes</div>
      <ul>
        <li>"DNS only uses UDP" — Wrong! TCP fallback is essential to know.</li>
        <li>Creating a CNAME at the zone apex (e.g., example.com CNAME www.example.com) — this is INVALID. Use ALIAS/ANAME records.</li>
        <li>Forgetting DNS caching at multiple levels: browser, OS, recursive resolver, and the TTL controls how long each caches.</li>
      </ul>
    </div>
  `;
}

// ─── SECURITY ───
function renderSecurity() {
  return `
    <h2>CIA Triad — Foundation of Security</h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 24px;">
      <div class="card" style="border-color: var(--accent); text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 8px;">🔐</div>
        <div style="font-weight: 700; color: var(--accent-light);">Confidentiality</div>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Only authorized parties can read data. Achieved by: encryption (AES, RSA, TLS), access controls, VPNs.</p>
      </div>
      <div class="card" style="border-color: var(--cyan); text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 8px;">✅</div>
        <div style="font-weight: 700; color: var(--cyan);">Integrity</div>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Data hasn't been altered in transit or at rest. Achieved by: HMAC, digital signatures, checksums, CRC.</p>
      </div>
      <div class="card" style="border-color: var(--green); text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 8px;">⚡</div>
        <div style="font-weight: 700; color: var(--green);">Availability</div>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Systems accessible when needed. Achieved by: redundancy, DDoS mitigation, backups, failover.</p>
      </div>
    </div>

    <h2>Symmetric vs Asymmetric Encryption</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div class="card" style="border-color: var(--amber);">
        <div style="font-weight: 700; color: var(--amber); margin-bottom: 8px;">⚡ Symmetric</div>
        <p style="font-size: 0.87rem; color: var(--text-secondary);">Same key for encryption and decryption. Very fast (hardware-accelerated AES-NI).</p>
        <ul style="font-size: 0.85rem; color: var(--text-muted); margin-left: 16px;">
          <li>Examples: AES-128/256, DES (legacy), 3DES</li>
          <li>✅ Fast (GB/s throughput)</li>
          <li>❌ Key distribution problem: how do you securely share the key with a stranger?</li>
          <li>Use: bulk data encryption (TLS session, file encryption)</li>
        </ul>
      </div>
      <div class="card" style="border-color: var(--accent);">
        <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 8px;">🔑 Asymmetric</div>
        <p style="font-size: 0.87rem; color: var(--text-secondary);">Public key encrypts; private key decrypts. Or: private key signs; public key verifies.</p>
        <ul style="font-size: 0.85rem; color: var(--text-muted); margin-left: 16px;">
          <li>Examples: RSA-2048/4096, ECDSA, ECC</li>
          <li>✅ Solves key distribution (public key can be shared openly)</li>
          <li>❌ 1000x slower than symmetric</li>
          <li>Use: key exchange, digital signatures, certificates</li>
        </ul>
      </div>
    </div>

    <div class="callout tip">
      <div class="callout-title">💡 TLS's Clever Combination</div>
      <p>TLS uses asymmetric crypto ONLY to securely exchange a symmetric session key. Then all data is encrypted with fast symmetric AES. Best of both worlds: secure key exchange + fast bulk encryption.</p>
    </div>

    <h2>🎬 TLS Handshake Animation</h2>
    <div class="viz-container" id="tls-viz">
      <div class="viz-title">TLS 1.2 Handshake (TLS 1.3 reduces to 1 RTT)</div>
      <div id="tls-container" style="min-height: 380px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" id="tls-play" onclick="tlsPlay()">▶ Play TLS Handshake</button>
        <button class="btn btn-secondary btn-sm" onclick="tlsStep()">⏭ Step</button>
        <button class="btn btn-secondary btn-sm" onclick="tlsReset()">↺ Reset</button>
      </div>
    </div>

    <h2>Common Attacks & Defenses</h2>
    <div style="display: flex; flex-direction: column; gap: 12px;">
      ${[
        { attack: '💥 DoS / DDoS', what: 'Flood target with traffic/requests to exhaust bandwidth, CPU, or memory', defense: 'Rate limiting, CDN absorption (Cloudflare/Akamai), Anycast diffusion, scrubbing centers, IP reputation blocks', color: '#ef4444' },
        { attack: '🌊 SYN Flood', what: 'Send many SYNs with spoofed IPs, never complete handshake, fill server\'s connection table (backlog queue)', defense: 'SYN cookies (encode TCP state in SYN-ACK sequence number; no state until final ACK), shorter SYN timeout, firewall rate limiting', color: '#f97316' },
        { attack: '👥 Man-in-the-Middle (MITM)', what: 'Position between two parties to intercept, read, or modify traffic (ARP spoofing, rogue AP, SSL stripping)', defense: 'HTTPS/TLS (certificate validates server identity), HSTS, certificate pinning, DNSSEC, VPN', color: '#8b5cf6' },
        { attack: '📋 ARP Spoofing', what: 'Broadcast fake ARP replies claiming attacker\'s MAC owns a legitimate host\'s IP, redirecting LAN traffic', defense: 'Dynamic ARP Inspection (DAI) on managed switches (validates ARP against DHCP snooping table), static ARP entries for critical hosts', color: '#6366f1' },
        { attack: '☠️ DNS Cache Poisoning', what: 'Inject forged DNS records into resolver\'s cache, redirecting users to attacker-controlled IPs', defense: 'DNSSEC (digital signatures on DNS records), randomized query IDs, random source ports (port 0 attack mitigation)', color: '#22d3ee' },
        { attack: '🎣 Phishing', what: 'Trick users into revealing credentials, clicking malicious links, or downloading malware via fake email/sites', defense: 'User training, email filtering (SPF/DKIM/DMARC), MFA, browser phishing detection, anti-malware', color: '#10b981' },
      ].map(a => `
        <div class="card" style="border-color: ${a.color}; margin: 0;">
          <div style="font-weight: 700; color: ${a.color}; margin-bottom: 8px;">${a.attack}</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
              <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px;">What it does</div>
              <div style="font-size: 0.87rem; color: var(--text-secondary);">${a.what}</div>
            </div>
            <div>
              <div style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); margin-bottom: 4px;">Defense</div>
              <div style="font-size: 0.87rem; color: var(--text-secondary);">${a.defense}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Walk me through the TLS handshake." (Very common — know all 5 steps)</li>
        <li>"What is the difference between authentication and encryption?"</li>
        <li>"How does HTTPS prevent a man-in-the-middle attack?"</li>
        <li>"What is a SYN flood and how do SYN cookies defend against it?"</li>
      </ul>
    </div>
  `;
}

// ─── WIRELESS ───
function renderWireless() {
  return `
    <h2>Wi-Fi Standards (IEEE 802.11)</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Standard</th><th>Wi-Fi Name</th><th>Max Speed</th><th>Frequencies</th><th>Key Feature</th></tr></thead>
        <tbody>
          <tr><td>802.11b</td><td>—</td><td>11 Mbps</td><td>2.4 GHz</td><td>First widely adopted Wi-Fi</td></tr>
          <tr><td>802.11g</td><td>—</td><td>54 Mbps</td><td>2.4 GHz</td><td>OFDM modulation, compatible with b</td></tr>
          <tr><td>802.11n</td><td>Wi-Fi 4</td><td>600 Mbps</td><td>2.4 / 5 GHz</td><td>MIMO (multiple antennas), channel bonding</td></tr>
          <tr><td>802.11ac</td><td>Wi-Fi 5</td><td>~3.5 Gbps</td><td>5 GHz only</td><td>MU-MIMO (downlink), 256-QAM, 160 MHz channels</td></tr>
          <tr><td>802.11ax</td><td>Wi-Fi 6</td><td>~9.6 Gbps</td><td>2.4 / 5 / 6 GHz</td><td>OFDMA, BSS Coloring, TWT, MU-MIMO (uplink)</td></tr>
          <tr><td>802.11be</td><td>Wi-Fi 7</td><td>~46 Gbps</td><td>2.4 / 5 / 6 GHz</td><td>Multi-Link Operation, 4096-QAM, 320 MHz channels</td></tr>
        </tbody>
      </table>
    </div>

    <h2>Cellular Generations</h2>
    <div class="viz-container">
      <div class="viz-title">Cellular Network Evolution</div>
      <div style="display: flex; align-items: flex-end; gap: 8px; padding: 16px; overflow-x: auto;">
        ${[
          { gen: '1G', year: '1980', speed: '~2 kbps', type: 'Analog voice', color: '#64748b', h: 40 },
          { gen: '2G', year: '1991', speed: '~9-384 kbps', type: 'Digital voice + SMS', color: '#6366f1', h: 80 },
          { gen: '3G', year: '2001', speed: '~2-21 Mbps', type: 'Mobile data (video calls)', color: '#3b82f6', h: 130 },
          { gen: '4G/LTE', year: '2009', speed: '~100-300 Mbps', type: 'Broadband data, VoLTE', color: '#10b981', h: 200 },
          { gen: '5G', year: '2019', speed: '~1-20 Gbps', type: 'Ultra-low latency, IoT, V2X', color: '#22d3ee', h: 280 },
        ].map(g => `
          <div style="text-align: center; flex: 1; min-width: 90px;">
            <div style="height: ${g.h}px; background: linear-gradient(0deg, ${g.color}40, ${g.color}20); border: 1.5px solid ${g.color}; border-radius: var(--radius-sm) var(--radius-sm) 0 0; display: flex; align-items: center; justify-content: center;">
              <span style="font-size: 1.3rem; font-weight: 900; color: ${g.color};">${g.gen}</span>
            </div>
            <div style="background: var(--bg-elevated); padding: 8px; border: 1px solid var(--border); border-top: none; border-radius: 0 0 var(--radius-sm) var(--radius-sm);">
              <div style="font-size: 0.7rem; color: var(--text-muted);">${g.year}</div>
              <div style="font-size: 0.7rem; color: ${g.color}; font-weight: 700;">${g.speed}</div>
              <div style="font-size: 0.68rem; color: var(--text-muted);">${g.type}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <h2>🎬 Hidden Terminal & Exposed Terminal Problem</h2>
    <div class="viz-container" id="wireless-viz">
      <div class="viz-title">Hidden/Exposed Terminal Problem — 3-Node Scenario</div>
      <div class="topo-tabs" style="margin-bottom: 16px;">
        <button class="topo-tab active" onclick="showWirelessScenario('hidden', this)">Hidden Terminal</button>
        <button class="topo-tab" onclick="showWirelessScenario('exposed', this)">Exposed Terminal</button>
        <button class="topo-tab" onclick="showWirelessScenario('rtscts', this)">RTS/CTS Solution</button>
      </div>
      <div id="wireless-canvas" style="min-height: 280px; position: relative;"></div>
      <div id="wireless-explanation" class="card" style="margin-top: 16px;"></div>
    </div>

    <h2>CSMA/CA in Wi-Fi</h2>
    <div class="card">
      <ol style="color: var(--text-secondary); font-size: 0.9rem; margin-left: 20px;">
        <li style="margin-bottom: 8px;"><strong>Carrier Sense:</strong> Listen before transmitting. If channel busy, defer.</li>
        <li style="margin-bottom: 8px;"><strong>DIFS wait:</strong> Wait DCF Inter-Frame Space (51 μs for 802.11g) after channel goes idle.</li>
        <li style="margin-bottom: 8px;"><strong>Random Backoff:</strong> Wait a random number of "slots" (to prevent all deferred stations transmitting simultaneously).</li>
        <li style="margin-bottom: 8px;"><strong>RTS (optional):</strong> For large frames, send Request To Send to AP.</li>
        <li style="margin-bottom: 8px;"><strong>CTS:</strong> AP broadcasts Clear To Send (all stations in range defer for the reservation period).</li>
        <li style="margin-bottom: 8px;"><strong>Transmit + ACK:</strong> Station transmits. Receiver sends ACK after SIFS (Short IFS). If no ACK: binary exponential backoff and retry.</li>
      </ol>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"Draw the hidden terminal problem and explain RTS/CTS." (whiteboard question!)</li>
        <li>"Why does Wi-Fi use CSMA/CA instead of CSMA/CD?"</li>
        <li>"What is the difference between Wi-Fi 5 and Wi-Fi 6?"</li>
      </ul>
    </div>
  `;
}

// ─── NAT ───
function renderNAT() {
  return `
    <h2>NAT — Network Address Translation</h2>
    <p>NAT translates private IP addresses to public IPs (and back) at a router. This was invented to deal with IPv4 address exhaustion — billions of devices share a handful of public IPs.</p>

    <div class="table-wrap">
      <table>
        <thead><tr><th>NAT Type</th><th>Mapping</th><th>Use Case</th></tr></thead>
        <tbody>
          <tr><td><strong>Static NAT</strong></td><td>One private IP ↔ one public IP (permanent)</td><td>Web servers that need a permanent public IP</td></tr>
          <tr><td><strong>Dynamic NAT</strong></td><td>Private IP → any available IP from a pool</td><td>When you have a pool of public IPs but more internal hosts</td></tr>
          <tr><td><strong>PAT (NAT Overload)</strong></td><td>Many private IPs:ports → ONE public IP, different ports</td><td>Home routers, office NAT — most common form</td></tr>
        </tbody>
      </table>
    </div>

    <div class="viz-container">
      <div class="viz-title">PAT (Port Address Translation) — Your Home Router</div>
      <div id="nat-viz" style="min-height: 220px;"></div>
    </div>

    <div class="card">
      <p><strong>How PAT NAT table works:</strong></p>
      <pre><code>Internal Host          NAT Table Entry           External Server
192.168.1.10:5001  →  203.0.113.5:10001  →  8.8.8.8:53 (DNS query)
192.168.1.11:5002  →  203.0.113.5:10002  →  93.184.216.34:443 (HTTPS)
192.168.1.10:5003  →  203.0.113.5:10003  →  93.184.216.34:80 (HTTP)

All appear as 203.0.113.5 to the Internet.
Reply to 203.0.113.5:10001 → router translates back to 192.168.1.10:5001</code></pre>
    </div>

    <h2>Firewall Types</h2>
    <div style="display: flex; flex-direction: column; gap: 8px;">
      ${[
        { name: 'Packet Filtering Firewall', layer: 'L3/L4', desc: 'Inspects IP and port headers only. Stateless — each packet judged independently. Fast, cheap. Can\'t detect session-based attacks.', color: '#64748b' },
        { name: 'Stateful Inspection Firewall', layer: 'L3/L4', desc: 'Tracks TCP connection state. Allows reply packets for established connections without explicit rules. Detects half-open connection attacks.', color: '#3b82f6' },
        { name: 'Application (Proxy) Firewall', layer: 'L7', desc: 'Terminates and re-establishes connections. Inspects full application payload. Can enforce content policies. Slower but deeper visibility.', color: '#6366f1' },
        { name: 'Next-Gen Firewall (NGFW)', layer: 'L3-L7', desc: 'All of the above + deep packet inspection, application identification by behavior (not just port), integrated IPS, user identity awareness, SSL/TLS inspection, threat intelligence.', color: '#22d3ee' },
      ].map(fw => `
        <div class="card" style="border-color: ${fw.color}; margin: 0;">
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
            <div style="font-weight: 700; color: ${fw.color};">${fw.name}</div>
            <span class="tag tag-blue">${fw.layer}</span>
          </div>
          <p style="font-size: 0.87rem; color: var(--text-secondary); margin: 0;">${fw.desc}</p>
        </div>
      `).join('')}
    </div>

    <h2>Load Balancing Algorithms</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Algorithm</th><th>How It Works</th><th>Best For</th><th>Problem</th></tr></thead>
        <tbody>
          <tr><td><strong>Round Robin</strong></td><td>Cycle through servers in order: S1, S2, S3, S1...</td><td>Identical server capacity, stateless apps</td><td>Doesn't account for server load</td></tr>
          <tr><td><strong>Weighted Round Robin</strong></td><td>Servers get proportional share based on weight (S1×3, S2×1)</td><td>Heterogeneous server capacity</td><td>Static weight assignment</td></tr>
          <tr><td><strong>Least Connections</strong></td><td>Send to server with fewest active connections</td><td>Long-lived connections (WebSocket, DB)</td><td>Slightly higher LB CPU overhead</td></tr>
          <tr><td><strong>IP Hash</strong></td><td>Hash(client IP) → always same server</td><td>Session affinity (sticky sessions)</td><td>Uneven distribution if few clients</td></tr>
          <tr><td><strong>Least Response Time</strong></td><td>Send to server with lowest latency + connections</td><td>Mixed workloads</td><td>Requires LB to measure response time</td></tr>
        </tbody>
      </table>
    </div>

    <h2>STUN/TURN/ICE for P2P NAT Traversal (WebRTC)</h2>
    <div class="card">
      <p>P2P connections (WebRTC video calls, games) fail behind NAT because internal hosts are invisible. Solution:</p>
      <ol style="color: var(--text-secondary);">
        <li><strong>STUN (Session Traversal Utilities for NAT):</strong> Each peer queries a STUN server to discover their public IP:port as seen by the Internet.</li>
        <li><strong>ICE (Interactive Connectivity Establishment):</strong> Each peer generates "candidates" (direct/host, STUN/server-reflexive, TURN/relay). ICE tries all candidate pairs and picks the best path.</li>
        <li><strong>TURN (Traversal Using Relays around NAT):</strong> Last resort when direct + STUN fail (symmetric NAT blocks hole-punching). All traffic relays through a TURN server. Guarantees connectivity but adds latency and server cost.</li>
      </ol>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is NAT and why was it invented?"</li>
        <li>"How does PAT allow 1000 devices to share 1 public IP?"</li>
        <li>"Why does NAT break P2P connections and how does WebRTC solve it?"</li>
        <li>"What is a stateful firewall and how does it differ from packet filtering?"</li>
      </ul>
    </div>
  `;
}

// ─── URL FLOW ───
function renderURLFlow() {
  return `
    <h2>The Most Important Interview Question in Networking</h2>
    <p>"What happens when you type <code>https://www.example.com</code> and press Enter?" is asked in <strong>nearly every SDE/backend interview</strong>. It tests your breadth across every networking topic. Here's the complete, production-quality answer.</p>

    <div class="callout tip">
      <div class="callout-title">💡 Interview Strategy</div>
      <p>Say all steps at a high level first (30 seconds), then offer to go deep on any one. This shows breadth + depth. Interviewers WILL pick a step to drill into — be ready for each one.</p>
    </div>

    <h2>🎬 Scrollytelling: The Full URL Journey</h2>
    <div class="viz-container" id="url-flow-viz">
      <div class="viz-title">Animated Sequence Diagram</div>
      <div id="url-flow-container" style="min-height: 500px;"></div>
      <div class="viz-controls">
        <button class="btn btn-primary btn-sm" id="url-play" onclick="urlFlowPlay()">▶ Play All Steps</button>
        <button class="btn btn-secondary btn-sm" onclick="urlFlowStep()">⏭ Next Step</button>
        <button class="btn btn-secondary btn-sm" onclick="urlFlowReset()">↺ Reset</button>
        <span id="url-step-label" style="font-size: 0.8rem; color: var(--text-muted); align-self: center;"></span>
      </div>
    </div>

    <h2>Step-by-Step Deep Dive</h2>
    ${[
      {
        step: 1,
        title: "URL Parsing & Cache Check",
        color: '#3b82f6',
        content: `The browser parses the URL: scheme (https), host (www.example.com), path (/), port (443 for https). Then checks caches:
<ol style="margin-left: 20px; color: var(--text-secondary); margin-top: 8px;">
  <li>Browser DNS cache (about:// or chrome://net-internals/#dns)</li>
  <li>Operating system DNS cache (TTL-controlled)</li>
  <li>/etc/hosts file (takes absolute priority)</li>
  <li>Browser HTTP cache (for previously visited pages)</li>
</ol>`
      },
      {
        step: 2,
        title: "DNS Resolution",
        color: '#6366f1',
        content: `If no DNS cache hit: recursive resolution via the resolver (typically ISP's or 8.8.8.8):
<pre style="margin-top: 8px;"><code>Browser → Resolver: "What is www.example.com?"
Resolver → Root: "Who knows .com?"
Root → Resolver: "Ask g.gtld-servers.net"
Resolver → .com TLD: "Who knows example.com?"
TLD → Resolver: "Ask ns1.example.com"
Resolver → ns1.example.com: "What is www.example.com?"
Auth NS → Resolver: "It's 93.184.216.34 (TTL: 3600)"
Resolver → Browser: "93.184.216.34"</code></pre>
Total cold resolution time: ~50-100ms`
      },
      {
        step: 3,
        title: "TCP 3-Way Handshake",
        color: '#10b981',
        content: `Browser opens a TCP connection to 93.184.216.34:443:
<pre style="margin-top: 8px;"><code>Client → Server: SYN (seq=1234)                    [+0ms]
Server → Client: SYN-ACK (seq=5678, ack=1235)     [+20ms RTT]
Client → Server: ACK (ack=5679)                    [+20ms]</code></pre>
Connection established at +40ms (1 RTT). The browser also advertises its window size and MSS.`
      },
      {
        step: 4,
        title: "TLS Handshake (HTTPS only)",
        color: '#8b5cf6',
        content: `A TLS 1.3 handshake (1 RTT):
<pre style="margin-top: 8px;"><code>Client → Server: ClientHello (TLS 1.3, cipher suites, key_share, random)
Server → Client: ServerHello + Certificate + Finished (encrypted extensions)
            → Server also sends its key_share (Diffie-Hellman public key)
Both sides derive session keys (from DH key exchange + random values)
Client → Server: Finished (encrypted)
</code></pre>
TLS 1.3 = 1 RTT (was 2 RTT in TLS 1.2). 0-RTT possible for resumed sessions.`
      },
      {
        step: 5,
        title: "HTTP Request",
        color: '#f59e0b',
        content: `Browser sends HTTP GET over the encrypted TLS session:
<pre style="margin-top: 8px;"><code>GET / HTTP/1.1  (or HTTP/2 or HTTP/3)
Host: www.example.com
Accept: text/html,application/xhtml+xml,*/*
Accept-Encoding: gzip, br
Accept-Language: en-US
Cookie: session=abc123
Connection: keep-alive
</code></pre>`
      },
      {
        step: 6,
        title: "Server Processing",
        color: '#ef4444',
        content: `Request hits the server infrastructure:
<ol style="margin-left: 20px; color: var(--text-secondary); margin-top: 8px;">
  <li><strong>Load Balancer:</strong> Routes to healthy app server (round robin, least connections, etc.)</li>
  <li><strong>CDN edge:</strong> May serve from cache without hitting origin</li>
  <li><strong>Application Server:</strong> Processes request, may authenticate, validate</li>
  <li><strong>Database:</strong> Query if dynamic content needed</li>
  <li><strong>Cache:</strong> Redis/Memcached for frequent data</li>
  <li><strong>Response assembly:</strong> Build HTML, add headers (Cache-Control, ETag, etc.)</li>
</ol>`
      },
      {
        step: 7,
        title: "HTTP Response",
        color: '#22d3ee',
        content: `Server responds:
<pre style="margin-top: 8px;"><code>HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Encoding: gzip
Content-Length: 8432
Cache-Control: max-age=3600, public
ETag: "abc123"
Strict-Transport-Security: max-age=31536000; includeSubDomains

[compressed HTML body]</code></pre>`
      },
      {
        step: 8,
        title: "Browser Rendering",
        color: '#3b82f6',
        content: `Browser parses and renders:
<ol style="margin-left: 20px; color: var(--text-secondary); margin-top: 8px;">
  <li><strong>HTML parsing → DOM construction</strong> (Document Object Model tree)</li>
  <li><strong>CSS parsing → CSSOM</strong> (CSS Object Model)</li>
  <li><strong>Render Tree = DOM + CSSOM</strong> (only visible elements)</li>
  <li><strong>Layout (Reflow):</strong> Compute position and size of every element</li>
  <li><strong>Paint:</strong> Draw pixels to layers</li>
  <li><strong>Composite:</strong> Combine layers (GPU) → display on screen</li>
  <li><strong>Sub-resources:</strong> For each CSS/JS/image URL in HTML → new DNS+TCP+HTTP cycle (parallelized, HTTP/2 multiplexed)</li>
</ol>`
      },
    ].map(s => `
      <div class="card" style="border-color: ${s.color};">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: ${s.color}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0;">${s.step}</div>
          <div style="font-weight: 700; font-size: 1.05rem; color: ${s.color};">${s.title}</div>
        </div>
        <div style="font-size: 0.88rem; color: var(--text-secondary);">${s.content}</div>
      </div>
    `).join('')}

    <div class="callout interview">
      <div class="callout-title">🎯 How Interviewers Drill Into This</div>
      <ul>
        <li>"Tell me more about step 1 — how exactly does DNS caching work?"</li>
        <li>"What if the server is down during step 3? What error does the user see?"</li>
        <li>"How does HTTP/2 change step 5 and 8?"</li>
        <li>"What is the role of a CDN? Where does it fit in this flow?"</li>
        <li>"How would this flow change if using HTTP/3?"</li>
      </ul>
    </div>
  `;
}

// ─── HTTP VERSIONS ───
function renderHTTPVersions() {
  return `
    <h2>HTTP Evolution</h2>
    <p>HTTP has evolved dramatically to address performance limitations. Understanding these differences is critical for backend and system design interviews.</p>

    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; margin-bottom: 24px;">
      ${[
        { version: 'HTTP/1.1', year: '1997', color: '#64748b', features: ['Text-based protocol', 'One request at a time per connection', 'Persistent connections (keep-alive)', 'Pipelining (with HOL blocking)', 'Header compression: none', 'Server push: none'], problem: 'Head-of-line blocking: one slow request blocks all others. Browsers open 6+ parallel TCP connections as workaround.' },
        { version: 'HTTP/2', year: '2015', color: '#6366f1', features: ['Binary framing layer', 'Multiplexing: many streams over ONE TCP connection', 'Header compression (HPACK)', 'Server push (deprecated in Chrome)', 'Stream prioritization', 'Still uses TCP underneath'], problem: 'TCP-level HOL blocking remains: a single lost TCP segment blocks ALL HTTP/2 streams until retransmitted.' },
        { version: 'HTTP/3', year: '2022', color: '#22d3ee', features: ['QUIC transport over UDP', 'Independent streams (no TCP HOL blocking)', 'Built-in TLS 1.3 (0-RTT or 1-RTT setup)', 'Connection migration (IP change survives)', 'Mandatory encryption', 'Connection ID (not IP:port based)'], problem: 'UDP may be blocked by some corporate firewalls. More CPU than TCP (encryption required for all packets). Less mature tooling.' },
      ].map(h => `
        <div class="card" style="border-color: ${h.color};">
          <div style="font-weight: 800; color: ${h.color}; font-size: 1.1rem; margin-bottom: 4px;">${h.version}</div>
          <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 12px;">Since ${h.year}</div>
          <ul style="font-size: 0.82rem; color: var(--text-secondary); margin-left: 16px; margin-bottom: 12px;">
            ${h.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
          <div style="background: rgba(239,68,68,0.08); border-left: 3px solid var(--red); padding: 8px 12px; font-size: 0.8rem; color: var(--text-muted);">
            <strong style="color: var(--red);">Key limitation:</strong> ${h.problem}
          </div>
        </div>
      `).join('')}
    </div>

    <h2>Head-of-Line Blocking Explained</h2>
    <div class="viz-container">
      <div class="viz-title">HOL Blocking Comparison</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
          <div style="font-weight: 700; color: var(--text-secondary); margin-bottom: 12px; text-align: center;">HTTP/1.1 (6 parallel TCP)</div>
          <div style="display: flex; flex-direction: column; gap: 3px;">
            ${['Conn 1: [CSS....BLOCKED BY JS...........][CSS done]', 'Conn 2: [HTML][Image][Image][Image]', 'Conn 3: [Font][IDLE...................][Font]', 'Conn 4: [Image][Image][IDLE............]', 'Conn 5: [JS][IDLE......................]', 'Conn 6: [Image][IDLE..................]'].map(c => `
              <div style="background: var(--bg-elevated); border-radius: 3px; padding: 6px 10px; font-family: monospace; font-size: 0.72rem; color: var(--text-muted);">${c}</div>
            `).join('')}
          </div>
        </div>
        <div>
          <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 12px; text-align: center;">HTTP/2 (1 TCP, multiple streams)</div>
          <div style="display: flex; flex-direction: column; gap: 3px;">
            ${['Stream 1: [HTML........................................]', 'Stream 2: [CSS..............][done]', 'Stream 3: [JS.....][done]', 'Stream 4: [Image][done]', 'Stream 5: [Font..........][done]', 'Stream 6: [Image][done]', '← All multiplexed over 1 TCP connection →'].map((c, i) => `
              <div style="background: ${i === 6 ? 'var(--accent-glow)' : 'var(--bg-elevated)'}; border-radius: 3px; padding: 6px 10px; font-family: monospace; font-size: 0.72rem; color: ${i === 6 ? 'var(--accent-light)' : 'var(--text-muted)'};">${c}</div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

    <h2>QUIC Deep Dive</h2>
    <div class="card">
      <p><strong>QUIC</strong> (Quick UDP Internet Connections) is a transport protocol developed by Google, standardized by IETF (RFC 9000). HTTP/3 runs over QUIC.</p>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 12px;">
        <div>
          <div style="font-weight: 600; color: var(--cyan); margin-bottom: 8px;">How QUIC solves TCP HOL blocking</div>
          <p style="font-size: 0.87rem; color: var(--text-secondary);">QUIC implements stream multiplexing at the application layer over UDP. Each stream has its own reliability — a lost UDP packet only triggers retransmission for that stream's data, other streams keep flowing. TCP doesn't know about streams (it's a byte stream), so any loss stalls everything.</p>
        </div>
        <div>
          <div style="font-weight: 600; color: var(--green); margin-bottom: 8px;">Connection Migration</div>
          <p style="font-size: 0.87rem; color: var(--text-secondary);">QUIC connections are identified by a Connection ID (not IP:port tuple). If you switch from Wi-Fi to cellular, the IP changes but the Connection ID doesn't — QUIC connection survives the switch. TCP would need to re-establish.</p>
        </div>
      </div>
    </div>

    <h2>Quick Comparison Summary</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Feature</th><th>HTTP/1.1</th><th>HTTP/2</th><th>HTTP/3</th></tr></thead>
        <tbody>
          <tr><td>Transport</td><td>TCP</td><td>TCP</td><td>QUIC (UDP)</td></tr>
          <tr><td>Format</td><td>Text</td><td>Binary frames</td><td>Binary frames</td></tr>
          <tr><td>Multiplexing</td><td>❌ (workaround: 6 TCP conns)</td><td>✅ Streams over 1 TCP</td><td>✅ Independent streams over QUIC</td></tr>
          <tr><td>HOL Blocking</td><td>❌ HTTP + TCP level</td><td>✅ HTTP level fixed; TCP level remains</td><td>✅ Both levels solved</td></tr>
          <tr><td>Header compression</td><td>❌ None</td><td>✅ HPACK</td><td>✅ QPACK</td></tr>
          <tr><td>Connection setup</td><td>TCP 1-RTT + TLS 2-RTT = 3 RTT</td><td>TCP 1-RTT + TLS 1-2 RTT = 2-3 RTT</td><td>1-RTT (0-RTT for resumed)</td></tr>
          <tr><td>Server push</td><td>❌</td><td>✅ (deprecated in Chrome)</td><td>✅ (via PUSH_PROMISE)</td></tr>
        </tbody>
      </table>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What problem does HTTP/2 solve that HTTP/1.1 has?"</li>
        <li>"Why was HTTP/3 created if HTTP/2 already has multiplexing?"</li>
        <li>"What is head-of-line blocking?"</li>
        <li>"How does QUIC handle packet loss differently from TCP?"</li>
      </ul>
    </div>
  `;
}

// ─── SYSTEM DESIGN ───
function renderSysDesign() {
  return `
    <h2>System Design meets Networking</h2>
    <p>Modern distributed systems rely heavily on networking concepts. This module bridges networking fundamentals to system design interview topics.</p>

    <h2>CDN Architecture</h2>
    <div class="card">
      <p>A <strong>Content Delivery Network</strong> is a geographically distributed system of servers that caches content close to users:</p>
      <pre><code>User (Tokyo) → DNS → Nearest CDN PoP (Tokyo, <5ms)
                           → Cache hit? → Serve directly
                           → Cache miss? → Fetch from Origin (US, 100ms)
                                        → Cache for future requests
User (London) → DNS → Nearest CDN PoP (London, <5ms)
            ...each region serves its own users...</code></pre>
      <p><strong>How routing works:</strong> CDN uses <em>Anycast</em> (same IP announced from many locations via BGP) or <em>GeoDNS</em> (DNS returns different IPs based on client location) to route users to the nearest PoP.</p>
    </div>

    <h2>Reverse Proxy vs Forward Proxy</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div class="card" style="border-color: var(--accent);">
        <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 8px;">Forward Proxy</div>
        <p style="font-size: 0.87rem; color: var(--text-secondary);">Sits in front of CLIENTS. Client traffic routes through it. Server sees proxy's IP, not client's.</p>
        <ul style="font-size: 0.85rem; color: var(--text-muted); margin-left: 16px;">
          <li>Corporate internet filtering</li>
          <li>Anonymization / VPN</li>
          <li>Geo-unblocking</li>
          <li>Caching for office users</li>
        </ul>
      </div>
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">Reverse Proxy</div>
        <p style="font-size: 0.87rem; color: var(--text-secondary);">Sits in front of SERVERS. Clients think they're talking to the server directly. Server's real IP hidden.</p>
        <ul style="font-size: 0.85rem; color: var(--text-muted); margin-left: 16px;">
          <li>Load balancing</li>
          <li>SSL/TLS termination</li>
          <li>Caching static content</li>
          <li>Web Application Firewall (WAF)</li>
          <li>Rate limiting, auth</li>
        </ul>
      </div>
    </div>

    <h2>WebSockets vs Long-Polling vs SSE</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Method</th><th>How It Works</th><th>Latency</th><th>Overhead</th><th>Best For</th></tr></thead>
        <tbody>
          <tr><td><strong>Short Polling</strong></td><td>Client polls every N seconds</td><td>Up to N sec</td><td>High (new HTTP request each time)</td><td>Infrequent updates, simple</td></tr>
          <tr><td><strong>Long Polling</strong></td><td>Client holds HTTP request open; server responds when data ready; client immediately re-requests</td><td>Near real-time</td><td>Medium (HTTP headers each cycle)</td><td>Near-real-time when WebSocket blocked</td></tr>
          <tr><td><strong>SSE (Server-Sent Events)</strong></td><td>HTTP/1.1 persistent connection; server pushes text events to client</td><td>Near real-time</td><td>Low</td><td>Server → client only (news feeds, logs)</td></tr>
          <tr><td><strong>WebSocket</strong></td><td>HTTP Upgrade → persistent bidirectional frame-based connection</td><td>Real-time</td><td>Very low (2-14B header/frame)</td><td>Chat, games, live dashboards, collab tools</td></tr>
          <tr><td><strong>QUIC/HTTP/3</strong></td><td>Multiplexed streams, no connection overhead for subsequent requests</td><td>Real-time</td><td>Very low</td><td>API-heavy apps, video streaming</td></tr>
        </tbody>
      </table>
    </div>

    <h2>gRPC vs REST</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div class="card" style="border-color: var(--cyan);">
        <div style="font-weight: 700; color: var(--cyan); margin-bottom: 8px;">REST over HTTP/JSON</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Text-based (JSON), human-readable</li>
          <li>Universal client support (browser, curl, etc.)</li>
          <li>HTTP/1.1 or HTTP/2</li>
          <li>Stateless, cacheable</li>
          <li>Larger payload size</li>
          <li>Easy to debug, test with browser</li>
        </ul>
        <div style="margin-top: 8px; font-size: 0.8rem; color: var(--text-muted);">Best for: Public APIs, mobile clients, browser-facing services</div>
      </div>
      <div class="card" style="border-color: var(--accent);">
        <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 8px;">gRPC (Protocol Buffers + HTTP/2)</div>
        <ul style="font-size: 0.87rem; color: var(--text-secondary); margin-left: 16px;">
          <li>Binary encoding (3-10x smaller payloads)</li>
          <li>Requires gRPC-aware clients</li>
          <li>HTTP/2 (multiplexing, bidirectional streaming)</li>
          <li>Strongly typed via .proto schema</li>
          <li>Code generation for multiple languages</li>
          <li>Harder to debug (binary)</li>
        </ul>
        <div style="margin-top: 8px; font-size: 0.8rem; color: var(--text-muted);">Best for: Internal microservice-to-microservice calls, streaming APIs</div>
      </div>
    </div>

    <h2>API Gateway Pattern</h2>
    <div class="card">
      <p>An <strong>API Gateway</strong> is a reverse proxy specifically designed for API traffic. It sits between clients and microservices:</p>
      <pre><code>Client → API Gateway → [Auth Service]
                     → [User Service]
                     → [Product Service]
                     → [Payment Service]
                     → [Notification Service]

API Gateway responsibilities:
• Authentication / Authorization (JWT validation, OAuth)
• Rate limiting (per client, per endpoint)
• Protocol translation (REST → gRPC internally)
• Request routing (based on path, headers)
• SSL termination
• Request/Response transformation
• Observability (logging, metrics, tracing)
Examples: Kong, AWS API Gateway, Nginx, Envoy</code></pre>
    </div>

    <div class="callout interview">
      <div class="callout-title">🎯 How This Gets Asked in Interviews</div>
      <ul>
        <li>"What is the difference between a forward proxy and a reverse proxy?"</li>
        <li>"How does a CDN reduce latency?"</li>
        <li>"When would you use WebSockets vs HTTP polling?"</li>
        <li>"Compare gRPC and REST for internal microservice communication."</li>
        <li>"What does an API Gateway do?"</li>
      </ul>
    </div>
  `;
}
