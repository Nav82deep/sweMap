# Quiz: Storage, replication and partitioning

### 1. A user updates their profile, then immediately reads it from an asynchronous replica and sees the old value. Which guarantee is missing?

- A) Atomicity
- B) Read-your-writes consistency
- C) Durability
- D) Partition tolerance

<details><summary>Answer</summary>

**B.** The write hasn't reached that replica yet (replication lag). Fixes: read your own recent writes from the primary, or wait until the replica has caught up to the write.

</details>

### 2. With N = 3 replicas, which quorum guarantees that a read sees the latest successful write?

- A) W = 2, R = 2
- B) W = 1, R = 1
- C) W = 2, R = 1
- D) W = 1, R = 2

<details><summary>Answer</summary>

**A.** When R + W > N, every set of replicas you read overlaps every set you wrote in at least one replica. 2 + 2 > 3; the other pairs add up to 3 or less.

</details>

### 3. Compared with a B-tree, an LSM-tree is usually:

- A) Faster for both reads and writes
- B) Free of background work
- C) Faster for writes, often slower for reads
- D) Identical in performance

<details><summary>Answer</summary>

**C.** Writes go to memory and are flushed as sorted files, which is sequential and fast. A read may have to check several files (bloom filters let it skip most), and compaction costs background I/O.

</details>

### 4. In MongoDB, which write concern means an acknowledged write survives the primary failing right afterwards?

- A) `w: 0`
- B) `w: 1`
- C) `w: "majority"`
- D) `j: false`

<details><summary>Answer</summary>

**C.** A majority of members already hold the write, so whichever node becomes the new primary has it. With `w: 1`, a primary that crashes before replicating can lose an acknowledged write: it rolls the write back when it rejoins.

</details>

### 5. Explain it: what is a hot partition, and how do you avoid one?

<details><summary>Model answer</summary>

One shard gets far more traffic or data than the others, so it saturates while the rest sit idle. Classic causes: sharding by date (every new write lands on today's shard) or one celebrity key.

Avoid it with a high-cardinality, evenly used shard key, by hashing the key, and by splitting a known hot key with a suffix: writes spread across `key#1` to `key#8`, and reads gather them back. Watch per-shard load to catch it early.

</details>
