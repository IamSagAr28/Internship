export default {
  id: "scheduling",
  title: "CPU Scheduling Algorithms",
  difficulty: "Hard",
  timeToRead: "22 mins",
  companies: ["Google", "Microsoft", "Amazon", "Goldman Sachs", "Cisco"],
  summary5Min: "CPU Scheduling determines which ready process is allocated to the CPU. Schedulers can be Non-Preemptive (runs until process yields/terminates) or Preemptive (timer interrupts preempt running tasks). Algorithms include FCFS (convoy effect), SJF/SRTF (provably optimal average waiting time, but suffers starvation), Priority, Round Robin (time quantum dependent), and Multilevel Feedback Queue (dynamically adjusts priorities). The Dispatcher loads context onto the CPU.",
  summary15Min: "Operating systems allocate CPU cores using schedulers (Short-term, Medium-term, Long-term). Performance metrics: CPU Utilization, Throughput, Turnaround Time, Waiting Time, Response Time. Algorithms: FCFS (runs sequentially; bad for short jobs behind long ones - Convoy Effect). SJF (executes shortest CPU burst first). SRTF (preemptive SJF). Round Robin (shares CPU via time quantum; if quantum is large, RR behaves like FCFS; if small, context switch overhead dominates). Multilevel Feedback Queue (MLFQ) is used in modern OSes to dynamically prioritize CPU-bound vs I/O-bound jobs. Deadlock/Starvation is avoided using Aging.",
  summary30Min: "CPU Scheduling is the process selector. Key concepts: 1. Scheduler Types: Long-term (degree of multiprogramming), Medium-term (swaps jobs in/out of disk), Short-term (selects from ready queue). 2. Dispatcher: The module that gives control of the CPU to the selected process. 3. Preemptive vs Non-preemptive. 4. Metrics: Turnaround Time = Completion - Arrival; Waiting Time = Turnaround - Burst. 5. Algorithms: FCFS, SJF, SRTF, Round Robin (RR), Priority. 6. Starvation: Low priority processes wait indefinitely. Fixed via Aging (gradually increasing priority over time). 7. Convoy Effect: Short processes wait behind a long process in FCFS. 8. Modern Scheduling: Linux Completely Fair Scheduler (CFS) uses red-black trees to balance virtual runtime (vruntime) of tasks.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "When multiple processes are in the 'Ready' state, they compete for the CPU. **CPU Scheduling** is the mechanism by which the OS allocates CPU cores to specific processes. The scheduler is responsible for selecting the process, and the dispatcher handles the physical loading."
    },
    need: {
      title: "2. Why We Need It",
      content: "If we ran processes sequentially (FCFS), a heavy data-processing task would lock up the entire system. A user typing in a text editor would experience delay while the machine compiled code. CPU scheduling allows the OS to share CPU cycles, making systems responsive and maintaining high resource utilization."
    },
    working: {
      title: "3. Internal Working",
      content: "The **Short-Term Scheduler** (CPU Scheduler) selects a process from the Ready queue. The **Dispatcher** then:\n1. Performs a Context Switch to the selected process.\n2. Switches the CPU mode to User Mode.\n3. Jumps to the program counter location in the process code to start execution.\n\nScheduling decisions occur when a process transitions from Running -> Waiting (non-preemptive), Running -> Ready (preemptive), Waiting -> Ready (preemptive), or when it terminates."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `Gantt Chart Example: FCFS vs SJF (Processes P1 (Burst 20), P2 (Burst 3), P3 (Burst 3))
      
FCFS Schedule (P1 arrives first):
+--------------------------------------+-------+-------+
|                 P1                   |  P2   |  P3   |
|                 20                   |  23   |  26   |
+--------------------------------------+-------+-------+
Waiting Time: P1 = 0, P2 = 20, P3 = 23. Average = 14.33ms (Convoy Effect!)

SJF Schedule:
+-------+-------+--------------------------------------+
|  P2   |  P3   |                 P1                   |
|  3    |  6    |                 26                   |
+-------+-------+--------------------------------------+
Waiting Time: P2 = 0, P3 = 3, P1 = 6. Average = 3.00ms (Optimal!)`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Imagine a **Single Cashier in a Bank**:\n\n* **FCFS** is the standard queue. If a customer with a 2-hour deposits portfolio gets in front, a customer who just wants to deposit a single $10 bill must wait 2 hours (Convoy Effect).\n* **Round Robin** is like the cashier serving each customer for exactly 2 minutes. If your transaction isn't done, you go to the back of the queue (Responsive, but high switching overhead).\n* **SJF** is the cashier selecting the customer with the easiest task first."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Performance Metrics\n* **Turnaround Time**: Total time from process arrival to completion. ($T_{turnaround} = T_{completion} - T_{arrival}$)\n* **Waiting Time**: Total time spent waiting in the ready queue. ($T_{waiting} = T_{turnaround} - T_{burst}$)\n* **Response Time**: Time from arrival to the *first* CPU execution trigger.\n\n### Core Algorithms\n* **FCFS**: First-Come, First-Served. Simple but non-preemptive. High average waiting times.\n* **SJF / SRTF**: Shortest Job First / Shortest Remaining Time First. Minimizes average waiting time. Impossible to implement perfectly because the OS cannot predict the *future* CPU burst length (estimated using exponential smoothing).\n* **Round Robin**: Uses a fixed Time Quantum. Excellent response time, but performance is highly sensitive to quantum size.\n* **Multilevel Feedback Queue**: Multiple ready queues with different priority levels. Processes start in the highest queue. If they use their entire time quantum (CPU-bound), they are demoted. If they yield before quantum (I/O-bound), they remain high. Prevents starvation via aging."
    },
    flow: {
      title: "7. Internal Flow",
      content: "How the Dispatcher works:\n\nTimer Interrupt fires (ticks) -> CPU jumps to Kernel Scheduler ISR\n  ↓\nScheduler runs selection algorithm (e.g. Round Robin next process)\n  ↓\nDispatcher saves CPU registers to current process PCB\n  ↓\nDispatcher loads saved registers from target process PCB\n  ↓\nDispatcher resets hardware timer quantum, executes mode switch to Ring 3"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Fairness**: Prevents any single process from hogging the system.",
        "**Throughput**: Optimizes CPU usage to complete the maximum number of processes per hour."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Context Switching Cost**: Switching processes frequently wastes CPU cycles saving/restoring register states.",
        "**Starvation**: Low-priority or long processes can be deferred indefinitely in priority or SJF scheduling."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Uses the **Completely Fair Scheduler (CFS)**. It does not use simple priority queues. Instead, it tracks the virtual runtime (`vruntime`) of each task in a Red-Black Tree. The task with the smallest `vruntime` is scheduled next. CFS models a 'perfect multitasking CPU'.\n* **Windows**: Uses a priority-based, preemptive scheduling algorithm. Threads are scheduled in 32 priority levels, dynamically increasing priority for threads in active window focus."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'Shortest Job First (SJF) is easily implemented in production.'**\n\n**Reality**: SJF requires knowing the length of the next CPU burst *before* it runs, which is impossible. The OS can only predict burst length based on historical behavior, using an exponential weighted moving average: $t_{n+1} = \\alpha t_n + (1-\\alpha)\\tau_n$."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'If we decrease the Round Robin time quantum to 1 microsecond, won't our application feel infinitely smooth and responsive?'**\n\n**Trap**: 'Yes, it makes response time practically zero.'\n**Correct SDE Answer**: 'No, because of context switching overhead. Saving/restoring registers and updating page tables takes a finite time (often 1-5 microseconds). If the time quantum is equal to or smaller than the context switch duration, the CPU will spend 100% of its time switching processes and 0% executing actual application logic, causing the system to grind to a halt.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Algorithm", "Preemptive?", "Starvation Risk?", "Main Metric Optimized"],
      rows: [
        ["FCFS", "No", "No", "Simple FIFO order"],
        ["SJF", "No", "Yes (Long jobs wait)", "Average waiting time"],
        ["SRTF", "Yes", "Yes (Long jobs wait)", "Preemptive average waiting time"],
        ["Round Robin", "Yes", "No", "Interactive response time"],
        ["MLFQ", "Yes", "Yes (Without aging)", "Dynamic CPU/IO balancing"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `// Simulating Exponential Decay prediction for CPU Burst in C
#include <stdio.h>

double predict_next_burst(double last_predicted, double last_actual, double alpha) {
    // Formula: t_{n+1} = alpha * t_n + (1 - alpha) * tau_n
    return alpha * last_actual + (1.0 - alpha) * last_predicted;
}

int main() {
    double alpha = 0.5; // Equal weight to past history & recent run
    double predicted = 10.0;
    double actuals[] = {8.0, 12.0, 14.0, 5.0};
    
    for(int i = 0; i < 4; i++) {
        double next = predict_next_burst(predicted, actuals[i], alpha);
        printf("Run %d: Actual Burst = %.1f, Predicted Next = %.1f\\n", i+1, actuals[i], next);
        predicted = next;
    }
    return 0;
}`,
      annotations: [
        "Line 3: exponential smoothing formula mimics short-term scheduler predictive math.",
        "Line 10: input array shows historical execution bursts of a simulated terminal task."
      ]
    },
    questions: [
      {
        q: "What is the Convoy Effect?",
        a: "The Convoy Effect occurs in FCFS scheduling when a CPU-bound process with a long burst time gets scheduled before several short, I/O-bound processes. The short processes must wait in the ready queue, leading to low CPU and device utilization."
      },
      {
        q: "What is Starvation and how is it resolved?",
        a: "Starvation occurs when a process is ready to execute but is indefinitely deferred by the scheduler because higher priority processes keep arriving. It is resolved using Aging, which gradually increases the priority of processes as they wait in the ready queue."
      },
      {
        q: "What is the difference between a scheduler and a dispatcher?",
        a: "The Scheduler is the decision-maker; it selects a process from the Ready queue. The Dispatcher is the executor; it takes the process selected by the scheduler and loads its context onto the CPU registers."
      }
    ],
    hrAnswers: {
      short: "CPU Scheduling is the process selector. The short-term scheduler picks a process from the ready queue, and the dispatcher context switches it onto the CPU core.",
      medium: "CPU scheduling selects which ready process executes on a CPU core. Schedulers try to optimize metrics like throughput and waiting time using algorithms like FCFS, SJF, or Round Robin. Modern operating systems use complex multi-level queues that dynamically balance priority to ensure I/O-bound interactive tasks remain responsive while CPU-bound batch tasks get sufficient processing time.",
      detailed: "CPU Scheduling coordinates resource allocation across ready tasks. When a CPU core becomes idle, the short-term scheduler evaluates the ready queue. Depending on the algorithm, it selects a process. The dispatcher then performs a context switch: it saves the instruction pointer, stack pointers, and page directories of the outgoing process to its PCB, writes the new process's context into the physical CPU registers, sets a hardware timer quantum, and triggers a mode switch to User space (Ring 3). Modern systems implement preemptive scheduling, where hardware timer interrupts trigger CPU scheduling decisions at regular intervals (e.g., every 1-10ms), preventing any thread from starving other threads."
    },
    cheatSheet: [
      { term: "Short-term Scheduler", meaning: "Selects processes from RAM to run on the CPU next." },
      { term: "Dispatcher", meaning: "Executes the context-switch and transitions the CPU to user mode." },
      { term: "Aging", meaning: "Scheduling technique to prevent starvation by increasing priority over time." },
      { term: "Time Quantum", meaning: "Fixed slice of CPU time allocated to a process in Round Robin scheduling." }
    ],
    goldAnswer: {
      q: "Explain how the Multilevel Feedback Queue (MLFQ) scheduling works.",
      a: "MLFQ divides the ready queue into multiple queues, each with different priorities and time quanta (typically, higher priority queues have shorter quanta). When a new process arrives, it enters the highest priority queue (Queue 0). If the process completes its burst within the quantum, it stays in high-priority queues. If it consumes its entire quantum without yielding (CPU-bound), it is preempted and demoted to a lower priority queue. If it yields the CPU to perform I/O (I/O-bound), it remains in the high-priority queue. To prevent starvation of processes in the bottom queues, MLFQ periodically performs 'priority boost' (aging) to move all waiting processes back to Queue 0."
    },
    followUps: {
      flow: [
        { q: "What is a CPU Scheduler?", next: "How does the scheduler know when a process has run for too long?" },
        { q: "How does the scheduler know when a process has run for too long?", next: "What happens if a context switch takes too long?" },
        { q: "What happens if a context switch takes too long?", next: "How does the Completely Fair Scheduler (CFS) solve scheduling in Linux?" }
      ]
    }
  },
  flashcards: [
    { q: "Which CPU scheduling algorithm is provably optimal for average waiting time?", a: "Shortest Job First (SJF)." },
    { q: "What is the key problem with SJF/SRTF?", a: "Starvation of longer processes, and difficulty predicting burst times." },
    { q: "What happens to Round Robin if the time quantum is infinite?", a: "It behaves exactly like First-Come, First-Served (FCFS)." },
    { q: "Which scheduler determines the degree of multiprogramming?", a: "The Long-term Scheduler (Job Scheduler)." },
    { q: "How does Linux CFS select the next process?", a: "It selects the process with the smallest virtual runtime (vruntime) from a Red-Black tree." }
  ],
  mcqs: [
    {
      q: "Which scheduler is responsible for bringing processes from disk storage into main memory?",
      options: ["Short-term Scheduler", "Medium-term Scheduler", "Long-term Scheduler", "Dispatcher"],
      answer: 2,
      explanation: "The Long-term Scheduler (or job scheduler) controls the degree of multiprogramming by selecting processes from disk and loading them into memory."
    },
    {
      q: "In FCFS scheduling, when short processes must wait behind a long execution burst, it is called:",
      options: ["Starvation", "Convoy Effect", "Thrashing", "Priority Inversion"],
      answer: 1,
      explanation: "The Convoy Effect occurs when short processes wait for a single CPU-bound process to release the CPU in first-come order."
    },
    {
      q: "What is the primary function of the Dispatcher?",
      options: ["Selecting which thread runs next", "Swapping processes to virtual memory", "Loading thread context onto registers", "Predicting future CPU burst sizes"],
      answer: 2,
      explanation: "The Dispatcher takes the process selected by the short-term scheduler and performs the low-level context switch, register loading, and mode switch."
    }
  ]
};
