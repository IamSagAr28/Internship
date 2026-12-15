// ===================================================
// Computer Networks Mastery — Visualizations
// All interactive diagrams, animations, calculators
// ===================================================

// ─── OSI VISUALIZATION ───
function initOSIViz() {
  // Run encapsulation animation
  runEncapAnimation();
}

function runEncapAnimation() {
  const container = document.getElementById('encap-anim');
  if (!container) return;

  const layers = [
    { name: 'App Data', bg: '#3b82f620', border: '#3b82f6', label: 'HTTP: GET /index.html' },
    { name: 'Segment', bg: '#10b98120', border: '#10b981', label: '+ TCP Header (src:54321 dst:443 SYN)' },
    { name: 'Packet', bg: '#f59e0b20', border: '#f59e0b', label: '+ IP Header (src:192.168.1.5 dst:93.184.216.34)' },
    { name: 'Frame', bg: '#f9731620', border: '#f97316', label: '+ Ethernet Header (dst MAC) + FCS' },
    { name: 'Bits', bg: '#ef444420', border: '#ef4444', label: '01101001 01101110 01110100 01100101...' },
  ];

  let html = '<div style="display: flex; flex-direction: column; gap: 8px;">';
  layers.forEach((layer, i) => {
    html += `
      <div id="encap-layer-${i}" style="border: 1.5px solid ${layer.border}; background: ${layer.bg}; border-radius: 6px; padding: 10px 16px; opacity: 0; transition: opacity 0.5s ease; display: flex; align-items: center; gap: 12px;">
        <span style="font-weight: 700; color: ${layer.border}; min-width: 80px; font-size: 0.85rem;">${layer.name}</span>
        <span style="font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: var(--text-muted);">${layer.label}</span>
      </div>`;
  });
  html += '</div>';
  container.innerHTML = html;

  layers.forEach((_, i) => {
    setTimeout(() => {
      const el = document.getElementById(`encap-layer-${i}`);
      if (el) el.style.opacity = '1';
    }, i * 400);
  });
}

// ─── TOPOLOGY VISUALIZATION ───
function initTopologyViz() {
  showTopo('star', document.querySelector('.topo-tab.active'));
  showFlowViz('saw', document.querySelector('#flow-viz .topo-tab.active'));
}

function showTopo(type, btn) {
  if (btn) {
    btn.closest('.topo-tabs')?.querySelectorAll('.topo-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  const canvas = document.getElementById('topo-canvas');
  const info = document.getElementById('topo-info');
  if (!canvas) return;

  const topoData = {
    star: {
      svg: buildStarSVG(),
      pros: 'Easy to manage; single node failure isolated; high performance with switch',
      cons: 'Central switch = single point of failure; more cable than bus',
      use: 'Modern office Ethernet, Wi-Fi networks'
    },
    bus: {
      svg: buildBusSVG(),
      pros: 'Simple cabling, cheap, easy to extend',
      cons: 'Backbone failure kills entire network; collisions; hard to troubleshoot',
      use: 'Legacy 10BASE5/10BASE2 Ethernet (1980s-90s)'
    },
    ring: {
      svg: buildRingSVG(),
      pros: 'Predictable performance, token-based no collisions, equal access',
      cons: 'Single break disrupts ring; slower to add nodes',
      use: 'Token Ring (legacy), SONET/SDH backbone (dual ring)'
    },
    mesh: {
      svg: buildMeshSVG(),
      pros: 'Extremely fault-tolerant, n(n-1)/2 paths, no single point of failure',
      cons: 'n(n-1)/2 links = expensive; complex management',
      use: 'Internet backbone; critical infrastructure (partial mesh)'
    },
    hybrid: {
      svg: buildHybridSVG(),
      pros: 'Combines benefits of multiple topologies; scalable',
      cons: 'Complex to design and manage; higher cost',
      use: 'Enterprise: access-distribution-core hierarchical model'
    }
  };

  const data = topoData[type];
  if (!data) return;

  canvas.innerHTML = data.svg;
  if (info) {
    info.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; font-size: 0.83rem;">
        <div><span style="color: var(--green); font-weight: 600;">✅ Pros:</span><br><span style="color: var(--text-muted);">${data.pros}</span></div>
        <div><span style="color: var(--red); font-weight: 600;">❌ Cons:</span><br><span style="color: var(--text-muted);">${data.cons}</span></div>
        <div><span style="color: var(--cyan); font-weight: 600;">🌍 Real-world use:</span><br><span style="color: var(--text-muted);">${data.use}</span></div>
      </div>
    `;
  }
}

function buildStarSVG() {
  const cx = 200, cy = 140, r = 100;
  const nodes = 5;
  let svg = `<svg viewBox="0 0 400 280" style="width:100%;height:100%;max-height:280px;">`;
  svg += `<circle cx="${cx}" cy="${cy}" r="24" fill="#6366f120" stroke="#6366f1" stroke-width="2"/>`;
  svg += `<text x="${cx}" y="${cy+5}" text-anchor="middle" fill="#818cf8" font-size="12" font-weight="700">Switch</text>`;
  for (let i = 0; i < nodes; i++) {
    const angle = (i / nodes) * Math.PI * 2 - Math.PI / 2;
    const nx = cx + Math.cos(angle) * r;
    const ny = cy + Math.sin(angle) * r;
    svg += `<line x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}" stroke="#6366f160" stroke-width="2"/>`;
    svg += `<circle cx="${nx}" cy="${ny}" r="18" fill="#22d3ee20" stroke="#22d3ee" stroke-width="1.5"/>`;
    svg += `<text x="${nx}" y="${ny+4}" text-anchor="middle" fill="#67e8f9" font-size="10">Node ${i+1}</text>`;
  }
  svg += `</svg>`;
  return svg;
}

function buildBusSVG() {
  let svg = `<svg viewBox="0 0 400 200" style="width:100%;height:100%;max-height:200px;">`;
  svg += `<line x1="30" y1="100" x2="370" y2="100" stroke="#f59e0b" stroke-width="4"/>`;
  svg += `<text x="200" y="90" text-anchor="middle" fill="#f59e0b" font-size="11">Shared Backbone Cable</text>`;
  const nodeX = [60, 130, 200, 270, 340];
  nodeX.forEach((x, i) => {
    svg += `<line x1="${x}" y1="100" x2="${x}" y2="140" stroke="#f59e0b60" stroke-width="2"/>`;
    svg += `<rect x="${x-20}" y="140" width="40" height="30" rx="4" fill="#f59e0b20" stroke="#f59e0b" stroke-width="1.5"/>`;
    svg += `<text x="${x}" y="160" text-anchor="middle" fill="#fbbf24" font-size="10">N${i+1}</text>`;
  });
  const termX = [30, 370];
  termX.forEach(x => {
    svg += `<circle cx="${x}" cy="100" r="8" fill="#ef4444" stroke="#ef4444"/>`;
    svg += `<text x="${x}" y="120" text-anchor="middle" fill="#f87171" font-size="9">Term.</text>`;
  });
  svg += `</svg>`;
  return svg;
}

function buildRingSVG() {
  const cx = 200, cy = 130, r = 100;
  const nodes = 5;
  let svg = `<svg viewBox="0 0 400 260" style="width:100%;height:100%;max-height:260px;">`;
  const pts = [];
  for (let i = 0; i < nodes; i++) {
    const angle = (i / nodes) * Math.PI * 2 - Math.PI / 2;
    pts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }
  for (let i = 0; i < nodes; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % nodes];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#10b98160" stroke-width="2"/>`;
    svg += `<polygon points="${mx-5},${my-8} ${mx+5},${my-8} ${mx},${my+4}" fill="#10b981" opacity="0.7"/>`;
  }
  pts.forEach(([nx, ny], i) => {
    svg += `<circle cx="${nx}" cy="${ny}" r="20" fill="#10b98120" stroke="#10b981" stroke-width="1.5"/>`;
    svg += `<text x="${nx}" y="${ny+4}" text-anchor="middle" fill="#34d399" font-size="10">N${i+1}</text>`;
  });
  svg += `</svg>`;
  return svg;
}

function buildMeshSVG() {
  const positions = [[200,40],[330,120],[280,220],[120,220],[70,120]];
  let svg = `<svg viewBox="0 0 400 260" style="width:100%;height:100%;max-height:260px;">`;
  for (let i = 0; i < positions.length; i++) {
    for (let j = i + 1; j < positions.length; j++) {
      svg += `<line x1="${positions[i][0]}" y1="${positions[i][1]}" x2="${positions[j][0]}" y2="${positions[j][1]}" stroke="#ec489940" stroke-width="1.5"/>`;
    }
  }
  positions.forEach(([x, y], i) => {
    svg += `<circle cx="${x}" cy="${y}" r="22" fill="#ec489920" stroke="#ec4899" stroke-width="2"/>`;
    svg += `<text x="${x}" y="${y+4}" text-anchor="middle" fill="#f472b6" font-size="10" font-weight="700">N${i+1}</text>`;
  });
  svg += `<text x="200" y="250" text-anchor="middle" fill="#64748b" font-size="10">5 nodes: 5×4/2 = 10 links</text>`;
  svg += `</svg>`;
  return svg;
}

function buildHybridSVG() {
  let svg = `<svg viewBox="0 0 400 260" style="width:100%;height:100%;max-height:260px;">`;
  // Core mesh
  [[80,50],[200,50],[320,50]].forEach(([x,y], i) => {
    [[80,50],[200,50],[320,50]].forEach(([x2,y2], j) => {
      if (i < j) svg += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#ec489940" stroke-width="2"/>`;
    });
    svg += `<circle cx="${x}" cy="${y}" r="18" fill="#ec489920" stroke="#ec4899" stroke-width="2"/>`;
    svg += `<text x="${x}" y="${y+4}" text-anchor="middle" fill="#f472b6" font-size="9">Core</text>`;
  });
  // Star connections below
  [[80,50],[200,50],[320,50]].forEach(([cx,cy]) => {
    const starsBelow = [[cx-30, cy+100],[cx, cy+100],[cx+30, cy+100]];
    starsBelow.forEach(([sx, sy]) => {
      svg += `<line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" stroke="#6366f160" stroke-width="1.5"/>`;
      svg += `<circle cx="${sx}" cy="${sy}" r="12" fill="#6366f120" stroke="#6366f1" stroke-width="1.5"/>`;
      svg += `<text x="${sx}" y="${sy+3}" text-anchor="middle" fill="#818cf8" font-size="8">N</text>`;
    });
  });
  svg += `<text x="200" y="245" text-anchor="middle" fill="#64748b" font-size="10">Hierarchical: Core mesh + Access star</text>`;
  svg += `</svg>`;
  return svg;
}

// ─── FLOW CONTROL VIZ ───
function showFlowViz(type, btn) {
  if (btn) {
    btn.closest('.topo-tabs')?.querySelectorAll('.topo-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const container = document.getElementById('flow-content');
  if (!container) return;

  const scenarios = {
    saw: {
      title: 'Stop-and-Wait: Send 1, Wait for ACK, repeat',
      steps: [
        { from: 'S', to: 'R', msg: 'Frame 1', color: '#22d3ee' },
        { from: 'R', to: 'S', msg: 'ACK 1', color: '#10b981' },
        { from: 'S', to: 'R', msg: 'Frame 2', color: '#22d3ee' },
        { from: 'R', to: 'S', msg: 'ACK 2', color: '#10b981' },
      ],
      note: 'Efficiency ≈ 1/(1+2a). For long-distance links: very wasteful — link sits idle 90%+ of time.'
    },
    sw: {
      title: 'Sliding Window (Go-Back-N, W=3): Send 3 before waiting',
      steps: [
        { from: 'S', to: 'R', msg: 'Frame 1', color: '#22d3ee' },
        { from: 'S', to: 'R', msg: 'Frame 2', color: '#22d3ee' },
        { from: 'S', to: 'R', msg: 'Frame 3', color: '#22d3ee' },
        { from: 'R', to: 'S', msg: 'ACK 1 (slide!)', color: '#10b981' },
        { from: 'S', to: 'R', msg: 'Frame 4 (window moved)', color: '#22d3ee' },
        { from: 'R', to: 'S', msg: 'ACK 2', color: '#10b981' },
        { from: 'R', to: 'S', msg: 'ACK 3', color: '#10b981' },
      ],
      note: 'If Frame 2 is lost in GBN: sender retransmits frames 2,3,4... even if 3,4 were received correctly!'
    },
    sr: {
      title: 'Selective Repeat: Only retransmit the lost frame',
      steps: [
        { from: 'S', to: 'R', msg: 'Frame 1', color: '#22d3ee' },
        { from: 'S', to: 'R', msg: 'Frame 2 (lost!)', color: '#ef4444' },
        { from: 'S', to: 'R', msg: 'Frame 3', color: '#22d3ee' },
        { from: 'R', to: 'S', msg: 'ACK 1', color: '#10b981' },
        { from: 'R', to: 'S', msg: 'NAK 2 / buffered 3', color: '#f59e0b' },
        { from: 'S', to: 'R', msg: 'Frame 2 (retransmit only!)', color: '#6366f1' },
        { from: 'R', to: 'S', msg: 'ACK 2,3 (delivered in order)', color: '#10b981' },
      ],
      note: 'More efficient than GBN but requires larger receiver buffer to hold out-of-order frames.'
    }
  };

  const data = scenarios[type];
  if (!data) return;

  container.innerHTML = `
    <div style="font-weight: 600; color: var(--text-secondary); margin-bottom: 16px; font-size: 0.9rem;">${data.title}</div>
    <div style="display: flex; gap: 24px; padding: 0 16px;">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding-top: 8px;">
        <div style="width: 48px; height: 48px; background: var(--bg-elevated); border: 2px solid var(--border); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">💻</div>
        <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">Sender</span>
        <div style="width: 2px; flex: 1; background: var(--border);"></div>
      </div>
      <div style="flex: 1; display: flex; flex-direction: column; gap: 6px; padding-top: 8px;">
        ${data.steps.map((step, i) => `
          <div style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; background: ${step.color}15; border-radius: 6px; border-left: 3px solid ${step.color};">
            <span style="color: ${step.color}; font-size: 0.7rem;">${step.from}→${step.to}</span>
            <span style="font-size: 0.82rem; font-weight: 600; color: var(--text-primary); flex: 1;">${step.msg}</span>
            <span style="font-size: 0.7rem; color: var(--text-muted);">t+${i}</span>
          </div>
        `).join('')}
      </div>
      <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding-top: 8px;">
        <div style="width: 48px; height: 48px; background: var(--bg-elevated); border: 2px solid var(--border); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">🖥️</div>
        <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">Receiver</span>
        <div style="width: 2px; flex: 1; background: var(--border);"></div>
      </div>
    </div>
    <div style="margin-top: 12px; padding: 10px 14px; background: var(--accent-glow); border: 1px solid var(--border-accent); border-radius: 6px; font-size: 0.82rem; color: var(--text-secondary);">
      <strong style="color: var(--accent-light);">Note:</strong> ${data.note}
    </div>
  `;
}

// ─── SUBNETTING CALCULATOR ───
function initSubnetCalc() {
  calcSubnet();
}

function calcSubnet() {
  const ipInput = document.getElementById('ip-input');
  const cidrInput = document.getElementById('cidr-input');
  const slider = document.getElementById('cidr-slider');
  const results = document.getElementById('subnet-results');
  const binaryDiv = document.getElementById('subnet-binary');
  if (!ipInput || !cidrInput || !results) return;

  const cidr = parseInt(cidrInput.value) || 24;
  if (slider) slider.value = cidr;

  const ipStr = ipInput.value.trim();
  const parts = ipStr.split('.').map(Number);
  if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
    results.innerHTML = '<div style="color: var(--red); font-size: 0.85rem;">Invalid IP address</div>';
    return;
  }

  const ipNum = (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3];
  const maskNum = cidr === 0 ? 0 : (0xFFFFFFFF << (32 - cidr)) >>> 0;
  const networkNum = (ipNum & maskNum) >>> 0;
  const broadcastNum = (networkNum | (~maskNum >>> 0)) >>> 0;
  const firstHost = networkNum + 1;
  const lastHost = broadcastNum - 1;
  const numHosts = cidr >= 31 ? (cidr === 32 ? 1 : 2) : Math.pow(2, 32 - cidr) - 2;

  const numToIP = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  const maskToStr = m => [(m >>> 24) & 255, (m >>> 16) & 255, (m >>> 8) & 255, m & 255].join('.');

  results.innerHTML = `
    <div class="calc-field"><label>Network Address</label><div class="value highlight">${numToIP(networkNum)}</div></div>
    <div class="calc-field"><label>Broadcast Address</label><div class="value highlight">${numToIP(broadcastNum)}</div></div>
    <div class="calc-field"><label>Subnet Mask</label><div class="value">${maskToStr(maskNum)}</div></div>
    <div class="calc-field"><label>First Usable Host</label><div class="value">${cidr >= 32 ? numToIP(networkNum) : numToIP(firstHost)}</div></div>
    <div class="calc-field"><label>Last Usable Host</label><div class="value">${cidr >= 32 ? numToIP(broadcastNum) : numToIP(lastHost)}</div></div>
    <div class="calc-field"><label>Usable Hosts</label><div class="value highlight">${numHosts.toLocaleString()}</div></div>
    <div class="calc-field"><label>Block Size</label><div class="value">${Math.pow(2, 32 - cidr)}</div></div>
    <div class="calc-field"><label>CIDR Notation</label><div class="value">${ipStr} /${cidr}</div></div>
  `;

  // Binary representation
  const toBin = n => n.toString(2).padStart(32, '0');
  const ipBin = toBin(ipNum);
  const maskBin = toBin(maskNum);
  const netBin = toBin(networkNum);

  if (binaryDiv) {
    binaryDiv.innerHTML = `
      <div style="margin-bottom: 8px;"><span style="color: var(--text-muted); min-width: 100px; display: inline-block;">IP:</span>
        <span style="color: var(--accent-light);">${ipBin.slice(0, cidr)}</span><span style="color: var(--text-muted);">${ipBin.slice(cidr)}</span>
      </div>
      <div style="margin-bottom: 8px;"><span style="color: var(--text-muted); min-width: 100px; display: inline-block;">Mask:</span>
        <span style="color: var(--accent-light);">${'1'.repeat(cidr)}</span><span style="color: var(--red);">${'0'.repeat(32 - cidr)}</span>
      </div>
      <div><span style="color: var(--text-muted); min-width: 100px; display: inline-block;">Network:</span>
        <span style="color: var(--green);">${netBin.slice(0, cidr)}</span><span style="color: var(--text-muted);">${'0'.repeat(32 - cidr)}</span>
      </div>
      <div style="margin-top: 4px; font-size: 0.72rem; color: var(--text-muted);">Network bits (${cidr}) highlighted in color | Host bits (${32-cidr}) in gray</div>
    `;
  }
}

// ─── TCP HANDSHAKE ANIMATION ───
let hsState = 0;
let hsTimer = null;
const HS_STEPS = [
  { side: 'client', dir: 'right', msg: 'SYN', detail: 'seq=1000, SYN=1', color: '#22d3ee', clientState: 'SYN_SENT', serverState: 'LISTEN', note: 'Client initiates connection. Picks random ISN=1000.' },
  { side: 'server', dir: 'left', msg: 'SYN-ACK', detail: 'seq=5000, ack=1001, SYN=1 ACK=1', color: '#6366f1', clientState: 'SYN_SENT', serverState: 'SYN_RCVD', note: 'Server acknowledges (ack=1001 = client seq+1) and sends its own SYN (ISN=5000).' },
  { side: 'client', dir: 'right', msg: 'ACK', detail: 'seq=1001, ack=5001, ACK=1', color: '#10b981', clientState: 'ESTABLISHED', serverState: 'ESTABLISHED', note: 'Client acknowledges server\'s SYN (ack=5001 = server seq+1). Connection ESTABLISHED!' },
];

function initTCPHandshakeViz() {
  tcpHSReset();
  initTermViz();
  initStateMachineViz();
}

function tcpHSReset() {
  hsState = 0;
  clearInterval(hsTimer);
  const container = document.getElementById('hs-container');
  if (!container) return;
  renderHSBase(container, -1);
  const lbl = document.getElementById('hs-step-label');
  if (lbl) lbl.textContent = 'Press Play or Step to start';
  const btn = document.getElementById('hs-play');
  if (btn) btn.textContent = '▶ Play';
}

function tcpHSPlay() {
  const btn = document.getElementById('hs-play');
  if (hsTimer) {
    clearInterval(hsTimer);
    hsTimer = null;
    if (btn) btn.textContent = '▶ Play';
    return;
  }
  if (btn) btn.textContent = '⏸ Pause';
  tcpHSStep();
  hsTimer = setInterval(() => {
    if (!tcpHSStep()) {
      clearInterval(hsTimer);
      hsTimer = null;
      if (btn) btn.textContent = '↺ Done — Reset';
    }
  }, 1500);
}

function tcpHSStep() {
  if (hsState >= HS_STEPS.length) return false;
  const container = document.getElementById('hs-container');
  if (!container) return false;
  renderHSBase(container, hsState);
  const lbl = document.getElementById('hs-step-label');
  if (lbl) lbl.textContent = `Step ${hsState + 1} of ${HS_STEPS.length}: ${HS_STEPS[hsState].note}`;
  hsState++;
  return hsState <= HS_STEPS.length;
}

function renderHSBase(container, activeStep) {
  const step = activeStep >= 0 && activeStep < HS_STEPS.length ? HS_STEPS[activeStep] : null;

  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 120px 1fr 120px; gap: 16px; min-height: 280px;">
      <div style="text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 8px;">💻</div>
        <div style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary);">Client</div>
        <div class="hs-state" style="margin-top: 8px; font-size: 0.7rem; font-family: monospace; color: var(--amber); background: rgba(245,158,11,0.1); padding: 4px 8px; border-radius: 4px;">
          ${step ? step.clientState : 'CLOSED'}
        </div>
      </div>
      <div style="position: relative; display: flex; flex-direction: column; justify-content: space-around; padding: 20px 0; min-height: 240px;">
        <div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--border); transform: translateX(-50%);"></div>
        ${HS_STEPS.map((s, i) => {
          const visible = i <= activeStep;
          const isActive = i === activeStep;
          return `
            <div style="position: relative; opacity: ${visible ? 1 : 0.2}; transition: opacity 0.5s; display: flex; align-items: center; padding: ${s.dir === 'right' ? '0 0 0 20px' : '0 20px 0 0'}; justify-content: ${s.dir === 'right' ? 'flex-start' : 'flex-end'};">
              <div style="display: inline-flex; align-items: center; gap: 8px; background: ${isActive ? s.color + '25' : 'var(--bg-elevated)'}; border: ${isActive ? '1.5px solid ' + s.color : '1px solid var(--border)'}; border-radius: 6px; padding: 8px 14px; font-size: 0.8rem; position: relative; ${isActive ? 'animation: bounce-in 0.3s ease;' : ''}">
                <span style="font-weight: 700; color: ${s.color};">${s.msg}</span>
                <span style="font-family: monospace; font-size: 0.7rem; color: var(--text-muted);">${s.detail}</span>
                <span style="font-size: 0.8rem;">${s.dir === 'right' ? '→' : '←'}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 8px;">🖥️</div>
        <div style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary);">Server</div>
        <div class="hs-state" style="margin-top: 8px; font-size: 0.7rem; font-family: monospace; color: var(--amber); background: rgba(245,158,11,0.1); padding: 4px 8px; border-radius: 4px;">
          ${step ? step.serverState : 'LISTEN'}
        </div>
      </div>
    </div>
  `;
}

// ─── TCP TERMINATION ───
const TERM_STEPS = [
  { side: 'client', dir: 'right', msg: 'FIN', detail: 'seq=2000, FIN=1', color: '#f97316', clientState: 'FIN_WAIT_1', serverState: 'ESTABLISHED', note: 'Client has no more data to send. Initiates graceful close with FIN.' },
  { side: 'server', dir: 'left', msg: 'ACK', detail: 'ack=2001, ACK=1', color: '#6366f1', clientState: 'FIN_WAIT_2', serverState: 'CLOSE_WAIT', note: 'Server ACKs client\'s FIN. Client enters FIN_WAIT_2 (can still receive). Server may still have data to send.' },
  { side: 'server', dir: 'left', msg: 'FIN', detail: 'seq=8000, FIN=1', color: '#f59e0b', clientState: 'FIN_WAIT_2', serverState: 'LAST_ACK', note: 'Server finishes sending, sends its own FIN. Half-close is over.' },
  { side: 'client', dir: 'right', msg: 'ACK', detail: 'ack=8001, ACK=1', color: '#10b981', clientState: 'TIME_WAIT', serverState: 'CLOSED', note: 'Client ACKs server FIN. Enters TIME_WAIT (2×MSL ≈ 60-120s) for safety. Connection fully closed.' },
];

let termState = 0;
let termTimer = null;

function tcpTermReset() {
  termState = 0;
  clearInterval(termTimer);
  const container = document.getElementById('term-container');
  if (!container) return;
  renderTermBase(container, -1);
}

function tcpTermPlay() {
  tcpTermReset();
  termTimer = setInterval(() => {
    if (termState >= TERM_STEPS.length) { clearInterval(termTimer); return; }
    const container = document.getElementById('term-container');
    if (container) renderTermBase(container, termState);
    termState++;
  }, 1400);
}

function renderTermBase(container, activeStep) {
  const step = activeStep >= 0 && activeStep < TERM_STEPS.length ? TERM_STEPS[activeStep] : null;
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 100px 1fr 100px; gap: 12px; min-height: 240px;">
      <div style="text-align: center; padding-top: 8px;">
        <div style="font-size: 1.8rem;">💻</div>
        <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary); margin: 4px 0;">Client</div>
        <div style="font-size: 0.65rem; font-family: monospace; color: var(--amber); background: rgba(245,158,11,0.1); padding: 3px 6px; border-radius: 3px;">${step ? step.clientState : 'ESTABLISHED'}</div>
      </div>
      <div style="position: relative; padding: 10px 0;">
        <div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--border); transform: translateX(-50%);"></div>
        ${TERM_STEPS.map((s, i) => {
          const vis = i <= activeStep;
          const act = i === activeStep;
          return `
            <div style="opacity: ${vis ? 1 : 0.2}; transition: opacity 0.5s; display: flex; justify-content: ${s.dir === 'right' ? 'flex-start' : 'flex-end'}; margin: 8px 0;">
              <div style="display: inline-flex; align-items: center; gap: 6px; background: ${act ? s.color + '20' : 'var(--bg-elevated)'}; border: 1px solid ${act ? s.color : 'var(--border)'}; border-radius: 5px; padding: 6px 12px; font-size: 0.78rem; ${act ? 'animation: bounce-in 0.3s ease;' : ''}">
                <span style="font-weight: 700; color: ${s.color};">${s.dir === 'right' ? '→ ' : '← '}${s.msg}</span>
                <span style="font-family: monospace; font-size: 0.67rem; color: var(--text-muted);">${s.detail}</span>
              </div>
            </div>`;
        }).join('')}
        ${step ? `<div style="margin-top: 8px; padding: 8px 12px; background: var(--accent-glow); border: 1px solid var(--border-accent); border-radius: 5px; font-size: 0.78rem; color: var(--text-muted);">${step.note}</div>` : ''}
      </div>
      <div style="text-align: center; padding-top: 8px;">
        <div style="font-size: 1.8rem;">🖥️</div>
        <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary); margin: 4px 0;">Server</div>
        <div style="font-size: 0.65rem; font-family: monospace; color: var(--amber); background: rgba(245,158,11,0.1); padding: 3px 6px; border-radius: 3px;">${step ? step.serverState : 'ESTABLISHED'}</div>
      </div>
    </div>`;
}

// ─── TCP STATE MACHINE ───
function initStateMachineViz() {
  const container = document.getElementById('state-machine-viz');
  if (!container) return;
  container.innerHTML = `
    <div style="overflow-x: auto; padding: 12px;">
      <svg viewBox="0 0 600 320" style="width: 100%; min-width: 400px;">
        ${buildStateMachineSVG()}
      </svg>
    </div>
  `;
}

function buildStateMachineSVG() {
  const states = [
    { id: 'CLOSED', x: 280, y: 20, color: '#64748b' },
    { id: 'LISTEN', x: 100, y: 100, color: '#3b82f6' },
    { id: 'SYN_SENT', x: 460, y: 100, color: '#f59e0b' },
    { id: 'SYN_RCVD', x: 100, y: 180, color: '#f97316' },
    { id: 'ESTABLISHED', x: 280, y: 220, color: '#10b981' },
    { id: 'FIN_WAIT_1', x: 460, y: 180, color: '#6366f1' },
    { id: 'FIN_WAIT_2', x: 460, y: 260, color: '#8b5cf6' },
    { id: 'TIME_WAIT', x: 460, y: 320, color: '#ec4899' },
    { id: 'CLOSE_WAIT', x: 100, y: 260, color: '#f97316' },
    { id: 'LAST_ACK', x: 100, y: 320, color: '#ef4444' },
  ];

  let svg = '';
  states.forEach(s => {
    svg += `<rect x="${s.x - 50}" y="${s.y - 15}" width="100" height="30" rx="4" fill="${s.color}25" stroke="${s.color}" stroke-width="1.5"/>`;
    svg += `<text x="${s.x}" y="${s.y + 5}" text-anchor="middle" fill="${s.color}" font-size="10" font-weight="700">${s.id}</text>`;
  });

  const arrows = [
    ['CLOSED', 'LISTEN', 'passive open', '#3b82f6', -60, 0],
    ['CLOSED', 'SYN_SENT', 'active open + SYN', '#f59e0b', 60, 0],
    ['LISTEN', 'SYN_RCVD', 'rcv SYN', '#f97316', 0, 25],
    ['SYN_SENT', 'ESTABLISHED', 'rcv SYN-ACK', '#10b981', 0, 25],
    ['SYN_RCVD', 'ESTABLISHED', 'rcv ACK', '#10b981', 50, 0],
    ['ESTABLISHED', 'FIN_WAIT_1', 'close()', '#6366f1', 50, 0],
    ['ESTABLISHED', 'CLOSE_WAIT', 'rcv FIN', '#f97316', -50, 0],
    ['FIN_WAIT_1', 'FIN_WAIT_2', 'rcv ACK', '#8b5cf6', 0, 25],
    ['FIN_WAIT_2', 'TIME_WAIT', 'rcv FIN', '#ec4899', 0, 25],
    ['TIME_WAIT', 'CLOSED', '2×MSL', '#64748b', -200, -200],
    ['CLOSE_WAIT', 'LAST_ACK', 'close()+FIN', '#ef4444', 0, 25],
  ];

  // Simple labels only (actual arrows are complex to draw in inline SVG)
  arrows.forEach(([from, to, label, color]) => {
    const fs = states.find(s => s.id === from);
    const ts = states.find(s => s.id === to);
    if (fs && ts) {
      const mx = (fs.x + ts.x) / 2;
      const my = (fs.y + ts.y) / 2;
      svg += `<line x1="${fs.x}" y1="${fs.y}" x2="${ts.x}" y2="${ts.y}" stroke="${color}50" stroke-width="1.5" stroke-dasharray="4"/>`;
      svg += `<text x="${mx}" y="${my}" text-anchor="middle" fill="${color}" font-size="8">${label}</text>`;
    }
  });

  return svg;
}

// ─── INIT TERM VIZ ───
function initTermViz() {
  const container = document.getElementById('term-container');
  if (container) renderTermBase(container, -1);
}

// ─── CWND CHART ───
let cwndAnimFrame = null;
let cwndProgress = 0;

function drawCWNDChart() {
  const canvas = document.getElementById('cwnd-canvas');
  if (!canvas) return;
  if (cwndAnimFrame) cancelAnimationFrame(cwndAnimFrame);
  cwndProgress = 0;
  animateCWND(canvas);
}

function resetCWNDChart() {
  const canvas = document.getElementById('cwnd-canvas');
  if (!canvas) return;
  if (cwndAnimFrame) cancelAnimationFrame(cwndAnimFrame);
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  cwndProgress = 0;
}

function animateCWND(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 800;
  const h = 280;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Generate cwnd data points
  const data = generateCWNDData();
  const totalPoints = data.length;
  const pad = { left: 50, right: 20, top: 20, bottom: 40 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;
  const maxCwnd = Math.max(...data.map(d => d.cwnd)) * 1.1;

  function drawFrame() {
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-surface').trim() || '#151823';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border').trim() || 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.top + (i / 5) * chartH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.font = '10px Inter';
      ctx.fillText(Math.round(maxCwnd * (1 - i/5)) + ' MSS', 2, y + 4);
    }

    // ssthresh line (dashed)
    const ssthresh = 16;
    const ssY = pad.top + chartH * (1 - ssthresh / maxCwnd);
    ctx.strokeStyle = '#f59e0b80';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.left, ssY);
    ctx.lineTo(w - pad.right, ssY);
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.font = '10px Inter';
    ctx.fillText('ssthresh', pad.left + 4, ssY - 4);
    ctx.setLineDash([]);

    // Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Inter';
    ctx.fillText('RTT', w/2, h - 8);

    // Draw cwnd path
    const visiblePoints = Math.min(cwndProgress, totalPoints);
    if (visiblePoints < 2) { cwndProgress++; cwndAnimFrame = requestAnimationFrame(drawFrame); return; }

    ctx.beginPath();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';

    data.slice(0, visiblePoints).forEach((pt, i) => {
      const x = pad.left + (i / (totalPoints - 1)) * chartW;
      const y = pad.top + chartH * (1 - pt.cwnd / maxCwnd);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Color area under
    ctx.beginPath();
    data.slice(0, visiblePoints).forEach((pt, i) => {
      const x = pad.left + (i / (totalPoints - 1)) * chartW;
      const y = pad.top + chartH * (1 - pt.cwnd / maxCwnd);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    const lastX = pad.left + ((visiblePoints - 1) / (totalPoints - 1)) * chartW;
    ctx.lineTo(lastX, pad.top + chartH);
    ctx.lineTo(pad.left, pad.top + chartH);
    ctx.closePath();
    ctx.fillStyle = 'rgba(99,102,241,0.12)';
    ctx.fill();

    // Annotations for events
    const events = data.filter(d => d.event && data.indexOf(d) < visiblePoints);
    events.forEach(pt => {
      const i = data.indexOf(pt);
      const x = pad.left + (i / (totalPoints - 1)) * chartW;
      const y = pad.top + chartH * (1 - pt.cwnd / maxCwnd);
      ctx.fillStyle = pt.event === 'timeout' ? '#ef4444' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pt.event === 'timeout' ? '#ef4444' : '#f59e0b';
      ctx.font = 'bold 9px Inter';
      ctx.fillText(pt.event === 'timeout' ? 'Timeout' : '3 DupACK', x - 20, y - 10);
    });

    // Phase labels
    const phases = [
      { label: 'Slow Start', start: 0, end: 16, color: '#3b82f6' },
      { label: 'Congestion Avoidance', start: 16, end: 35, color: '#10b981' },
      { label: 'Fast Recovery', start: 35, end: 55, color: '#f59e0b' },
    ];
    phases.forEach(ph => {
      const xs = pad.left + (ph.start / (totalPoints - 1)) * chartW;
      const xe = Math.min(pad.left + (ph.end / (totalPoints - 1)) * chartW, lastX);
      if (xs < lastX) {
        ctx.fillStyle = ph.color + '40';
        ctx.fillRect(xs, pad.top, xe - xs, chartH);
        ctx.fillStyle = ph.color;
        ctx.font = '9px Inter';
        ctx.fillText(ph.label, xs + 2, pad.top + 12);
      }
    });

    if (cwndProgress < totalPoints + 5) {
      cwndProgress += 2;
      cwndAnimFrame = requestAnimationFrame(drawFrame);
    }
  }
  drawFrame();
}

function generateCWNDData() {
  const data = [];
  let cwnd = 1, ssthresh = 16, rtt = 0;

  // Slow start
  for (let i = 0; i < 4; i++) {
    data.push({ rtt, cwnd, event: null });
    cwnd = Math.min(cwnd * 2, ssthresh);
    rtt++;
  }
  // Congestion Avoidance
  for (let i = 0; i < 18; i++) {
    data.push({ rtt, cwnd, event: null });
    cwnd += 1;
    rtt++;
    if (i === 9) {
      data.push({ rtt, cwnd, event: '3 DupACK' });
      ssthresh = Math.floor(cwnd / 2);
      cwnd = ssthresh + 3;
      rtt++;
    }
  }
  // After fast recovery, congestion avoidance again
  for (let i = 0; i < 10; i++) {
    data.push({ rtt, cwnd, event: null });
    cwnd += 1;
    rtt++;
    if (i === 6) {
      data.push({ rtt, cwnd, event: 'timeout' });
      ssthresh = Math.floor(cwnd / 2);
      cwnd = 1;
      rtt++;
    }
  }
  // Slow start again after timeout
  for (let i = 0; i < 4; i++) {
    data.push({ rtt, cwnd, event: null });
    cwnd = Math.min(cwnd * 2, ssthresh);
    rtt++;
  }
  // CA again
  for (let i = 0; i < 6; i++) {
    data.push({ rtt, cwnd, event: null });
    cwnd += 1;
    rtt++;
  }
  return data;
}

// ─── DNS ANIMATION ───
let dnsTimer = null;
let dnsStep = 0;
let dnsElapsed = 0;
const DNS_DELAYS = [0, 100, 200, 800, 1400, 2100, 2800];

function animateDNS() {
  resetDNS();
  dnsStep = 0;
  dnsElapsed = 0;
  clearInterval(dnsTimer);
  dnsTimer = setInterval(() => {
    if (dnsStep >= 7) { clearInterval(dnsTimer); return; }
    const stepEl = document.getElementById(`dns-step-${dnsStep}`);
    if (stepEl) stepEl.classList.add('active');
    dnsElapsed = DNS_DELAYS[Math.min(dnsStep, DNS_DELAYS.length - 1)];
    const timerEl = document.getElementById('dns-timer');
    if (timerEl) timerEl.textContent = `${dnsElapsed} ms`;
    dnsStep++;
  }, 800);
}

function resetDNS() {
  clearInterval(dnsTimer);
  dnsStep = 0;
  document.querySelectorAll('.dns-step').forEach(el => el.classList.remove('active'));
  const timerEl = document.getElementById('dns-timer');
  if (timerEl) timerEl.textContent = '0 ms';
}

// ─── ARP ANIMATION ───
function animateARP() {
  const container = document.getElementById('arp-viz');
  if (!container) return;

  const steps = [
    { from: 'A', to: 'ALL', msg: 'ARP Request (broadcast): Who has 192.168.1.5?', color: '#f59e0b', dir: 'right' },
    { from: 'B', to: 'A', msg: 'ARP Reply (unicast): I have it! My MAC is AA:BB:CC:DD:EE:FF', color: '#10b981', dir: 'left' },
    { from: 'A', to: null, msg: 'Host A caches: 192.168.1.5 → AA:BB:CC:DD:EE:FF (ARP table, TTL ~10 min)', color: '#6366f1', dir: null },
  ];

  container.innerHTML = `
    <div style="display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap;">
      <div style="text-align: center;">
        <div style="font-size: 2rem;">💻</div>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Host A<br>192.168.1.10</div>
      </div>
      <div style="flex: 1; min-width: 200px;">
        ${steps.map((s, i) => `
          <div id="arp-s-${i}" style="opacity: 0; transition: opacity 0.5s; margin-bottom: 8px; padding: 10px 14px; background: ${s.color}15; border-left: 3px solid ${s.color}; border-radius: 0 6px 6px 0; font-size: 0.83rem; color: var(--text-secondary);">
            ${s.dir ? `<span style="color: ${s.color}; font-weight: 700;">${s.dir === 'right' ? '→' : '←'}</span> ` : '📋 '}${s.msg}
          </div>
        `).join('')}
      </div>
      <div style="text-align: center;">
        <div style="font-size: 2rem;">🖥️</div>
        <div style="font-size: 0.78rem; color: var(--text-muted);">Host B<br>192.168.1.5</div>
      </div>
    </div>
  `;

  steps.forEach((_, i) => setTimeout(() => {
    const el = document.getElementById(`arp-s-${i}`);
    if (el) el.style.opacity = '1';
  }, i * 1000));
}

// ─── DHCP ANIMATION ───
function animateDHCP() {
  const container = document.getElementById('dhcp-viz');
  if (!container) return;

  const steps = [
    { msg: 'DHCP Discover (broadcast 255.255.255.255:67) — "Any DHCP servers?"', dir: '→', color: '#3b82f6' },
    { msg: 'DHCP Offer — "Here\'s IP 192.168.1.50, mask /24, gateway .1, DNS 8.8.8.8, lease 24h"', dir: '←', color: '#6366f1' },
    { msg: 'DHCP Request (broadcast) — "I accept the offer from server 192.168.1.254"', dir: '→', color: '#f59e0b' },
    { msg: 'DHCP Ack — "Confirmed! IP 192.168.1.50 is yours for 86400 seconds"', dir: '←', color: '#10b981' },
  ];

  container.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 8px; padding: 12px;">
      ${steps.map((s, i) => `
        <div id="dhcp-s-${i}" style="opacity: 0; transition: opacity 0.5s; display: flex; align-items: center; gap: 12px; padding: 10px 16px; background: ${s.color}15; border-radius: 6px; border: 1px solid ${s.color}40;">
          <div style="font-size: 1.2rem; font-weight: 900; color: ${s.color}; min-width: 20px;">${s.dir}</div>
          <div>
            <div style="font-weight: 700; font-size: 0.8rem; color: ${s.color};">${['D - Discover', 'O - Offer', 'R - Request', 'A - Acknowledge'][i]}</div>
            <div style="font-size: 0.82rem; color: var(--text-muted);">${s.msg}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  steps.forEach((_, i) => setTimeout(() => {
    const el = document.getElementById(`dhcp-s-${i}`);
    if (el) el.style.opacity = '1';
  }, i * 900));
}

// ─── TLS HANDSHAKE ANIMATION ───
const TLS_STEPS = [
  { dir: 'right', msg: 'ClientHello', detail: 'TLS 1.3, supported cipher suites, client random, key_share', color: '#22d3ee', note: 'Client announces capabilities. Key_share includes DH public values for 0-RTT key exchange.' },
  { dir: 'left', msg: 'ServerHello + Certificate + Finished', detail: 'Chosen cipher, server random, cert chain, server key_share, encrypted extensions', color: '#6366f1', note: 'Server selects cipher, sends certificate (signed by CA), its DH public key. Already sending Finished!' },
  { dir: null, msg: 'Certificate Verification', detail: 'Client verifies: chain to trusted CA, domain match, not expired, not revoked (OCSP)', color: '#f59e0b', note: 'This is where MITM attempts are blocked. Attacker can\'t forge a cert signed by a trusted CA.' },
  { dir: null, msg: 'Session Key Derivation', detail: 'HKDF(DH shared secret + client random + server random) → AES-256-GCM session key', color: '#10b981', note: 'Both sides independently compute the same session key using the DH shared secret. Never transmitted.' },
  { dir: 'right', msg: 'Finished (encrypted)', detail: 'HMAC of entire handshake transcript', color: '#10b981', note: 'Proves no tampering occurred during handshake.' },
  { dir: null, msg: '🔒 Encrypted Application Data', detail: 'HTTP data encrypted with AES-256-GCM session key', color: '#3b82f6', note: 'TLS 1.3 = 1 RTT overhead (vs 2 RTT in TLS 1.2). 0-RTT possible for resuming sessions (with replay attack risk).' },
];

let tlsState = 0;
let tlsTimer = null;

function tlsReset() {
  tlsState = 0;
  clearInterval(tlsTimer);
  const container = document.getElementById('tls-container');
  if (container) renderTLSBase(container, -1);
  const btn = document.getElementById('tls-play');
  if (btn) btn.textContent = '▶ Play TLS Handshake';
}

function tlsPlay() {
  const btn = document.getElementById('tls-play');
  if (tlsTimer) { clearInterval(tlsTimer); tlsTimer = null; if (btn) btn.textContent = '▶ Resume'; return; }
  if (tlsState >= TLS_STEPS.length) { tlsReset(); return; }
  if (btn) btn.textContent = '⏸ Pause';
  tlsStep();
  tlsTimer = setInterval(() => {
    if (!tlsStep()) { clearInterval(tlsTimer); tlsTimer = null; if (btn) btn.textContent = '✅ Done'; }
  }, 1600);
}

function tlsStep() {
  if (tlsState >= TLS_STEPS.length) return false;
  const container = document.getElementById('tls-container');
  if (container) renderTLSBase(container, tlsState);
  tlsState++;
  return tlsState <= TLS_STEPS.length;
}

function renderTLSBase(container, activeStep) {
  const step = activeStep >= 0 && activeStep < TLS_STEPS.length ? TLS_STEPS[activeStep] : null;
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 100px 1fr 100px; gap: 12px; min-height: 360px;">
      <div style="text-align: center; padding-top: 8px;">
        <div style="font-size: 1.8rem;">💻</div>
        <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">Browser</div>
        <div style="font-size: 0.65rem; color: var(--text-muted); margin-top: 4px;">Has trusted CA store</div>
      </div>
      <div style="position: relative; padding: 8px 0;">
        <div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: var(--border); transform: translateX(-50%);"></div>
        ${TLS_STEPS.map((s, i) => {
          const vis = i <= activeStep;
          const act = i === activeStep;
          return `
            <div style="opacity: ${vis ? 1 : 0.15}; transition: opacity 0.5s; margin: 10px 0; display: flex; justify-content: ${s.dir === 'right' ? 'flex-start' : s.dir === 'left' ? 'flex-end' : 'center'};">
              <div style="background: ${act ? s.color + '20' : 'var(--bg-elevated)'}; border: 1px solid ${act ? s.color : 'var(--border)'}; border-radius: 6px; padding: 8px 14px; max-width: 85%; font-size: 0.8rem; ${act ? 'animation: bounce-in 0.3s ease;' : ''}">
                <div style="font-weight: 700; color: ${s.color}; margin-bottom: 2px;">${s.dir ? (s.dir === 'right' ? '→ ' : '← ') : '⚙️ '}${s.msg}</div>
                <div style="font-family: monospace; font-size: 0.7rem; color: var(--text-muted);">${s.detail}</div>
              </div>
            </div>`;
        }).join('')}
        ${step ? `<div style="margin-top: 8px; padding: 8px 12px; background: var(--accent-glow); border: 1px solid var(--border-accent); border-radius: 5px; font-size: 0.78rem; color: var(--text-muted);">${step.note}</div>` : ''}
      </div>
      <div style="text-align: center; padding-top: 8px;">
        <div style="font-size: 1.8rem;">🖥️</div>
        <div style="font-weight: 700; font-size: 0.85rem; color: var(--text-primary);">Server</div>
        <div style="font-size: 0.65rem; color: var(--text-muted); margin-top: 4px;">Has certificate + private key</div>
      </div>
    </div>
  `;
}

// ─── WIRELESS VISUALIZATION ───
function initWirelessViz() {
  showWirelessScenario('hidden', document.querySelector('#wireless-viz .topo-tab.active'));
}

function showWirelessScenario(type, btn) {
  if (btn) {
    btn.closest('.topo-tabs')?.querySelectorAll('.topo-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const canvas = document.getElementById('wireless-canvas');
  const explanation = document.getElementById('wireless-explanation');
  if (!canvas) return;

  canvas.innerHTML = buildWirelessSVG(type);
  if (explanation) {
    const texts = {
      hidden: '<strong style="color: var(--red);">Problem:</strong> A and C cannot hear each other (outside each other\'s range). Both sense the channel as idle and transmit simultaneously. Their signals collide at B. Solution: <strong style="color: var(--cyan);">RTS/CTS</strong> — A sends RTS to B; B broadcasts CTS (heard by C); C defers; A transmits safely.',
      exposed: '<strong style="color: var(--amber);">Problem:</strong> B is transmitting to A. C wants to transmit to D. C hears B\'s signal and defers (CSMA: channel busy). But C\'s signal to D would NOT interfere with A\'s reception of B — C deferred unnecessarily! RTS/CTS doesn\'t fully solve this — it\'s a fundamental challenge of wireless.',
      rtscts: '<strong style="color: var(--green);">Solution:</strong> A sends RTS (Request To Send) to B. B broadcasts CTS (Clear To Send) — heard by all stations in range of B, including C. C sees CTS and defers for the duration. A transmits to B successfully. ACK confirms delivery. Trade-off: RTS/CTS overhead (extra packets) is worthwhile only for larger frames.',
    };
    explanation.innerHTML = `<div style="font-size: 0.87rem; color: var(--text-secondary);">${texts[type]}</div>`;
  }
}

function buildWirelessSVG(type) {
  const scenarios = {
    hidden: () => {
      let svg = `<svg viewBox="0 0 500 250" style="width:100%;max-height:250px;">`;
      // Circles showing range
      svg += `<circle cx="130" cy="125" r="90" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-width="1" stroke-dasharray="6"/>`;
      svg += `<circle cx="250" cy="125" r="90" fill="rgba(99,102,241,0.08)" stroke="#6366f1" stroke-width="1" stroke-dasharray="6"/>`;
      svg += `<circle cx="370" cy="125" r="90" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="1" stroke-dasharray="6"/>`;
      // Nodes
      [[130, 125, 'A', '#22d3ee'], [250, 125, 'B', '#6366f1'], [370, 125, 'C', '#ef4444']].forEach(([x, y, label, color]) => {
        svg += `<circle cx="${x}" cy="${y}" r="24" fill="${color}25" stroke="${color}" stroke-width="2"/>`;
        svg += `<text x="${x}" y="${y+5}" text-anchor="middle" font-weight="700" font-size="14" fill="${color}">${label}</text>`;
      });
      // X for A-C no connection
      svg += `<line x1="160" y1="115" x2="220" y2="125" stroke="#ef4444" stroke-width="2" stroke-dasharray="4"/>`;
      svg += `<line x1="280" y1="125" x2="340" y2="115" stroke="#ef4444" stroke-width="2" stroke-dasharray="4"/>`;
      svg += `<text x="250" y="70" text-anchor="middle" font-size="11" fill="#ef4444">A and C can't hear each other!</text>`;
      svg += `<text x="250" y="200" text-anchor="middle" font-size="10" fill="#64748b">A→B range: ✅  B→C range: ✅  A→C range: ❌ (HIDDEN TERMINAL)</text>`;
      svg += `</svg>`;
      return svg;
    },
    exposed: () => {
      let svg = `<svg viewBox="0 0 500 250" style="width:100%;max-height:250px;">`;
      [[100, 125, 'A', '#22d3ee'], [210, 125, 'B', '#6366f1'], [320, 125, 'C', '#f59e0b'], [430, 125, 'D', '#10b981']].forEach(([x, y, label, color]) => {
        svg += `<circle cx="${x}" cy="${y}" r="80" fill="${color}08" stroke="${color}40" stroke-width="1" stroke-dasharray="5"/>`;
        svg += `<circle cx="${x}" cy="${y}" r="20" fill="${color}25" stroke="${color}" stroke-width="2"/>`;
        svg += `<text x="${x}" y="${y+5}" text-anchor="middle" font-weight="700" font-size="12" fill="${color}">${label}</text>`;
      });
      // B→A active
      svg += `<path d="M195,125 L115,125" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowBlue)"/>`;
      svg += `<text x="155" y="115" text-anchor="middle" font-size="10" fill="#6366f1">B→A (active)</text>`;
      // C wants to send to D but defers
      svg += `<path d="M340,140 L415,140" stroke="#f59e0b60" stroke-width="2" stroke-dasharray="6"/>`;
      svg += `<text x="377" y="158" text-anchor="middle" font-size="10" fill="#f59e0b">C defers (hears B)</text>`;
      svg += `<text x="250" y="200" text-anchor="middle" font-size="10" fill="#64748b">C unnecessarily defers — C→D would NOT interfere with A!</text>`;
      svg += `</svg>`;
      return svg;
    },
    rtscts: () => {
      let svg = `<svg viewBox="0 0 500 280" style="width:100%;max-height:280px;">`;
      [[130, 125, 'A', '#22d3ee'], [250, 125, 'B', '#6366f1'], [370, 125, 'C', '#ef4444']].forEach(([x, y, label, color]) => {
        svg += `<circle cx="${x}" cy="${y}" r="24" fill="${color}25" stroke="${color}" stroke-width="2"/>`;
        svg += `<text x="${x}" y="${y+5}" text-anchor="middle" font-weight="700" font-size="13" fill="${color}">${label}</text>`;
      });
      // Steps
      [[155, 105, '→', '1. RTS (Request To Send)', '#22d3ee'],
       [250, 70, '', '2. B broadcasts CTS (heard by A & C)', '#6366f1'],
       [370, 105, '←', '3. C hears CTS → Defers', '#ef4444'],
       [180, 145, '→', '4. A transmits safely to B', '#10b981']
      ].forEach(([x, y, arrow, label, color]) => {
        svg += `<text x="${x}" y="${y}" text-anchor="middle" font-size="10" fill="${color}">${arrow} ${label}</text>`;
      });
      svg += `<text x="250" y="240" text-anchor="middle" font-size="11" fill="#10b981">✅ RTS/CTS prevents hidden terminal collisions</text>`;
      svg += `</svg>`;
      return svg;
    }
  };

  return (scenarios[type] || scenarios.hidden)();
}

// ─── ROUTING ANIMATION ───
function initRoutingViz() {
  // Just render the container placeholder
  const container = document.getElementById('routing-viz-container');
  if (!container) return;
  container.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--text-muted);">Click a button above to see Distance-Vector or Link-State routing in action</div>`;
}

function runRoutingAnimation(type) {
  const container = document.getElementById('routing-viz-container');
  if (!container) return;

  if (type === 'dv') {
    container.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding: 16px;">
        ${['Router A', 'Router B', 'Router C'].map((r, i) => `
          <div id="rv-${i}" style="background: var(--bg-elevated); border: 1.5px solid var(--border); border-radius: var(--radius-md); padding: 14px; transition: border-color 0.5s;">
            <div style="font-weight: 700; color: var(--accent-light); margin-bottom: 10px;">${r}</div>
            <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 8px;">Routing Table:</div>
            <div id="rv-table-${i}" style="font-family: monospace; font-size: 0.72rem; color: var(--text-secondary);">
              To self: 0 hops<br>Initializing...
            </div>
          </div>
        `).join('')}
      </div>
      <div id="rv-log" style="padding: 12px 16px; font-size: 0.8rem; color: var(--text-muted); border-top: 1px solid var(--border); margin-top: 8px; min-height: 60px;"></div>
    `;

    const steps = [
      { t: 0, tables: ['To A: 0\nTo B: ∞\nTo C: ∞', 'To A: ∞\nTo B: 0\nTo C: ∞', 'To A: ∞\nTo B: ∞\nTo C: 0'], msg: 'Init: Each router knows only itself', active: [0,1,2] },
      { t: 1000, tables: ['To A: 0\nTo B: 1 (via B)\nTo C: ∞', 'To A: 1 (via A)\nTo B: 0\nTo C: 1 (via C)', 'To A: ∞\nTo B: 1 (via B)\nTo C: 0'], msg: 'Round 1: Share tables with neighbors', active: [0,1,2] },
      { t: 2200, tables: ['To A: 0\nTo B: 1 (via B)\nTo C: 2 (via B)', 'To A: 1 (via A)\nTo B: 0\nTo C: 1 (via C)', 'To A: 2 (via B)\nTo B: 1 (via B)\nTo C: 0'], msg: 'Round 2: Convergence complete! All routes known.', active: [0,2] },
    ];

    steps.forEach(step => {
      setTimeout(() => {
        step.tables.forEach((t, i) => {
          const el = document.getElementById(`rv-table-${i}`);
          if (el) el.innerHTML = t.replace(/\n/g, '<br>');
          const card = document.getElementById(`rv-${i}`);
          if (card) card.style.borderColor = step.active.includes(i) ? 'var(--accent)' : 'var(--border)';
        });
        const log = document.getElementById('rv-log');
        if (log) log.textContent = '→ ' + step.msg;
      }, step.t);
    });
  } else {
    container.innerHTML = `
      <div style="padding: 16px;">
        <div style="text-align: center; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">
          <strong>Link-State (OSPF):</strong> Each router floods link-state advertisements (LSAs) to ALL routers. Everyone builds identical topology map, then runs Dijkstra independently.
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;">
          ${['Router A', 'Router B', 'Router C'].map((r, i) => `
            <div style="background: var(--bg-elevated); border: 1.5px solid var(--green); border-radius: var(--radius-md); padding: 12px; text-align: center;">
              <div style="font-weight: 700; color: var(--green); margin-bottom: 8px;">${r}</div>
              <div style="font-size: 0.72rem; color: var(--text-muted);">LSDB (identical):<br>A-B: cost 1<br>B-C: cost 1<br>A-C: cost 3</div>
              <div style="margin-top: 8px; font-size: 0.7rem; color: var(--accent-light);">Dijkstra result:<br>Best path known ✅</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top: 16px; padding: 12px 16px; background: var(--bg-elevated); border-radius: var(--radius-md); font-size: 0.82rem; color: var(--text-secondary);">
          <strong>Key advantage:</strong> Fast convergence (Dijkstra on full topology). No count-to-infinity. Full visibility = no routing loops. Trade-off: Higher memory/CPU for large networks.
        </div>
      </div>
    `;
  }
}

// ─── URL FLOW ANIMATION ───
const URL_STEPS = [
  { actor: 'Browser', label: 'URL Parsing & Cache Check', detail: 'Parse https://www.example.com → check browser DNS cache, OS cache, /etc/hosts', color: '#3b82f6', time: 0 },
  { actor: 'DNS', label: 'DNS Resolution', detail: 'Resolver → Root → .com TLD → Authoritative NS → IP: 93.184.216.34', color: '#6366f1', time: 50 },
  { actor: 'TCP', label: 'TCP 3-Way Handshake', detail: 'SYN → SYN-ACK → ACK (port 443)', color: '#10b981', time: 90 },
  { actor: 'TLS', label: 'TLS 1.3 Handshake', detail: 'ClientHello → ServerHello+Cert → Key Exchange → Session Keys', color: '#8b5cf6', time: 130 },
  { actor: 'HTTP', label: 'HTTP GET Request', detail: 'GET / HTTP/1.1, Host: www.example.com, Accept: text/html...', color: '#f59e0b', time: 150 },
  { actor: 'Server', label: 'Server Processing', detail: 'Load balancer → App server → DB query → Cache → Response assembly', color: '#ef4444', time: 200 },
  { actor: 'HTTP', label: 'HTTP 200 Response', detail: 'HTTP/1.1 200 OK, Content-Type: text/html, HTML body (gzip)', color: '#22d3ee', time: 280 },
  { actor: 'Browser', label: 'DOM Construction & Rendering', detail: 'HTML parse → DOM → CSSOM → Render Tree → Layout → Paint', color: '#3b82f6', time: 380 },
];

let urlStep = 0;
let urlTimer = null;

function urlFlowReset() {
  urlStep = 0;
  clearInterval(urlTimer);
  const container = document.getElementById('url-flow-container');
  if (container) renderURLFlowBase(container, -1);
  const lbl = document.getElementById('url-step-label');
  if (lbl) lbl.textContent = '';
  const btn = document.getElementById('url-play');
  if (btn) btn.textContent = '▶ Play All Steps';
}

function urlFlowPlay() {
  if (urlTimer) { clearInterval(urlTimer); urlTimer = null; document.getElementById('url-play').textContent = '▶ Resume'; return; }
  document.getElementById('url-play').textContent = '⏸ Pause';
  urlFlowStep();
  urlTimer = setInterval(() => {
    if (!urlFlowStep()) { clearInterval(urlTimer); urlTimer = null; document.getElementById('url-play').textContent = '✅ Done'; }
  }, 1200);
}

function urlFlowStep() {
  if (urlStep >= URL_STEPS.length) return false;
  const container = document.getElementById('url-flow-container');
  if (container) renderURLFlowBase(container, urlStep);
  const lbl = document.getElementById('url-step-label');
  if (lbl) lbl.textContent = `Step ${urlStep + 1}: ${URL_STEPS[urlStep].label}`;
  urlStep++;
  return urlStep <= URL_STEPS.length;
}

function renderURLFlowBase(container, activeStep) {
  container.innerHTML = `
    <div style="display: grid; grid-template-columns: 80px 1fr; gap: 0; position: relative; padding: 16px 0;">
      <div style="width: 2px; background: var(--border); position: absolute; left: 50px; top: 16px; bottom: 16px;"></div>
      ${URL_STEPS.map((step, i) => {
        const vis = i <= activeStep;
        const act = i === activeStep;
        return `
          <div style="display: contents;">
            <div style="display: flex; flex-direction: column; align-items: center; position: relative; z-index: 1; padding: 8px 0;">
              <div style="width: 36px; height: 36px; border-radius: 50%; background: ${vis ? step.color : 'var(--bg-elevated)'}; border: 2px solid ${step.color}; display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 700; color: ${vis ? 'white' : step.color}; transition: background 0.4s; ${act ? 'animation: glow-pulse 0.6s ease;' : ''}">
                ${i + 1}
              </div>
            </div>
            <div style="padding: 8px 8px 16px 12px; opacity: ${vis ? 1 : 0.3}; transition: opacity 0.5s;">
              <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 4px;">
                <span style="font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: ${step.color}; background: ${step.color}20; padding: 2px 8px; border-radius: 9999px;">${step.actor}</span>
                <span style="font-size: 0.75rem; color: var(--text-muted);">~${step.time}ms</span>
              </div>
              <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary); margin-bottom: 4px;">${step.label}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted); font-family: monospace;">${step.detail}</div>
            </div>
          </div>`;
      }).join('')}
    </div>
  `;
}
