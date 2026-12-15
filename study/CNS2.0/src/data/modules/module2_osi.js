export default {
  id: "module2",
  title: "Module 2 — OSI Model",
  timeToRead: "15 mins",
  difficulty: "Medium",
  companies: ["Google", "Cisco", "Intel", "Qualcomm", "Oracle"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The **OSI (Open Systems Interconnection) Model** is a conceptual framework that standardizes the network communication functions of any telecommunication or computing system. It was designed in 1984 to allow incompatible proprietary systems to communicate. Interviewers ask about the OSI model to test your understanding of abstraction layers and where different protocols reside."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand the flow of data across layers (encapsulation vs decapsulation), which layer is responsible for what action (e.g., error detection vs routing), and which hardware devices or protocols operate at each layer."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Think of the OSI Model as **Sending a Physical Gift Internationally**:\n\n1. **Application**: You write a letter wishing your friend a happy birthday.\n2. **Presentation**: You translate the letter to English (if they speak English) and wrap it in nice paper.\n3. **Session**: You schedule a delivery time and open a communication channel with the mail service.\n4. **Transport**: You choose standard delivery vs registered courier (TCP vs UDP) and break the gift into pieces if it is too heavy.\n5. **Network**: You write the country, state, and city address (IP routing).\n6. **Data Link**: The local delivery hub puts the items in boxes with warehouse bin numbers (MAC addresses) and checks for box damage.\n7. **Physical**: The actual trucks, airplanes, and roads carrying the physical boxes."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "The OSI model is a 7-layer reference model developed by the ISO. It divides the network architecture into logical layers to isolate tasks: Application (7), Presentation (6), Session (5), Transport (4), Network (3), Data Link (2), and Physical (1)."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Data transmission flows down from Layer 7 to Layer 1 at the sender, and flows up from Layer 1 to Layer 7 at the receiver:\n\n1. **Encapsulation**: As data moves down, each layer prefixes its own control information (headers) and sometimes suffixes (trailers) to the payload.\n2. **Decapsulation**: On the receiving end, the packet moves upward, and each layer strips off its corresponding header to deliver the raw payload to the next upper layer."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `[Sender]                                              [Receiver]
Layer 7: Application  (Data)   ======================> Layer 7: Application
Layer 6: Presentation (Data)                           Layer 6: Presentation
Layer 5: Session      (Data)                           Layer 5: Session
Layer 4: Transport    (Segment)  --- [Logical Link] -> Layer 4: Transport
Layer 3: Network      (Packet)                         Layer 3: Network
Layer 2: Data Link    (Frame)                          Layer 2: Data Link
Layer 1: Physical     (Bits)     ----> [Physical] ---> Layer 1: Physical`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "encapsulation",
      content: "An interactive visual showing encapsulation. Watch as raw application data gets wrapped in Transport (TCP), Network (IP), and Link (Ethernet) headers step-by-step, transforming from Data into Segments, Packets, Frames, and finally physical bits."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Loading a Web Page**: When you open Chrome and request `https://google.com`:\n* Layer 7 parses the HTTPS request.\n* Layer 6 decrypts the SSL/TLS stream.\n* Layer 5 manages the active connection session.\n* Layer 4 breaks the request into TCP segments, ensuring reliable delivery.\n* Layer 3 assigns your IP and Google's IP to route packets.\n* Layer 2 creates frames using your router's MAC address.\n* Layer 1 converts the frames into electrical pulses or light signals over fiber cables."
    },
    interviewQuestions: [
      {
        q: "What are the data units (PDUs) at the Transport, Network, and Data Link layers?",
        a: "* Transport Layer: **Segment** (TCP) or **Datagram** (UDP)\n* Network Layer: **Packet**\n* Data Link Layer: **Frame**\n* Physical Layer: **Bits**"
      },
      {
        q: "What is the difference between the OSI Model and the TCP/IP Model?",
        a: "OSI is a 7-layer reference model that is theoretical. TCP/IP is a 4-layer (or 5-layer) practical model implemented in real-world systems. TCP/IP merges the Session and Presentation layers into the Application layer, and combines the Physical and Data Link layers into the Network Access layer."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**OSI Layers Mnemonic (Top to Bottom)**:\n**A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing\n\n* **A**pplication (7)\n* **P**resentation (6)\n* **S**ession (5)\n* **T**ransport (4)\n* **N**etwork (3)\n* **D**ata Link (2)\n* **P**hysical (1)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Encapsulation**: Adding headers as data flows down (L7 -> L1).\n* **Decapsulation**: Removing headers as data flows up (L1 -> L7).\n* **L3 Device**: Router (operates on IP address).\n* **L2 Device**: Switch (operates on MAC address).\n* **L1 Device**: Hub / Repeater (operates on bits)."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "The OSI model is a 7-layer theoretical framework describing network communication. As data travels from sender to receiver, it undergoes encapsulation, where each layer adds control headers to the data unit. The layers from top to bottom are Application, which provides services directly to users; Presentation, responsible for data formatting and encryption; Session, which handles connection sessions; Transport, ensuring end-to-end delivery; Network, routing packets via IP addresses; Data Link, forwarding frames locally via MAC addresses; and Physical, transmitting raw bits over hardware. Unlike OSI, the practical TCP/IP stack condenses these into fewer layers for real-world execution."
    }
  }
};
