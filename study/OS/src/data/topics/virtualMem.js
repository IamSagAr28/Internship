export default {
  id: "virtualMem",
  title: "Virtual Memory & Page Replacement",
  difficulty: "Hard",
  timeToRead: "24 mins",
  companies: ["Google", "Microsoft", "Amazon", "Adobe", "Atlassian"],
  summary5Min: "Virtual Memory separates logical user memory from physical memory, allowing execution of programs larger than physical RAM. It relies on Demand Paging (loading pages only when referenced). A Page Fault occurs when a referenced page is not in RAM (Major: requires disk I/O; Minor: mapped in memory cache). Page replacement algorithms choose which page to swap out: FIFO (suffers Belady's Anomaly), LRU (least recently used), and Optimal (lowest page faults, requires future knowledge). Thrashing is hyperactive swapping.",
  summary15Min: "Virtual Memory gives processes the illusion of having a vast, contiguous address space. Demand Paging manages this by loading pages on demand using a 'present/absent' bit in page table entries. If the bit is 0, the MMU triggers a Page Fault Trap, prompting the kernel to fetch the page from swap space on disk. If RAM is full, the OS runs page replacement: FIFO (first page loaded is evicted first; suffers from Belady's anomaly where adding frames *increases* page faults); LRU (evicts page unused for the longest time); Optimal (evicts page unused for the longest time in the *future*). Thrashing happens when active pages exceed physical RAM, causing the OS to spend all time swapping rather than running.",
  summary30Min: "Virtual Memory decouples physical and logical spaces. Key concepts: 1. Demand Paging: Set valid/invalid bit in page table. Reference to invalid page = Page Fault. 2. Page Fault Handling: Trap -> Save registers -> Read page from disk (swap space) -> Find free frame (or run replacement) -> Load frame -> Update page table -> Restart instruction. 3. Major vs Minor Page Fault: Major page fault requires reading from disk. Minor page fault occurs when the page is in memory (e.g., shared library or cache) but not mapped in the process's page table. 4. Algorithms: FIFO (First-In, First-Out), LRU (Least Recently Used), Optimal (evicts page that won't be used for longest time in future; baseline), Clock (approximation of LRU using a reference bit pointer). 5. Belady's Anomaly: For some page reference strings using FIFO, page faults increase as physical frame count increases. 6. Thrashing: A process spends more time paging than executing. Prevented via Working Set model.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "**Virtual Memory** is a memory management technique that separates a process's logical address space from physical RAM. It allows programs that require 16GB of RAM to run on a machine with only 8GB of RAM, mapping the excess memory to disk storage (Swap/Pagefile)."
    },
    need: {
      title: "2. Why We Need It",
      content: "Without Virtual Memory:\n1. If a program was larger than RAM, it couldn't run.\n2. Multiprogramming would be limited; you could only load a few applications before running out of memory.\n3. The OS would have to load entire programs, including code that is rarely run (like error handling blocks), wasting RAM."
    },
    working: {
      title: "3. Internal Working",
      content: "Virtual Memory uses **Demand Paging**. The page table entries contain a **Valid/Invalid Bit** (or Present Bit). \n\nWhen a program attempts to access an address:\n1. The MMU looks up the page table.\n2. If the bit is marked **Invalid** (not in RAM), the MMU triggers a hardware interrupt called a **Page Fault Trap**.\n3. The OS intercepts the trap, reads the page from disk swap space into an empty RAM frame, updates the page table to 'Valid', and restarts the CPU instruction that failed."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `Page Fault Handling Flow:

CPU References Address 
  ↓
Is page in Page Table marked Valid (present in RAM)?
  - YES: Access RAM directly (Normal Flow)
  - NO:  MMU triggers Page Fault Trap to OS Kernel
           ↓
     Kernel suspends process, checks: is address valid?
       - Invalid Address: Send Segmentation Fault (Exit)
       - Valid Address:
           ↓
         Is there a free physical RAM frame?
           - Yes: Load page from Swap Space (Disk)
           - No:  Run Page Replacement Algorithm (evict page)
           ↓
         Update Page Table (Mark page as Valid/Present)
         Restart the suspended instruction`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Think of Virtual Memory as a **Study Table vs a Bookshelf**:\n\n* **Your Study Table** is physical RAM (holds 3 books at a time).\n* **The Bookshelf** is the Hard Disk (holds 100 books).\n\nYou sit at the desk to write an essay. You need Book A, B, and C. You fetch them from the bookshelf and put them on the table. \n\nIf you suddenly need Book D (Page Fault), but the table is full, you must put one book (e.g., Book A) back on the shelf (Page Replacement) and fetch Book D. If you keep swapping books back and forth every 5 seconds, you do no writing (Thrashing)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Page Faults\n* **Major Page Fault**: The requested page is not in RAM and must be read from the disk drive. This is highly expensive because disk access is 100,000x slower than RAM access.\n* **Minor Page Fault**: The page is loaded in RAM (for example, shared by another process, or sitting in the OS page cache), but the process's page table doesn't map it yet. The OS maps it and continues without disk I/O.\n\n### Page Replacement Algorithms\n* **FIFO (First-In, First-Out)**: Evicts the oldest page. Simple but suffers from **Belady's Anomaly** (adding memory frames can increase page faults for certain reference patterns).\n* **LRU (Least Recently Used)**: Evicts the page that hasn't been accessed for the longest time. Based on the *Locality of Reference* principle. Requires hardware support (counters or stacks) to run efficiently.\n* **Optimal (OPT)**: Evicts the page that will not be used for the longest period in the future. Provably minimizes page faults, but cannot be implemented because the OS cannot predict future memory accesses. Used as a baseline to evaluate other algorithms.\n* **Clock (Second Chance)**: Approximation of LRU. Pages are arranged in a circular list with a reference bit. A pointer scans the pages. If reference bit is 1, it gets cleared to 0 and the pointer moves on (second chance). If bit is 0, that page is evicted.\n\n### Thrashing\nWhen a process spends more time swapping pages in and out of disk than executing instructions. Occurs when physical RAM frames fall below the *Working Set* (the set of pages actively used by the process in its current execution phase). The system freezes as disk queue utilization hits 100%."
    },
    flow: {
      title: "7. Internal Flow",
      content: "Instruction execution under Paging:\n\nCPU decodes instruction to load address -> MMU reads Page Table entry\n  ↓\nBit is Invalid -> MMU halts CPU state, triggers page fault interrupt\n  ↓\nKernel Disk Driver schedules DMA read to fetch page from partition\n  ↓\nKernel selects victim page -> writes to disk (if modified/dirty bit set)\n  ↓\nDMA transfers page to frame -> Kernel updates Page Table -> CPU resumes"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Run Huge Programs**: Allows execution of applications larger than physical memory.",
        "**Efficient RAM usage**: Only active pages are kept in RAM, allowing more processes to run concurrently."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Latency**: Page faults require disk access, which causes execution delay.",
        "**Disk Wear**: Constant swapping (thrashing) writes extensively to storage drives."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Uses Swap Space (either a swap partition or swap file) on disk to handle demand paging. Linux keeps an active list and inactive list of pages to simulate LRU page replacement.\n* **Windows**: Uses a system file called `pagefile.sys` to manage virtual memory."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'If my PC has 16GB of RAM, and my game uses 8GB, I should disable Virtual Memory to make it run faster.'**\n\n**Reality**: Disabling virtual memory (swap/pagefile) is dangerous. Even with free RAM, the OS allocates virtual space for memory-mapped files and anonymous allocations. Disabling it can cause sudden system out-of-memory crashes."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'What is Belady's Anomaly? Does it happen in LRU or Optimal algorithms?'**\n\n**Trap**: Saying yes, or confusing page sizes.\n**Correct SDE Answer**: 'Belady's Anomaly is the phenomenon where the page fault rate increases when the number of physical memory frames is increased. It occurs in FIFO page replacement. It does NOT happen in stack-based algorithms like LRU or Optimal because stack algorithms exhibit a subset property: the set of pages in a system with $N$ frames is always a subset of the pages in a system with $N+1$ frames.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "FIFO", "LRU", "Optimal"],
      rows: [
        ["Criterion", "First page in is evicted", "Least recently used page is evicted", "Page unused for longest time in future is evicted"],
        ["Implementation", "Easy (uses a queue)", "Hard (requires hardware stack/counter)", "Impossible (requires future prediction)"],
        ["Belady's Anomaly", "Yes", "No", "No"],
        ["Performance", "Poor (might evict active pages)", "Good (approximates optimal)", "Maximum possible performance (optimal baseline)"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <stdbool.h>

#define FRAMES 3

int main() {
    int pages[] = {7, 0, 1, 2, 0, 3, 0, 4, 2, 3};
    int n = sizeof(pages) / sizeof(pages[0]);
    
    int temp[FRAMES] = {-1, -1, -1};
    int page_faults = 0;
    
    printf("FIFO Page Replacement Simulation:\\n");
    for (int i = 0; i < n; i++) {
        bool hit = false;
        for (int j = 0; j < FRAMES; j++) {
            if (temp[j] == pages[i]) {
                hit = true;
                break;
            }
        }
        if (!hit) {
            // Evict oldest page using FIFO rotation (modulo index)
            temp[page_faults % FRAMES] = pages[i];
            page_faults++;
        }
        printf("Page %d -> Frames: [%d, %d, %d] %s\\n", 
               pages[i], temp[0], temp[1], temp[2], hit ? "HIT" : "MISS (FAULT)");
    }
    printf("Total Page Faults: %d\\n", page_faults);
    return 0;
}`,
      annotations: [
        "Line 19: FIFO eviction uses 'page_faults % FRAMES' to circularly overwrite frames.",
        "Line 22: prints frame buffer state after evaluating page index."
      ]
    },
    questions: [
      {
        q: "What is Demand Paging?",
        a: "Demand Paging is a virtual memory mechanism where pages of a program are loaded into physical RAM frames only when they are referenced (demanded) during execution, rather than loading the entire program at startup."
      },
      {
        q: "What is Thrashing?",
        a: "Thrashing occurs when a process does not have enough physical frames to support its active working set. As a result, it constantly page-faults and spends more time swapping pages between RAM and disk than executing instructions, leading to system freeze."
      },
      {
        q: "What is the Dirty Bit (Modify Bit) in a page table?",
        a: "The Dirty Bit is a single-bit flag in the page table entry that is set by hardware whenever the CPU writes to a page. If the dirty bit is 0 when the page is evicted, the OS skips writing it back to disk since it hasn't changed, saving I/O overhead."
      }
    ],
    hrAnswers: {
      short: "Virtual memory maps process address spaces to disk swap space, loading pages into RAM frames on demand to run programs larger than physical memory.",
      medium: "Virtual memory decouples logical and physical address spaces. Using Demand Paging, the OS loads pages into RAM frames only when accessed. If a page is absent, the MMU triggers a Page Fault Trap, prompting the OS to fetch the page from disk. If RAM is full, the OS runs page replacement (like LRU or Clock) to make space.",
      detailed: "Virtual memory separates logical memory from physical RAM. The system implements demand paging by flagging absent page entries in the Page Table. When the CPU references an unmapped address, the MMU triggers a Page Fault Exception. The kernel takes control, halts the process, locates the page on disk swap partition, and searches for a free frame. If RAM is full, the kernel executes page replacement. Using LRU, it evicts the least recently used frame, writing it back to disk if its dirty bit is set. It then reads the target page into the frame, marks the page entry valid, and restarts the CPU instruction. If the active working set exceeds RAM capacity, thrashing occurs, grinding the CPU to a halt."
    },
    cheatSheet: [
      { term: "Virtual Memory", meaning: "Memory scheme separating logical space from physical, paging to disk." },
      { term: "Page Fault", meaning: "Trap triggered when a process references a page not currently in RAM." },
      { term: "Belady's Anomaly", meaning: "Phenomenon where adding physical frames yields more page faults in FIFO." },
      { term: "Thrashing", meaning: "State of hyperactive page swapping resulting in CPU and disk throughput collapse." }
    ],
    goldAnswer: {
      q: "Compare LRU and the Clock Page Replacement Algorithm.",
      a: "LRU (Least Recently Used) is theoretically excellent but hard to implement directly because it requires updating a timestamp counter or moving a node in a stack on *every single memory access*, which is too slow for CPU hardware. The **Clock Algorithm** acts as a cheap approximation of LRU. It arranges frames in a circular queue with a hand pointer. Each frame has a single-bit 'Reference Bit' managed by CPU hardware. When a page is accessed, the hardware sets its reference bit to 1. When a page fault occurs and a victim is needed, the hand sweeps the queue. If the reference bit is 1, the hand clears it to 0 and advances. If the bit is 0, that page is chosen for eviction. This gives pages a 'second chance' and runs in $O(1)$ time on page faults with minimal hardware overhead."
    },
    followUps: {
      flow: [
        { q: "What is a Page Fault?", next: "What are the steps to resolve a page fault?" },
        { q: "What are the steps to resolve a page fault?", next: "What happens if RAM is full during a page fault?" },
        { q: "What happens if RAM is full during a page fault?", next: "What algorithm does a production OS use to evict pages?" }
      ]
    }
  },
  flashcards: [
    { q: "What bit indicates whether a page is in physical RAM?", a: "The Valid/Invalid Bit (or Present Bit)." },
    { q: "Which page replacement algorithm suffers from Belady's Anomaly?", a: "First-In, First-Out (FIFO)." },
    { q: "Does LRU exhibit Belady's Anomaly?", a: "No, LRU is a stack algorithm and does not exhibit Belady's Anomaly." },
    { q: "What is the Dirty Bit used for?", a: "To track if a page has been modified. If unmodified (dirty bit = 0), it doesn't need to be written back to disk on eviction." },
    { q: "What is the Working Set of a process?", a: "The collection of pages that a process actively references in a given time interval." }
  ],
  mcqs: [
    {
      q: "Under which condition does a minor page fault occur?",
      options: ["The page is in swap space on disk", "The page is already in RAM but not mapped in the page table", "The instruction pointer is corrupted", "The page size is incorrect"],
      answer: 1,
      explanation: "A minor page fault occurs when the page is in memory (e.g., page cache or shared frame) but the process's page table has not mapped it yet, requiring no disk read."
    },
    {
      q: "Which page replacement algorithm evicts the page that will not be accessed for the longest time in the future?",
      options: ["FIFO", "LRU", "Optimal (OPT)", "Clock"],
      answer: 2,
      explanation: "The Optimal page replacement algorithm (OPT) evicts the page that will not be used for the longest period in the future, yielding the theoretical lowest page faults."
    },
    {
      q: "What is the primary cause of system Thrashing?",
      options: ["The CPU speed is too slow", "Total physical RAM frames are smaller than the sum of working sets of processes", "The page size is too small", "The hard disk is corrupted"],
      answer: 1,
      explanation: "Thrashing occurs when the available memory frames are fewer than the minimum working set size, forcing the system to spend its time swapping pages rather than executing."
    }
  ]
};
