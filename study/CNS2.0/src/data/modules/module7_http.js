export default {
  id: "module7",
  title: "Module 7 — HTTP & HTTPS",
  timeToRead: "15 mins",
  difficulty: "Medium",
  companies: ["Google", "Meta", "Amazon", "Netflix", "Shopify"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**HTTP (Hypertext Transfer Protocol)** is the language of the World Wide Web. It is an application-layer protocol that coordinates client-server requests. **HTTPS** is the secure version of HTTP, encrypted using TLS/SSL. Interviewers love asking about HTTP versions (especially the differences between HTTP/1.1, HTTP/2, and HTTP/3) to test your knowledge of browser optimization and protocol efficiency."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand standard HTTP methods, common status codes (like the difference between 301 and 302, or 401 and 403), how session authentication is maintained via cookies/tokens, and how HTTP/2 multiplexing and HTTP/3 QUIC solve Head-of-Line (HOL) blocking."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Think of HTTP versions as **Postal Mail Delivery systems**:\n\n* **HTTP/1.1**: **One Truck per Package**.\n  - You order 5 items from Amazon. The shipping hub must send 5 separate trucks to your house. If the first truck breaks down (Head-of-Line blocking), the other 4 trucks wait behind it.\n* **HTTP/2**: **One Truck with Multi-Compartments**.\n  - All 5 items are loaded into a single large truck, split into colored slots. They are delivered together in one trip. If one slot gets lost, the truck still arrives.\n* **HTTP/3**: **Independent Drones**.\n  - Each item is sent via an independent drone flying a different route. If one drone crashes, the others land on your roof with zero delays."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**HTTP** is a stateless, application-layer request-response protocol for transmitting hypermedia documents. **HTTPS** is HTTP encapsulated inside a TLS connection, encrypting all request headers, URLs, and payloads."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "HTTP/HTTPS communication proceeds as follows:\n\n1. **TCP Connection**: Client opens a TCP connection (on port 80 for HTTP, port 443 for HTTPS).\n2. **TLS Handshake** (HTTPS only): Client and server negotiate encryption keys.\n3. **Request**: Client sends a plaintext request block (Method, path, headers, body).\n4. **Response**: Server responds with status, headers, and body data.\n5. **State Management**: Since HTTP is stateless, apps store a `Session ID` inside a client-side **Cookie** or send a **JWT Token** in the `Authorization` header to identify users in subsequent requests."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `HTTP Request Layout:
  GET /index.html HTTP/1.1
  Host: www.example.com
  User-Agent: Mozilla/5.0
  Accept: text/html
  [Empty Line]

HTTP Response Layout:
  HTTP/1.1 200 OK
  Content-Type: text/html
  Content-Length: 1254
  Set-Cookie: session_id=xyz123
  [Empty Line]
  <html>...</html>`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "http-versions",
      content: "Interactive HTTP/1.1 vs HTTP/2 vs HTTP/3 animation. Watch how HTTP/1.1 runs serial requests, HTTP/2 multiplexes streams over a single TCP connection, and HTTP/3 streams packages independently using QUIC over UDP."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Cookies vs Sessions in E-Commerce**: When you add an item to an Amazon cart, Amazon stores a unique session ID cookie in your browser. When you click 'Checkout', your browser automatically attaches that cookie. The server reads the ID, looks up your cart items in its database (session storage), and displays the order page."
    },
    interviewQuestions: [
      {
        q: "What is the difference between HTTP Status Codes 301, 302, 401, 403, and 502?",
        a: "* **301 Moved Permanently**: The URL has permanently changed. Browsers cache this redirect.\n* **302 Found (Temporary)**: The URL is temporarily changed. Browsers check the original URL next time.\n* **401 Unauthorized**: Client needs to log in/authenticate.\n* **403 Forbidden**: Client is logged in but doesn't have permissions to access the resource.\n* **502 Bad Gateway**: An edge server (like Nginx/Load Balancer) received an invalid response from the upstream application server."
      },
      {
        q: "How does HTTP/2 multiplexing work, and why does HTTP/3 move to UDP?",
        a: "* **HTTP/2 Multiplexing**: Splits HTTP requests into binary frames with stream IDs. Multiple streams are interleaved over a single TCP connection, eliminating application-level HOL blocking. However, if a packet is lost at the TCP level, the entire TCP connection halts (TCP Head-of-Line blocking).\n* **HTTP/3 UDP (QUIC)**: Replaces TCP with **QUIC** (built on top of UDP). QUIC manages independent streams. If one stream loses a packet, only that stream halts; all other streams continue transmitting without delay."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**HTTP Status Code Families**:\n* **1**xx: **Hold on** (Informational)\n* **2**xx: **Here you go** (Success)\n* **3**xx: **Go over there** (Redirection)\n* **4**xx: **You screwed up** (Client Error)\n* **5**xx: **I screwed up** (Server Error)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Idempotent Methods**: GET, PUT, DELETE (calling them multiple times yields the same state). POST is **not** idempotent.\n* **HTTPS Overhead**: Requires additional round trips for TLS handshake, but provides confidentiality, integrity, and authenticity."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "HTTP is an application-layer request-response protocol. To maintain user identity across stateless requests, systems employ cookies or JSON Web Tokens. HTTPS secures this transaction by wrapping HTTP within a TLS tunnel to encrypt headers and body data. Over time, HTTP has evolved to optimize loading speeds: HTTP/1.1 introduced persistent connections but suffered from Head-of-Line blocking; HTTP/2 introduced binary framing and multiplexing to send multiple assets over a single TCP connection; and HTTP/3 replaced TCP with QUIC over UDP, completely eliminating network-level Head-of-Line blocking by handling packet loss on an individual stream level."
    }
  }
};
