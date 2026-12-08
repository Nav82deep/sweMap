# Data layer

> About 6 weeks

Where most correctness and performance problems live. SQL and modelling first, then how indexes and query plans work, then what concurrency does to data, then the copies of it: replicas and caches.

The store database you design in the first topic is reused by every later topic here and by the whole backend engineering phase. Keep its schema and seed script in `store-db/` in this folder.

## Topics

1. [SQL and data modelling](01-sql-and-modelling/)
2. [Indexes and query plans](02-indexes-and-query-plans/)
3. [Transactions and concurrency](03-transactions/)
4. [Storage, replication and partitioning](04-replication-and-partitioning/)
5. [Caching and Redis](05-caching-and-redis/)
