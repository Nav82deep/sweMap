# Quiz: JavaScript, properly

### 1. What does this print?

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```

- A) `1 4 3 2`
- B) `1 2 3 4`
- C) `1 4 2 3`
- D) `1 3 4 2`

<details><summary>Answer</summary>

**A.** Synchronous code runs first (`1`, `4`). Then the microtask queue drains (`3`, the promise callback) before the next macrotask (`2`, the timer).

</details>

### 2. What does this print?

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i));
}
```

- A) `0 1 2`
- B) `undefined undefined undefined`
- C) `2 2 2`
- D) `3 3 3`

<details><summary>Answer</summary>

**D.** `var` is function-scoped, so all three callbacks share one `i`, and they run after the loop has finished and left it at `3`. With `let`, each iteration gets its own binding and it prints `0 1 2`.

</details>

### 3. When does `done` print?

```js
[1, 2, 3].forEach(async n => { await save(n); });
console.log('done');
```

- A) After all three saves finish
- B) Before any save finishes
- C) After the first save finishes
- D) Never, because it throws

<details><summary>Answer</summary>

**B.** `forEach` ignores the promises the async callback returns, so nothing waits for them. Use `for...of` with `await` to run them one at a time, or `await Promise.all(items.map(save))` to run them together.

</details>

### 4. Explain it: what does `Promise.all` do when one promise rejects, and when would you use `Promise.allSettled` instead?

<details><summary>Model answer</summary>

`Promise.all` rejects as soon as any input rejects, with that error. The other promises are not cancelled (promises can't be): they keep running, and their results are thrown away.

Use `allSettled` when you need every outcome, such as sending 50 notifications and then reporting which ones failed. It never rejects; it resolves with `{ status, value }` or `{ status, reason }` for each input.

</details>

### 5. Explain it: what is a closure? Give an example that isn't a counter.

<details><summary>Model answer</summary>

A closure is a function together with the variables that were in scope where it was created. The function keeps those variables alive after the outer function has returned.

```js
function memoize(fn) {
  const cache = new Map();
  return x => {
    if (!cache.has(x)) cache.set(x, fn(x));
    return cache.get(x);
  };
}
```

The returned function keeps `cache` alive, and nothing else can reach it. The cost: anything a closure references can't be garbage-collected while the closure lives, which makes closures a common source of memory leaks.

</details>
