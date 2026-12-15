export default {
  id: "module11",
  title: "Module 11 — Sockets & Ports",
  timeToRead: "10 mins",
  difficulty: "Medium",
  companies: ["Amazon", "Uber", "Grab", "Microsoft", "Oracle"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Sockets and Ports** are the software abstractions that connect application code to the operating system's network stack. A port identifies a specific application process, while a socket acts as the programmatic endpoint. Understanding the socket lifecycle and the socket-pair concept is essential for writing low-level backend servers and answering OS/networking interview questions."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can explain what a Socket Pair is, categorize port ranges (well-known, ephemeral), trace the system call lifecycle (e.g. `bind()`, `listen()`, `accept()`), and explain how a single server port (like 80) can maintain thousands of concurrent connections."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine a **Grand Hotel with a Main Front Desk**:\n\n* **Server Port (e.g., 80)**: The **Hotel's Front Desk**. Everyone walks here to check in.\n* **Client Ephemeral Port**: Your **Home phone number** from which you called the hotel to book a room.\n* **Socket**: The **telephone handset** in your hand, and the corresponding phone at the front desk.\n* **Socket Pair**: The **Call Record** connecting your phone and the desk (`ClientIP:ClientPort + ServerIP:ServerPort`).\n* **Concurrent Connections**: Once checked in, you are assigned Room 302. You talk to the hotel staff directly through Room 302's phone. The main front desk remains free to receive new arriving guests."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "A **Port** is a 16-bit logical identifier (0 to 65535) used to distinguish different processes sharing a network interface. A **Socket** is a software descriptor representing an endpoint for sending or receiving data. A **Socket Pair** uniquely identifies a TCP connection using: `(Src_IP, Src_Port, Dst_IP, Dst_Port)`."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "The TCP socket communication lifecycle consists of specific OS system calls:\n\n1. **Server Setup**:\n   - `socket()`: Creates a new socket file descriptor.\n   - `bind()`: Associates the socket with a specific IP and Port.\n   - `listen()`: Puts the socket in listening state, preparing an incoming queue.\n   - `accept()`: Blocks until a client connects, returning a **new socket** dedicated to this client connection.\n2. **Client Setup**:\n   - `socket()`: Creates a client socket.\n   - `connect()`: Initiates a TCP 3-way handshake with the server.\n3. **Data Exchange**: `read()` and `write()` calls transfer bytes.\n4. **Teardown**: `close()` terminates the connection."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Server Lifecycle                          Client Lifecycle
----------------                           ----------------
   socket()                                    socket()
      |                                           |
    bind()                                        |
      |                                           |
   listen()                                       |
      |                                           |
   accept() <------- (SYN Handshake) -------- connect()
      |                                           |
 (Blocks here)                                    |
      |                                           |
   accept() returns new socket!                   |
      |                                           |
   read()  <------- Send Request ------------- write()
   write() -------> Send Response -----------> read()
   close()                                     close()`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "socket-lifecycle",
      content: "Interactive Socket Lifecycle visualization. Select server or client states to see how system calls like listen() and accept() transition the OS sockets from binding to active connections."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Node.js net Module**: In Node.js, calling `net.createServer((socket) => { ... }).listen(8080)` executes `socket()`, `bind()`, and `listen()` system calls under the hood. For every client that connects, the Node.js event loop receives a trigger from `accept()`, generating a separate `socket` object inside the callback to isolate communication from other connected users."
    },
    interviewQuestions: [
      {
        q: "How can a server run thousands of concurrent connections on port 80 without port conflicts?",
        a: "A TCP connection is not identified solely by the server's port. It is identified by the **4-tuple (Socket Pair)**: `(Client IP, Client Port, Server IP, Server Port)`. Even if the Server Port is always 80, each incoming client has a unique combination of Client IP and Client Ephemeral Port. This allows the OS network stack to uniquely route incoming packets to the correct process socket."
      },
      {
        q: "What is the difference between Well-Known, Registered, and Ephemeral ports?",
        a: "* **Well-Known Ports (0 - 1023)**: Reserved for system services (e.g. 80 for HTTP, 443 for HTTPS, 22 for SSH). Require root privileges to bind.\n* **Registered Ports (1024 - 49151)**: Used by user applications (e.g. 3306 for MySQL, 27017 for MongoDB).\n* **Ephemeral Ports (49152 - 65535)**: Allocated dynamically by the client OS to initiate outgoing connections."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Socket API order for Server**:\n**S**am **B**ought **L**ots of **A**pples\n\n* **S**ocket()\n* **B**ind()\n* **L**isten()\n* **A**ccept()"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **TCP Socket**: Stream-oriented, reliable, maintains connection state.\n* **UDP Socket**: Datagram-oriented, connectionless, sends raw independent packets.\n* **Port Limit**: Max port value is 65535 because the port field in TCP/UDP headers is 16 bits."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "A socket is a software abstraction acting as an endpoint for network communications. A port is a 16-bit number dividing traffic among applications. Active TCP connections are identified by a unique 4-tuple: source IP, source port, destination IP, and destination port. In terms of lifecycle, a server creates a socket, binds it to an IP and port, and listens for requests. Upon connection, the accept call yields a new socket dedicated to that client, preserving the listening socket. This allows the server to handle thousands of concurrent streams on a single listening port by matching incoming packets against the active socket-pair table in the OS kernel."
    }
  }
};
