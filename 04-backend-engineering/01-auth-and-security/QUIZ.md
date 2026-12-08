# Quiz: Authentication, authorisation and security

### 1. A logged-in user changes `/api/orders/1043` to `/api/orders/1044` and sees someone else's order. What is this?

- A) Broken authentication
- B) CSRF
- C) SQL injection
- D) Broken object-level authorisation (IDOR)

<details><summary>Answer</summary>

**D.** The server checked who the user is, but not whether this order belongs to them. It's first on the OWASP API Security Top 10. Fix: scope every query by owner, for example `findOne({ _id, userId: req.user.id })`.

</details>

### 2. Why store passwords with bcrypt or Argon2 rather than SHA-256?

- A) SHA-256 can be reversed
- B) SHA-256 output is too short
- C) bcrypt encrypts, so you can recover passwords when users forget them
- D) They are deliberately slow and salted, so guessing passwords from a leaked hash is expensive

<details><summary>Answer</summary>

**D.** SHA-256 is built to be fast, so a GPU tries billions of guesses a second. bcrypt and Argon2 have a tunable cost (Argon2 is also memory-hard), and a per-password salt defeats precomputed tables.

</details>

### 3. An attacker steals a JWT access token. What limits the damage?

- A) A short expiry, with refresh-token rotation and server-side revocation
- B) The token's signature
- C) Storing the token in `localStorage`
- D) The Base64 encoding of the payload

<details><summary>Answer</summary>

**A.** The signature stops tampering, not reuse. A JWT is valid until it expires, so keep access tokens short-lived (minutes), and make refresh tokens single-use and revocable on the server.

</details>

### 4. What does the `SameSite=Lax` cookie attribute mainly defend against?

- A) XSS
- B) CSRF
- C) SQL injection
- D) Clickjacking

<details><summary>Answer</summary>

**B.** The browser leaves the cookie off cross-site requests such as a `POST` from another site's form, while still sending it on top-level `GET` navigations. Keep state-changing actions off `GET` for this to hold.

</details>

### 5. Explain it: what is wrong with this login?

```js
const user = await User.findOne({ email: req.body.email, password: req.body.password });
```

<details><summary>Model answer</summary>

1. **Operator injection.** A body of `{ "email": "a@b.c", "password": { "$ne": null } }` matches the user without knowing the password. Check that both fields are strings before they reach the query.
2. **Plain-text passwords.** The query only works if passwords are stored as typed. Store a bcrypt or Argon2 hash, look the user up by email, and compare with the library.
3. **No brute-force protection.** Add rate limiting per account and per IP.

</details>
