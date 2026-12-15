export default {
  id: "module14",
  title: "Module 14 — Common Network Protocols",
  timeToRead: "15 mins",
  difficulty: "Easy",
  companies: ["Cisco", "Amazon", "Hewlett Packard Enterprise", "Dell", "Microsoft"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The internet runs on dozens of specialized protocols operating at different layers. Understanding the roles and port numbers of core utility protocols like **ARP**, **ICMP**, **DHCP**, and application-level transfer protocols like **SMTP**, **IMAP**, and **SSH** is a frequent test of administrative and backend knowledge in SDE interviews."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can identify the exact layer each protocol operates at, its default port number, and its functional purpose (e.g. ARP translates IP to MAC, DHCP leases IPs, ICMP diagnoses network failures)."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine a **Busy Corporate Office Building**:\n\n* **DHCP**: The **Receptionist** who assigns a guest badge and desk number to you when you walk in.\n* **ARP**: The **Security Guard** calling out: \"Who owns IP 10.0.1.5? Please tell me your physical face ID (MAC Address).\"\n* **ICMP**: A **Paging System** to test if a desk phone is active by ringing it (Ping) or tracing the line route (Traceroute).\n* **SMTP/IMAP**: The **Mailroom** (SMTP sends outgoing letters, IMAP holds letters in folders so you can read them from any room)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "Network protocols are standardized sets of rules governing format, timing, sequencing, and error checking for data exchange between devices. Each protocol serves a targeted layer role (e.g. DHCP at Application Layer, ICMP at Network Layer)."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Let's review how core protocols operate:\n\n1. **DHCP (Dynamic Host Configuration Protocol)**: Uses UDP ports 67/68. Initiates client configuration using **DORA**:\n   - **D**iscover (Broadcasts search)\n   - **O**ffer (DHCP server proposes IP)\n   - **R**equest (Client selects proposal)\n   - **A**cknowledge (Server commits lease)\n2. **ARP (Address Resolution Protocol)**: Layer 2/3 translation. Broadcasts an query frame: \"Who has IP X?\" and receives a unicast reply with the MAC address.\n3. **ICMP (Internet Control Message Protocol)**: Layer 3 troubleshooting. Sends 'Echo Request' and receives 'Echo Reply' (Ping) or sets TTL increments to identify hop routers (Traceroute)."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `DHCP DORA Exchange:
Client                                           DHCP Server
  |--- DHCP Discover (Broadcast IP: 255.255.255.255) -->|
  |<-- DHCP Offer (Unicast: Here is IP 192.168.10.5) ---|
  |--- DHCP Request (Commit IP selection) ------------->|
  |<-- DHCP ACK (Confirm lease configuration) ----------|`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "dora-arp",
      content: "Interactive DORA & ARP animation. Observe how a booting machine broadcasts DHCP Discover to get an IP, and how it later issues ARP queries to find the MAC address of the default gateway."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Connecting to Coffee Shop Wi-Fi**: The moment your phone connects to Starbucks Wi-Fi, it has no IP. It broadcasts a **DHCP Discover** packet. The coffee shop router responds (DORA), leasing you an IP like `192.168.1.15` and telling you the gateway IP is `192.168.1.1`. To send a packet to Google, your phone then broadcasts an **ARP request**: \"Who has MAC address for 192.168.1.1?\" and starts sending frames once resolved."
    },
    interviewQuestions: [
      {
        q: "What are the differences between SMTP, POP3, and IMAP?",
        a: "* **SMTP (Simple Mail Transfer Protocol)**: Port 25. Used to **send** email from client to server, or between mail servers.\n* **POP3 (Post Office Protocol v3)**: Port 110. **Downloads** emails from server to local machine and typically deletes them from the server. Changes are not synced across multiple devices.\n* **IMAP (Internet Message Access Protocol)**: Port 143. **Syncs** emails between client and server, keeping mail on the server. Allows reading mail from multiple devices."
      },
      {
        q: "How does Traceroute work under the hood using ICMP and TTL?",
        a: "Traceroute sends packets with increasing **TTL (Time to Live)** fields, starting at TTL=1. The first router decrements TTL to 0, discards the packet, and responds with an **ICMP Time Exceeded** packet, revealing its IP. Traceroute increments TTL to 2, 3, etc., capturing each router hop along the route until it reaches the destination."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Core Protocols Ports Cheat Sheet**:\n* **SSH**: Port 22 (Secure Shell)\n* **Telnet**: Port 23 (Insecure plaintext shell)\n* **SMTP**: Port 25 (Mail outgoing)\n* **DHCP**: Ports 67/68 (Lease IP)\n* **DNS**: Port 53 (Domain map)\n* **NTP**: Port 123 (Network Time sync)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **ARP Cache**: Local hardware table caching IP-to-MAC resolutions to skip repeating ARP broadcasts.\n* **SNMP (Simple Network Management Protocol)**: Used for monitoring devices.\n* **NTP (Network Time Protocol)**: Synchronizes clock times across servers, vital for distributed database transaction order."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "The internet relies on coordinate protocols. At Layer 2/3, ARP resolves logical IP addresses into physical hardware MAC addresses via LAN broadcast queries. For configuration, DHCP dynamically assigns IP leases, DNS servers, and gateways to clients using the four-step DORA handshake: Discover, Offer, Request, and Acknowledge. ICMP manages control messaging and diagnostics at the network layer, powering Ping and Traceroute. Application protocols coordinate mail and systems access, such as SMTP for sending emails, IMAP for synchronized mailbox downloads, and SSH for encrypted remote command execution."
    }
  }
};
