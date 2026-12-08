# Quiz: SQL and data modelling

### 1. `orders.user_id` contains one `NULL`. What does this return?

```sql
SELECT * FROM users
WHERE id NOT IN (SELECT user_id FROM orders);
```

- A) Users with no orders
- B) No rows
- C) Every user
- D) An error

<details><summary>Answer</summary>

**B.** `id NOT IN (1, 2, NULL)` means `id <> 1 AND id <> 2 AND id <> NULL`, and `id <> NULL` is unknown, never true, so no row qualifies. Use `NOT EXISTS`, which handles `NULL` the way you expect.

</details>

### 2. Some emails are `NULL`. How do `COUNT(*)` and `COUNT(email)` differ?

- A) They always return the same number
- B) `COUNT(email)` counts distinct emails
- C) `COUNT(*)` counts every row; `COUNT(email)` skips rows where email is `NULL`
- D) `COUNT(*)` skips rows that contain any `NULL`

<details><summary>Answer</summary>

**C.** `COUNT(column)` counts non-null values. For distinct values you need `COUNT(DISTINCT email)`.

</details>

### 3. Which function ranks the scores 100, 90, 90, 80 as 1, 2, 2, 3?

- A) `ROW_NUMBER()`
- B) `RANK()`
- C) `NTILE(4)`
- D) `DENSE_RANK()`

<details><summary>Answer</summary>

**D.** `RANK()` gives 1, 2, 2, 4 (it skips a number after a tie) and `ROW_NUMBER()` gives 1, 2, 3, 4.

</details>

### 4. A table `order_items(order_id, product_id, product_name)` has the key `(order_id, product_id)`, and `product_name` depends only on `product_id`. Which normal form does it break first?

- A) 2NF
- B) 1NF
- C) BCNF only
- D) None

<details><summary>Answer</summary>

**A.** A non-key column depends on part of a composite key: a partial dependency. Rename a product and you must update every order row that mentions it. Move `product_name` to `products`.

</details>

### 5. Explain it: write "top 3 products by revenue in each category" and explain how it works.

<details><summary>Model answer</summary>

```sql
SELECT category, product_id, revenue
FROM (
  SELECT p.category, p.id AS product_id,
         SUM(oi.quantity * oi.unit_price) AS revenue,
         ROW_NUMBER() OVER (
           PARTITION BY p.category
           ORDER BY SUM(oi.quantity * oi.unit_price) DESC
         ) AS rn
  FROM order_items oi
  JOIN products p ON p.id = oi.product_id
  GROUP BY p.category, p.id
) ranked
WHERE rn <= 3;
```

Window functions run after `GROUP BY`, so `ROW_NUMBER` can order by the aggregate. The filter goes in an outer query because `WHERE` runs before window functions. Use `DENSE_RANK` if tied products should share a place.

</details>
