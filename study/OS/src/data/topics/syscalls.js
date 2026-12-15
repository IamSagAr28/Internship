export default {
  id: "syscalls",
  title: "System Calls & Dual-Mode Execution",
  difficulty: "Medium",
  timeToRead: "15 mins",
  companies: ["Google", "Microsoft", "Amazon", "Samsung", "Qualcomm"],
  summary5Min: "System Calls are the programmatic interface that allows user-space programs to request services from the kernel. Execution switches from User Mode (Ring 3, unprivileged) to Kernel Mode (Ring 0, privileged) via a Trap instruction. System calls differ from Library Functions (e.g., printf() is a library function that buffers output and eventually calls write(), which is a system call).",
  summary15Min: "To protect hardware, the CPU enforces Dual Mode Execution: User Mode (Ring 3, restricted instructions, isolated address space) and Kernel Mode (Ring 0, unrestricted hardware access). A program requests kernel services (like reading a file or sending network packets) using a System Call. This triggers a Trap instruction—a software interrupt that raises CPU privilege to Ring 0, saving registers and jumping to the Kernel's Interrupt Vector Table (IVT). Standard library functions (like C's malloc) manage resources in user space first, calling underlying system calls (like brk/sbrk or mmap) only when more resources are required from the OS.",
  summary30Min: "System Calls govern hardware interaction. Key concepts: 1. Dual Mode: Set via a single bit in the CPU Program Status Word (PSW). Ring 0 = Kernel, Ring 3 = User. 2. Privileged Instructions: Instructions executable only in Kernel mode (e.g., modifying page table bases, halting CPU). If executed in User mode, the CPU triggers a trap exception, killing the process. 3. System Call Mechanism: Process loads arguments in registers, loads the System Call ID, and executes a trap/sysenter instruction. The CPU shifts to Ring 0, indexes the Syscall Table, performs the operation, and executes an iret (interrupt return) instruction. 4. Library Functions vs System Calls: Library functions (printf, malloc, fread) provide convenient APIs and cache operations in user space to avoid expensive Mode Switches.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "A **System Call** (syscall) is the programmatic interface that allows a user-space application to request services from the operating system kernel. Since applications run in a restricted environment, they must ask the kernel to perform tasks like writing files, allocating memory, or sending network packets on their behalf."
    },
    need: {
      title: "2. Why We Need It",
      content: "If user programs had direct access to the hardware, a single bug in a program could overwrite the operating system code or allow a malicious script to read your keyboard inputs. System calls act as a **controlled gatekeeper**—applications can request operations, and the kernel validates permissions before executing them in a secure space."
    },
    working: {
      title: "3. Internal Working",
      content: "Modern CPUs support **Dual-Mode Execution**:\n\n* **User Mode (Ring 3)**: Execution is restricted. Privileged instructions (like halting the CPU or modifying page tables) are blocked. Address space is isolated.\n* **Kernel Mode (Ring 0)**: Unrestricted instruction execution and direct physical memory access.\n\nTo make a system call, the application loads the syscall number and arguments into CPU registers, then executes a **Trap Instruction** (like `sysenter` or `syscall` on x86). The CPU hardware intercepts this, switches execution privileges to Ring 0, saves process registers, and redirects execution to the kernel's **System Call Handler** index table."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `User Mode (Ring 3)                          Kernel Mode (Ring 0)
+------------------------+                  +------------------------+
| User App calls write() |                  |                        |
|   (standard API)       |                  |                        |
+------------------------+                  |                        |
            |                               |                        |
            v (Trap / syscall assembly)     |                        |
       [ CPU MODE SWITCH ] ================>|   Syscall Handler      |
                                            |   indexes table write()|
                                            |   and writes to file   |
                                            +------------------------+
                                                        |
            +<==========================================+
            | (iret / return instruction)
            v
+------------------------+
| User app resumes       |
| execution              |
+------------------------+`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Think of a **Bank Teller** window:\n\n* **The Vault** (Hardware) contains the cash.\n* **You** (User App) want to withdraw $100.\n* **The Teller** (System Call) is the interface.\n\nYou are not allowed to walk behind the counter and enter the vault directly (Kernel Space isolation). Instead, you write a slip (arguments) and pass it to the teller (Trap instruction). The teller verifies your ID (permissions), walks to the vault, retrieves the cash, and hands it to you. If you ask for $10,000,000 but only have $10, the teller rejects the request (returns error code)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Privileged Instructions\nThese are CPU instructions that can only be executed when the CPU is running in Kernel Mode. Examples:\n* `HLT` (Halting the CPU)\n* Modifying page directory registers (like CR3 in x86)\n* Disabling hardware interrupts\n* Accessing I/O ports directly\n\nIf a user-space application attempts to run any of these, the CPU hardware generates a **General Protection Fault Exception** (Trap), and the kernel kills the application immediately.\n\n### Library Functions vs System Calls\n* **Library Function**: A standard function provided by a programming language framework (e.g., C's `printf()`, `malloc()`). It runs in **User Space** (Ring 3) and is just a wrapper. \n* **System Call**: An entrypoint into the **Kernel Space** (Ring 0) (e.g., `write()`, `sbrk()`).\n\nFor example, when you call `printf('Hello')`, the library doesn't invoke a system call for every character. It buffers the text in user space. Only when the buffer is full or a newline is printed, it triggers the `write()` system call once. This saves the cost of expensive Mode Switches."
    },
    flow: {
      title: "7. Internal Flow",
      content: "Transition of malloc():\n\nUser calls malloc(100) in C\n  ↓\nLibrary checks if there is free space in the heap buffer cache in user RAM\n  - Yes: Allocates instantly (No System Call, fast)\n  - No: Runs sbrk() or mmap() System Call\n  ↓\nCPU executes Trap -> Kernel increases process heap memory limits\n  ↓\nKernel returns new address -> CPU resumes User mode -> malloc returns pointer"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Security**: Prevents buggy or malicious applications from accessing raw hardware.",
        "**Uniform Interface**: Standardizes operations across different motherboard or storage manufacturers."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Execution Cost**: System calls require a Mode Switch, which forces the CPU to save/restore registers, clear caches, and execute lookup routines, costing 50-100x more than a standard function call."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Utilizes the glibc library wrapper. When write() is executed, it loads the syscall number (e.g., 1 for write on x86_64) into the `rax` register and runs the `syscall` assembly instruction.\n* **Windows**: Wraps all kernel interaction in the Win32 API (kernel32.dll, ntdll.dll). Programmers rarely call Windows syscalls directly; instead, they call `CreateFile()` or `ReadFile()` wrappers."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'A Mode Switch is as slow as a Process Context Switch.'**\n\n**Reality**: A Mode Switch is fast compared to a Context Switch. During a Mode Switch, we transition from Ring 3 to Ring 0 *within the same process*. The Page Directory (CR3) and memory mappings remain intact. A Process Context Switch requires changing page tables, flushing the TLB cache, and swapping process structures, which is far more expensive."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'What happens if a process attempts to execute a privileged instruction in User Mode?'**\n\n**Trap**: 'The OS returns an error code to the function call.'\n**Correct SDE Answer**: 'The OS doesn't return an error because the OS isn't running—the application code is running directly on the CPU. Instead, the physical CPU hardware detects the privilege violation at the instruction level, refuses to execute it, and triggers a hardware exception (Trap) that jumps to the kernel's Exception Handler. The kernel then sends a signal (like `SIGSEGV` or `SIGILL` in Linux) to kill the offending process.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "System Call", "Library Function"],
      rows: [
        ["Execution Space", "Kernel Space (Ring 0)", "User Space (Ring 3)"],
        ["Mechanism", "Triggers a hardware Trap / Switch instruction", "Standard assembly Jump / Call instruction"],
        ["Overhead", "High (requires privilege verification and register backup)", "Low (direct stack push/pop, simple jump)"],
        ["Examples", "write(), fork(), read(), open(), brk()", "printf(), malloc(), strlen(), fopen()"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <unistd.h>

int main() {
    char msg[] = "Direct System Call Output\\n";
    
    // write is a direct wrapper around System Call 1 (on x86_64 Linux)
    // Arguments: File descriptor (1 = stdout), data buffer, character count
    // This immediately prompts the CPU to execute a Mode Switch (Ring 3 -> Ring 0)
    write(1, msg, sizeof(msg) - 1);

    // printf is a Library Function. It buffers characters internally in User space
    // and only invokes write() when a newline is parsed or buffer flushes
    printf("Buffered Library Output\\n");

    return 0;
}`,
      annotations: [
        "Line 8: write() bypasses stdio buffering, triggering the system call directly.",
        "Line 12: printf() is a high-level API; it formats variables and buffers text before delegating to write()."
      ]
    },
    questions: [
      {
        q: "What is a Trap in Operating Systems?",
        a: "A Trap (also called a software interrupt or exception) is an instruction or error triggered by the program that redirects the CPU to run a kernel-defined routine at a higher privilege level (Ring 0)."
      },
      {
        q: "What is the difference between User Space and Kernel Space?",
        a: "User Space is the restricted virtual memory zone where applications run, protecting the core OS. Kernel Space is the privileged memory area where the OS kernel resides, with full access to physical RAM and hardware components."
      },
      {
        q: "Why is a system call expensive to execute?",
        a: "A system call requires the CPU to execute a Mode Switch, which involves saving the process's current register states to the kernel stack, validating privilege parameters, executing the kernel routine, restoring the registers, and returning to Ring 3."
      }
    ],
    hrAnswers: {
      short: "A system call is an API for user programs to request kernel operations, shifting the CPU from User Mode (Ring 3) to Kernel Mode (Ring 0) via a trap.",
      medium: "System calls bridge user processes and the hardware. Because the CPU operates in Dual-Mode to protect RAM and devices, applications run in User Mode (Ring 3) and cannot execute privileged instructions. To perform I/O, they execute a Trap to transition the CPU to Kernel Mode (Ring 0) where the kernel fulfills the request safely.",
      detailed: "System calls provide controlled hardware access. Modern architectures enforce isolation by splitting execution into User Mode and Kernel Mode, tracked by privilege bits in the Program Status Word. When an app requests a syscall, it loads the syscall ID into registers and runs a trap instruction. The hardware halts user execution, jumps the CPU to Ring 0, and loads the kernel syscall handler address. The handler executes the requested work, checks permissions, writes outputs, and runs an return instruction to drop privilege back to Ring 3. This Mode Switch protects system resources from application-level corruption."
    },
    cheatSheet: [
      { term: "Trap", meaning: "A software-generated interrupt that redirects CPU control to Ring 0." },
      { term: "Privileged Instruction", meaning: "CPU instructions executable only in Ring 0 (e.g. CLI, HLT)." },
      { term: "Mode Switch", meaning: "Transitioning CPU execution between Ring 3 (User) and Ring 0 (Kernel)." },
      { term: "Syscall Table", meaning: "A vector array in kernel space containing handler pointers for each syscall ID." }
    ],
    goldAnswer: {
      q: "Explain what happens under the hood during a System Call execution.",
      a: "1. **Wrapper Invocation**: The user app calls a library wrapper (e.g., `write()`).\n2. **Registers setup**: The library loads syscall parameters (file descriptor, buffer address, size) into specific CPU registers (like `rdi`, `rsi`, `rdx` in x86_64) and loads the system call number (1 for write) into `rax`.\n3. **Trap Instruction**: The assembly instruction `syscall` is executed. The hardware switches the CPU mode bit from User (Ring 3) to Kernel (Ring 0), saves the Program Counter and processor state, and loads the kernel System Call Handler address.\n4. **Handler Routing**: The handler backs up registers onto the kernel stack, validates the syscall number, and routes execution to the kernel function `sys_write()` using the Syscall Table vector.\n5. **Execution**: The kernel executes the operation (writing blocks to cache/disk).\n6. **Return**: The kernel restores saved user registers, loads the return value into `rax`, and executes `sysret` (or `iret`), which drops CPU privileges back to Ring 3 and resumes the user application."
    },
    followUps: {
      flow: [
        { q: "What is a System Call?", next: "What is a Trap?" },
        { q: "What is a Trap?", next: "What is the difference between a Mode Switch and a Context Switch?" },
        { q: "What is the difference between a Mode Switch and a Context Switch?", next: "Why are libraries like stdio used to buffer system calls?" }
      ]
    }
  },
  flashcards: [
    { q: "Which CPU Ring is reserved for the Operating System Kernel?", a: "Ring 0 (Kernel Mode)." },
    { q: "Which CPU Ring is allocated for User applications?", a: "Ring 3 (User Mode)." },
    { q: "Is malloc() a system call or a library function?", a: "malloc() is a library function; it allocates in user heap and only calls brk/sbrk system calls when empty." },
    { q: "What is a privileged instruction?", a: "An instruction that can only be executed when the CPU is in Kernel Mode (Ring 0)." },
    { q: "What assembly instruction triggers a system call in modern x86_64 CPUs?", a: "The 'syscall' assembly instruction." }
  ],
  mcqs: [
    {
      q: "Which register is typically loaded with the System Call ID before executing a trap on Linux x86_64?",
      options: ["rax", "rbx", "rcx", "rdx"],
      answer: 0,
      explanation: "On x86_64 Linux architectures, the system call number/ID is placed in the 'rax' register before triggering the syscall trap."
    },
    {
      q: "If an application attempts to write directly to physical memory in User Mode, the hardware triggers:",
      options: ["A normal function return", "A General Protection Fault / Trap", "A Context Switch", "A page frame allocation"],
      answer: 1,
      explanation: "Privilege violations in User Mode are caught by the CPU hardware, which triggers an exception/trap (General Protection Fault), causing the kernel to terminate the app."
    },
    {
      q: "Which of the following transitions does NOT require a process context switch?",
      options: ["Preemptive scheduler swap", "A Library function calling write() system call", "CPU cores swapping active PCBs", "A thread block yielding execution"],
      answer: 1,
      explanation: "Calling a system call triggers a Mode Switch (Ring 3 to Ring 0) within the SAME process context, which is much faster than a full Process Context Switch."
    }
  ]
};
