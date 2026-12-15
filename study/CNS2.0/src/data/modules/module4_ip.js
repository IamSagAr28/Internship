export default {
  id: "module4",
  title: "Module 4 — IP Addressing & Subnetting",
  timeToRead: "18 mins",
  difficulty: "Hard",
  companies: ["Cisco", "Amazon", "Juniper Networks", "Microsoft", "Oracle"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**IP Addressing & Subnetting** is the core routing and partitioning logic of the internet. Every host connected to the internet needs a unique address to send and receive packets. Subnetting is used to divide a large network into smaller, manageable, and secure sub-networks. Interviewers ask this to test your logical reasoning, binary math, and grasp of network routing."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you can calculate network addresses, broadcast addresses, and subnet masks from a CIDR notation, if you know the difference between private/public IPs, and if you understand IPv4 vs IPv6."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine a **Massive Office Building**:\n\n* **Building Address**: The main ZIP code (Network ID - e.g., Google HQ).\n* **Individual Cubicle**: The desk where an SDE sits (Host ID).\n* **Subnetting**: Grouping desks by department (e.g., Marketing sits on floor 1, Engineering sits on floor 2). This ensures that engineering chatter doesn't distract marketing, and you don't need to query the whole building to find one developer.\n* **Subnet Mask**: The **Security Badge** scanner configuration that defines which floor a badge can access."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "An **IP Address** is a logical 32-bit (IPv4) or 128-bit (IPv6) numerical label assigned to each device participating in a network. **Subnetting** is the process of splitting a single physical IP network into multiple smaller logical sub-networks (subnets) by borrowing host bits to use as network bits."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "An IP address is split into two parts: **Network ID** and **Host ID**.\n\n* **IP Address ANDed with Subnet Mask = Network Address**.\n* If you have `192.168.1.10` with mask `255.255.255.0` (/24):\n  - Network ID: `192.168.1.0` (First 24 bits)\n  - Host ID: `10` (Remaining 8 bits)\n  - First usable IP: `192.168.1.1` (Network address + 1)\n  - Last usable IP: `192.168.1.254` (Broadcast address - 1)\n  - Broadcast Address: `192.168.1.255` (Host bits all set to 1)."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `IP Address:    192.168.1.75   --> 11000000.10101000.00000001.01001011
Subnet Mask:   /26 (255.255.255.192) -> 11111111.11111111.11111111.11000000
                                          [--- Network ID Bits ---][Host ID]
Logical AND:   192.168.1.64   --> 11000000.10101000.00000001.01000000 (Network IP)
Broadcast IP:  192.168.1.127  --> 11000000.10101000.00000001.01111111 (Broadcast IP)`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "subnet-calc",
      content: "Interactive Subnet Calculator simulator. Watch how borrowing bits from the Host portion reduces the maximum number of hosts but increases the number of available sub-networks."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Corporate VPCs (AWS)**: When you create a Virtual Private Cloud in AWS for an application, you assign it a CIDR range like `10.0.0.0/16` (65,536 IPs). To isolate database servers from web traffic, you create subnets: `10.0.1.0/24` for public-facing web servers, and `10.0.2.0/24` as a private subnet for DB servers, blocking public traffic to the database subnet."
    },
    interviewQuestions: [
      {
        q: "What are private IP addresses and why do they exist?",
        a: "Private IP addresses (defined in RFC 1918) are non-routable over the public internet (e.g. `192.168.x.x`, `10.x.x.x`, `172.16.x.x` to `172.31.x.x`). They allow organizations to reuse IP addresses inside local networks, saving public IPv4 addresses and leveraging NAT (Network Address Translation) to communicate externally."
      },
      {
        q: "Given IP 192.168.10.35/27, find the Network Address, Broadcast Address, and number of usable hosts.",
        a: "1. `/27` means the mask is 27 ones: `255.255.255.224`.\n2. The interest octet is the 4th octet: 35. Subnet block size = 256 - 224 = 32.\n3. Subnet ranges: 0, 32, 64. 35 falls in the range `192.168.10.32` to `192.168.10.63`.\n4. **Network Address**: `192.168.10.32`\n5. **Broadcast Address**: `192.168.10.63`\n6. Usable IPs: `192.168.10.33` to `192.168.10.62` (**30 Usable Hosts** - formula $2^{32-27} - 2 = 2^5 - 2 = 30$)."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**Subnetting formulas**:\n* **Number of Subnets** = $2^s$ (where $s$ is the number of borrowed bits).\n* **Usable Hosts per Subnet** = $2^h - 2$ (where $h$ is the number of host bits remaining. Subtract 2 for the Network Address and Broadcast Address)."
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **IPv4 vs IPv6**: IPv4 is 32-bit (4 billion addresses, dot-decimal). IPv6 is 128-bit (infinite addresses, hexadecimal).\n* **Static vs Dynamic**: Static IP is manually assigned and permanent. Dynamic IP is leased temporarily by a DHCP server.\n* **CIDR**: Classless Inter-Domain Routing (flexible slash notation replacing outdated classes A, B, C)."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "IP addressing provides logical endpoints for routing data over the internet, utilizing either 32-bit IPv4 or 128-bit IPv6 headers. To partition networks efficiently, we perform subnetting by borrowing bits from the host portion of an IP address to expand the network ID. An IP address is logically ANDed with its Subnet Mask (commonly written in CIDR format) to find its Network Address. The first address is reserved for network identification, and the final address with all host bits set to 1 is reserved as the broadcast address, leaving $2^h - 2$ usable addresses for host devices."
    }
  }
};
