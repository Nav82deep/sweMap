# SQL and data modelling

> About 1 week

## Study

- [ ] SQL basics: `SELECT`, `WHERE`, `ORDER BY`, `LIMIT`, `DISTINCT`, `CASE`, `COALESCE`
- [ ] Joins: inner, left, right, full, self, cross, and the anti-join (`NOT EXISTS`)
- [ ] Aggregation: `GROUP BY`, `HAVING`, `COUNT(*)` vs `COUNT(column)`
- [ ] Subqueries and CTEs: `IN` vs `EXISTS`, correlated subqueries, `WITH`, recursive CTEs
- [ ] Window functions: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, `LEAD`, running totals, `PARTITION BY`
- [ ] NULLs: three-valued logic and where it bites (`NOT IN`, `COUNT`, comparisons)
- [ ] Interview patterns: nth highest, top N per group, consecutive rows, gaps and islands
- [ ] Keys: primary, candidate, foreign, composite, surrogate vs natural
- [ ] Primary-key trade-offs: auto-increment vs UUIDv4 vs UUIDv7/ULID, and what a MongoDB ObjectId encodes
- [ ] Constraints: `NOT NULL`, `UNIQUE`, `CHECK`, foreign keys and `ON DELETE` behaviour
- [ ] Relationships: one-to-one, one-to-many, many-to-many with a junction table
- [ ] Normalisation (functional dependencies, 1NF, 2NF, 3NF, BCNF) vs deliberate denormalisation
- [ ] Document modelling: embed vs reference, unbounded arrays, the 16 MB document limit, schema design patterns

## Resources

- [SQLBolt](https://sqlbolt.com) (two days), then [LeetCode SQL 50](https://leetcode.com/studyplan/top-sql-50/) in the PostgreSQL dialect: about 20 minutes a day from here until it's finished. [StrataScratch](https://www.stratascratch.com) mediums if you want more
- Silberschatz, *Database System Concepts*, "Relational Database Design" chapter
- MongoDB docs, [Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/); the MongoDB blog series [Building with Patterns](https://www.mongodb.com/blog/post/building-with-patterns-a-summary)

## Hands-on

- [ ] Design a schema for an online store in PostgreSQL: users, products, orders, order items, payments. Give it primary and foreign keys, `NOT NULL`, `UNIQUE`, `CHECK`, and a decision on every `ON DELETE`
- [ ] Seed it with `generate_series`: 100 thousand users, a million orders, three million order items. Keep the schema and seed script in `store-db/` at the phase level; the rest of this phase and all of backend engineering reuse this data
- [ ] Write ten reporting queries against it, including top three products per category, customers with no orders, month-over-month revenue with `LAG`, and a running total
- [ ] Model the same store for MongoDB: what you embed, what you reference, and what each choice makes easy and hard

## Done when

- [ ] You can write "top 3 per group" and "users with no orders" cold, and defend every key and constraint in your schema
