export default {
  id: "processes",
  title: "Processes & Process Management",
  difficulty: "Medium",
  timeToRead: "20 mins",
  companies: ["Google", "Microsoft", "Amazon", "Walmart", "Oracle"],
  summary5Min: "A process is a program in execution, represented in memory by its Process Control Block (PCB). The PCB tracks state (Ready, Running, Waiting, etc.), PC, registers, and memory boundaries. Context Switching is the CPU moving from one process to another, saving/loading PCB states (costly due to cache pollution). A Zombie is a terminated process whose parent has not read its exit status via wait(). An Orphan is a running process whose parent terminated, and is inherited by PID 1 (init/systemd).",
  summary15Min: "A program is static (code on disk), while a process is dynamic (in RAM with resources). The kernel represents each process using a Process Control Block (PCB). Transitions between process states (New -> Ready -> Running -> Waiting -> Terminated) are managed by schedulers. When swapping processes, a Context Switch occurs: CPU registers, program counters, and stack pointers are saved in the outgoing process's PCB and loaded from the incoming process's PCB. Interviewers focus on structural details (Stack, Heap, Data, Text segments), process creation via fork() (which creates a child process using copy-on-write virtual memory), and cleanup anomalies (zombies vs orphans).",
  summary30Min: "Process Management is core to operating systems. Key concepts: 1. Memory Anatomy: Stack (local variables, function calls), Heap (dynamically allocated memory), Data (global/static variables), Text (compiled machine code). 2. PCB: Contains Process ID (PID), program counter, CPU registers, CPU scheduling info, memory management info, accounting info, and I/O status. 3. Lifecycle: Ready queue -> CPU (Running). If I/O triggers, process moves to Blocked/Waiting. Preemption moves it back to Ready. 4. Creation: In Unix/Linux, `fork()` clones the calling process. It returns `0` to the child and child's `PID` to the parent. `exec()` replaces the process memory image with a new binary. 5. Process States: New, Ready, Running, Waiting, Terminated, suspended ready, suspended blocked. 6. Zombie & Orphan: A zombie is dead but holds a slot in the process table until `wait()` is called. An orphan continues running after its parent dies, and is re-parented to the init process (PID 1) which calls `wait()` to clean it up.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "A **Process** is a program in execution. While a program is just a passive file stored on your disk (like a `.exe` or a script file), a process is an active entity loaded into RAM that holds system resources like memory pages, file descriptors, and CPU execution time."
    },
    need: {
      title: "2. Why We Need It",
      content: "Without the concept of a process, we could only run one application at a time. The operating system uses processes to isolate applications. If your web browser crashes due to a null-pointer exception, process isolation prevents it from crashing your code editor or word processor."
    },
    working: {
      title: "3. Internal Working",
      content: "Every process is allocated its own virtual address space, divided into four segments:\n\n* **Text Segment**: Stores the compiled machine code instructions.\n* **Data Segment**: Stores initialized and uninitialized global/static variables.\n* **Heap**: Dynamic memory allocated at runtime (via `malloc` in C or `new` in JS/Java).\n* **Stack**: Stores local variables, function parameters, and return addresses.\n\nThe OS tracks each process using a kernel structure called the **Process Control Block (PCB)**, which acts as the process's passport."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `+-----------------------------------+
|         Virtual Memory            |
| +-------------------------------+ |
| | Stack (Grows Downward)        | |  <-- Local variables, functions
| |             v                 | |
| |             ^                 | |
| | Heap (Grows Upward)           | |  <-- malloc() / dynamic allocations
| +-------------------------------+ |
| | Data Segment (Global/Static)  | |  <-- int global_x = 10;
| +-------------------------------+ |
| | Text Segment (Compiled Code)  | |  <-- Instructions
| +-------------------------------+ |
+-----------------------------------+`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "A **Program** is like a **Recipe Book** sitting on your kitchen shelf—it is passive text. A **Process** is the active act of **Cooking that recipe**. \n\nYou (the CPU) are in the kitchen, reading instructions (text segment), using a mixing bowl (stack) for temporary ingredients, using cupboard space (heap) for large pots, and tracking which step you are on (program counter)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Process States\n* **New**: The process is being created.\n* **Ready**: Loaded in RAM, waiting to be allocated to a CPU core.\n* **Running**: Instructions are being executed by the CPU.\n* **Waiting / Blocked**: The process is waiting for some event (like disk read or user click) and cannot run even if CPU is free.\n* **Terminated**: The process has finished execution.\n\n### Zombie vs Orphan\n* **Zombie**: A process that has completed execution but still has an entry in the OS process table. The parent process hasn't called `wait()` yet to read its exit status. It consumes zero memory but takes up a PID slot.\n* **Orphan**: A process whose parent has terminated while it is still running. In Linux, these are immediately adopted by the `init` daemon (PID 1) which calls `wait()` when they terminate to prevent them from becoming permanent zombies."
    },
    flow: {
      title: "7. Internal Flow",
      content: "Process State Lifecycle:\n\nNew (Created) -> Admitted -> Ready (Waiting for CPU)\n  ↓ (Scheduler Dispatch)\nRunning (Active on CPU) -> Preempted/Interrupt -> Ready\n  ↓ (Requires I/O or sleep)\nBlocked / Waiting -> I/O Complete -> Ready\n  ↓ (Exit)\nTerminated (Zombie until parent calls wait())"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Process Isolation**: Ensures that a crash or exploit in one process cannot corrupt memory of other processes.",
        "**Concurrency**: Allows multiple operations to run concurrently, keeping CPU cores utilized."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**High Context Switch Overhead**: Swapping processes requires saving registers and flushing TLB caches.",
        "**IPC Overhead**: Processes cannot share memory by default, requiring complex mechanisms like Pipes, Sockets, or Shared Memory."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Represents processes internally using `struct task_struct` (defined in `<linux/sched.h>`). Linux doesn't heavily distinguish processes and threads at the kernel level; both are just tasks that share or don't share address spaces (using `clone()`).\n* **Windows**: Represents processes via `EPROCESS` block in kernel space, containing thread lists and token structures."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'Zombie processes leak RAM.'**\n\n**Reality**: Zombies do not leak memory or CPU cycles. Their memory segments (stack, heap, code) are completely freed. They only consume a tiny slot in the Kernel's Process Table to hold their exit code. However, if a server spawns thousands of zombies, it can run out of PIDs."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'What is the difference between a Context Switch and a Mode Switch?'**\n\n**Trap**: Confusing the two, saying they are the same.\n**Correct Answer**: 'A Mode Switch occurs when the CPU privilege level changes from User (Ring 3) to Kernel (Ring 0) (e.g., during a system call). The process running remains the SAME. A Context Switch occurs when the CPU changes from executing Process A to Process B. This requires saving registers, updating the PCB, and invalidating memory caches (TLB), which is much more expensive than a mode switch.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "Process", "Thread"],
      rows: [
        ["Memory Space", "Separate virtual address space", "Shares the address space of its parent process"],
        ["Creation Cost", "High (requires allocating page tables and system resources)", "Low (shares resources; only stack and registers are allocated)"],
        ["Context Switch Cost", "High (requires flushing TLB / MMU state)", "Low (registers are swapped, memory maps remain unchanged)"],
        ["Communication", "Inter-Process Communication (IPC) required", "Can share data directly via global variables"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>

int main() {
    pid_t pid;

    // fork() duplicates the current process
    pid = fork();

    if (pid < 0) {
        fprintf(stderr, "Fork Failed\\n");
        return 1;
    } 
    else if (pid == 0) {
        // Child Process
        printf("Child: Hello! My PID is %d, Parent is %d\\n", getpid(), getppid());
        // exec replaces the child binary with a disk command
        execlp("/bin/ls", "ls", NULL);
    } 
    else {
        // Parent Process
        printf("Parent: Spawning child. Waiting for exit...\\n");
        // Parent suspends until child exits, preventing zombie state
        wait(NULL); 
        printf("Parent: Child has terminated. Parent exiting.\\n");
    }
    return 0;
}`,
      annotations: [
        "Line 9: fork() returns 0 to the child process, and the child's PID to the parent.",
        "Line 17: execlp() loads the 'ls' executable, overwriting the child's text, data, heap, and stack segments.",
        "Line 22: wait() reaps the child process, removing it from the kernel's process table."
      ]
    },
    questions: [
      {
        q: "What does the PCB contain?",
        a: "The Process Control Block (PCB) contains: Process ID (PID), Program Counter (PC), CPU registers, CPU scheduling info (priority), Memory management info (page tables), Accounting info, and I/O status (open files)."
      },
      {
        q: "What is copy-on-write (COW)?",
        a: "When a process forks, instead of copying the entire physical memory, the OS shares the parent's memory pages with the child and marks them read-only. If either process attempts to modify a page, a trap is triggered, and the OS creates a physical copy of that page. This makes fork() highly efficient."
      },
      {
        q: "How can you prevent Zombie processes?",
        a: "A parent process must call `wait()` or `waitpid()` to collect the child's status. Alternatively, the parent can ignore the `SIGCHLD` signal, or double-fork to leave the child orphaned so that init adoption cleans it up."
      }
    ],
    hrAnswers: {
      short: "A process is a program in execution, isolated from other processes. It contains a stack, heap, code, data, and its own metadata stored in the Process Control Block.",
      medium: "A process is an active instance of a program loaded in RAM. It has its own address space, isolated by the hardware memory manager. The OS uses a Process Control Block (PCB) to track process details (like registers, scheduling, and open files). To share data, processes must use Inter-Process Communication (IPC) since they cannot access each other's memory.",
      detailed: "A process is the operating system's basic unit of work. It is created via the `fork()` system call, which creates a child process sharing page tables using Copy-On-Write (COW) optimization. A process memory layout comprises: the code (text), global/static variables (data), dynamic heap, and local variables (stack). The CPU moves between processes through Context Switching, which is coordinated by the dispatcher. The dispatcher saves current registers to the PCB, invalidates the Translation Lookaside Buffer (TLB) to switch address spaces, and loads the new process's state. When a process finishes, it enters a zombie state until its parent process reaps it using the `wait()` system call."
    },
    cheatSheet: [
      { term: "Process", meaning: "A program in execution, possessing isolated resources." },
      { term: "PCB", meaning: "Process Control Block; kernel metadata structure representing a process." },
      { term: "Context Switch", meaning: "Saving state of one process and restoring another process's state." },
      { term: "Zombie", meaning: "A terminated process waiting for parent to call wait()." },
      { term: "Orphan", meaning: "A running process whose parent has terminated; adopted by init (PID 1)." }
    ],
    goldAnswer: {
      q: "Walk me through what happens under the hood during fork().",
      a: "When a process executes `fork()`, the kernel creates a new task struct (PCB). The new task gets a unique PID. Instead of copying the parent's actual memory pages, the kernel copies the parent's page table entries to the child's page table and marks all writable pages as Read-Only and Copy-On-Write (COW). The child shares the parent's physical frames. The file descriptor table is copied, incrementing file reference counts. The CPU program counter is copied so the child starts executing at the exact instruction after `fork()`. When either process writes to a shared page, the MMU triggers a page fault, the kernel duplicates the page, updates the page table to point to the new writable frame, and resumes execution."
    },
    followUps: {
      flow: [
        { q: "What is a Process?", next: "What is the difference between a process and a thread?" },
        { q: "What is the difference between a process and a thread?", next: "Why does context switching between processes take longer?" },
        { q: "Why does context switching between processes take longer?", next: "What is the role of the TLB in process context switching?" }
      ]
    }
  },
  flashcards: [
    { q: "What is the default parent PID for orphaned processes?", a: "PID 1 (init / systemd)." },
    { q: "Which CPU registers must be saved during a context switch?", a: "Program Counter, General Purpose Registers, Stack Pointer, Frame Pointer." },
    { q: "Does fork() copy the file descriptors of the parent?", a: "Yes, file descriptor structures are copied, and duplicate references point to the same open file table entries." },
    { q: "What process state transition occurs when a running process finishes its I/O?", a: "Blocked/Waiting -> Ready." },
    { q: "What is the name of the system call that replaces a process's memory space?", a: "execve() (wrapped by execl, execp, etc.)." }
  ],
  mcqs: [
    {
      q: "Which segment of process memory is responsible for storing local variables?",
      options: ["Text", "Data", "Heap", "Stack"],
      answer: 3,
      explanation: "The Stack segment grows downwards and is used to store temporary data like local variables, function calls, and return targets."
    },
    {
      q: "What is the value returned by fork() inside the newly created child process?",
      options: ["0", "-1", "Child's PID", "Parent's PID"],
      answer: 0,
      explanation: "Inside the child process, fork() returns exactly 0. In the parent process, it returns the child's PID."
    },
    {
      q: "Which system call is used by a parent process to read the exit code of its child process?",
      options: ["exit()", "wait()", "fork()", "signal()"],
      answer: 1,
      explanation: "The wait() system call blocks the calling process until one of its child processes exits, retrieving its status and preventing a permanent zombie."
    }
  ]
};
