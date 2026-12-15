export default {
  id: "module15",
  title: "Module 15 — Network Devices",
  timeToRead: "10 mins",
  difficulty: "Easy",
  companies: ["Cisco", "Arista Networks", "Huawei", "Intel", "Amazon"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Network Devices** are the physical or logical hardware entities that establish local wires, segment traffic, inspect frames, and route packets. Knowing the functional boundaries between devices like switches, routers, gateways, and hubs is essential for infrastructure-focused SDE interviews."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand which OSI layer different devices operate on (e.g. Switch = Layer 2, Router = Layer 3, Hub = Layer 1), and if you understand collision domains and broadcast domains."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine communication inside a **Large School**:\n\n* **Hub**: A **Megaphone**. If one student speaks, their voice is broadcast to all classrooms. It is noisy, and if two people speak simultaneously, they collide.\n* **Switch**: A **Classroom Mailbox system**. The teacher delivers a note directly to John's desk. The other students are not disturbed.\n* **Router**: The **School Principal's office**. If you want to contact a student at a *different school* across the city, you send the letter to the office, and they route it to the other school.\n* **Firewall**: The **Security Guard** at the school gates, checking student IDs and blocking uninvited strangers."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "Network devices are hardware components that connect computers and other digital devices to share files, media, or internet access. They operate at distinct layers of the OSI model to filter (switches), route (routers), or isolate (gateways) data traffic."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Let's distinguish these key terms:\n\n* **Collision Domain**: A segment of a network where packets can collide with one another. A **Hub** shares a single collision domain. A **Switch** isolates each port into its own independent collision domain, preventing collisions.\n* **Broadcast Domain**: A segment where any device can broadcast messages (like DHCP requests). A **Switch** forwards broadcast frames on all ports (single broadcast domain). A **Router** terminates broadcasts (segments broadcast domains), preventing broadcast storms."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Hub (Layer 1):     Client A ---> [ Hub ] === (Repeats to ALL) ===> [ Client B & Client C ]
Switch (Layer 2):  Client A ---> [ Switch (reads MAC) ] ------ (Direct) -----> [ Client B ]
Router (Layer 3):  Client A ---> [ Router (reads IP) ] ------- (Routed) -----> [ Remote Server ]`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "device-comparison",
      content: "Interactive comparison of network devices. Select Hub, Switch, or Router to see how each device forwards packets: Hub broadcasts to all ports, Switch queries MAC lookup tables, and Router modifies IP headers for WAN delivery."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Home Router (All-in-One)**: The 'router' in your home is actually a combo device. It contains a **Modem** to convert DSL/Cable signals, a **Router** to allocate dynamic IPs and NAT requests to the WAN, a **Switch** to allow local devices to communicate directly, and a **Firewall** blocking unauthorized external ports."
    },
    interviewQuestions: [
      {
        q: "What is the difference between a Hub and a Switch?",
        a: "* **Hub**: Layer 1 physical device. It is a passive repeater. Any signal received on one port is broadcast out all other ports. Single collision domain, half-duplex.\n* **Switch**: Layer 2 data link device. It maintains a **MAC Address Table** (CAM table) to forward frames selectively to the specific destination port. Each port is an independent collision domain, supporting full-duplex."
      },
      {
        q: "What is a Gateway and how does it differ from a Router?",
        a: "While a **Router** operates at Layer 3 to forward packets between networks of similar protocol structures, a **Gateway** is a converter operating across all layers (L1-L7) to connect completely incompatible networks that use different protocols (e.g. connecting a cellular protocol network to an Ethernet network)."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Devices & Layers Match Mnemonic**:\n* **R**outer = **R**outes IPs (Layer 3)\n* **S**witch = **S**egments MACs (Layer 2)\n* **H**ub = **H**urries raw bits (Layer 1)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Repeater**: Layer 1 device that regenerates physical signals to extend cable reach.\n* **Bridge**: Early Layer 2 device connecting two LAN segments. Switched out for modern multiport switches.\n* **Firewall**: Device that filters traffic based on ports, IPs, or packet payloads."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "Network devices establish connectivity across different layers. Hubs operate at the Physical Layer, blindly repeating incoming signals to all ports within a single collision domain. Switches function at the Data Link Layer, utilizing MAC lookup tables to direct frames to specific destinations, isolating collision domains. Routers operate at the Network Layer, matching IP headers against routing tables to direct packets across wide networks and terminate broadcast domains. Gateways handle protocol translation across higher application layers, while firewalls inspect headers or payloads to block malicious traffic."
    }
  }
};
