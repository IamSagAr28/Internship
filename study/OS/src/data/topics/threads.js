export default {
  id: "threads",
  title: "Threads & Concurrency",
  difficulty: "Medium",
  timeToRead: "18 mins",
  companies: ["Google", "Amazon", "Microsoft", "Goldman Sachs", "Walmart"],
  summary5Min: "A thread is the smallest unit of CPU execution, also called a Lightweight Process (LWP). Threads of the same process share the Code, Data, and Heap segments, but have their own Program Counter (PC), Registers, and Stack. The Thread Control Block (TCB) manages this state. User-level threads are scheduled by a user library (kernel is unaware), while Kernel-level threads are scheduled directly by the OS. Models include One-to-One (standard in Linux/Windows), Many-to-One, and Many-to-Many.",
  summary15Min: "A process provides execution isolation, whereas threads provide execution concurrency within a shared memory space. A thread includes a Thread ID, a program counter, a register set, and a stack. It shares code, data, and OS resources (such as open files and signals) with other threads in the process. Multithreading models: 1. Many-to-One: fast user-level switches, but if one thread blocks, the entire process blocks. 2. One-to-One: true parallelism on multi-core, but thread creation has overhead. 3. Many-to-Many: multiplexes user threads onto kernel threads. Interviews test Thread vs Process context switches and thread safety.",
  summary30Min: "Threads are 'lightweight processes'. Key topics: 1. Anatomy: Shared (Code, Global Data, Heap, File descriptors) vs Private (Program Counter, Stack, Register set). 2. Thread Control Block (TCB): Stores thread state, PC, register set, and pointers to parent process PCB. 3. User Threads vs Kernel Threads: User threads run via runtime libraries (like green threads), fast to create but lack kernel integration. Kernel threads are known to the OS scheduler. 4. Multithreading models: One-to-One mapped in Linux (via Native POSIX Thread Library - NPTL) and Windows. 5. Thread safety: Code is thread-safe if it executes correctly when called by multiple threads concurrently, avoiding race conditions on shared data. 6. Thread Pools: Queue of pre-spawned worker threads ready to handle tasks, reducing execution startup overhead.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "A **Thread** is a lightweight process (LWP) and the smallest unit of execution that the operating system scheduler can dispatch. While processes are isolated memory silos, threads are concurrent execution paths running inside the *same* process address space."
    },
    need: {
      title: "2. Why We Need It",
      content: "Imagine writing a web server. If it was single-threaded, it could only handle one request at a time. If you handled each request by spawning a new process, the machine would run out of RAM quickly. Threads share process memory, allowing thousands of requests to run concurrently with minimal resource overhead."
    },
    working: {
      title: "3. Internal Working",
      content: "All threads of a process share:\n* **Code segment** (executable instructions)\n* **Data segment** (global variables)\n* **Heap** (dynamically allocated memory)\n* **Open files** and system sockets\n\nHowever, each thread must have its own private:\n* **Program Counter (PC)**: Pointers to current code line.\n* **Registers**: CPU working values.\n* **Stack**: Local variables and call histories."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `+-------------------------------------------------------+
|                     PROCESS                           |
|  +--------------------+  +-------------------------+  |
|  |    Code Segment    |  |      Data Segment       |  |
|  +--------------------+  +-------------------------+  |
|  |                    Heap Segment                 |  |
|  +-------------------------------------------------+  |
|                                                       |
|   Thread A                Thread B                Thread C   |
|  +----------+            +----------+            +----------+ |
|  | Registers|            | Registers|            | Registers| |
|  |    PC    |            |    PC    |            |    PC    | |
|  |  Stack   |            |  Stack   |            |  Stack   | |
|  +----------+            +----------+            +----------+ |
+-------------------------------------------------------+`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Imagine a **Software Development Team** working in an office:\n\n* **The Process** is the Office Building. It has shared water, printer, and whiteboard resources.\n* **The Threads** are the Developers working in the office.\n\nAll developers share the office files (global data) and desk layout. However, each developer has their own notepad (stack) for quick thoughts and their own pen (registers) to write. If developers share one notepad and scribble at the same time, notes get garbled (Race Condition)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Thread Control Block (TCB)\nSimilar to the PCB, the TCB contains:\n1. **Thread ID (TID)**: Unique identifier.\n2. **Execution State**: Ready, Running, Blocked.\n3. **Program Counter & Registers**: Saved state of execution.\n4. **Stack Pointer**: Location of the private stack.\n\n### Multithreading Models\n* **Many-to-One**: Many user threads mapped to 1 kernel thread. Fast context switching in user-space, but blocking calls block the whole process.\n* **One-to-One**: Each user thread mapped to a kernel thread. Excellent multi-core performance. Used in modern Linux/Windows.\n* **Many-to-Many**: Multiplexes many user threads onto a smaller or equal number of kernel threads."
    },
    flow: {
      title: "7. Internal Flow",
      content: "Thread Scheduling Flow:\n\nProcess Created -> Kernel spawns Main Thread\n  ↓\nMain Thread executes `pthread_create()`\n  ↓\nKernel spawns Thread B (TCB added to sched queue)\n  ↓\nCPU schedules Thread B -> Runs on same Page Table map\n  ↓\nThread B finishes -> Triggers thread exit -> Parent reaps via `pthread_join()`"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Responsiveness**: An interactive UI can run in one thread while a heavy download runs in a background thread.",
        "**Resource Economy**: Creating threads is 10-100x faster than creating processes.",
        "**Efficient Communication**: Shared memory allows threads to read/write global state without calling IPC wrappers."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Lack of Protection**: Since threads share memory, a bug in one thread (like writing to a bad pointer) can corrupt variables of other threads or crash the whole process.",
        "**Concurrency Bugs**: Introduces complex race conditions, deadlocks, and thread starvation issues that are hard to debug."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Uses the `clone()` system call. If `clone()` is called with flags like `CLONE_VM`, `CLONE_FS`, and `CLONE_FILES`, it shares memory and file descriptors, creating a thread. This means Linux views threads internally as 'tasks' similar to processes.\n* **Windows**: Has native kernel-level thread entities, scheduling them independently through the Thread Dispatcher."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'Threads run faster because they utilize a different CPU instruction set.'**\n\n**Reality**: Thread code executes exactly the same CPU instructions as standard processes. The speedup comes from *reduced context switching overhead* (since page tables are not swapped) and concurrency gains on multi-core chips, not faster hardware execution."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'If Thread A modifies a global variable, can Thread B see it? What if Thread A modifies a local variable on its stack?'**\n\n**Trap**: Thinking that since they share memory, Thread B can access Thread A's stack directly in a safe manner.\n**Correct SDE Answer**: 'Thread B will see global changes instantly because the global data segment is shared. However, local variables reside on Thread A's private stack. While technically they share the same process memory space and a rogue pointer could read it, logically stacks are private and threads cannot access each other's local variables without risking memory violations.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "User-Level Threads", "Kernel-Level Threads"],
      rows: [
        ["Scheduled By", "User-space library (POSIX, Green threads)", "Operating System Kernel Scheduler"],
        ["Creation Cost", "Extremely Low (done in user space, no system calls)", "Medium (requires system call to initialize TCB)"],
        ["Blocking Impact", "If one thread blocks, the entire process blocks (in Many-to-One model)", "If one thread blocks, kernel schedules another thread of the process"],
        ["Multi-Core Support", "Cannot run on multiple CPU cores simultaneously", "Can run different threads on different CPU cores concurrently"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <pthread.h>
#include <unistd.h>

int counter = 0; // Shared Global Variable

void* worker(void* arg) {
    printf("Thread %ld: Started\\n", (long)arg);
    for (int i = 0; i < 100000; i++) {
        counter++; // CRITICAL SECTION: Risk of Race Condition!
    }
    printf("Thread %ld: Finished\\n", (long)arg);
    return NULL;
}

int main() {
    pthread_t t1, t2;
    
    // Spawn two concurrent threads
    pthread_create(&t1, NULL, worker, (void*)1);
    pthread_create(&t2, NULL, worker, (void*)2);
    
    // Wait for both threads to finish
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    
    // Output final value (Expect 200000, but race conditions might decrease this!)
    printf("Final Counter Value: %d\\n", counter);
    return 0;
}`,
      annotations: [
        "Line 5: 'counter' is allocated in the Data segment, accessible by all threads.",
        "Line 10: counter++ requires three steps: read counter, increment registers, write back. Concurrent threads cause interleaving here.",
        "Line 21: pthread_create creates the kernel-scheduled thread executing worker().",
        "Line 25: pthread_join suspends main thread execution until the target thread exits."
      ]
    },
    questions: [
      {
        q: "What is a Race Condition?",
        a: "A race condition is an undesirable situation that occurs when multiple threads or processes read and write a shared resource concurrently, and the final outcome depends on the exact order or timing of execution."
      },
      {
        q: "What is the difference between Concurrency and Parallelism?",
        a: "Concurrency means making progress on multiple tasks apparently at the same time by interleaving execution (like single-core multitasking). Parallelism means executing multiple tasks at the exact same physical instant on multi-core CPUs."
      },
      {
        q: "What is a Thread Pool?",
        a: "A thread pool is a design pattern where a fixed number of threads are pre-spawned and kept in a queue. When tasks arrive, the pool assigns them to idle threads. This avoids the cost of repeatedly spawning and terminating threads."
      }
    ],
    hrAnswers: {
      short: "A thread is an execution unit inside a process that shares code and heap memory with peer threads, but maintains its own program counter, register values, and call stack.",
      medium: "A thread is a lightweight execution stream. In contrast to processes, multiple threads of the same process share resources like heap memory and global state, making context switching and communication cheap. However, sharing memory means programmers must use synchronization primitives like mutexes to prevent race conditions.",
      detailed: "A thread is the kernel's unit of execution dispatch. Structurally, a thread contains a Thread Control Block (TCB) with its registers, program counter, and stack pointer. Unlike processes, threads run in a shared virtual page table map. When the OS performs a thread context switch, it swaps CPU registers and the stack pointer, but does not invalidate the TLB or switch page tables. This makes thread context switches significantly faster. Threads are divided into User-Level (managed by runtime libraries without kernel visibility) and Kernel-Level (directly scheduled by the kernel). Modern OSes use One-to-One mapping, allowing threads to execute concurrently across multi-core systems."
    },
    cheatSheet: [
      { term: "Lightweight Process", meaning: "Another name for a thread due to its low creation and scheduling overhead." },
      { term: "TCB", meaning: "Thread Control Block; holds execution state, PC, and registers for a single thread." },
      { term: "Pthread", meaning: "POSIX standard thread library API utilized in Unix/Linux systems." },
      { term: "Thread Safe", meaning: "Code that functions correctly when called by multiple concurrent threads." }
    ],
    goldAnswer: {
      q: "Explain why thread context switching is faster than process context switching.",
      a: "During a process context switch, the OS must switch the entire virtual memory address space. This requires updating the Page Table Base Register (like CR3 in x86 CPUs) which automatically invalidates/flashes the Translation Lookaside Buffer (TLB). This makes memory access extremely slow until the cache warm-up finishes. In contrast, threads of the same process share the same page table map. A thread context switch only requires swapping the CPU registers, program counter, and stack pointer. The TLB remains fully intact, keeping cache access fast."
    },
    followUps: {
      flow: [
        { q: "What is a Thread?", next: "How do threads share memory?" },
        { q: "How do threads share memory?", next: "What is a race condition in multi-threaded programs?" },
        { q: "What is a race condition in multi-threaded programs?", next: "What primitives are used to prevent race conditions?" }
      ]
    }
  },
  flashcards: [
    { q: "What segment of process memory is shared between threads?", a: "Data segment and Heap segment." },
    { q: "What segment of memory is private to each thread?", a: "Stack segment." },
    { q: "Do thread context switches require a TLB flush?", a: "No, because threads share the same page tables." },
    { q: "What happens if a user thread blocks in a Many-to-One model?", a: "The entire process blocks because the kernel only sees one kernel thread." },
    { q: "What function is used to wait for a thread's completion in C?", a: "pthread_join()." }
  ],
  mcqs: [
    {
      q: "Which of the following is shared among all threads of a single process?",
      options: ["Stack", "Registers", "Program Counter", "Heap"],
      answer: 3,
      explanation: "Heap memory and global variables are shared among all threads of a process, whereas each thread has its own stack and registers."
    },
    {
      q: "What is the Native POSIX Thread Library (NPTL) model in modern Linux?",
      options: ["Many-to-One", "One-to-One", "Many-to-Many", "One-to-Many"],
      answer: 1,
      explanation: "NPTL uses a One-to-One threading model, where each user-created thread maps directly to a kernel-scheduled task."
    },
    {
      q: "Which metadata structure contains the thread program counter?",
      options: ["PCB", "TCB", "FCB", "MFT"],
      answer: 1,
      explanation: "The TCB (Thread Control Block) stores the individual thread state, program counter, registers, and private stack descriptors."
    }
  ]
};
