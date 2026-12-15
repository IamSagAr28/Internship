export default {
  id: "module13",
  title: "Module 13 — WebSockets",
  timeToRead: "10 mins",
  difficulty: "Medium",
  companies: ["Slack", "Discord", "Zoom", "Meta", "Binance"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**WebSockets** provide a persistent, bi-directional, full-duplex communication channel over a single TCP connection. Traditional HTTP is strictly half-duplex and request-response driven. WebSockets allow servers to push updates to clients in real time without polling overhead. Interviewers ask about WebSockets to check if you know how to build real-time communication apps like chat or live trading."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can compare WebSockets with HTTP polling, long polling, and Server-Sent Events (SSE), explain the WebSocket Upgrade Handshake process (status code 101), and discuss security (ws vs wss)."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Think of checking for **Package Deliveries**:\n\n* **Short Polling**: Opening the front door every 10 seconds to check: \"Did my package arrive? No.\" (Very wasteful).\n* **Long Polling**: Opening the door and standing there waiting. The mailman walks up eventually, hands you the package, and you go inside. Then you go back and stand at the door again.\n* **WebSockets**: A **Phone Call**. You dial each other, establish a line, and talk back and forth simultaneously in real time. Either side can speak at any time without redialing."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**WebSocket** is a thin transport layer built over TCP that enables full-duplex, real-time message exchange between a client and a server after an HTTP-based handshake upgrade."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "WebSockets establish a connection in two phases:\n\n1. **The Upgrade Handshake**: Client sends an HTTP request with specific headers:\n   - `Upgrade: websocket`\n   - `Connection: Upgrade`\n   - `Sec-WebSocket-Key: [Random Base64]`\n2. **Protocol Switch**: The server validates the request and responds with **101 Switching Protocols**, appending a hashed key in `Sec-WebSocket-Accept`.\n3. **Full-Duplex Tunnel**: The TCP socket remains open. Data frames flow both ways without HTTP headers (only 2-10 bytes overhead per message)."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Client                                                 Server
  |                                                      |
  |--- GET /chat HTTP/1.1 (Upgrade: websocket) --------->|
  |                                                      |
  |<-- HTTP/1.1 101 Switching Protocols -----------------| (Connection open)
  |                                                      |
  |<== [WS Frame: "Hello Server"] ======================>| (Full Duplex)
  |<== [WS Frame: "New Chat Message from Bob"] <=========| (Server push)
  |                                                      |
  |--- [WS Close Frame] -------------------------------->| (Close)`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "websocket-upgrade",
      content: "Interactive WebSocket Upgrade animation. Watch the initial HTTP request change the connection mode, switching the server status to 101, and opening a bidirectional data pipe for live messages."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Crypto Trading (Binance)**: When you view a bitcoin price chart, prices update 50 times per second. Using HTTP REST requests would overwhelm both server and browser. Binance establishes a secure WebSocket connection (`wss://stream.binance.com`). The server streams raw price frames continuously over this tunnel, yielding sub-millisecond price updates."
    },
    interviewQuestions: [
      {
        q: "Compare Short Polling, Long Polling, Server-Sent Events (SSE), and WebSockets.",
        a: "* **Short Polling**: Client queries server periodically. high request overhead, lag.\n* **Long Polling**: Server holds request until new data exists. Better, but still requires closing/reopening connections.\n* **SSE (Server-Sent Events)**: Unidirectional push from server to client over HTTP. Good for dashboards or sports scores.\n* **WebSockets**: Bi-directional, full-duplex, persistent TCP connection. Best for highly interactive real-time apps."
      },
      {
        q: "What is the difference between ws:// and wss://?",
        a: "* **ws://** (WebSocket): Runs in plaintext over TCP port 80. Vulnerable to sniffing and proxy interference.\n* **wss://** (WebSocket Secure): Encapsulated inside a TLS tunnel over TCP port 443. Encrypts all frames and bypasses proxy caching blockages."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**WebSocket Lifecycle**:\n* **Upgrade**: Request to change protocol.\n* **101**: Server's agreement code.\n* **Frames**: Lightweight chunks of data (no headers, low latency)."
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Status Code 101**: Indicates protocol switching.\n* **Frames**: WebSocket uses binary or text frames instead of text streams.\n* **Heartbeats (Ping/Pong)**: Small control frames sent back and forth to keep connection active and detect disconnected clients."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "WebSockets enable persistent, bi-directional, full-duplex communication over a single TCP connection. Unlike HTTP request-response loops, WebSockets allow either client or server to send data at any time. The connection begins with a client HTTP request containing Upgrade and Connection headers. If the server accepts, it responds with a 101 Switching Protocols status code. The TCP socket is then repurposed for WebSocket frames, bypassing the HTTP parsing layer and headers, reducing overhead to a few bytes, making it the industry standard for real-time applications."
    }
  }
};
