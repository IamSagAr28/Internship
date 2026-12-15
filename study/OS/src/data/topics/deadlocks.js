export default {
  id: "deadlocks",
  title: "Deadlocks",
  difficulty: "Hard",
  timeToRead: "20 mins",
  companies: ["Google", "Microsoft", "Amazon", "Adobe", "ServiceNow"],
  summary5Min: "A Deadlock is a situation where a set of processes are blocked because each process holds a resource and waits for another resource held by some other process in the set. The four Coffman conditions must hold simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. Strategies include Prevention (breaking one of the conditions), Avoidance (Banker's Algorithm using safe/unsafe state checks), and Detection & Recovery.",
  summary15Min: "Deadlock is a state of permanent block. Resource Allocation Graph (RAG) is a directed graph mapping processes (circles) and resources (boxes) to show allocations and requests. If a RAG contains a cycle and resources have single instances, deadlock exists. Coffman Conditions: Mutual Exclusion (exclusive resource access), Hold and Wait (holding a resource while waiting for another), No Preemption (resources cannot be snatched), Circular Wait (P0 waits for P1 waits for P0). Banker's Algorithm avoids deadlocks by dynamically checking if allocating a resource leaves the system in a 'Safe State' (meaning there exists an execution order where all processes can finish).",
  summary30Min: "Deadlocks occur in concurrent systems. Key topics: 1. Four Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. 2. Deadlock Prevention: Eliminating one of the four conditions (e.g., Hold & Wait is broken by requiring processes to request all resources at once). 3. Deadlock Avoidance: Banker's Algorithm evaluates resource requests. Safe state implies a process scheduling sequence exists that avoids deadlock. Unsafe states *can* lead to deadlocks, but are not deadlocks themselves. 4. Deadlock Detection: Periodically executing a cycle detection algorithm (like Tarjan's or Floyd-Warshall) on the Wait-For Graph. 5. Recovery: Process Termination (killing deadlocked processes) or Resource Preemption (rollback state to checkpoints).",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "A **Deadlock** is a state in which two or more processes are unable to proceed because each is waiting for the other to release a resource. It is a permanent stall in execution."
    },
    need: {
      title: "2. Why We Need It",
      content: "Deadlock isn't a feature we invented; it is a **consequence of concurrency and resource limits**. We need deadlock handling strategies (Prevention, Avoidance, or Recovery) to ensure that servers or operating systems don't freeze up permanently, which would disrupt business operations."
    },
    working: {
      title: "3. Internal Working",
      content: "A deadlock can only occur if the **Four Coffman Conditions** hold simultaneously:\n\n1. **Mutual Exclusion**: At least one resource must be held in a non-shareable mode.\n2. **Hold and Wait**: A process must hold at least one resource and wait for another resource held by other processes.\n3. **No Preemption**: A resource cannot be forcibly taken from a process; it must be released voluntarily.\n4. **Circular Wait**: Process $P_0$ waits for resource held by $P_1$, which waits for $P_2$... which waits for $P_0$."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `Resource Allocation Graph (RAG) showing Deadlock:

[ Resource R1 ] <------ ( Process P1 )
       |                       ^
       v                       |
( Process P2 ) -------> [ Resource R2 ]

- Arrow from Resource to Process means 'Allocated to' (R1 is allocated to P2).
- Arrow from Process to Resource means 'Requesting' (P2 requests R2, P1 requests R1).
- The circular loop creates a circular wait deadlock.`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Imagine **Two Cars Meeting on a Narrow Bridge** from opposite directions:\n\n* **The Bridge Lanes** are the Resources.\n* **The Cars** are the Processes.\n\nNeither car can back up (No Preemption). Each car holds one half of the bridge and demands the other half (Hold and Wait). They sit nose-to-nose indefinitely. The only solution is a recovery action—forcing one car to back up (preemption/rollback) or pushing one off the bridge (process termination)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Deadlock Handling Strategies\n\n1. **Deadlock Prevention**: Structural approaches that eliminate one of the 4 Coffman conditions at compile/system-design time.\n   * *Break Hold & Wait*: Force a process to request all resources at the very beginning (inefficient).\n   * *Break Circular Wait*: Order all resources numerically (e.g., Disk = 1, Printer = 2). A process can only request a resource of a higher index than what it currently holds. (Highly effective in code!).\n2. **Deadlock Avoidance**: The OS monitors resource allocations at runtime. When a process requests a resource, the OS runs the **Banker's Algorithm** to simulate allocation. If the state remains **Safe** (meaning there exists a sequence of execution where all processes can run to completion), the resource is given. Otherwise, the request is deferred.\n3. **Deadlock Detection & Recovery**: Allow deadlocks to occur. Periodically run a cycle-detection algorithm on the wait-for graph. If a deadlock is detected, recover by terminating processes or preempting resources.\n4. **Ostrich Algorithm**: Ignore the problem entirely. If deadlocks are extremely rare, the cost of prevention or avoidance is higher than the cost of a reboot. (Used by Windows/Linux for general user-space tasks)."
    },
    flow: {
      title: "7. Internal Flow",
      content: "Banker's Algorithm Request Evaluation:\n\nProcess P requests resource R\n  ↓\nIs request <= Need? (If no, throw error)\n  ↓\nIs request <= Available? (If no, Process must wait)\n  ↓\nOS simulates allocation: Available = Available - Request; Alloc = Alloc + Request; Need = Need - Request\n  ↓\nRun Safety Algorithm:\n  - Safe? -> Commit allocation, Process runs\n  - Unsafe? -> Rollback simulation, Process blocks"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**System Reliability**: Prevents systems from hanging permanently.",
        "**Optimized Allocations**: Dynamic avoidance (Banker's) allows higher resource sharing than strict prevention."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Underutilization**: Deadlock prevention reduces resource utilization.",
        "**Overhead**: Banker's Algorithm runs in $O(m \\times n^2)$ time where $n$ is processes and $m$ is resources, which is too slow to run on every malloc."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux/Windows**: Do not run the Banker's Algorithm for general memory allocation. It is too expensive. Instead, they use the Ostrich algorithm—if user processes lock up, users kill the task. However, inside database systems (like MySQL InnoDB) or storage area networks (SANs), deadlock detection and lock ordering (circular wait prevention) are strictly enforced."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'An Unsafe State is a Deadlock State.'**\n\n**Reality**: An unsafe state is NOT a deadlock. An unsafe state simply means the OS cannot *guarantee* that a deadlock won't happen. If processes release their resources early, the system might exit the unsafe state without deadlocking. Safe states are deadlock-free; unsafe states *may* lead to deadlock."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'How does resource ordering prevent deadlocks?'**\n\n**Trap**: Vague answers about scheduling.\n**Correct SDE Answer**: 'Resource ordering breaks the Circular Wait condition. We assign a global integer index to every lock (e.g., Lock A = 1, Lock B = 2). The system enforces a rule that a thread holding lock $i$ can only acquire lock $j$ if $j > i$. If Thread 1 wants both Lock A and Lock B, it must acquire A (1) then B (2). If Thread 2 wants both, it must also acquire A (1) then B (2). This makes circular waiting impossible because a cycle would require a thread to wait for a lock with a lower index than one it holds, violating the rule.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "Deadlock Prevention", "Deadlock Avoidance"],
      rows: [
        ["Approach", "Static (eliminates a Coffman condition structurally)", "Dynamic (checks resource states on the fly before allocating)"],
        ["Resource Utilization", "Low (resources are locked in advance or ordered)", "Higher (resources allocated dynamically based on safety safety checks)"],
        ["Overhead", "Negligible runtime cost (checked at compile/design time)", "High runtime cost (Banker's algorithm run on every request)"],
        ["Mechanism Examples", "Lock Ordering, Single-Allocation constraint", "Banker's Algorithm, Safe/Unsafe State tracking"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `// Simulating Safety Algorithm of Banker's in C
#include <stdio.h>
#include <stdbool.h>

#define P 5 // Number of processes
#define R 3 // Number of resource types

bool check_safe_state(int alloc[P][R], int max[P][R], int avail[R]) {
    int work[R];
    for (int i = 0; i < R; i++) work[i] = avail[i];
    
    bool finish[P] = {false};
    int safe_seq[P];
    int count = 0;
    
    int need[P][R];
    for (int i = 0; i < P; i++)
        for (int j = 0; j < R; j++)
            need[i][j] = max[i][j] - alloc[i][j];

    while (count < P) {
        bool found = false;
        for (int p = 0; p < P; p++) {
            if (!finish[p]) {
                int j;
                for (j = 0; j < R; j++) {
                    if (need[p][j] > work[j]) break;
                }
                if (j == R) {
                    for (int k = 0; k < R; k++) work[k] += alloc[p][k];
                    safe_seq[count++] = p;
                    finish[p] = true;
                    found = true;
                }
            }
        }
        if (!found) {
            printf("System is in UNSAFE state (Deadlock potential!)\\n");
            return false;
        }
    }
    printf("System is SAFE. Sequence: ");
    for (int i = 0; i < P; i++) printf("P%d ", safe_seq[i]);
    printf("\\n");
    return true;
}

int main() {
    int avail[R] = {3, 3, 2};
    int max[P][R] = {{7, 5, 3}, {3, 2, 2}, {9, 0, 2}, {2, 2, 2}, {4, 3, 3}};
    int alloc[P][R] = {{0, 1, 0}, {2, 0, 0}, {3, 0, 2}, {2, 1, 1}, {0, 0, 2}};
    check_safe_state(alloc, max, avail);
    return 0;
}`,
      annotations: [
        "Line 17: need matrix = max requirements minus current allocation.",
        "Line 24: checks if process requirements (need) are less than available (work).",
        "Line 28: if process can run, simulate completion by reclaiming its allocated resources (work += alloc)."
      ]
    },
    questions: [
      {
        q: "What are the four Coffman Conditions?",
        a: "The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. All four must hold simultaneously for a deadlock to occur."
      },
      {
        q: "Explain Banker's Algorithm in one sentence.",
        a: "Banker's Algorithm is a deadlock avoidance algorithm that simulates resource allocation and only grants resources if the resulting system state is 'safe', meaning all processes can eventually complete."
      },
      {
        q: "What is the difference between Deadlock and Livelock?",
        a: "In a Deadlock, processes are blocked in a waiting state (consuming 0% CPU) and cannot change their state. In a Livelock, processes actively change their states in response to each other (consuming 100% CPU) but make no functional progress."
      }
    ],
    hrAnswers: {
      short: "A deadlock is a cyclic dependency of locks where a group of processes are permanently blocked waiting for resources held by each other.",
      medium: "A deadlock is a condition where concurrent processes cannot run because each holds a lock and waits for a resource held by another. It requires four conditions: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. We solve it structurally (Prevention, e.g., lock ordering) or dynamically (Avoidance, e.g., Banker's safety check).",
      detailed: "A deadlock represents a structural stall in concurrent execution. It occurs when the four Coffman conditions are met. RAG cycles indicate deadlocks in single-instance scenarios. SDEs prevent this primarily by breaking the Circular Wait condition through strict global lock ordering. Alternatively, systems can run Deadlock Avoidance via the Banker's Algorithm. When a resource is requested, the OS calculates if allocating it yields a 'Safe State'—meaning there exists a linear process execution sequence where all processes can satisfy their maximum resource requirements using current availability and reclaimed resources. If no safe sequence exists, the allocation is blocked."
    },
    cheatSheet: [
      { term: "Deadlock", meaning: "Permanent stall where a cycle of processes wait for each other's locks." },
      { term: "Circular Wait", meaning: "A closed cycle of processes where each waits for resources held by the next." },
      { term: "Safe State", meaning: "A state where the OS can guarantee all processes can run to completion without deadlocking." },
      { term: "Livelock", meaning: "Active thread state switching where CPU cycles are consumed but no progress is made." }
    ],
    goldAnswer: {
      q: "If an interviewer asks: 'How would you debug and fix a deadlock in a production Java/C++ database server?'",
      a: "1. **Identify**: Generate a thread dump (e.g., using `jstack` in Java, or attach `gdb` in C++). A thread dump will list lock ownerships and explicitly show cycles (e.g., 'Thread-1 is waiting to lock monitor 0x0... held by Thread-2').\n2. **Analyze**: Trace back the active stack frames to locate the synchronization blocks. In database environments, check transaction isolation levels and query execution plans for lock escalation.\n3. **Fix**: Implement **Lock Ordering** to break circular wait. Wrap lock acquisitions in `tryLock` statements with timeouts so threads don't wait indefinitely. Reduce lock granularity (scope) or use lock-free concurrent collections (like `ConcurrentHashMap` in Java or read-copy-update in C++)."
    },
    followUps: {
      flow: [
        { q: "What is a Deadlock?", next: "What are the conditions required for it?" },
        { q: "What are the conditions required for it?", next: "Which condition is easiest to break in code?" },
        { q: "Which condition is easiest to break in code?", next: "What is the difference between Safe and Unsafe states?" }
      ]
    }
  },
  flashcards: [
    { q: "Name the four Coffman conditions.", a: "Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait." },
    { q: "Does a cycle in a Resource Allocation Graph always mean deadlock?", a: "No, if resources have multiple instances, a cycle is necessary but not sufficient for deadlock." },
    { q: "What is the Ostrich Algorithm?", a: "An approach of ignoring the deadlock problem if it occurs very rarely, rebooting the system when it does." },
    { q: "What is the time complexity of the safety check in Banker's Algorithm?", a: "O(m * n^2) where n is the number of processes and m is the number of resources." },
    { q: "What is the difference between deadlock avoidance and prevention?", a: "Prevention structurally blocks the conditions for deadlock, while avoidance dynamically checks if allocation is safe." }
  ],
  mcqs: [
    {
      q: "Which deadlock handling strategy does the Banker's Algorithm represent?",
      options: ["Deadlock Prevention", "Deadlock Avoidance", "Deadlock Detection", "Deadlock Recovery"],
      answer: 1,
      explanation: "The Banker's Algorithm is a Deadlock Avoidance algorithm. It dynamically checks requests and only executes them if they lead to a safe state."
    },
    {
      q: "Which condition is broken when locks are acquired in a strict global numerical order?",
      options: ["Mutual Exclusion", "Hold and Wait", "No Preemption", "Circular Wait"],
      answer: 3,
      explanation: "Acquiring locks in a strict numerical order prevents a cycle from forming, thereby breaking the Circular Wait condition."
    },
    {
      q: "What is a system state called if there exists at least one execution sequence that does not lead to a deadlock?",
      options: ["Safe State", "Unsafe State", "Deadlock State", "Balanced State"],
      answer: 0,
      explanation: "A Safe State exists if the OS can allocate resources to each process in some sequence and still avoid deadlocks."
    }
  ]
};
