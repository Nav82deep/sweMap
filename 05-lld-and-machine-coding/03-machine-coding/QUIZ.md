# Quiz: Eight machine-coding builds

### 1. An LRU cache with O(1) `get` and `put` is built from:

- A) A sorted array
- B) A heap
- C) A hash map plus a doubly linked list
- D) A binary search tree

<details><summary>Answer</summary>

**C.** The map finds a node in O(1), and the list keeps the recency order and can move or remove a node in O(1). In JavaScript, a `Map` keeps insertion order, so deleting and re-setting a key moves it to the newest end.

</details>

### 2. An elevator is idle, moving up, moving down or holding its doors open, and reacts differently to the same button in each. Which pattern fits?

- A) Observer
- B) Singleton
- C) State
- D) Adapter

<details><summary>Answer</summary>

**C.** Each state is an object that handles the same events in its own way and moves the elevator to the next state. It replaces a switch statement repeated in every method.

</details>

### 3. Two users book the last seat at the same moment. In your in-memory build, what prevents a double booking?

- A) Checking `seat.isFree` before booking
- B) A faster CPU
- C) Logging every booking
- D) Making "check it's free, then mark it held" one atomic step: a lock, or a compare-and-set

<details><summary>Answer</summary>

**D.** Check-then-act is a race unless nothing can run between the check and the act. In single-threaded Node, it's atomic only if there's no `await` between the two.

</details>

### 4. In a Splitwise build, A owes B 100 and B owes C 100. What does "simplify debts" produce?

- A) A pays C 100
- B) A pays B 100, and B pays C 100
- C) C pays A 100
- D) Nobody pays anything

<details><summary>Answer</summary>

**A.** Work out each person's net balance (A −100, B 0, C +100), then settle the debtors against the creditors.

</details>

### 5. Explain it: in your parking lot, how do you add a new vehicle type, such as an EV that needs a charging slot, without editing existing classes?

<details><summary>Model answer</summary>

Make vehicle types declare what they need (size, a charger), and make slot allocation and pricing strategies that are registered rather than hard-coded. Adding EVs then means a new `EV` type, a `ChargingSlot`, an allocation rule and a pricing rule, each registered at start-up. No existing class changes: that's the open/closed principle in practice.

</details>
