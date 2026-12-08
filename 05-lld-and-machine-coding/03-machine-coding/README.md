# Eight machine-coding builds

> About 3 weeks

## Rules

- 90 minutes per build, on a timer: 10 design, 60 code, 15 test and demo. Review the next day and rebuild the weak parts
- Structure into `models/`, `services/`, `strategies/`, `repositories/`. Include a runnable driver, edge cases and a few unit tests
- One folder per build under `code/`
- Use the resources below for problem statements only. Read solutions after your own attempt

## Builds

- [ ] **1. Snake and ladder** (game loop, board entities, dice and move strategies)
- [ ] **2. Parking lot** (multi-floor, vehicle types, slot allocation and pricing strategies)
- [ ] **3. Elevator system** (State pattern, LOOK and SCAN scheduling)
- [ ] **4. Splitwise** (equal, exact and percentage splits; debt simplification)
- [ ] **5. Rate limiter** (token bucket, leaky bucket, sliding-window log and counter)
- [ ] **6. Cache with pluggable eviction** (LRU, LFU, FIFO; O(1) operations; TTL)
- [ ] **7. Movie ticket booking** (seat states, temporary holds that expire, the double-booking race)
- [ ] **8. In-memory pub-sub queue** (topics, partitions, consumer groups, offset commits, retry and dead-letter)
- [ ] **Thread safety pass:** what breaks when two callers hit builds 5, 6 and 7 at once, and how you lock it

If time allows: vending machine, logger framework, in-memory key-value store with transactions, job scheduler.

## Resources

- [ashishps1/awesome-low-level-design](https://github.com/ashishps1/awesome-low-level-design)
- [workat.tech](https://workat.tech) machine-coding problems

## Done when

- [ ] Three builds in a row run inside 90 minutes, and a new requirement goes in within ten minutes without editing existing classes
