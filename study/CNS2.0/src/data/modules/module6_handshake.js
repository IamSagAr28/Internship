export default {
  id: "module6",
  title: "Module 6 — TCP Three-Way Handshake",
  timeToRead: "12 mins",
  difficulty: "Medium",
  companies: ["Google", "Meta", "Amazon", "Microsoft", "ByteDance"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The **TCP Three-Way Handshake** is the process used to establish a reliable connection between a client and a server before any application data is sent. It enables both sides to synchronize their sequence numbers and agree on window sizes. It is one of the most frequently asked questions in backend and network engineering interviews."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can trace the exact sequence number calculations at each stage, understand the states of both client and server (LISTEN, SYN-SENT, SYN-RECEIVED, ESTABLISHED), and explain why a 3-way exchange is mathematically necessary to prevent stale connection errors."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine two people trying to establish a **Walkie-Talkie Connection**:\n\n1. **Alice**: \"Hello Bob, can you hear me? (SYN)\"\n2. **Bob**: \"Yes Alice, I can hear you! Can you hear me? (SYN + ACK)\"\n3. **Alice**: \"Yes Bob, I can hear you! We are connected. (ACK)\"\n\nIf Bob never responded to Alice, or Alice never acknowledged Bob, neither would know if both directions of communication were fully working."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "The TCP 3-way handshake is a connection establishment procedure. The client sends a **SYN** packet, the server responds with a **SYN-ACK** packet, and the client sends an **ACK** packet to transition both hosts into the ESTABLISHED state."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "The handshake goes through three distinct stages:\n\n1. **SYN (Synchronize)**: Client sends a packet with the SYN flag set. It chooses a random **Initial Sequence Number (ISN)**, e.g., $Seq = X$, and transitions to `SYN-SENT`.\n2. **SYN-ACK**: Server receives the SYN. It responds with SYN and ACK flags set. It acknowledges client's sequence number ($Ack = X + 1$) and generates its own random ISN ($Seq = Y$). It transitions to `SYN-RECEIVED`.\n3. **ACK**: Client receives the SYN-ACK. It acknowledges the server's sequence number ($Ack = Y + 1$) and sets its sequence to $Seq = X + 1$. Both sides transition to `ESTABLISHED`."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Client                                                 Server
  |                                                      |
  |--- [SYN, Seq=X] ------------------------------------>| (Server listens)
  |    (State: SYN-SENT)                                 | (State: SYN-RECEIVED)
  |                                                      |
  |<-- [SYN-ACK, Seq=Y, Ack=X+1] ------------------------|
  |    (State: ESTABLISHED)                              |
  |                                                      |
  |--- [ACK, Seq=X+1, Ack=Y+1] ------------------------->|
  |                                                      | (State: ESTABLISHED)`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "tcp-handshake",
      content: "Interactive TCP Handshake Animation. Watch the flags and sequence numbers adjust dynamically as the packets travel across the network line between client and server."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Mitigating SYN Flood Attacks**: Hackers can exploit the handshake by sending thousands of SYN packets from spoofed IPs and never responding to the SYN-ACKs. The server is forced to hold resources in memory for these half-open connections (State: `SYN-RECEIVED`). Modern operating systems defend against this using **SYN Cookies**, where connection state is cryptographically encoded inside the Server's ISN ($Seq = Y$), avoiding local memory allocation until the final ACK is received."
    },
    interviewQuestions: [
      {
        q: "Why can't we establish a connection in two steps (2-way handshake)?",
        a: "A 2-way handshake is vulnerable to **delayed duplicate packets**. If a client sends a SYN packet that is delayed in transit, it may timeout and send a second SYN. If the server receives the delayed first SYN later, it responds with an ACK. Under a 2-way handshake, the connection is now open on the server side. But the client has already abandoned that connection attempt, leaving the server with a 'phantom' connection and leaking memory resources. The 3-way handshake prevents this because the server must wait for the client's ACK before opening."
      },
      {
        q: "Why are Initial Sequence Numbers (ISNs) randomized instead of starting at 0?",
        a: "To prevent **TCP sequence prediction attacks**. If ISNs were predictable (e.g. starting at 0 or incrementing sequentially), an attacker could spoof the client's IP and inject malicious data packets into an active connection by guessing the current sequence numbers."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**The TCP Handshake formula**:\n* **SYN** -> $Seq = X$\n* **SYN-ACK** -> $Seq = Y$, $Ack = X + 1$\n* **ACK** -> $Seq = X + 1$, $Ack = Y + 1$"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **SYN**: Client asks to synchronize.\n* **SYN-ACK**: Server agrees, asks to synchronize back.\n* **ACK**: Client acknowledges.\n* **Half-Open Connection**: A connection that has received SYN but is waiting for the final ACK."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "The TCP three-way handshake establishes a reliable connection. First, the client sends a SYN packet with a randomized Initial Sequence Number X, entering the SYN-SENT state. Second, the server responds with a SYN-ACK packet, selecting its own sequence number Y and setting the ACK number to X+1 to acknowledge the client, entering the SYN-RECEIVED state. Finally, the client sends an ACK packet with sequence number X+1 and ACK number Y+1. This third step is crucial to ensure that both the uplink and downlink paths are functional, protecting the server against stale connection duplicates and resource leakage."
    }
  }
};
