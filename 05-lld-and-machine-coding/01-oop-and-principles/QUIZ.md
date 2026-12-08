# Quiz: OOP, design principles, TypeScript

### 1. A `PaymentService` has `if (method === 'card') … else if (method === 'upi') …` and must be edited for every new payment method. Which principle does it break?

- A) Single responsibility
- B) Liskov substitution
- C) Open/closed
- D) Interface segregation

<details><summary>Answer</summary>

**C.** Code should be open to extension and closed to modification. Give each method its own class behind one interface (a strategy), and register new ones without touching existing code.

</details>

### 2. `Square extends Rectangle`, and setting a square's width also sets its height. Code that sets width 5 and height 4 and expects an area of 20 gets 16. Which principle is broken?

- A) Dependency inversion
- B) Liskov substitution
- C) Open/closed
- D) DRY

<details><summary>Answer</summary>

**B.** A subtype must work anywhere its parent is expected. Here a square can't stand in for a rectangle, so don't model it as one.

</details>

### 3. An `OrderService` receives a `PaymentGateway` interface in its constructor instead of creating `new CardGatewayClient()` itself. Which principle is this?

- A) Single responsibility
- B) Interface segregation
- C) Law of Demeter
- D) Dependency inversion

<details><summary>Answer</summary>

**D.** High-level code depends on an abstraction, and the concrete client is passed in. That also makes the service easy to test with a fake gateway.

</details>

### 4. What does "composition over inheritance" mean?

- A) Never use classes
- B) Use only interfaces
- C) Build behaviour by holding objects that each do part of the job, rather than inheriting from a base class
- D) Use multiple inheritance

<details><summary>Answer</summary>

**C.** Deep inheritance trees break when a parent changes. Composing small parts lets you swap one at runtime and avoids inheriting behaviour you don't want.

</details>

### 5. Explain it: interface or abstract class in TypeScript. When do you pick each?

<details><summary>Model answer</summary>

An **interface** is a contract with no code. It exists only at compile time, and a class can implement many. Use it for capabilities and for the boundaries between parts, such as `PaymentGateway`.

An **abstract class** can hold shared code, state and a constructor, and it exists at runtime, but a class can extend only one. Use it when subclasses really share an implementation, as in the Template Method pattern.

</details>
