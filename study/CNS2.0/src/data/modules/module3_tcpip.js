export default {
  id: "module3",
  title: "Module 3 — TCP/IP Stack",
  timeToRead: "10 mins",
  difficulty: "Easy",
  companies: ["Google", "Meta", "Netflix", "Apple", "Uber"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The **TCP/IP Stack (Internet Protocol Suite)** is the actual, concrete architecture that runs the modern internet. While the OSI model is a theoretical blueprint, the TCP/IP model was built first (funded by ARPANET in the 1970s) and implemented directly in operating system kernels. Interviewers ask about it to verify that you understand how real-world internet protocols map to computer hardware."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to confirm you know that TCP/IP has fewer layers than OSI, how standard internet protocols (DNS, HTTP, TCP, UDP, IP, ARP, Ethernet) map to these layers, and how network devices handle routing at each boundary."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine designing a **Smartphone Operating System**:\n\n* **OSI Model**: A 500-page academic textbook describing the ideal, perfect OS architecture with separation of every tiny task.\n* **TCP/IP Model**: The actual code written in C that compiled, ran on the physical chips, and shipped to millions of users. It skips academic separations if they slow down execution."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "The **TCP/IP Model** is a suite of communication protocols used to interconnect network devices on the internet. It is structured into 4 layers: Application, Transport, Internet, and Network Access (sometimes split into Data Link and Physical, making it a 5-layer model)."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "TCP/IP condenses the upper and lower layers of OSI:\n\n1. **Application Layer**: Merges OSI's L5, L6, L7. It handles user-facing requests and direct formatting (e.g. HTTP, DNS, SMTP, FTP).\n2. **Transport Layer**: Connects applications. Provides reliable transmission (TCP) or fast datagram delivery (UDP).\n3. **Internet Layer**: Routes packets across network boundaries (IPv4, IPv6, ICMP).\n4. **Network Access Layer**: Translates logical addresses to physical hardware lines (Ethernet, Wi-Fi, ARP)."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `OSI Model (7 Layers)           TCP/IP Model (4 Layers)          Protocols
+----------------------+      +-----------------------+      ------------------
| 7. Application       | ---> |                       |      HTTP, HTTPS, DNS,
| 6. Presentation      | ---> | 4. Application        |      SSH, WebSocket, FTP
| 5. Session           | ---> |                       |      
+----------------------+      +-----------------------+      ------------------
| 4. Transport         | ---> | 3. Transport          |      TCP, UDP
+----------------------+      +-----------------------+      ------------------
| 3. Network           | ---> | 2. Internet           |      IP (v4/v6), ICMP
+----------------------+      +-----------------------+      ------------------
| 2. Data Link         | ---> | 1. Network Access /   |      Ethernet, Wi-Fi,
| 1. Physical          | ---> |    Link Layer         |      ARP, MAC addresses`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "tcpip-mapping",
      content: "Visualizing the mapping between OSI layers and the actual TCP/IP stack protocols as data passes down through the socket interface in the kernel."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Streaming YouTube**: When you watch a video, the YouTube server uses the TCP/IP stack. The video frames are handled by the YouTube app (Application layer), split into packets with sequence numbers (Transport layer with TCP), stamped with destination route coordinates (Internet layer with IP), and finally pulsed over fiber lines (Network Access layer) to reach your browser."
    },
    interviewQuestions: [
      {
        q: "Why does TCP/IP merge OSI's Session, Presentation, and Application layers?",
        a: "To simplify implementation and boost performance. In real operating systems, session management (login/logout) and presentation details (formatting/encryption) are handled directly by individual applications (or libraries like OpenSSL) rather than requiring dedicated layers in the OS kernel network stack."
      },
      {
        q: "Where does the ARP protocol fit in the TCP/IP model?",
        a: "ARP (Address Resolution Protocol) sits at the boundary between the Internet Layer and the Network Access Layer. It translates a logical Internet Layer address (IP) into a physical Network Access Layer address (MAC)."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**TCP/IP Layers (Bottom to Top)**:\n**N**ever **I**gnore **T**ransport **A**pps\n\n* **N**etwork Access\n* **I**nternet\n* **T**ransport\n* **A**pplication"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Application**: User interface & protocols (HTTP, SMTP, DNS).\n* **Transport**: Process-to-process delivery (TCP, UDP).\n* **Internet**: Host-to-host routing (IP, ICMP).\n* **Network Access**: Hardware medium connection (Ethernet, Wi-Fi, ARP)."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "The TCP/IP model is a 4-layer network architecture designed for real-world implementation. It consists of the Application layer, which merges OSI's Application, Presentation, and Session layers to manage high-level applications like HTTP and DNS; the Transport layer, which handles reliable or unreliable process-to-process communication using TCP or UDP; the Internet layer, which routes packets across networks using IP; and the Network Access layer, which handles local hardware transport using MAC addresses and physical links. It prioritizes performance and practical design, making it the foundation of the modern internet."
    }
  }
};
