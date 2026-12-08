# Quiz: Concurrency

### 1. Two threads each run `count++` a million times on a shared variable, with no lock. The final count is usually:

- A) Exactly 2,000,000
- B) More than 2,000,000
- C) Less than 2,000,000
- D) Always exactly 1,000,000

<details><summary>Answer</summary>

**C.** `count++` is three steps: read, add, write. When two threads interleave them, both read the same value and one write overwrites the other, so updates are lost.

</details>

### 2. Which is NOT one of the four conditions for deadlock?

- A) Mutual exclusion
- B) Starvation
- C) Hold and wait
- D) Circular wait

<details><summary>Answer</summary>

**B.** The four Coffman conditions are mutual exclusion, hold and wait, no preemption, and circular wait. Break any one and deadlock can't happen. Starvation is a different problem: a thread that never gets its turn.

</details>

### 3. Why is a condition-variable wait written as `while (!ready) wait()` and not `if (!ready) wait()`?

- A) A `while` loop is faster
- B) A woken thread must check again: wakeups can be spurious, and another thread may have taken the item first
- C) `if` doesn't compile with condition variables
- D) It prevents deadlock

<details><summary>Answer</summary>

**B.** Waking up only means "something changed", not "your condition is true". Checking again in a loop handles spurious wakeups and the case where another consumer got there first.

</details>

### 4. Node runs your JavaScript on one thread. Can two requests still lose an update to the same value?

- A) Yes, if each reads the value, awaits something, then writes it back
- B) No, one thread means no races
- C) Only when using worker threads
- D) Only when using `var`

<details><summary>Answer</summary>

**A.** Every `await` is a point where other work runs. Request A reads 10 and awaits; request B reads 10 and awaits; both write 11. Fix it with an atomic update in the database, such as `$inc` or `UPDATE ... SET n = n + 1`.

</details>

### 5. Explain it: two operations each need the same two locks. How do you make sure they can't deadlock?

<details><summary>Model answer</summary>

Always take the locks in the same global order, for example by ID: lock the account with the smaller ID first, whichever direction the transfer goes. That makes a circular wait impossible.

Alternatives: take both at once or neither (try-lock, release and back off on failure), or use timeouts. Databases work the same way: update rows in a consistent order. The database detects deadlocks and aborts one transaction, so the code must also be ready to retry.

</details>
