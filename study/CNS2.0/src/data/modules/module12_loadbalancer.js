export default {
  id: "module12",
  title: "Module 12 — CDN, Proxy & Load Balancer",
  timeToRead: "15 mins",
  difficulty: "Medium",
  companies: ["Amazon", "Netflix", "Cloudflare", "Facebook", "Twitter"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**CDN, Proxy, and Load Balancer** are the core scaling components of modern distributed system designs. They intercept requests, cache static data, hide backend server IPs, and distribute incoming traffic to prevent server overloads. Interviewers ask about these systems to test your ability to design high-availability and fault-tolerant architectures."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can explain when to use a proxy vs reverse proxy, how CDN caching improves loading speed, and how load balancers distribute traffic using algorithms like Round Robin or Least Connections."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Let's use a **Restaurant Chain** comparison:\n\n* **Forward Proxy**: An **Assistant** you send to buy food. The restaurant only sees your assistant, not you. Hides the buyer's identity.\n* **Reverse Proxy**: The **Hostess** at the front door. You talk to her, but she routes your order to the kitchen. You don't know which chef cooked your meal. Protects and manages the kitchen.\n* **Load Balancer**: A **Head Waiter** who directs incoming diners to empty tables so no single waiter is overwhelmed.\n* **CDN**: A **Local Convenience Store** that stocks popular chips. You buy them there instantly instead of waiting 5 days for delivery from the factory."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "* **Forward Proxy**: Client-side proxy that shields client identity.\n* **Reverse Proxy**: Server-side proxy that routes requests, handles SSL termination, and filters traffic.\n* **Load Balancer**: A device that distributes network traffic across a cluster of servers.\n* **CDN**: A geographically distributed network of proxy servers that cache content close to end users."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Load Balancing algorithms govern traffic distribution:\n\n1. **Round Robin**: Routes requests sequentially (Server 1, Server 2, Server 3). Simple, but assumes equal server capacity.\n2. **Least Connections**: Sends requests to the server with the fewest active sessions. Ideal for long-lived connections.\n3. **IP Hash**: Hashes the client's IP to assign a server, ensuring the client always hits the same backend node.\n4. **Sticky Sessions**: Employs cookie tracking to stick a client session to one server, useful when sessions are cached locally on backends."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Client ---> [CDN Edge Server] (Cache Hit? Yes -> Return Static Content)
  | (Cache Miss)
  v
Client ---> [Load Balancer] -- (Round Robin) --> [Backend Server A] (App Logic)
                           -- (Health Checked) --> [Backend Server B] (App Logic)`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "cdn-lb-flow",
      content: "Interactive traffic routing animation. Watch requests hit a Load Balancer and get distributed to healthy backend servers, while static media requests are intercepted and returned instantly by local CDN cache nodes."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Netflix Video Delivery**: When you load a video, the poster artwork and HTML files are loaded from AWS load balancers in Virginia. But the actual heavy 4K video file is streamed directly from a nearby **CDN Edge Node** (Netflix Open Connect box) located inside your local ISP's data center, preventing traffic congestion on trans-oceanic cables."
    },
    interviewQuestions: [
      {
        q: "What is the difference between a Forward Proxy and a Reverse Proxy?",
        a: "* **Forward Proxy**: Sits in front of **Clients** (e.g. corporate VPN). Hides client IPs, filters outgoing web requests, and bypasses regional firewalls.\n* **Reverse Proxy**: Sits in front of **Servers** (e.g. Nginx). Hides server IPs, performs load balancing, caches responses, and terminates SSL/TLS encryptions."
      },
      {
        q: "How does a Load Balancer detect that a backend server is dead?",
        a: "Using **Health Checks**. The load balancer periodically sends requests (e.g., HTTP GET to `/healthz` or pinging TCP port 80) to backend servers. If a server fails to respond multiple times within a threshold, the load balancer flags it as unhealthy and stops routing traffic to it until it recovers."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Proxy Directions**:\n* **F**orward = **F**rom clients (Client's shield)\n* **R**everse = **R**eceives at servers (Server's shield)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Anycast Routing**: Directs users to the closest CDN node using BGP.\n* **SSL Termination**: Decrypting TLS at the Load Balancer/Proxy, freeing backend servers from cryptographic math overhead.\n* **Least Connections**: Best algorithm when task execution times vary wildly."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "CDNs, proxies, and load balancers optimize traffic routing. A forward proxy operates on the client-side to anonymize outgoing requests, whereas a reverse proxy operates on the server-side to intercept requests for security, caching, and SSL termination. A load balancer coordinates incoming requests across a cluster of servers, utilizing algorithms like Round Robin or Least Connections to prevent resource starvation, backed by health checks. Finally, a CDN caches static content at edge servers close to users, dramatically reducing latency by avoiding long round-trips to origin datacenters."
    }
  }
};
