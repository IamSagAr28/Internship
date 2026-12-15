export default {
  id: "module5",
  title: "Module 5 — TCP vs UDP",
  timeToRead: "15 mins",
  difficulty: "Medium",
  companies: ["Netflix", "Meta", "Google", "Amazon", "Twitch"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**TCP (Transmission Control Protocol)** and **UDP (User Datagram Protocol)** are the two dominant protocols of the Transport Layer. They solve the problem of sending data between specific applications on two computers. Interviewers ask this to evaluate your system design trade-offs—whether to prioritize speed (UDP) or reliability (TCP) for a given feature."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand *why* TCP is reliable (sequence numbers, ACKs, retransmissions) and *how* it prevents overwhelming the receiver (flow control) or the network (congestion control), contrasted against UDP's fast, connectionless delivery model."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Think of sending a **Message to a Friend**:\n\n* **TCP**: **Registered Post with Delivery Confirmation**.\n  - You send a letter. The postman gets a receipt. If it is lost, they search and resend it. You receive letters in the exact order they were sent.\n* **UDP**: **Throwing paper airplanes across a room**.\n  - You write messages on paper airplanes and launch them fast. Some land, some get caught in the fan, some arrive out of order. You don't check if they landed, but it is extremely fast and has no overhead."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**TCP** is a connection-oriented, reliable Transport Layer protocol that guarantees in-order delivery of data streams with flow and congestion control. **UDP** is a connectionless, lightweight, unreliable transport protocol that sends independent packets (datagrams) with minimum overhead, prioritizing speed over reliability."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "TCP ensures reliability through key mechanisms:\n\n1. **Sequence Numbers**: Every byte is numbered, allowing the receiver to reorder packets and detect duplicates.\n2. **Flow Control (Sliding Window)**: The receiver advertises its buffer capacity (**Receive Window**) in ACK packets. The sender cannot send more bytes than this window to avoid buffer overflow.\n3. **Congestion Control**: The sender maintains a **Congestion Window (cwnd)**. It probes network limits using **Slow Start** (doubling window size), **Congestion Avoidance** (additive increase, multiplicative decrease - AIMD on packet loss), and fast recovery."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `TCP (Connection, In-Order, Flow-Control)       UDP (No connection, raw speed)
      Client                Server                  Client               Server
        |--- SYN (Seq=0) ---->|                       |---- Datagram 1 ---->| (No ACKs,
        |<-- SYN-ACK (Ack=1)- |                       |---- Datagram 2 ---->|  just raw
        |--- ACK (Seq=1) ---->|                       |---- Datagram 3 ---->|  payloads)
        |--- Data (100B) ---->|                       
        |<-- ACK (101) -------|                       `
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "sliding-window",
      content: "Interactive Sliding Window simulation. View how TCP dynamically slides its window forward as ACKs arrive, and watch how it halts sending when the window fills due to a delayed acknowledgement."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Streaming Media (Netflix vs Zoom)**:\n* **Netflix** uses **TCP** (HTTP/HTTPS streaming). If you lose a frame of video, you cannot skip it—the viewer wants perfect quality. The stream buffer catches up during TCP retransmissions.\n* **Zoom / Multiplayer Gaming** uses **UDP**. If a packet containing 50ms of your voice is lost, retransmitting it is useless because that conversation second has passed. You want the next immediate sound frame, not the old missing one."
    },
    interviewQuestions: [
      {
        q: "What is the difference between TCP Flow Control and Congestion Control?",
        a: "* **Flow Control** prevents the sender from overwhelming the **receiver's buffer** (managed using the Receiver Window size, `rwnd`).\n* **Congestion Control** prevents the sender from overwhelming the **network links** in between (managed using the Congestion Window size, `cwnd`, using algorithms like Slow Start and congestion avoidance)."
      },
      {
        q: "How does UDP handle error detection if it is unreliable?",
        a: "UDP includes an optional **Checksum** field in its header. If the receiver calculates the checksum and detects corruption, it simply **discards the datagram**. It does *not* ask for retransmission, which is why it remains unreliable."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**TCP vs UDP mnemonic**:\n* **T**CP = **T**rustworthy (Connection, Safe, Slow)\n* **U**DP = **U**npredictable (Datagrams, Fast, Raw)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **TCP Header**: 20-60 bytes (large overhead, contains flags, sequence numbers, window size).\n* **UDP Header**: 8 bytes (ultra-lightweight, only contains Src Port, Dst Port, Length, Checksum).\n* **TCP Features**: 3-Way Handshake, ACKs, Retransmission (Timeout / Fast Retransmit), Flow Control, Congestion Control."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "TCP is a connection-oriented, reliable protocol that guarantees ordered delivery of data. It manages transmission state using sequence numbers, sliding window flow control to match receiver speeds, and AIMD congestion control to prevent network collapse. It is used in web browsing, database connections, and file transfers where integrity is critical. In contrast, UDP is connectionless and lightweight with an 8-byte header, sending datagrams without state verification. It is preferred for real-time video streaming, DNS lookups, and gaming where low latency is prioritized over packet loss."
    }
  }
};
