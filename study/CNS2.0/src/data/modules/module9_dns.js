export default {
  id: "module9",
  title: "Module 9 — DNS (Domain Name System)",
  timeToRead: "15 mins",
  difficulty: "Medium",
  companies: ["Cloudflare", "GoDaddy", "Google", "Amazon", "Akamai"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The **Domain Name System (DNS)** is the phonebook of the internet. Humans access information online through domain names like `google.com`, while computers communicate using IP addresses. DNS translates user-friendly domains to numeric IPs. It is a critical topic in system design and networking interviews because DNS resolution latency directly impacts webpage load time."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can trace a DNS lookup through all cache layers, explain the difference between recursive and iterative queries, know common record types (A, CNAME, MX), and understand why DNS primarily uses UDP but falls back to TCP."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine trying to **Find a Friend's Phone Number**:\n\n* **Browser/OS Cache**: You check your **contacts list** on your phone. If they are there, you call immediately.\n* **Recursive Resolver (ISP)**: You call **directory assistance** (118 118) and ask: \"Where is John?\"\n* **Root Server**: The directory guy doesn't know John, but says: \"I don't know John's number, but here is the index for **United Kingdom (.uk)** records.\"\n* **TLD Server**: The operator checks the UK book and says: \"I don't know John's number, but here is the registry for **London (.london)** numbers.\"\n* **Authoritative Server**: You ask the London registry, and they look up John's file and give you: `07700 900077` (the IP address)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**DNS** is a hierarchical, distributed database that maps domain names to IP addresses. It operates on a client-server architecture, typically using UDP port 53 for queries."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "When you request `api.example.com` and it is not cached:\n\n1. **Recursive Resolver**: Client queries the resolver (ISP or 8.8.8.8) recursively.\n2. **Root Name Server**: Resolver queries Root (`.`). Root replies with the IP of the `.com` TLD server.\n3. **TLD Name Server**: Resolver queries `.com` TLD. TLD replies with the IP of the authoritative name server for `example.com`.\n4. **Authoritative Name Server**: Resolver queries the authoritative server. It replies with the **A Record** (IP address `93.184.216.34`).\n5. **Caching**: Resolver caches the IP for the duration of the **TTL (Time to Live)** and returns it to the client."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Browser ---> [OS/Resolver Cache] (Cache Hit? Yes -> Done)
  | (No)
  v
Recursive Resolver
  |--- 1. Ask Root (".") --------> [Root Name Server]
  |<-- 2. "Try .com TLD IP" -------|
  |
  |--- 3. Ask TLD (".com") ------> [TLD Name Server]
  |<-- 4. "Try example.com NS" ----|
  |
  |--- 5. Ask example.com NS ------> [Authoritative Server]
  |<-- 6. "IP is 93.184.216.34" ---|
  v
Browser receives IP -> Initiates TCP Handshake`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "dns-lookup",
      content: "Interactive DNS Lookup Flowchart animation. Click 'Step Next' to watch the recursive resolver query Root, TLD, and Authoritative servers sequentially, returning the mapped IP to the client."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Fast Domain Failover (Route 53)**: Services like Amazon Route 53 allow you to set low TTLs (e.g., 60 seconds). If your primary server goes down, Route 53 updates the DNS record to point to a backup server. Because the TTL is low, resolvers discard the old IP cache in 60 seconds and pull the new server IP, achieving rapid recovery."
    },
    interviewQuestions: [
      {
        q: "What is the difference between Recursive and Iterative DNS queries?",
        a: "* **Recursive Query**: The client queries a server (resolver) and demands: \"Give me the IP, or return an error. You do all the work.\" The resolver must query other servers until it gets the answer.\n* **Iterative Query**: The resolver queries name servers (Root, TLD) iteratively. The queried server replies with a referral: \"I don't know this IP, but go ask this other server.\""
      },
      {
        q: "Why does DNS use UDP for queries, and when does it use TCP?",
        a: "* **UDP Port 53**: Used for standard queries because it is fast (no connection overhead). A DNS query and response fit in a single UDP packet (< 512 bytes).\n* **TCP Port 53**: Used for **Zone Transfers** (replicating databases between DNS servers) or when a DNS response exceeds 512 bytes, requiring packet fragmentation handling and reliable delivery."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Important DNS Records Mnemonic**:\n* **A**: **A**ddress (Maps name to IPv4)\n* **AAAA**: **A**ddress $\\times 4$ (Maps name to IPv6 - 128-bit)\n* **CNAME**: **C**anonical Name (Alias / Nickname, maps domain to domain)\n* **MX**: **M**ail e**X**change (Directs emails to mail servers)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **TTL (Time to Live)**: The number of seconds a DNS record is allowed to be cached before expiration.\n* **Anycast DNS**: Routing queries to the geographically closest DNS server replica (used by Cloudflare's 1.1.1.1)."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "DNS is a hierarchical, distributed database that translates human-readable domain names into IP addresses. When a user requests a URL, the query first checks local browser and OS caches. If it is a cache miss, the request goes to a recursive resolver. The resolver queries Root servers to find the Top-Level Domain server, queries the TLD server to find the Authoritative name server, and finally queries the Authoritative server to retrieve the record—such as an A record for IPv4 or AAAA for IPv6. DNS primarily uses UDP port 53 for speed, falling back to TCP for large packets or zone synchronization."
    }
  }
};
