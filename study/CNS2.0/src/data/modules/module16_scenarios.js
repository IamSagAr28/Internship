export default {
  id: "module16",
  title: "Module 16 — Interview Scenarios",
  timeToRead: "20 mins",
  difficulty: "Hard",
  companies: ["Google", "Meta", "Netflix", "Zoom", "WhatsApp", "Amazon"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Interview Scenarios** integrate every single computer networking concept into cohesive system design walkthroughs. Interviewers love these open-ended, end-to-end questions because they prove if you actually understand how the protocols interact, rather than just knowing their separate definitions."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see you explain the complete flow of web operations step-by-step: starting from keyboard event listeners, DNS resolution, ARP, TCP handshake, TLS handshake, HTTP request routing, and browser rendering."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Think of an interview scenario as **Planning a Global Space Launch**:\n\n* You don't just talk about the rocket engine (TCP). You must coordinate the fuel supply (IP), coordinate the mission control codes (DNS), negotiate flight paths with foreign airspace managers (BGP), encrypt the launch codes (TLS), and assemble the shuttle payload at the space station (Browser rendering)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "Interview Scenarios are structural walkthroughs demonstrating protocol integration. They illustrate the lifecycle of requests traversing all layers of the TCP/IP stack from application sockets to physical links."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Let's trace the complete steps of typing `https://www.google.com` into a browser:\n\n1. **URL Parsing & Cache Check**: Browser checks for caches (Browser -> OS -> hosts file).\n2. **DNS Resolution**: If cache miss, recursive resolution translates `www.google.com` to `142.250.190.46` (Root -> TLD -> Auth server).\n3. **ARP Request**: To send packets, the OS needs the MAC address of the default gateway router. It issues an ARP broadcast query to get it.\n4. **TCP Handshake**: Client initiates TCP 3-way handshake on port 443 with Google's IP (SYN, SYN-ACK, ACK).\n5. **TLS Handshake**: Encrypted tunnel is negotiated in 1 RTT (Diffie-Hellman key share, certificate authentication).\n6. **HTTP GET Request**: Browser sends HTTP GET request over the encrypted TLS session.\n7. **Routing & Load Balancing**: The packet hops routers via BGP/OSPF. It hits Google's reverse proxy/load balancer, which routes it to an available web server.\n8. **Response & Rendering**: Web server returns `200 OK` with HTML/CSS. The browser parses HTML, constructs the DOM, fetches additional resources, and renders the webpage."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Type URL ---> [DNS Query] ---> [ARP Gateway] ---> [TCP Handshake]
                                                           |
Type URL <--- [Browser Render] <--- [HTTP Response] <--- [TLS Handshake]`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "google-lookup-flow",
      content: "Interactive end-to-end google.com lookup animation. Watch a request step sequentially through DNS, ARP, TCP, TLS, and HTTP, showing packet structures changing at each phase."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Why Zoom Uses UDP**: Zoom video calls use UDP because video frames must be displayed instantly. If a packet gets lost, Zoom drops the frame (creating a minor glitch). If Zoom used TCP, the stream would halt completely, waiting for retransmissions. This would cause your conversation to fall behind, making live communication impossible."
    },
    interviewQuestions: [
      {
        q: "How does Netflix stream high-definition video without buffering?",
        a: "Netflix streams using **DASH (Dynamic Adaptive Streaming over HTTP)** over HTTPS/TCP. Netflix breaks the video file into 4-second chunks encoded at multiple bitrates (360p, 1080p, 4K). Your browser constantly measures local network throughput. If connection speeds drop, the browser dynamically requests the next 4-second chunk in lower resolution, avoiding playback pauses. Furthermore, files are cached locally in **Netflix Open Connect CDN boxes** inside your local ISP data center."
      },
      {
        q: "How does WhatsApp maintain live messaging connections?",
        a: "WhatsApp maintains a persistent connection using a modified version of **XMPP (Extensible Messaging and Presence Protocol)** encrypted with the Noise Protocol Framework. The connection is established over TCP port 443/5222. When you send a message, it is transmitted instantly as a lightweight XML socket payload to WhatsApp servers, which push it directly to the receiver's active socket, fallback to Apple APNs/Google FCM push notifications if the receiver is offline."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Google.com Lookup Stages Mnemonic**:\n**D**o **A**ll **T**ech **T**asks **H**ave **R**eliable **R**esponses?\n\n* **D**NS Lookup\n* **A**RP Resolve\n* **T**CP Handshake\n* **T**LS Secure\n* **H**TTP Request\n* **R**outing hops\n* **R**endering DOM"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **google.com flow**: DNS -> ARP -> TCP -> TLS -> HTTP GET -> LB route -> Response HTML -> DOM Render.\n* **Zoom UDP**: Prioritizes low latency over packet recovery.\n* **Netflix CDN**: Delivers high bandwidth media locally, skipping the backhaul internet."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "When typing google.com, the browser parses the URL, performs a DNS lookup via local cache and recursive nameservers to resolve Google's IP, and issues an ARP request to locate its default gateway. The OS then initiates a TCP 3-way handshake on port 443, followed by a TLS 1.3 cryptographic handshake to negotiate symmetric session keys. Once secure, the browser sends an HTTP GET request. The packets route across Autonomous Systems via BGP, hitting Google's load balancers, which direct the request to a backend server. The server returns HTML, which the browser's rendering engine parses to display the user interface."
    }
  }
};
