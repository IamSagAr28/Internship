export default {
  id: "module8",
  title: "Module 8 — TLS Handshake",
  timeToRead: "15 mins",
  difficulty: "Hard",
  companies: ["Google", "Cloudflare", "Microsoft", "Stripe", "PayPal"],
  sections: {
    intro: {
      title: "1. Introduction",
      content: "The **TLS (Transport Layer Security) Handshake** is the cryptographic protocol that secures HTTPS communication. It sits between the Transport Layer (TCP) and the Application Layer (HTTP). It enables the browser and the server to authenticate each other and securely generate secret symmetric keys. Interviewers ask this to test your security fundamentals."
    },
    wants: {
      title: "2. What the Interviewer Wants",
      content: "The interviewer wants to see if you understand asymmetric encryption (used for authentication and key exchange) vs symmetric encryption (used for fast bulk data transmission), how digital certificates work, and the steps of the TLS handshake."
    },
    analogy: {
      title: "3. First Understand the Problem",
      content: "Imagine establishing a **Secure Meeting room**:\n\n1. **Client Hello**: You tell the server: \"Hi, I want a secure meeting. I support English and Spanish, and these locking systems.\"\n2. **Server Hello**: Server says: \"Hi, let's use English and lock type X. Here is my ID badge signed by the Government (Certificate).\"\n3. **Validation**: You verify the server's badge using the government database. You are sure it is the real server.\n4. **Asymmetric Key Exchange**: You take a metallic lockbox, put a secret code inside, lock it with the server's public key (anyone can close it, only the server has the key to open it), and throw it to the server.\n5. **Symmetric Secret**: The server opens the box using its private key, gets the secret code. Now both of you write all future letters encoded with this secret code (Symmetric Session Key)."
    },
    formalDefinition: {
      title: "4. Formal Interview Definition",
      content: "**TLS** is a cryptographic protocol designed to provide secure communication over a computer network. The **TLS Handshake** establishes connection parameters, authenticates the server's digital certificate, and negotiates a shared symmetric secret key."
    },
    internalWorking: {
      title: "5. Internal Working",
      content: "In TLS 1.3 (the modern standard, which completes in **1 Round Trip Time (1 RTT)**):\n\n1. **Client Hello & Key Share**: Client sends supported cipher suites and guesses a key-exchange parameter, sending its public key share.\n2. **Server Hello, Certificate & Key Share**: Server chooses the cipher suite, responds with its public key share, authenticates by sending its Digital Certificate (signed by a CA), and sends a cryptographic signature of the handshake parameters.\n3. **Session Key Generation**: Both sides compute the shared secret locally using Diffie-Hellman mathematics. No key was sent over the wire.\n4. **Finished**: Both sides send encrypted 'Finished' verification messages."
    },
    flowDiagram: {
      title: "6. Flow Diagram",
      content: `Client                                                 Server
  |                                                      |
  |--- [Client Hello + Key Share] ---------------------->| (TCP Handshake done)
  |                                                      |
  |<-- [Server Hello + Cert + Key Share + Finished] -----| (1 RTT)
  |                                                      |
  |--- [Finished (Encrypted)] -------------------------->|
  |                                                      |
  |<== [Secure Application Data (HTTPS)] ===============>|`
    },
    visual: {
      title: "7. Visual Explanation",
      animationType: "tls-handshake",
      content: "Interactive TLS 1.3 Handshake visualization. See how asymmetric cryptography (Diffie-Hellman key exchange) generates identical symmetric session keys on both Client and Server without ever transmitting the secret key."
    },
    realWorldExample: {
      title: "8. Real World Example",
      content: "**Browser CA Store**: When you install Windows or macOS, the OS comes pre-configured with a list of trusted Root Certificates (e.g. DigiCert, Let's Encrypt). When you visit `https://bank.com`, the browser extracts the bank's certificate, traces the signature chain up to one of these pre-trusted roots, and alerts you with a warning if the signature is invalid or forged."
    },
    interviewQuestions: [
      {
        q: "What is the difference between Symmetric and Asymmetric Encryption in TLS?",
        a: "* **Asymmetric Encryption** (using Public/Private key pairs) is slow but secure. TLS uses it at the start for **authentication** (verifying the server's identity) and **key exchange**.\n* **Symmetric Encryption** (using one shared key) is 1000x faster. Once the handshake finishes, TLS uses symmetric encryption to encrypt the actual HTTP payload."
      },
      {
        q: "What are the differences between TLS 1.2 and TLS 1.3 handshakes?",
        a: "* **Latency**: TLS 1.2 requires **2 Round Trips (2 RTT)** to establish keys. TLS 1.3 requires only **1 Round Trip (1 RTT)** by sending key shares immediately in the Client Hello.\n* **Security**: TLS 1.3 removed older insecure algorithms (like MD5, SHA-1, RC4, RSA key exchange) and mandates Perfect Forward Secrecy (PFS)."
      }
    ],
    memoryTrick: {
      title: "10. Memory Trick",
      content: "**TLS Handshake Mnemonic**:\n* **C**lient Hello (Hey)\n* **S**erver Hello (Yo)\n* **C**ertificate (Prove it)\n* **K**ey Exchange (Solve math)\n* **S**ymmetric Keys (Go secure!)"
    },
    quickRevision: {
      title: "11. 30 Second Revision",
      content: "* **CA (Certificate Authority)**: Trusted third party that signs certificates (e.g., Let's Encrypt).\n* **Perfect Forward Secrecy**: A feature ensuring that if the server's private key is stolen in the future, past encrypted sessions cannot be decrypted."
    },
    interviewAnswer: {
      title: "12. 2 Minute Interview Answer",
      content: "The TLS handshake secures communication over TCP. It leverages asymmetric cryptography to safely authenticate endpoints and establish a shared symmetric session key. In TLS 1.3, this completes in 1 RTT: the client initiates with a Client Hello containing supported ciphers and key shares; the server responds with a Server Hello, its digital certificate validated against trusted root CAs, and its own key share. Using Diffie-Hellman key exchange, both sides calculate identical symmetric session keys locally. These keys are then used to encrypt all subsequent HTTP data, ensuring confidentiality, integrity, and authenticity."
    }
  }
};
