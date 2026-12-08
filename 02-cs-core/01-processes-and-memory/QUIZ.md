# Quiz: Processes, scheduling and memory

### 1. What does `fork()` return in the child process?

- A) The parent's PID
- B) `0`
- C) The child's own PID
- D) `-1`

<details><summary>Answer</summary>

**B.** `fork()` returns `0` in the child, the child's PID in the parent, and `-1` in the parent if it failed. That's how the same program knows which side it's on.

</details>

### 2. What is a zombie process?

- A) A process stuck at 100% CPU making no progress
- B) A process that has exited but whose parent hasn't collected its exit status with `wait()`
- C) A process whose parent died, adopted by `init`
- D) A process stuck in uninterruptible disk I/O

<details><summary>Answer</summary>

**B.** The process is gone, but its entry stays in the process table until the parent calls `wait()`. A process whose parent died is an orphan, not a zombie: `init` adopts it and reaps it when it exits.

</details>

### 3. What does the TLB cache?

- A) Recent virtual-to-physical page translations
- B) Recently used file pages
- C) Recently executed instructions
- D) Recently freed memory blocks

<details><summary>Answer</summary>

**A.** Without the TLB, every memory access would need a page-table walk: several extra memory reads. Switching to another process can flush it, which is part of why process switches cost more than thread switches.

</details>

### 4. Explain it: walk through what happens on a page fault.

<details><summary>Model answer</summary>

1. The CPU accesses a virtual address, misses in the TLB and walks the page table.
2. The entry says "not present", so the CPU raises a page-fault exception and the kernel takes over.
3. The kernel checks that the address is valid for this process. If it isn't, the process gets `SIGSEGV`.
4. It finds a free physical frame, evicting another page if needed (writing it to disk first if it's dirty).
5. It fills the frame: reads the page from swap or from the file, or zero-fills a new page.
6. It updates the page table and returns, and the instruction runs again.

A minor fault finds the page already in memory (say, in the page cache) and needs no disk read. A major fault waits on the disk, which is far slower.

</details>

### 5. Explain it: why does a context switch cost more than the switch itself?

<details><summary>Model answer</summary>

The direct cost is small: save and restore registers, switch kernel stacks and, for a different process, switch the page-table base.

The indirect cost is bigger. The new task finds the CPU caches full of someone else's data and, after a process switch, the TLB emptied too, so it runs slowly until they warm up again. Thread switches inside one process are cheaper because the address space, and so the TLB, stay the same.

</details>
