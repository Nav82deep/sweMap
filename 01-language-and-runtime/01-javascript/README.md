# JavaScript, properly

> About 1 week

## Study

- [ ] Types and coercion, `==` vs `===`, value vs reference
- [ ] Scope, hoisting and closures; `this`, and what `call`, `apply`, `bind` and arrow functions do to it
- [ ] Prototypes and classes; CommonJS vs ES modules
- [ ] Callbacks, promises (`all`, `allSettled`, `race`, `any`), async/await, how errors propagate
- [ ] The event loop: call stack, tasks vs microtasks, Node's phases (timers, pending callbacks, poll, check, close), and where `process.nextTick` and promise callbacks run
- [ ] Async bugs to recognise on sight: a promise nobody awaits, `forEach` with an async callback, a `catch` that swallows the error, sequential awaits that should be parallel, unhandled rejections
- [ ] Iterators, generators and `for await`, enough to read stream code

## Resources

- [Namaste JavaScript](https://www.youtube.com/@akshaymarch7) by Akshay Saini (YouTube, seasons 1 and 2): execution context, hoisting, scope, closures, the event loop, promises, async/await, `this`. Start here
- [javascript.info](https://javascript.info), part 1, to fill the gaps: types and coercion, prototypes and classes, modules, iterators and generators
- Node.js docs, [The Node.js Event Loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick): Node's own phases, `process.nextTick` and `setImmediate`, which a browser-focused series leaves out

## Hands-on

- [ ] Write ten snippets mixing `setTimeout`, `setImmediate`, `process.nextTick`, a resolved promise and `await`. Predict each print order on paper before you run it
- [ ] Implement from a blank file: `Promise.all`, `promisify`, `retry` with exponential backoff, and `mapLimit(items, limit, fn)`, which never runs more than `limit` calls at once
- [ ] Write each of the five async bugs on purpose, watch it misbehave, then fix it

## Done when

- [ ] You predict the print order of a snippet you haven't seen, and can write `mapLimit` in fifteen minutes without looking
