export default {
  id: "sync",
  title: "Process Synchronization",
  difficulty: "Hard",
  timeToRead: "25 mins",
  companies: ["Google", "Amazon", "Microsoft", "Goldman Sachs", "Atlassian"],
  summary5Min: "Synchronization prevents race conditions when concurrent processes share resources. The Critical Section requires Mutual Exclusion, Progress, and Bounded Waiting. Mutex is a lock ownership model. Semaphore is a signaling variable (Binary = 0/1; Counting = positive integer managed via wait() and signal()). Spinlocks keep CPU cores polling in loops. Classical problems include Producer-Consumer (bounded buffer), Readers-Writers, and Dining Philosophers.",
  summary15Min: "When concurrent execution paths access shared data, the outcome depends on execution order (Race Condition). The code block modifying shared data is the Critical Section. Requirements for a solution: 1. Mutual Exclusion (only one in critical section). 2. Progress (waiting processes select next entry without blocking). 3. Bounded Waiting (no starvation). Primitives: Mutex (locking mechanism, only locking thread can unlock). Semaphores (counting mechanism, wait()/P() decrements, signal()/V() increments). Monitors are high-level programming constructs encapsulating private variables and functions with automatic mutual exclusion.",
  summary30Min: "Process Synchronization is the coordinator of threads. Key concepts: 1. Race Condition: Inconsistent states due to interleaved access. 2. Critical Section Requirements: Mutual Exclusion, Progress, Bounded Waiting. 3. Hardware synchronization: TestAndSet, CompareAndSwap instructions (atomic operations). 4. Mutex: Locking primitive (binary lock) with ownership rules. 5. Semaphores: Counting Semaphores (controls access to finite instances of resource) and Binary Semaphores. 6. Spinlock: Uses busy-waiting (polls in a loop), fast for short wait times, bad for long waits due to CPU wastage. 7. Classical Problems: Producer-Consumer (uses empty/full semaphores and mutex), Readers-Writers (readers can share, writer needs exclusive access), Dining Philosophers (five philosophers sharing five chopsticks; risks deadlock if all pick left chopstick). 8. Priority Inversion: High-priority task waits for low-priority task holding a resource. Resolved via Priority Inheritance.",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "When multiple threads run concurrently and share variables, their execution order is determined by the CPU scheduler. If they write to the same variable at the same time, the state becomes inconsistent. **Process Synchronization** refers to the techniques used to coordinate thread execution to prevent data corruption."
    },
    need: {
      title: "2. Why We Need It",
      content: "Imagine a Bank Account with $100. Thread A wants to deposit $50. Thread B wants to withdraw $30. \n\nIf they run concurrently without synchronization, Thread A reads $100, Thread B reads $100. Thread A computes $150, Thread B computes $70. Thread A writes $150 back. Thread B writes $70 back, overwriting the deposit. The bank loses $50! Synchronization prevents this 'Race Condition'."
    },
    working: {
      title: "3. Internal Working",
      content: "The OS enforces synchronization using atomic instructions built into the CPU hardware (like **Compare-And-Swap** or **Test-And-Set**). These hardware instructions guarantee that a read, modify, and write operation on a lock variable happens in a single, uninterruptible clock cycle.\n\nUsing these primitives, software locks (Mutexes and Semaphores) are constructed. If a thread attempts to acquire an occupied lock, the kernel puts the thread's TCB to sleep in a wait queue and schedules another thread."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `Critical Section Framework:
      
Entry Section   ==>  [ Acquire Lock / wait(S) ] (Blocks if occupied)
     ↓
Critical Section ==>  [ Modify Shared Variables ] (Mutual Exclusion enforced)
     ↓
Exit Section    ==>  [ Release Lock / signal(S) ]
     ↓
Remainder       ==>  [ Run Independent Instructions ]`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Think of the **Bathroom Lock** in a restaurant:\n\n* **The Bathroom** is the Critical Section.\n* **The Guests** are the Threads.\n* **The Lock on the door** is the Mutex.\n\nOnly one guest can occupy the bathroom. When inside, they lock the door (Acquire Mutex). Other guests must wait outside (Blocked queue). When the guest exits, they unlock the door (Release Mutex), allowing the next guest to enter. \n\nIf the lock is a **counting keyholder basket** with 3 keys, it's a Counting Semaphore (allowing up to 3 people in the washroom area at once)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Mutex vs Semaphore\n* **Mutex (Mutual Exclusion)**: A locking mechanism. It is owned by exactly one thread at a time. The same thread that locks a mutex *must* be the one that unlocks it. (Ownership property).\n* **Semaphore**: A signaling mechanism. It is an integer variable accessed via two atomic operations:\n  * `wait()` (or $P$): Decrements the value. If value is $\\le 0$, blocks the caller.\n  * `signal()` (or $V$): Increments the value. If threads are blocked, wakes one up.\n* Semaphores have no concept of ownership. Thread A can call `wait()` and Thread B can call `signal()` to wake it up.\n\n### Other Primitives\n* **Spinlock**: A lock where the thread continuously polls in a loop checking if the lock is free ('busy-waiting'). Efficient if the lock is held for brief moments (avoids context switch costs), but wastes CPU cycles if held long.\n* **Monitors**: A programming language construct that wraps shared variables and methods. Only one thread can execute inside a monitor at any given time (implicit locking, e.g., `synchronized` in Java)."
    },
    flow: {
      title: "7. Internal Flow",
      content: "How sem_wait works in the Kernel:\n\nsem_wait(Semaphore S) is invoked\n  ↓\nAtomic decrement: S.value--\n  ↓\nIf S.value < 0:\n  - Add calling thread TCB to S.wait_queue\n  - Mark thread state as WAITING / BLOCKED\n  - Yield CPU (Trigger Context Switch)\nElse:\n  - Return to caller (Access granted to Critical Section)"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Consistency**: Guarantees data integrity across shared variables.",
        "**Coordination**: Allows complex pipeline patterns (like Producer-Consumer) to execute in order."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Deadlocks**: If Thread A holds Lock 1 and waits for Lock 2, while Thread B holds Lock 2 and waits for Lock 1, both block forever.",
        "**Priority Inversion**: A low-priority thread holding a lock blocks a high-priority thread, while a medium-priority thread preempts the low-priority thread, starving the high-priority task."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Uses **Futexes** (Fast Userspace Mutexes). A futex attempts an atomic compare-and-swap operation in user space without entering the kernel. It only executes a kernel system call to sleep/wake if there is lock contention. This saves significant system call overhead.\n* **Windows**: Uses 'Critical Sections' for thread synchronization within a single process and 'Mutexes' for inter-process synchronization."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'A Binary Semaphore is identical to a Mutex.'**\n\n**Reality**: Although both restrict concurrency to 1, they are semantically different. A Mutex is a *locking* mechanism with strict ownership (only lock holder can unlock). A Binary Semaphore is a *signaling* mechanism; any thread can signal to increment the semaphore and release a thread that called wait."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'What is Priority Inversion and how do we resolve it?'**\n\n**Trap**: Explaining it as a normal deadlock.\n**Correct SDE Answer**: 'Priority Inversion occurs when a High-priority thread (H) is waiting for a lock held by a Low-priority thread (L). Suddenly, a Medium-priority thread (M) arrives. Since M does not need the lock, it preempts L (which is currently executing). Because L is preempted, it cannot release the lock. Thus, H is indirectly blocked by M, violating priority scheduling. It is resolved using **Priority Inheritance**: L temporarily inherits the high priority of H while holding the lock, preventing M from preempting it.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "Mutex", "Semaphore"],
      rows: [
        ["Mechanism", "Locking mechanism (lock/unlock)", "Signaling mechanism (wait/signal)"],
        ["Ownership", "Yes (only the locking thread can unlock)", "No ownership (any thread can signal)"],
        ["Resource Capacity", "Single resource (Mutex = 1)", "Can govern multiple resources (Counting Semaphore = N)"],
        ["Interrupt Safety", "Cannot be used in interrupt service routines", "Can be signaled from interrupt service routines"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <pthread.h>

int balance = 1000;
pthread_mutex_t lock; // Mutex declaration

void* deposit(void* arg) {
    pthread_mutex_lock(&lock); // Acquire Lock
    
    // CRITICAL SECTION
    int temp = balance;
    temp = temp + 100;
    balance = temp;
    
    pthread_mutex_unlock(&lock); // Release Lock
    return NULL;
}

int main() {
    pthread_t t1, t2;
    pthread_mutex_init(&lock, NULL); // Initialize lock
    
    pthread_create(&t1, NULL, deposit, NULL);
    pthread_create(&t2, NULL, deposit, NULL);
    
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    
    printf("Final Balance: %d\\n", balance); // Correctly prints 1200
    pthread_mutex_destroy(&lock);
    return 0;
}`,
      annotations: [
        "Line 5: 'lock' is initialized to enforce mutual exclusion on the shared variable 'balance'.",
        "Line 8: pthread_mutex_lock blocks if another thread holds the lock, moving execution to the wait queue.",
        "Line 14: pthread_mutex_unlock releases the lock, signaling the scheduler to wake up waiting threads."
      ]
    },
    questions: [
      {
        q: "What is the Bounded Buffer (Producer-Consumer) problem?",
        a: "It is a classical concurrency problem where a producer inserts items into a fixed-size buffer, and a consumer removes items. Synchronization must prevent the producer from writing to a full buffer (overflow) and the consumer from reading from an empty buffer (underflow)."
      },
      {
        q: "What is the difference between a spinlock and a mutex?",
        a: "A spinlock uses busy-waiting (spins in a while loop checking the lock status) and does not release the CPU. A mutex puts the waiting thread to sleep (context switching it off the CPU), which is preferred for longer lock hold durations."
      },
      {
        q: "What is a Monitor?",
        a: "A Monitor is an abstract data type that provides mutual exclusion. It contains shared private variables and procedures. Only one thread can execute inside the monitor at any time; the compiler automatically generates locking entry and exit codes."
      }
    ],
    hrAnswers: {
      short: "Synchronization coordinates concurrent execution to prevent race conditions in critical sections using locks, mutexes, and semaphores.",
      medium: "Process synchronization coordinates threads accessing shared data. The code block modifying shared data is the Critical Section. The OS ensures that only one thread executes in this section using CPU atomic instructions to build Mutexes (binary locks with ownership) and Semaphores (integers incremented or decremented to signal state).",
      detailed: "Process synchronization manages thread execution order. Without synchronization, concurrent reads and writes to shared variables lead to Race Conditions. The critical section problem requires three parameters: Mutual Exclusion (only one thread inside), Progress (waiting threads aren't blocked by non-competing threads), and Bounded Waiting (no starvation). Primitives include Mutexes (mutual exclusion locks requiring the locking thread to release it) and Semaphores. A counting semaphore is initialized to a resource pool size; calling `wait()` decrements the value and blocks the thread in a kernel wait-queue if the count drops below zero. Calling `signal()` increments the count and wakes up sleeping threads. Hardware level atoms like Compare-And-Swap (CAS) facilitate these lock implementations."
    },
    cheatSheet: [
      { term: "Race Condition", meaning: "Bug where final output depends on unpredictable interleaved execution order." },
      { term: "Critical Section", meaning: "A block of code that accesses and modifies shared variables." },
      { term: "Mutex", meaning: "A binary lock offering mutual exclusion with strict thread ownership." },
      { term: "Semaphore", meaning: "A synchronization variable manipulated via atomic wait() and signal() operations." }
    ],
    goldAnswer: {
      q: "Explain how to solve the Producer-Consumer problem using Semaphores.",
      a: "The Producer-Consumer problem utilizes three semaphores: a binary semaphore (mutex) for mutual exclusion, and two counting semaphores: 'empty' (tracking vacant slots, initialized to buffer size N) and 'full' (tracking filled slots, initialized to 0). \n\nProducer code:\n`wait(empty);` (deploys empty slot)\n`wait(mutex);` (locks buffer)\n`// Insert item`\n`signal(mutex);` (unlocks buffer)\n`signal(full);` (notifies full slot)\n\nConsumer code:\n`wait(full);` (deploys full slot)\n`wait(mutex);` (locks buffer)\n`// Remove item`\n`signal(mutex);` (unlocks buffer)\n`signal(empty);` (notifies vacant slot)\n\nThis sequence ensures the producer blocks when buffer is full, and consumer blocks when buffer is empty, with thread-safe access."
    },
    followUps: {
      flow: [
        { q: "What is a Race Condition?", next: "How does a Mutex solve it?" },
        { q: "How does a Mutex solve it?", next: "What is the difference between a Mutex and a Semaphore?" },
        { q: "What is the difference between a Mutex and a Semaphore?", next: "What happens if two threads wait on each other's locks?" }
      ]
    }
  },
  flashcards: [
    { q: "Can a mutex be unlocked by a thread other than the one that locked it?", a: "No, Mutexes enforce strict ownership; only the locking thread can unlock it." },
    { q: "What hardware instruction guarantees atomic locking operations?", a: "Compare-And-Swap (CAS) or Test-And-Set (TAS)." },
    { q: "What is a spinlock?", a: "A lock where a thread loops continuously ('spins') waiting for the lock to become available." },
    { q: "When is a spinlock more efficient than a sleeping lock?", a: "When the wait time is very short (less than the time it takes to context switch a thread to sleep and back)." },
    { q: "What is the dining philosophers problem used to illustrate?", a: "Deadlocks and resource allocation challenges in concurrency." }
  ],
  mcqs: [
    {
      q: "Which of the following is NOT a requirement for a valid solution to the Critical Section problem?",
      options: ["Mutual Exclusion", "Progress", "Spinning-Limit", "Bounded Waiting"],
      answer: 2,
      explanation: "The three requirements for the critical section problem are Mutual Exclusion, Progress, and Bounded Waiting. Spinning-Limit is not a standard requirement."
    },
    {
      q: "What occurs if a thread attempts to lock a Semaphore whose value is less than or equal to 0?",
      options: ["The semaphore is destroyed", "The thread is put to sleep in a queue", "The thread continues spinning", "An exception is thrown"],
      answer: 1,
      explanation: "When a thread calls wait() on a semaphore with value <= 0, the OS decrements the value, blocks the thread, and places it in the semaphore's wait queue."
    },
    {
      q: "Which synchronization problem models access to a file that can be read by many but written by only one at a time?",
      options: ["Producer-Consumer", "Dining Philosophers", "Sleeping Barber", "Readers-Writers"],
      answer: 3,
      explanation: "The Readers-Writers problem models scenarios where multiple reading threads can concurrently access a resource, but writers require exclusive access."
    }
  ]
};
