# Processes, scheduling and memory

> About 1 week

## Study

- [ ] Process vs program; process memory layout (text, data, heap, stack); process states; `fork` and `exec`; zombies and orphans
- [ ] User space vs kernel space, system calls, interrupts
- [ ] Context switching and its cost
- [ ] CPU scheduling: FCFS, SJF, round robin, priority, multilevel feedback queue, starvation
- [ ] Memory: virtual memory, paging, page tables, TLB, page faults, page replacement (FIFO, LRU, clock), thrashing, fragmentation

## Resources

- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) (OSTEP, free). Read closely: chapters 4–8 (processes and scheduling) and 13, 15, 18, 19, 21, 22 (address spaces, translation, paging, TLBs, swapping). Skim: 9–10, 14, 16–17, 20

## Hands-on

Run these in the Linux container.

- [ ] Start a Node process, find its PID and read `/proc/<pid>/status`: thread count, resident memory, voluntary and involuntary context switches. Account for the threads you find
- [ ] Run a CPU-bound loop and an I/O-bound loop, and compare their context-switch counters
- [ ] Run one CPU-bound task on 1, 2, 4 and 8 worker threads. Plot time against thread count
- [ ] Start a container with a 256 MB limit (`docker run -m 256m`) and run out of memory twice: once by filling an array, once by allocating and filling Buffers. The two deaths look different; find out why

## Done when

- [ ] You can explain, step by step, what happens on a context switch and on a page fault, and explain the shape of your thread-count graph
