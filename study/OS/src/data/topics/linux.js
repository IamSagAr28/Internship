export default {
  id: "linux",
  title: "Linux Internals & Architecture",
  difficulty: "Hard",
  timeToRead: "25 mins",
  companies: ["Google", "Amazon", "Samsung", "Qualcomm", "Cisco"],
  summary5Min: "Linux is a Monolithic Kernel OS. The boot process follows: BIOS/UEFI -> Bootloader (GRUB) -> Kernel -> systemd (PID 1). It uses virtual file systems like /proc (process and kernel metrics), /sys (hardware state), and /dev (device files). Processes communicate via Signals. Loadable Kernel Modules (LKMs) allow dynamic kernel extensions without rebooting.",
  summary15Min: "Linux internals focus on monolithic performance and modularity. Boot sequence: 1. BIOS/UEFI initializes hardware. 2. GRUB loads the kernel and initramfs into RAM. 3. Kernel starts scheduler, runs init process (PID 1 - systemd). Processes are managed in a tree originating from PID 1. Virtual Filesystems (/proc, /sys, /dev) are interface windows into kernel memory (no physical files exist). Kernel capability is expanded at runtime using Loadable Kernel Modules (LKMs), which compile to `.ko` binary modules. Signals (like SIGINT, SIGKILL) handle asynchronous events between processes.",
  summary30Min: "Linux Internals explore kernel layout. Key concepts: 1. Boot flow: BIOS/UEFI POST -> MBR/EFI Boot Partition read -> GRUB loads vmlinuz -> initramfs mounts -> kernel spawns systemd (PID 1) -> starts system daemons. 2. PID 1: Parent of all processes; reaps orphan processes. 3. Signals: Asynchronous notifications (SIGINT = Ctrl+C; SIGKILL = forced exit, cannot be caught/ignored; SIGSEGV = memory segmentation violation). 4. Virtual Filesystems: /proc is process info (e.g. /proc/cpuinfo, /proc/[pid]/cmdline); /sys exposes hardware nodes; /dev exposes devices as file paths (e.g. /dev/sda). 5. Loadable Kernel Modules (LKMs): run in Ring 0, allow dynamic driver loading without kernel re-compilation. 6. IPC in Linux: Pipes, UNIX domain sockets, message queues, and shared memory (shm).",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "Linux is a Unix-like, open-source operating system built around a **Monolithic Kernel**. This means all core OS services (filesystem, drivers, virtual memory, scheduler) execute within the same privileged address space in Ring 0, maximizing performance through direct function calls."
    },
    need: {
      title: "2. Why We Need It",
      content: "We need an understanding of Linux Internals to build high-performance server applications. When designing databases, web servers, or cloud architectures, knowing how Linux allocates processes, triggers signals, and structures block caches is essential to optimizing throughput and avoiding system lockups."
    },
    working: {
      title: "3. Internal Working",
      content: "Linux manages resource abstraction via several specialized subsystems:\n\n* **Process Management**: Represents threads/processes as generic `task_struct` nodes, scheduling them with the Completely Fair Scheduler (CFS).\n* **Virtual File System (VFS)**: Standardizes file access so user programs interact with disk, pipes, or network sockets using the exact same standard interface.\n* **Virtual Directories**: Directories like `/proc` and `/sys` aren't stored on disk. They are virtual filesystems generated on the fly by the kernel. Reading a file in `/proc` executes a kernel function that reads system RAM state directly."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `Linux Boot Process Flow:

[ Power On ]
    ↓
[ BIOS / UEFI ] (Power-On Self-Test & Hardware Init)
    ↓
[ Bootloader (GRUB) ] (Loads vmlinuz Kernel & initramfs to RAM)
    ↓
[ Linux Kernel Init ] (Mounts Root FS, Configures Scheduler & Memory)
    ↓
[ systemd (PID 1) ] (Spawns system daemons, user shells, GUI desktop)`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Think of the Linux Directory `/proc` as a **Real-Time Medical Monitor** attached to a patient:\n\nIf you want to check the patient's heart rate (CPU usage) or blood pressure (Memory allocation), you don't read a printed chart (a physical disk file). You look at the digital monitor screen. The screen dynamically polls the patient's biological sensors in real-time. \n\nSimilarly, `/proc/meminfo` doesn't exist on disk; reading it prompts the kernel to look at its RAM registers and display the values instantly on your screen."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Linux Boot Sequence\n1. **BIOS / UEFI**: Firmware checks motherboard components, loads MBR (Master Boot Record) or EFI partition, and executes the bootloader.\n2. **GRUB (Grand Unified Bootloader)**: Presents OS choices, loads the compressed kernel file (`vmlinuz`) and temporary filesystem (`initramfs`) into memory.\n3. **Kernel Initialization**: Sets up virtual memory, registers interrupts, and mounts the real root filesystem.\n4. **systemd (PID 1)**: The parent of all processes. It starts system services (Daemons, GUI managers) in parallel.\n\n### Specialized Virtual Directories\n* `/proc`: Hosts files mapping active processes (e.g. `/proc/1230` contains memory mappings for PID 1230) and system properties.\n* `/sys`: Exposes configuration nodes for device drivers, power states, and hardware buses.\n* `/dev`: Maps hardware devices to files (e.g., `/dev/sda` is the raw hard drive. Writing bytes directly to it writes raw sectors on disk).\n\n### Signals\nSignals are software interrupts sent to a running process to notify it of asynchronous events. Examples:\n* `SIGINT` (Ctrl+C): Requests process to interrupt execution (can be caught/ignored).\n* `SIGTERM`: Requests polite process termination (default kill signal).\n* `SIGKILL` (kill -9): Forces immediate process shutdown. It cannot be caught, blocked, or ignored because the kernel handles it directly."
    },
    flow: {
      title: "7. Internal Flow",
      content: "How Linux handles ctrl+c (SIGINT):\n\nUser hits Ctrl+C in terminal window\n  ↓\nKeyboard controller sends hardware interrupt to CPU core\n  ↓\nTTY driver catches interrupt, generates SIGINT signal structure\n  ↓\nKernel inspects target process task_struct signal queue\n  ↓\nOn next process dispatch, CPU jumps to process's custom Signal Handler\n  (or default action: terminates process immediately)"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Dynamic Modularity**: Loadable Kernel Modules (LKMs) allow loading new drivers without rebooting.",
        "**Unified Design**: The 'Everything is a file' concept simplifies application routing and piping."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Kernel Crash Risk**: In a monolithic architecture, a bug inside a driver (Ring 0 LKM) can trigger a Kernel Panic, freezing the entire server."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Dominates cloud servers, Android devices, IoT systems, and supercomputers due to its open-source monolithic kernel, execution efficiency, and customizable architecture."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'If systemd (PID 1) crashes, the OS can just start another instance of init.'**\n\n**Reality**: PID 1 is the roots of the user-space process tree. If systemd crashes or terminates, the Linux kernel triggers a Kernel Panic immediately, halting the CPU, because there is no parent task left to reap dead processes."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'Can you catch or write a custom handler for SIGKILL? Why or why not?'**\n\n**Trap**: 'Yes, you write a standard signal handler for SIGKILL.'\n**Correct SDE Answer**: 'No. SIGKILL (Signal 9) and SIGSTOP cannot be caught, blocked, or ignored. When SIGKILL is sent, the CPU doesn't transition to the user process's handler. Instead, the Linux kernel intercept it in Ring 0, instantly changes the task state to terminated, and reclaims all its memory and descriptors. This guarantees the OS can kill unresponsive or runaway processes.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "BIOS", "UEFI"],
      rows: [
        ["Mode Type", "Older standard, 16-bit execution mode", "Modern standard, 32-bit or 64-bit execution mode"],
        ["Drive Support", "Limited to MBR partitioning, max 2.2TB drives", "Supports GPT partitioning, drives up to 9.4 ZB"],
        ["Boot Speed", "Slow (checks hardware sequentially)", "Fast (initializes hardware in parallel)"],
        ["Security Features", "None (vulnerable to boot-sector malware)", "Supports Secure Boot (validates digital signatures of drivers)"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <signal.h>
#include <unistd.h>
#include <stdlib.h>

// Custom Signal Handler Function
void handle_sigint(int sig) {
    printf("\\nCaught SIGINT (Ctrl+C). Cleaning up resources...\\n");
    // Executing custom cleanup actions before exiting
    exit(0);
}

int main() {
    // Register the custom signal handler for SIGINT
    if (signal(SIGINT, handle_sigint) == SIG_ERR) {
        perror("Signal registration failed");
        return 1;
    }

    printf("Process PID: %d. Press Ctrl+C to test handle...\\n", getpid());
    
    // Infinite loop simulating active work
    while(1) {
        printf("Working...\\n");
        sleep(2);
    }
    return 0;
}`,
      annotations: [
        "Line 7: handle_sigint executes custom logic instead of default process termination.",
        "Line 14: signal() registers the handler with the kernel task struct.",
        "Line 22: sleep() yields the CPU, leaving the task in WAITING state until timer interrupt or signal arrives."
      ]
    },
    questions: [
      {
        q: "What is the purpose of Loadable Kernel Modules (LKMs)?",
        a: "LKMs allow the Linux kernel to dynamically load device drivers or filesystem extensions into Ring 0 at runtime, without having to compile a new kernel or reboot the machine."
      },
      {
        q: "What is PID 1 in Linux?",
        a: "PID 1 is the first user-space process spawned by the kernel during boot (init or systemd). It serves as the root of the process tree and is responsible for managing system services and reaping orphaned processes."
      },
      {
        q: "What are the virtual filesystems `/proc` and `/sys` used for?",
        a: "They are interfaces to the kernel. `/proc` displays process information and kernel parameters, while `/sys` displays hardware status, driver parameters, and device properties."
      }
    ],
    hrAnswers: {
      short: "Linux is a monolithic Unix-like kernel using a process tree originating from systemd (PID 1), virtual filesystems like /proc, and modular driver extensions called LKMs.",
      medium: "Linux internals revolve around a monolithic kernel. Booting transitions from BIOS/UEFI to GRUB, loading the kernel and starting systemd (PID 1). Processes are scheduled via CFS and communicate asynchronously using Signals. System monitoring is achieved using virtual filesystems like /proc, while hardware interfaces map to files in /dev.",
      detailed: "Linux is built on a monolithic kernel architecture executing in Ring 0. At boot, UEFI firmware runs POST, prompting the GRUB bootloader to copy the kernel binary (vmlinuz) into RAM. The kernel sets up page tables, configures interrupt vectors, and spawns systemd as PID 1. Linux maps resources as files (using the Virtual File System abstraction). Directories like `/proc` and `/sys` represent memory structures. Asynchronous event routing uses Signals (e.g. SIGKILL, SIGINT). Kernel expandability is achieved via Loadable Kernel Modules (LKMs) which run in Ring 0, executing dynamic driver routines without system reboot."
    },
    cheatSheet: [
      { term: "Monolithic", meaning: "Kernel design where all drivers and services run in Ring 0." },
      { term: "systemd", meaning: "The default init program (PID 1) managing boot units and process reaping." },
      { term: "LKM", meaning: "Loadable Kernel Module; dynamic binary driver loaded into kernel space at runtime." },
      { term: "SIGKILL", meaning: "Signal 9; uncatchable kernel-level process termination interrupt." }
    ],
    goldAnswer: {
      q: "Explain what happens when a process becomes orphaned in Linux, and how PID 1 handles it.",
      a: "When a parent process terminates while its child is still running, the child becomes an **Orphan**. In a standard system, a child process must report its exit status to its parent using `wait()`. If the parent is dead, the child has no one to reap it when it exits, which would turn it into a permanent zombie. To prevent this, the Linux kernel automatically changes the parent PID of the orphaned child to PID 1 (init/systemd). systemd continuously executes a loop calling `wait()` or monitoring `SIGCHLD` signals. When the orphaned process eventually finishes, systemd reaps its exit status immediately, cleaning its task struct from the kernel's process table."
    },
    followUps: {
      flow: [
        { q: "What is PID 1?", next: "What happens if PID 1 crashes?" },
        { q: "What happens if PID 1 crashes?", next: "How do orphans get reparented?" },
        { q: "How do orphans get reparented?", next: "What is a zombie process in this context?" }
      ]
    }
  },
  flashcards: [
    { q: "What is the name of the compressed Linux kernel binary image loaded at boot?", a: "vmlinuz." },
    { q: "What is the process ID (PID) of the init/systemd process?", a: "PID 1." },
    { q: "Can you block or ignore SIGKILL?", a: "No, SIGKILL cannot be caught or ignored." },
    { q: "Where does Linux map raw physical storage drives in the filesystem?", a: "Under the `/dev` directory (e.g., `/dev/sda`)." },
    { q: "What suffix is used for compiled Loadable Kernel Modules in Linux?", a: "`.ko` (Kernel Object)." }
  ],
  mcqs: [
    {
      q: "Which virtual directory in Linux holds hardware configurations and driver properties?",
      options: ["/proc", "/dev", "/sys", "/etc"],
      answer: 2,
      explanation: "/sys is a virtual filesystem that exposes information about devices, drivers, and device buses to user space."
    },
    {
      q: "What is the name of the standard scheduler algorithm implemented in modern Linux?",
      options: ["Completely Fair Scheduler (CFS)", "Multilevel Queue Scheduling", "Round Robin with Aging", "Shortest Job First"],
      answer: 0,
      explanation: "Linux uses the Completely Fair Scheduler (CFS) as its default scheduler, aiming to balance execution times among active tasks."
    },
    {
      q: "Which boot step runs immediately after UEFI hardware initialization and loads the kernel binary into memory?",
      options: ["systemd", "GRUB Bootloader", "Kernel initramfs setup", "User shell execution"],
      answer: 1,
      explanation: "The Bootloader (GRUB) executes after the BIOS/UEFI POST, allowing the user to select the operating system and copy the kernel file into memory."
    }
  ]
};
