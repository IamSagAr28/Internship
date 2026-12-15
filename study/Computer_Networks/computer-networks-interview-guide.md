---
title: Computer Networks — Complete Interview Guide
description: Basics to Advanced Computer Networks concepts with diagrams, flowcharts, and interview Q&A
---

# 🌐 Computer Networks — Complete Interview Guide

> A single-file, self-contained study resource covering Computer Networks from **basics → advanced**, with Mermaid diagrams/flowcharts and interview-focused Q&A. Built to render as a website using **MkDocs**, **Docusaurus**, **GitBook**, or directly on **GitHub/GitLab** (all support Mermaid natively or via a plugin — see the "How to Turn This Into a Website" section at the end).

**How to use this file:**
- Read top-to-bottom for a full revision pass, or jump via the Table of Contents.
- Every major topic ends with a **🎯 Interview Angle** box — the exact way interviewers phrase the question.
- Diagrams use ```mermaid``` code blocks. They render automatically on GitHub, GitLab, Notion, Obsidian, MkDocs (with `mermaid2` plugin), and Docusaurus (with `@docusaurus/theme-mermaid`).

---

## 📑 Table of Contents

1. [Fundamentals of Networking](#1-fundamentals-of-networking)
2. [Network Models — OSI vs TCP/IP](#2-network-models--osi-vs-tcpip)
3. [Network Topologies](#3-network-topologies)
4. [Transmission Media & Switching](#4-transmission-media--switching)
5. [Data Link Layer](#5-data-link-layer)
6. [Network Layer & IP Addressing](#6-network-layer--ip-addressing)
7. [Routing](#7-routing)
8. [Transport Layer — TCP & UDP](#8-transport-layer--tcp--udp)
9. [Congestion Control & Flow Control](#9-congestion-control--flow-control)
10. [Application Layer Protocols](#10-application-layer-protocols)
11. [DNS Deep Dive](#11-dns-deep-dive)
12. [Network Security](#12-network-security)
13. [Wireless & Mobile Networks](#13-wireless--mobile-networks)
14. [NAT, Firewalls & Load Balancing](#14-nat-firewalls--load-balancing)
15. [The Classic: "What happens when you type a URL?"](#15-the-classic-what-happens-when-you-type-a-url)
16. [Rapid-Fire Interview Q&A Bank](#16-rapid-fire-interview-qa-bank)
17. [One-Page Cheat Sheet](#17-one-page-cheat-sheet)
18. [How to Turn This Into a Website](#18-how-to-turn-this-into-a-website)

---

## 1. Fundamentals of Networking

**Computer Network:** A collection of interconnected devices (nodes) that share resources and communicate using a set of rules (protocols).

### Key Terms
| Term | Meaning |
|---|---|
| **Node** | Any device connected to the network (PC, router, printer) |
| **Link** | The communication path between two nodes |
| **Protocol** | Agreed-upon rules for communication (e.g., TCP, HTTP) |
| **Bandwidth** | Max data transfer rate of a link (bits/sec) |
| **Latency** | Time taken for a packet to travel from source to destination |
| **Throughput** | Actual data successfully transferred per unit time |
| **Jitter** | Variation in packet delay |
| **Packet** | Unit of data transferred over a network |

### Types of Networks by Scale

```mermaid
graph LR
    A[PAN<br/>Personal Area Network<br/>Bluetooth, few meters] --> B[LAN<br/>Local Area Network<br/>Office/Home, up to 1km]
    B --> C[MAN<br/>Metropolitan Area Network<br/>City-wide, ~50km]
    C --> D[WAN<br/>Wide Area Network<br/>Country/Global, unlimited]
```

### Bandwidth vs Latency vs Throughput
```mermaid
graph TD
    A[Sender] -->|Bandwidth: pipe capacity| B[Network Link]
    B -->|Latency: travel time| C[Receiver]
    B -->|Throughput: actual usable data rate| C
```

> 🎯 **Interview Angle:** *"Differentiate bandwidth, latency, and throughput"* — Bandwidth is the theoretical max capacity; throughput is what you actually achieve (always ≤ bandwidth); latency is delay, not speed. High bandwidth with high latency can still feel "slow" (classic satellite internet example).

---

## 2. Network Models — OSI vs TCP/IP

### OSI Model (7 Layers) — conceptual reference model

```mermaid
graph TB
    L7[7. Application<br/>HTTP, FTP, SMTP, DNS] --> L6[6. Presentation<br/>Encryption, Compression, SSL/TLS]
    L6 --> L5[5. Session<br/>Session mgmt, authentication]
    L5 --> L4[4. Transport<br/>TCP, UDP — segments]
    L4 --> L3[3. Network<br/>IP, ICMP — packets/datagrams]
    L3 --> L2[2. Data Link<br/>Ethernet, MAC — frames]
    L2 --> L1[1. Physical<br/>Cables, signals — bits]
```

**Mnemonic:** *"All People Seem To Need Data Processing"* (Application → Physical, top to bottom).

### TCP/IP Model (4 Layers) — the model actually implemented

```mermaid
graph TB
    A[Application<br/>HTTP, DNS, FTP, SMTP] --> T[Transport<br/>TCP / UDP]
    T --> N[Internet<br/>IP, ICMP, ARP]
    N --> L[Link / Network Access<br/>Ethernet, Wi-Fi]
```

### OSI ↔ TCP/IP Mapping

| OSI Layer | TCP/IP Layer | Unit of Data | Example Protocols |
|---|---|---|---|
| Application, Presentation, Session | Application | Data/Message | HTTP, HTTPS, FTP, SMTP, DNS |
| Transport | Transport | Segment (TCP) / Datagram (UDP) | TCP, UDP |
| Network | Internet | Packet | IP, ICMP, IGMP |
| Data Link + Physical | Link | Frame / Bits | Ethernet, ARP, Wi-Fi (802.11) |

### Encapsulation Flow (Sender Side)

```mermaid
flowchart LR
    D[Data] --> S[Segment<br/>+TCP/UDP header]
    S --> P[Packet<br/>+IP header]
    P --> F[Frame<br/>+MAC header/trailer]
    F --> B[Bits<br/>electrical/optical/radio signal]
```
De-encapsulation happens in reverse at the receiver — each layer strips its own header before passing data up.

> 🎯 **Interview Angle:** *"Why do we need two models?"* — OSI is a **theoretical teaching model** (never fully implemented as-is); TCP/IP is the **practical model the real Internet runs on**. Interviewers love asking you to map a protocol (e.g., "which layer is ARP?" → Link/Network layer boundary) to test real understanding, not memorization.

---

## 3. Network Topologies

```mermaid
graph TD
    subgraph Star
        S0[Central Hub/Switch]
        S0 --- S1[Node]
        S0 --- S2[Node]
        S0 --- S3[Node]
        S0 --- S4[Node]
    end
```

```mermaid
graph LR
    subgraph Bus
        B1[Node] --- BUS[Shared Backbone Cable]
        B2[Node] --- BUS
        B3[Node] --- BUS
        B4[Node] --- BUS
    end
```

```mermaid
graph TD
    subgraph Ring
        R1[Node1] --> R2[Node2] --> R3[Node3] --> R4[Node4] --> R1
    end
```

```mermaid
graph TD
    subgraph Mesh (Full)
        M1[Node1] --- M2[Node2]
        M1 --- M3[Node3]
        M1 --- M4[Node4]
        M2 --- M3
        M2 --- M4
        M3 --- M4
    end
```

| Topology | Pros | Cons |
|---|---|---|
| **Star** | Easy to manage, single node failure doesn't affect others | Hub/switch failure = whole network down |
| **Bus** | Cheap, simple cabling | Cable failure kills entire network; hard to troubleshoot |
| **Ring** | Predictable performance, no collisions (token-based) | One break can disrupt whole ring (unless dual ring) |
| **Mesh** | Highly redundant, fault-tolerant | Expensive, complex cabling (n(n-1)/2 links) |
| **Hybrid** | Combines benefits as needed | Complex to design |

> 🎯 **Interview Angle:** Real-world LANs use **star topology physically** (via switches) but often behave **logically like a bus/mesh** — know this distinction between physical and logical topology.

---

## 4. Transmission Media & Switching

### Guided vs Unguided Media
- **Guided (Wired):** Twisted Pair (Cat5e/Cat6), Coaxial Cable, Fiber Optic
- **Unguided (Wireless):** Radio waves, Microwave, Infrared, Satellite

| Medium | Speed | Distance | Notes |
|---|---|---|---|
| Twisted Pair (UTP) | Up to 10 Gbps | ~100m | Cheapest, most common in LANs |
| Coaxial | Up to 10 Gbps | Longer than UTP | Used in cable TV/broadband |
| Fiber Optic | Terabit-scale | Kilometers | Immune to EMI, most expensive, backbone networks |

### Switching Techniques

```mermaid
flowchart TB
    subgraph Circuit Switching
        direction LR
        CS1[Sender] -->|Dedicated path reserved end-to-end| CS2[Receiver]
    end
```

```mermaid
flowchart TB
    subgraph Packet Switching
        direction LR
        PS1[Sender] -->|Packet 1| Router1 --> Router2 --> PS2[Receiver]
        PS1 -->|Packet 2 via different path| Router3 --> Router2
    end
```

| Type | How it works | Example | Pros/Cons |
|---|---|---|---|
| **Circuit Switching** | Dedicated path reserved for entire session | Traditional telephone (PSTN) | Guaranteed bandwidth, but wasteful if idle |
| **Packet Switching** | Data broken into packets, routed independently, reassembled at destination | The Internet | Efficient bandwidth use, but variable delay (jitter) |
| **Message Switching** | Entire message stored & forwarded hop-by-hop | Old telegraph/email store-and-forward | Simple, but high delay, not used in real-time |

> 🎯 **Interview Angle:** *"Why does the Internet use packet switching, not circuit switching?"* — Efficient resource sharing (statistical multiplexing), resilience to failure (packets can reroute), no wasted reserved bandwidth during idle time. Trade-off: no guaranteed QoS unless protocols like MPLS/RSVP are layered on top.

---

## 5. Data Link Layer

### Responsibilities
- Framing (organizing bits into frames)
- Physical addressing (MAC addresses)
- Error detection (not always correction)
- Flow control
- Media access control (who transmits when)

### MAC Address
48-bit (6-byte) hardware address, e.g. `00:1A:2B:3C:4D:5E` — first 3 bytes = OUI (vendor), globally unique, burned into NIC.

### Error Detection

| Technique | How | Detects |
|---|---|---|
| **Parity Bit** | Add 1 bit to make count of 1s even/odd | Single-bit errors only |
| **Checksum** | Sum of data segments, complemented | Burst errors (used in TCP/UDP/IP) |
| **CRC (Cyclic Redundancy Check)** | Polynomial division, remainder appended | Very reliable, used in Ethernet |

### Flow Control Protocols

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    Note over S,R: Stop-and-Wait
    S->>R: Frame 1
    R->>S: ACK 1
    S->>R: Frame 2
    R->>S: ACK 2
```

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    Note over S,R: Sliding Window (size=3)
    S->>R: Frame 1
    S->>R: Frame 2
    S->>R: Frame 3
    R->>S: ACK 1
    S->>R: Frame 4
    R->>S: ACK 2
    R->>S: ACK 3
```

| Protocol | Idea | Efficiency |
|---|---|---|
| **Stop-and-Wait** | Send 1 frame, wait for ACK before sending next | Low — link idle during wait |
| **Sliding Window (Go-Back-N)** | Send multiple frames within a window; on error, resend from lost frame onward | Higher throughput |
| **Selective Repeat** | Only resend the specific lost/corrupted frame | Best efficiency, more receiver buffer needed |

### Medium Access Control (MAC) Sub-layer

```mermaid
flowchart TD
    A[Device wants to transmit] --> B{Is channel idle?}
    B -- No --> C[Wait / Backoff]
    C --> B
    B -- Yes --> D[Transmit frame]
    D --> E{Collision detected?}
    E -- Yes --> F[Send jam signal, wait random backoff]
    F --> B
    E -- No --> G[Transmission successful]
```
This is **CSMA/CD** (Carrier Sense Multiple Access with Collision Detection) — used in classic wired Ethernet.
**CSMA/CA** (Collision *Avoidance*) is used in Wi-Fi, since wireless devices can't reliably detect collisions while transmitting — they avoid them using RTS/CTS handshakes and random backoff before sending.

> 🎯 **Interview Angle:** *"Why doesn't Wi-Fi use CSMA/CD like Ethernet?"* — A wireless transceiver can't listen (sense collisions) while transmitting on the same frequency (its own signal drowns out others), and the "hidden terminal problem" means two senders may not hear each other at all. Hence CSMA/CA + ACKs.

---

## 6. Network Layer & IP Addressing

### IPv4 Address Structure
32-bit address, written as 4 octets (dotted decimal): `192.168.1.10`

```mermaid
graph LR
    A["192.168.1.10 /24"] --> B[Network Portion<br/>192.168.1.0]
    A --> C[Host Portion<br/>.10]
```

### IPv4 Address Classes (Legacy, still asked in interviews)

| Class | Range | Default Mask | Use |
|---|---|---|---|
| A | 0.0.0.0 – 127.255.255.255 | /8 | Huge networks |
| B | 128.0.0.0 – 191.255.255.255 | /16 | Medium networks |
| C | 192.0.0.0 – 223.255.255.255 | /24 | Small networks (most common) |
| D | 224.0.0.0 – 239.255.255.255 | — | Multicast |
| E | 240.0.0.0 – 255.255.255.255 | — | Reserved/Experimental |

### CIDR & Subnetting
CIDR notation `a.b.c.d/n` — `n` = number of network bits.

**Example — Subnet 192.168.1.0/24 into 4 subnets:**
- Need 2 extra bits → new mask `/26` (255.255.255.192)
- Subnet 1: 192.168.1.0 – .63 (usable: .1–.62)
- Subnet 2: 192.168.1.64 – .127
- Subnet 3: 192.168.1.128 – .191
- Subnet 4: 192.168.1.192 – .255

**Formula cheat sheet:**
- Number of hosts per subnet = `2^(32-n) - 2` (minus network & broadcast address)
- Number of subnets from borrowed bits = `2^(borrowed bits)`

### Private IP Ranges (RFC 1918)
| Class | Range |
|---|---|
| A | 10.0.0.0 – 10.255.255.255 |
| B | 172.16.0.0 – 172.31.255.255 |
| C | 192.168.0.0 – 192.168.255.255 |

### IPv4 vs IPv6

| Feature | IPv4 | IPv6 |
|---|---|---|
| Address size | 32-bit | 128-bit |
| Address format | Dotted decimal (192.168.1.1) | Hex, colon-separated (2001:db8::1) |
| Address space | ~4.3 billion | ~340 undecillion |
| Header | Complex, checksum present | Simplified, no checksum (faster routing) |
| Configuration | Manual/DHCP | Auto-configuration (SLAAC) supported |
| Security | IPSec optional | IPSec built-in (mandatory in spec) |
| NAT | Heavily relied upon (address scarcity) | Largely unnecessary (huge address space) |

### ARP (Address Resolution Protocol)

```mermaid
sequenceDiagram
    participant A as Host A (wants IP 192.168.1.5's MAC)
    participant N as Network (broadcast)
    participant B as Host B (owns 192.168.1.5)
    A->>N: ARP Request (broadcast): Who has 192.168.1.5?
    N->>B: forwarded
    B->>A: ARP Reply (unicast): I have it, my MAC is XX:XX:XX
    Note over A: A caches (IP→MAC) mapping in ARP table
```

> 🎯 **Interview Angle:** *"IP address vs MAC address?"* — IP is logical/software-assigned & routable across networks (Layer 3); MAC is physical/hardware & only meaningful within a local segment (Layer 2). ARP is the glue between them.

---

## 7. Routing

### Static vs Dynamic Routing
- **Static:** Manually configured, doesn't adapt — used in small/simple networks.
- **Dynamic:** Routers exchange info automatically and adapt to topology changes.

### Distance Vector vs Link State

```mermaid
flowchart LR
    subgraph Distance Vector e.g. RIP
        R1[Router A] -->|shares full routing table| R2[Router B]
        R2 -->|shares full routing table| R3[Router C]
    end
```

```mermaid
flowchart LR
    subgraph Link State e.g. OSPF
        L1[Router A] -->|floods link-state info to all| L2[Router B]
        L1 -->|floods link-state info to all| L3[Router C]
        L2 -->|floods| L3
        Note1[Each router independently<br/runs Dijkstra to build full map]
    end
```

| Aspect | Distance Vector (RIP) | Link State (OSPF) |
|---|---|---|
| Info shared | Whole routing table to neighbors | Link status flooded to entire area |
| Algorithm | Bellman-Ford | Dijkstra's shortest path |
| Convergence | Slow, prone to routing loops | Fast, more stable |
| Metric | Hop count | Cost (bandwidth-based) |
| Scalability | Poor for large networks | Good |

### Common Routing Protocols

| Protocol | Type | Scope |
|---|---|---|
| **RIP** | Distance Vector | Intra-domain (small networks), max 15 hops |
| **OSPF** | Link State | Intra-domain (enterprise/ISP internal) |
| **BGP** | Path Vector | Inter-domain — **the protocol that runs the Internet backbone** |
| **EIGRP** | Hybrid (Cisco proprietary) | Intra-domain |

### How a Router Forwards a Packet

```mermaid
flowchart TD
    A[Packet arrives at router interface] --> B[Check destination IP]
    B --> C{Match in routing table?}
    C -- Longest prefix match found --> D[Forward out matching interface]
    C -- No match --> E{Default route configured?}
    E -- Yes --> F[Forward to default gateway]
    E -- No --> G[Drop packet, send ICMP Destination Unreachable]
```

> 🎯 **Interview Angle:** *"What is BGP and why does it matter?"* — BGP is the protocol that glues together the Autonomous Systems (ASes) of the Internet; it's a **path-vector** protocol driven by policy, not just shortest-path — a common real-world failure scenario asked about is "BGP route hijacking/leak."

---

## 8. Transport Layer — TCP & UDP

### TCP vs UDP

| Feature | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented | Connectionless |
| Reliability | Reliable (ACK, retransmission) | Unreliable (best-effort) |
| Ordering | Guaranteed in-order delivery | No ordering guarantee |
| Speed | Slower (overhead of reliability) | Faster, lower overhead |
| Header size | 20 bytes | 8 bytes |
| Use cases | HTTP, FTP, Email, file transfer | DNS, VoIP, video streaming, gaming |

### TCP 3-Way Handshake (Connection Establishment)

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN (seq=x)
    S->>C: SYN-ACK (seq=y, ack=x+1)
    C->>S: ACK (ack=y+1)
    Note over C,S: Connection Established
```

### TCP Connection Termination (4-Way)

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: FIN
    S->>C: ACK
    S->>C: FIN
    C->>S: ACK
    Note over C,S: Connection Closed (client enters TIME_WAIT)
```

### TCP State Machine (Simplified)

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> LISTEN: passive open (server)
    CLOSED --> SYN_SENT: active open (client)
    LISTEN --> SYN_RCVD: receive SYN
    SYN_SENT --> ESTABLISHED: receive SYN-ACK, send ACK
    SYN_RCVD --> ESTABLISHED: receive ACK
    ESTABLISHED --> FIN_WAIT_1: close()
    FIN_WAIT_1 --> FIN_WAIT_2: receive ACK
    FIN_WAIT_2 --> TIME_WAIT: receive FIN, send ACK
    TIME_WAIT --> CLOSED: timeout (2×MSL)
```

### TCP Header Key Fields
`Source Port | Dest Port | Sequence Number | ACK Number | Flags (SYN/ACK/FIN/RST/PSH/URG) | Window Size | Checksum`

> 🎯 **Interview Angle:** *"Why does TCP use a 3-way handshake, not 2-way?"* — Both sides must confirm they can **send and receive**. A 2-way handshake can't guarantee the initiator's ACK was received by the server, risking a half-open connection (this ties directly into the **SYN flood DoS attack**, a favorite follow-up question).

---

## 9. Congestion Control & Flow Control

**Flow Control** = between sender & receiver (don't overwhelm the *receiver*).
**Congestion Control** = network-wide (don't overwhelm the *network*).

### TCP Congestion Control Phases

```mermaid
graph TD
    A[Slow Start<br/>cwnd grows exponentially] -->|reaches ssthresh| B[Congestion Avoidance<br/>cwnd grows linearly]
    B -->|packet loss detected 3 dup ACKs| C[Fast Retransmit + Fast Recovery<br/>cwnd halved]
    C --> B
    B -->|timeout occurs| A
```

| Algorithm | Behavior |
|---|---|
| **Slow Start** | cwnd doubles every RTT until ssthresh |
| **Congestion Avoidance** | cwnd grows by 1 MSS per RTT (linear, AIMD) |
| **Fast Retransmit** | Resend on 3 duplicate ACKs, don't wait for timeout |
| **Fast Recovery** | Halve cwnd instead of resetting to 1 after fast retransmit |

> 🎯 **Interview Angle:** *"AIMD — what does it stand for and why use it?"* — Additive Increase, Multiplicative Decrease. It's provably fair and stable for distributed congestion control — additive growth is cautious, multiplicative backoff reacts fast to congestion signals.

---

## 10. Application Layer Protocols

| Protocol | Port | Purpose |
|---|---|---|
| **HTTP** | 80 | Web page transfer (stateless, plaintext) |
| **HTTPS** | 443 | HTTP over TLS/SSL (encrypted) |
| **FTP** | 20/21 | File transfer (control + data channels) |
| **SMTP** | 25 | Sending email |
| **POP3** | 110 | Receiving email (downloads & deletes from server) |
| **IMAP** | 143 | Receiving email (syncs with server, keeps copies) |
| **DNS** | 53 | Domain name resolution |
| **DHCP** | 67/68 | Dynamic IP address assignment |
| **SSH** | 22 | Secure remote shell access |
| **Telnet** | 23 | Remote access (unencrypted — legacy) |
| **SNMP** | 161/162 | Network device monitoring |

### HTTP Request/Response Cycle

```mermaid
sequenceDiagram
    participant B as Browser
    participant W as Web Server
    B->>W: HTTP GET /index.html
    W->>B: HTTP 200 OK + HTML content
    Note over B,W: Connection may be kept-alive (HTTP/1.1+)
```

### DHCP — IP Address Assignment (DORA Process)

```mermaid
sequenceDiagram
    participant C as Client
    participant D as DHCP Server
    C->>D: DHCP Discover (broadcast)
    D->>C: DHCP Offer (proposed IP)
    C->>D: DHCP Request (accepts offer)
    D->>C: DHCP Ack (confirms lease)
```
**Mnemonic: D-O-R-A** (Discover, Offer, Request, Ack)

> 🎯 **Interview Angle:** *"HTTP vs HTTPS — what actually changes under the hood?"* — HTTPS wraps HTTP inside a TLS session: after a TCP handshake, a **TLS handshake** negotiates a cipher suite and exchanges keys (often via Diffie-Hellman), then all HTTP data is encrypted using symmetric session keys. Interviewers may ask you to draw out the full TLS handshake — know it (see Security section).

---

## 11. DNS Deep Dive

### DNS Hierarchy

```mermaid
graph TD
    Root["Root DNS Servers ( . )"] --> TLD["TLD Servers (.com, .org, .in)"]
    TLD --> Auth["Authoritative Name Servers<br/>(e.g. example.com's own DNS)"]
    Auth --> Record["Returns final A / AAAA / CNAME record"]
```

### Full DNS Resolution Flow

```mermaid
sequenceDiagram
    participant U as User Browser
    participant R as Resolver (ISP/Local DNS)
    participant Root as Root Server
    participant TLD as TLD Server (.com)
    participant Auth as Authoritative Server
    U->>R: Where is www.example.com?
    R->>Root: Query
    Root->>R: Ask TLD server for .com
    R->>TLD: Query
    TLD->>R: Ask example.com's authoritative server
    R->>Auth: Query
    Auth->>R: IP = 93.184.216.34
    R->>U: IP = 93.184.216.34 (cached for TTL)
```

### DNS Record Types

| Record | Purpose |
|---|---|
| **A** | Maps hostname → IPv4 address |
| **AAAA** | Maps hostname → IPv6 address |
| **CNAME** | Alias — maps hostname → another hostname |
| **MX** | Mail server for the domain |
| **NS** | Authoritative name servers for the domain |
| **TXT** | Arbitrary text (SPF, domain verification) |
| **PTR** | Reverse lookup — IP → hostname |

> 🎯 **Interview Angle:** *"Is DNS TCP or UDP?"* — **Both.** Standard queries use **UDP port 53** (fast, small payload). It falls back to **TCP** when response size exceeds 512 bytes (or with EDNS0/DNSSEC) or for zone transfers (AXFR) between servers.

---

## 12. Network Security

### CIA Triad
**Confidentiality** (encryption), **Integrity** (hashing/checksums), **Availability** (redundancy, DDoS protection).

### Symmetric vs Asymmetric Encryption

```mermaid
graph LR
    subgraph Symmetric
        A1[Plaintext] -->|Same secret key| A2[Ciphertext]
        A2 -->|Same secret key| A1
    end
```

```mermaid
graph LR
    subgraph Asymmetric
        B1[Plaintext] -->|Recipient's Public Key| B2[Ciphertext]
        B2 -->|Recipient's Private Key| B1
    end
```

| Aspect | Symmetric | Asymmetric |
|---|---|---|
| Keys | 1 shared secret key | Public + Private key pair |
| Speed | Fast | Slower |
| Examples | AES, DES, 3DES | RSA, ECC |
| Key distribution problem | Hard (must securely share key) | Solved (public key can be shared openly) |

### TLS/SSL Handshake (Simplified — TLS 1.2 style)

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: ClientHello (supported cipher suites, random)
    S->>C: ServerHello + Certificate + Server random
    C->>S: Verify certificate, generate & encrypt session key with server's public key
    S->>C: Decrypts session key with private key
    Note over C,S: Both derive symmetric session keys
    C->>S: Finished (encrypted)
    S->>C: Finished (encrypted)
    Note over C,S: Encrypted application data flows (HTTPS)
```

### Common Attacks & Defenses

| Attack | What it does | Defense |
|---|---|---|
| **DoS / DDoS** | Flood target with traffic to exhaust resources | Rate limiting, CDNs, scrubbing centers, anycast |
| **SYN Flood** | Send many SYNs, never complete handshake, exhaust server's backlog queue | SYN cookies, shorter backlog timeouts |
| **Man-in-the-Middle (MITM)** | Intercept/alter traffic between two parties | TLS/HTTPS, certificate pinning |
| **ARP Spoofing** | Fake ARP replies to redirect LAN traffic | Static ARP entries, Dynamic ARP Inspection |
| **DNS Spoofing/Cache Poisoning** | Inject fake DNS records | DNSSEC, random query IDs |
| **Phishing** | Trick users into giving credentials | User training, email filtering, MFA |

> 🎯 **Interview Angle:** *"Difference between authentication and encryption?"* — Encryption protects **confidentiality** (nobody can read the data); authentication proves **identity** (you know who you're talking to). TLS certificates handle both — the certificate authenticates the server, then symmetric keys encrypt the session.

---

## 13. Wireless & Mobile Networks

### Wi-Fi Standards (802.11)

| Standard | Max Speed | Frequency |
|---|---|---|
| 802.11n (Wi-Fi 4) | 600 Mbps | 2.4/5 GHz |
| 802.11ac (Wi-Fi 5) | ~3.5 Gbps | 5 GHz |
| 802.11ax (Wi-Fi 6) | ~9.6 Gbps | 2.4/5/6 GHz |

### Cellular Generations

```mermaid
graph LR
    G1[1G<br/>Analog Voice] --> G2[2G<br/>Digital Voice, SMS] --> G3[3G<br/>Mobile Data] --> G4[4G/LTE<br/>Broadband Data] --> G5[5G<br/>Ultra-low latency,<br/>massive IoT]
```

### Hidden Terminal & Exposed Terminal Problems (Wireless MAC)
- **Hidden Terminal:** Two senders can't hear each other but both reach the same receiver → collision at receiver. Solved by RTS/CTS handshake.
- **Exposed Terminal:** A sender defers transmission unnecessarily because it hears a neighbor's transmission, even though it wouldn't actually cause a collision at its own intended receiver.

> 🎯 **Interview Angle:** These two problems are a favorite whiteboard question — be ready to draw a 3-node topology (A—B—C) and explain both scenarios.

---

## 14. NAT, Firewalls & Load Balancing

### NAT (Network Address Translation)

```mermaid
flowchart LR
    subgraph Private Network
        P1[192.168.1.10] --> R[NAT Router<br/>Public IP: 203.0.113.5]
        P2[192.168.1.11] --> R
    end
    R --> Internet[Internet]
```

| NAT Type | Behavior |
|---|---|
| **Static NAT** | 1-to-1 fixed mapping (private IP ↔ public IP) |
| **Dynamic NAT** | Private IP mapped to any available public IP from a pool |
| **PAT (NAT Overload)** | Many private IPs share ONE public IP, distinguished by port numbers — what most home routers use |

### Firewall Types
- **Packet Filtering:** Inspects headers (IP/port) — fast, basic (Layer 3/4)
- **Stateful Inspection:** Tracks connection state, smarter rules
- **Application/Proxy Firewall:** Inspects actual payload/content (Layer 7)
- **Next-Gen Firewall (NGFW):** Combines the above + intrusion prevention, deep packet inspection

### Load Balancing Algorithms
- **Round Robin** — cycle through servers in order
- **Least Connections** — send to the server with fewest active connections
- **IP Hash** — consistent routing based on client IP (session stickiness)
- **Weighted Round Robin** — accounts for server capacity differences

```mermaid
flowchart TD
    U[Incoming Requests] --> LB[Load Balancer]
    LB --> S1[Server 1]
    LB --> S2[Server 2]
    LB --> S3[Server 3]
```

> 🎯 **Interview Angle:** *"Why does NAT complicate peer-to-peer connections?"* — Because internal hosts are invisible from outside; incoming connections can't be initiated without port forwarding or NAT traversal techniques like **STUN/TURN/ICE** (used in WebRTC).

---

## 15. The Classic: "What happens when you type a URL?"

This is asked in almost **every** networking/system-design interview. Master this end-to-end flow:

```mermaid
flowchart TD
    A["1. You type www.example.com in browser"] --> B["2. Browser checks cache (DNS cache, browser cache)"]
    B --> C["3. DNS Resolution — resolves domain to IP address"]
    C --> D["4. TCP 3-Way Handshake with server IP (port 443)"]
    D --> E["5. TLS Handshake — negotiate encryption (if HTTPS)"]
    E --> F["6. Browser sends HTTP GET request"]
    F --> G["7. Server processes request, may hit app server / DB"]
    G --> H["8. Server sends HTTP response (HTML/CSS/JS/data)"]
    H --> I["9. Browser parses HTML, requests additional assets"]
    I --> J["10. Browser renders page (DOM construction, CSSOM, painting)"]
    J --> K["11. Connection closed or kept-alive for further requests"]
```

**Detailed talking points for each step (say these out loud in the interview):**
1. Browser checks its own cache and OS DNS cache first before querying network.
2. DNS resolution may hit resolver → root → TLD → authoritative servers (see Section 11).
3. A TCP connection is established via SYN/SYN-ACK/ACK.
4. If HTTPS, a TLS handshake exchanges certificates & derives session keys.
5. HTTP request line + headers are sent (method, path, host, cookies, etc.).
6. Server-side: load balancer → app server → possibly a database query → response assembled.
7. Response includes status code, headers (caching, content-type), and body.
8. Browser renders progressively: parses HTML → builds DOM → fetches CSS/JS → builds render tree → paints pixels.
9. Modern connections use HTTP/2 or HTTP/3 (QUIC over UDP) for multiplexing multiple requests over one connection, reducing head-of-line blocking.

> 🎯 **Interview Angle:** Interviewers grade you on **breadth AND depth** here — mention caching layers (browser, CDN, reverse proxy), and be ready to go deep on *any one* step if asked "tell me more about step X."

---

## 16. Rapid-Fire Interview Q&A Bank

**Q: What is the difference between a hub, switch, and router?**
A: Hub — Layer 1, broadcasts to all ports, no intelligence. Switch — Layer 2, forwards frames based on MAC address table, reduces collisions. Router — Layer 3, forwards packets between different networks based on IP addresses.

**Q: What is a socket?**
A: An endpoint for communication, identified by the combination of IP address + port number, used by an application to send/receive data over TCP/UDP.

**Q: Why is UDP used for DNS/video streaming instead of TCP?**
A: Lower overhead, no handshake delay, no retransmission delay — losing a video frame or occasionally needing to retry a DNS query is cheaper than TCP's reliability overhead for latency-sensitive use cases.

**Q: What is the difference between a Layer 2 switch and a Layer 3 switch?**
A: A Layer 3 switch adds routing capability (inter-VLAN routing) on top of normal Layer 2 switching — it can make forwarding decisions based on IP, not just MAC.

**Q: Explain the three-way handshake and what happens on packet loss during it.**
A: SYN → SYN-ACK → ACK. If the SYN-ACK or final ACK is lost, the sender retransmits after a timeout; if this keeps failing, the connection attempt eventually errors out (`connection timed out`).

**Q: What's the maximum size of a TCP/UDP packet, and why does it matter?**
A: Bound by the underlying MTU (typically 1500 bytes for Ethernet) to avoid IP fragmentation, which hurts performance; TCP negotiates MSS during handshake to avoid this.

**Q: What is a VLAN and why use it?**
A: Virtual LAN — logically segments a physical network into isolated broadcast domains for security/traffic management without needing separate physical switches.

**Q: What is the difference between a forward proxy and a reverse proxy?**
A: Forward proxy sits in front of clients (hides client identity from servers, e.g., corporate proxy); reverse proxy sits in front of servers (hides server identity from clients, handles load balancing/caching/SSL termination, e.g., Nginx).

**Q: What's a CDN and how does it reduce latency?**
A: Content Delivery Network — caches content at geographically distributed edge servers so users fetch data from a nearby node instead of the origin server, reducing round-trip time.

**Q: Explain the difference between HTTP/1.1, HTTP/2, and HTTP/3.**
A: HTTP/1.1 — one request per connection at a time (or pipelining with head-of-line blocking issues). HTTP/2 — multiplexes multiple streams over a single TCP connection + header compression. HTTP/3 — runs over **QUIC (UDP-based)** instead of TCP, eliminating TCP-level head-of-line blocking and enabling faster connection setup.

**Q: What is the difference between a stateless and stateful protocol?**
A: Stateless (HTTP) — server doesn't retain any session context between requests by default; stateful (FTP) — the server maintains session/connection context across the interaction.

---

## 17. One-Page Cheat Sheet

| Concept | One-liner |
|---|---|
| OSI vs TCP/IP | 7 layers (theory) vs 4 layers (practice) |
| TCP vs UDP | Reliable & ordered vs fast & connectionless |
| 3-way handshake | SYN → SYN-ACK → ACK |
| 4-way termination | FIN → ACK → FIN → ACK |
| DNS default port | UDP/53 (TCP fallback for large responses) |
| HTTP vs HTTPS | Plaintext port 80 vs TLS-encrypted port 443 |
| Public vs Private IP | Routable on Internet vs internal-only (RFC 1918) |
| ARP | Resolves IP → MAC on local network |
| Subnet mask /24 | 256 addresses, 254 usable hosts |
| CSMA/CD vs CSMA/CA | Wired collision detection vs wireless collision avoidance |
| Distance Vector vs Link State | RIP (Bellman-Ford) vs OSPF (Dijkstra) |
| NAT | Many private IPs share fewer public IPs |
| Circuit vs Packet Switching | Dedicated path vs independently routed packets |
| Symmetric vs Asymmetric Encryption | Shared key (fast) vs public/private pair (secure key exchange) |
| Slow Start | TCP congestion window grows exponentially until threshold |

---

## 18. How to Turn This Into a Website

This single markdown file renders as a full interactive site (with diagrams) using any of these — pick whichever fits your workflow:

### Option A — MkDocs + Material theme (recommended, fastest)
```bash
pip install mkdocs-material mkdocs-mermaid2-plugin
mkdocs new cn-guide && cd cn-guide
# place this file as docs/index.md
```
Add to `mkdocs.yml`:
```yaml
site_name: Computer Networks Interview Guide
theme:
  name: material
plugins:
  - mermaid2
markdown_extensions:
  - pymdownx.superfences
```
Run: `mkdocs serve` → visit `http://localhost:8000`. Deploy free via `mkdocs gh-deploy` (GitHub Pages).

### Option B — Docusaurus
```bash
npx create-docusaurus@latest cn-guide classic
npm install --save @docusaurus/theme-mermaid
```
Enable Mermaid in `docusaurus.config.js` (`markdown: { mermaid: true }`, add `'@docusaurus/theme-mermaid'` to themes), drop this file into `docs/`.

### Option C — Zero-setup (GitHub/GitLab)
Just push this file to a GitHub or GitLab repo as `README.md` — both render Mermaid diagrams natively in the file view. Free, no build step.

### Option D — Notion / Obsidian (personal use, no deploy needed)
Import directly — both render Mermaid code blocks out of the box, giving you a searchable, linkable personal wiki instantly.

---

**Good luck with your Computer Networks interview! 🚀**