# Quiz: Design patterns

### 1. A checkout picks a pricing rule at runtime (flat, surge, discount) by passing in an object with a `price()` method. Which pattern is this?

- A) Observer
- B) Strategy
- C) Decorator
- D) Factory Method

<details><summary>Answer</summary>

**B.** A family of interchangeable algorithms behind one interface, chosen at runtime. It replaces a growing `if/else` on the rule type.

</details>

### 2. Express middleware, where each function either handles the request or calls `next()`, is closest to which pattern?

- A) Singleton
- B) Adapter
- C) Chain of Responsibility
- D) Command

<details><summary>Answer</summary>

**C.** The request passes along a chain of handlers, and each one decides whether to deal with it, pass it on, or both.

</details>

### 3. You make a third-party SMS client, which has `sendText(to, body)`, fit your app's `Notifier.notify(user, message)` interface. Which pattern is this?

- A) Facade
- B) Proxy
- C) Builder
- D) Adapter

<details><summary>Answer</summary>

**D.** An adapter converts one interface into the one your code expects. A facade puts a simpler interface over a whole subsystem; a proxy keeps the same interface and controls access to the object behind it.

</details>

### 4. `emitter.on('order:paid', sendReceipt)` is an example of:

- A) Strategy
- B) Template Method
- C) Builder
- D) Observer

<details><summary>Answer</summary>

**D.** Subscribers register for an event and are notified when it happens, and the emitter knows nothing about them.

</details>

### 5. Explain it: when is a Singleton a bad idea, and what do you do instead?

<details><summary>Model answer</summary>

It's global mutable state with a nicer name. Code reaches for it instead of receiving it, so dependencies are hidden; tests can't swap or reset it; and creating it at import time (a database connection, say) makes start-up order fragile.

Instead, create the object once at start-up and pass it to whatever needs it (dependency injection). In Node, a module's export is already one instance per process, so you rarely need the pattern at all.

</details>
