# Authentication, authorisation and security

> About 1 week

## Study

- [ ] Authentication vs authorisation, and where each is enforced
- [ ] Sessions (cookies with HttpOnly, Secure, SameSite) vs JWT (structure, signing, expiry, access plus refresh rotation, revocation)
- [ ] OAuth 2.0 authorization-code flow with PKCE, client credentials, OpenID Connect
- [ ] Access control: RBAC, ABAC, and object-level checks (can *this* user touch *this* record?)
- [ ] Password storage (bcrypt or Argon2, salts); secret and key management; encryption of personal data at rest
- [ ] OWASP API Security Top 10: broken object-level authorisation, broken function-level authorisation, broken authentication, unrestricted resource consumption, SSRF
- [ ] Classic web attacks: SQL injection and NoSQL operator injection, XSS, CSRF; what CORS does and does not protect
- [ ] Rate limiting and brute-force protection; webhook signature verification; file-upload validation

## Resources

- [OWASP API Security Top 10](https://owasp.org/API-Security/) (2023)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org): Authentication, Authorization, Session Management, Password Storage
- [OAuth 2.0 Simplified](https://www.oauth.com) by Aaron Parecki (free)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security) (free): the access-control and authentication labs

## Hands-on

- [ ] Sign-up and login with Argon2 or bcrypt, a short-lived access token, a refresh token that rotates, and a logout that actually revokes
- [ ] Role checks in middleware, plus an object-level check: user A is refused user B's order, by ID
- [ ] Attack your own API and keep each attack as a test: another user's record by ID, a reused refresh token, a brute-forced login, `' OR '1'='1` against a deliberately string-built SQL query, and a login body of `{"password": {"$ne": null}}` against a deliberately naive MongoDB login
- [ ] Switch to cookie sessions, demonstrate CSRF from another origin, then stop it with `SameSite` and a CSRF token
- [ ] If time allows: "Sign in with Google" using the authorization-code flow with PKCE

## Done when

- [ ] Every endpoint has a named server-side check, each attack is a test that failed before the fix, and you can draw the authorization-code flow with PKCE from memory
