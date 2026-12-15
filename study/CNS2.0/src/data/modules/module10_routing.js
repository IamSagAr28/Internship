export default {
  id: "module10",
  title: "Module 10 — Routing & Autonomous Systems",
  timeToRead: "12 mins",
  difficulty: "Hard",
  companies: ["Cisco", "Amazon", "Google", "Cloudflare", "Juniper Networks"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Routing** is the process of selecting paths in a network to send network traffic. Routers inspect the destination IP address of packets and refer to internal Routing Tables to decide which interface to forward the packet to next. Interviewers ask about routing to test your understanding of how packets cross multiple ISP boundaries to reach their destination."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand the differences between static and dynamic routing, how interior routing protocols (like OSPF) differ from exterior protocols (like BGP), and the concept of Autonomous Systems (AS)."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine taking a **Road Trip from New York to Los Angeles**:\n\n* **Static Routing**: A printed road map. It is simple but if a bridge collapses in Denver, you will get stuck because the map cannot update itself.\n* **Dynamic Routing**: **Google Maps / GPS**. It monitors traffic, construction, and road closures in real time, automatically rerouting you dynamically.\n* **Autonomous System (AS)**: A **Country's National Highway System**. Inside the USA, you use US highway signs (OSPF). To drive to Canada, you cross border control points and coordinate routes using international shipping logs (BGP)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**Routing** is the Network Layer function of forwarding packets from source to destination across multiple router hops. It relies on routing protocols (OSPF, BGP) to dynamically build and update routing tables."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "Routing operates at two levels:\n\n1. **Intra-Domain Routing (IGP)**: Routing *inside* an organization or ISP (Autonomous System). Protocols include **OSPF** (Open Shortest Path First), which uses **Dijkstra's algorithm** to find the shortest path based on link bandwidth, and RIP.\n2. **Inter-Domain Routing (EGP)**: Routing *between* different Autonomous Systems. The primary protocol is **BGP** (Border Gateway Protocol), a path-vector protocol that routes based on policy, hop counts, and commercial agreements."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `[Host A]                                               [Host B]
   |                                                      ^
   v                                                      |
[Router 1] ---- OSPF Link Cost: 10 ----> [Router 2] ------+
   |                                        ^
   |--- OSPF Link Cost: 100 (Slow Link) ---|
   
Autonomous System 1 (AS 65001) ===== BGP Path Vector =====> Autonomous System 2 (AS 65002)`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "routing-viz",
      content: "Visualizing OSPF vs BGP routing. See packets route dynamically inside an AS via short paths, and see BGP redirect packets across different Autonomous Systems based on path hops."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**BGP Leak / Outage**: In 2021, Meta (Facebook) suffered a major outage when a configuration error withdrew their BGP route advertisements. Because Facebook's Autonomous System stopped telling BGP routers how to reach their servers, the entire internet forgot where Facebook was, making facebook.com completely unreachable globally."
    },
    interviewQuestions: [
      {
        q: "What is an Autonomous System (AS) and why is it important?",
        a: "An **Autonomous System** is a collection of connected IP routing prefixes under the control of a single administrative entity (like Comcast, Google, or MIT) that presents a common routing policy to the internet. BGP uses **AS Numbers (ASN)** to route packets between these large networks."
      },
      {
        q: "Compare OSPF and BGP.",
        a: "* **OSPF**: Interior Gateway Protocol (IGP). Link-state protocol using Dijkstra's algorithm. Very fast convergence, routes based on cost/bandwidth. Used inside a single company network.\n* **BGP**: Exterior Gateway Protocol (EGP). Path-vector protocol. Slower convergence, routes based on path vector policies and AS hops. Used to connect different ISPs and coordinate the global internet."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Routing Protocol Categories**:\n* **O**SPF = **O**ne Organization (Internal, Dijkstra math)\n* **B**GP = **B**order Gateway (External, global internet glue)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **Routing Table**: Memory cache in a router mapping IP prefixes to output interface ports.\n* **Static Route**: Manually configured route entry that does not adapt to topology changes.\n* **Dynamic Route**: Updated automatically by routing protocols on link failures."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "Routing determines the path packets take across the network. Inside a single administrative domain or Autonomous System, intra-domain protocols like OSPF utilize link-state databases and Dijkstra's algorithm to calculate shortest paths based on metrics like bandwidth. Between these Autonomous Systems, inter-domain routing is governed by BGP, which exchanges path-vector routing information across the internet backbone. A router checks arriving packet headers, performs a longest prefix match against its routing table, and forwards the packet to the next hop."
    }
  }
};
