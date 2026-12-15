export default {
  id: "module1",
  title: "Module 1 — Internet Basics",
  timeToRead: "12 mins",
  difficulty: "Easy",
  companies: ["Amazon", "TCS", "Infosys", "Wipro", "Microsoft"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Internet Basics** form the structural foundation of all computer networking. Before understanding complex routing algorithms or security handshakes, we must understand how basic messages cross a physical wire. Interviewers ask these questions to test whether your foundation is solid or if you have just memorized higher-level definitions."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer is checking if you understand the core design principles of the internet—such as why packet switching won over circuit switching, the differences in network scopes (LAN vs WAN), and basic performance metrics (Bandwidth vs Latency vs Throughput)."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Let's use simple, real-world comparisons:\n\n* **IP Address**: Your physical **House Address** (tells people which house to find on Earth).\n* **Port Number**: Your **Apartment Number** (tells the delivery guy which exact door inside the building needs the package).\n* **Socket**: The physical **Doorway** through which things enter and leave.\n* **Client-Server**: Going to a **Restaurant** (You sit down, order food, and the server fetches it from the kitchen).\n* **Peer-to-Peer (P2P)**: A **Potluck Dinner** (everyone brings their own dish, and everyone shares directly with each other without a central waiter).\n* **Packet**: A **Letter inside an envelope** (it has a source address, destination address, and data inside)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "A **Computer Network** is a collection of interconnected computing devices that share resources and exchange data using standard rules (protocols). The **Internet** is a global 'Network of Networks' operating on the TCP/IP suite, linking billions of private, public, academic, business, and government networks."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "When you send data over the internet:\n\n1. **Segmentation**: The application cuts the huge data block into smaller segments.\n2. **Encapsulation**: Each segment is wrapped in network headers (adding IP, Port details) to form a **Packet** at the Network Layer, and then framed with MAC addresses to form a **Frame** at the Link Layer.\n3. **Switching & Routing**: Switches deliver frames inside a local area network (LAN), while routers forward packets across wide area networks (WAN) based on IP addresses.\n4. **Decapsulation**: The destination machine strips headers step-by-step and reassembles the original data."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Client (LAN 1)                Router (Gateway)               Server (LAN 2)
  [Port 54320]                    [WAN]                      [Port 80]
  [IP: 192.168.1.10] ----> [IP: 192.168.1.1 / 8.8.8.8] ----> [IP: 104.20.12.5]
       |                                |                            |
       |-- (Creates Packet: Src=192.168.1.10, Dst=104.20.12.5) ---->|
       |-- (Wraps in LAN Frame: Src_MAC=Client_MAC, Dst_MAC=Router)-->|`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "packet-flow",
      content: "Visualizing a packet moving from a Client, crossing a Gateway Router, and hitting the Server. Observe how the source and destination IP addresses remain constant, but the MAC addresses change at each router hop."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**WhatsApp Web File Transfer**: When you send a 50MB PDF to a colleague, WhatsApp doesn't send it in one giant block. If a small transmission error occurred at 49MB, you would have to re-send the entire 50MB. Instead, the file is chunked into thousands of ~1500-byte **Packets**. Each packet travels independently, and if one is lost, only that single packet is retransmitted."
    },
    interviewQuestions: [
      {
        q: "What is the difference between a Packet and a Frame?",
        a: "A **Packet** is the data unit at the Network Layer (Layer 3) which contains IP addresses. A **Frame** is the data unit at the Data Link Layer (Layer 2) which wraps the packet and contains hardware MAC addresses for local delivery."
      },
      {
        q: "Explain the difference between Bandwidth, Latency, and Throughput.",
        a: "* **Bandwidth**: The maximum theoretical capacity of a network link (e.g., a 100 Mbps pipe).\n* **Latency**: The time delay for data to travel from source to destination (e.g., 50ms ping).\n* **Throughput**: The *actual* rate of data successfully delivered over the network (e.g., downloading a file at 80 Mbps due to congestion)."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**IP vs MAC vs Port Mnemonic**:\n* **I**P is **I**dentity (Who are you globally?)\n* **M**AC is **M**achine (Which hardware wire gets it?)\n* **P**ort is **P**rocess (Which app receives the packet?)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **LAN**: Local Area Network (Home/Office switches).\n* **WAN**: Wide Area Network (Internet/Routers).\n* **Socket**: IP Address + Port Number combination defining a unique communication endpoint.\n* **P2P vs Client-Server**: P2P has no central point of failure; Client-Server relies on centralized servers."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "An internet connection is built on a client-server architecture. When a user requests data, the data is split into small units called packets. Each packet contains headers with the source and destination IP addresses to route across the WAN, and Port numbers to address specific applications on the machines. Local delivery is handled in frames containing MAC addresses. Network performance is determined by Bandwidth, which is the capacity of the wire, Latency, which is the transit time, and Throughput, which represents the actual successful delivery rate."
    }
  }
};
