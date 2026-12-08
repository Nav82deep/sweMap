# Indexes and query plans

> About 1 week

## Study

- [ ] Structures: B-tree and B+ tree, hash index, LSM-tree, clustered vs secondary index, inverted index for text search
- [ ] Compound indexes: field order, the leftmost-prefix rule, MongoDB's ESR guideline (equality, sort, range)
- [ ] Choosing: selectivity, covering indexes and index-only scans, unique, partial and TTL indexes
- [ ] When an index is ignored: a function on the column, a leading wildcard, a type mismatch, low selectivity, `$ne` and `$nin`
- [ ] Cost: slower writes, memory, building an index on a live table
- [ ] PostgreSQL plans: `EXPLAIN ANALYZE`; sequential, index, index-only and bitmap heap scans; nested-loop, hash and merge joins
- [ ] MongoDB plans: `explain("executionStats")`, COLLSCAN vs IXSCAN, keys and documents examined vs returned
- [ ] Finding slow queries: `pg_stat_statements`, the slow-query log, MongoDB's profiler
- [ ] ORM habits that hurt: N+1 queries from `populate`, loading whole documents for three fields, `skip` pagination on large collections

## Resources

- [Use The Index, Luke!](https://use-the-index-luke.com) by Markus Winand (free)
- PostgreSQL docs, [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html); MongoDB docs, [The ESR Guideline](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/) and [Analyze Query Performance](https://www.mongodb.com/docs/manual/tutorial/analyze-query-plan/)
- DDIA, "Storage and Retrieval" chapter

## Hands-on

- [ ] On the store data, take six slow queries and record `EXPLAIN (ANALYZE, BUFFERS)` before and after an index: scan type, rows read, time
- [ ] Show each rule with a query of your own: compound index order and the leftmost prefix, an index-only scan, a function on the column defeating the index, a low-selectivity column being ignored
- [ ] Measure the price: insert 100 thousand rows with zero, three and six indexes on the table
- [ ] Load the same data into MongoDB. Turn a COLLSCAN into an IXSCAN, build one compound index by the ESR guideline, and compare documents examined with documents returned
- [ ] Write an N+1 with Mongoose `populate` in a loop, count the queries with `mongoose.set('debug', true)`, then fix it with one batched query
- [ ] Fetch page 10,000 of a sorted list with `OFFSET`, then with keyset pagination. Record both times

## Done when

- [ ] Given a query and an index, you can predict whether it's used before running `explain`, and your notes hold six before-and-after measurements
