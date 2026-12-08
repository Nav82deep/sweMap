# Quiz: TLS, HTTP, real time and infrastructure

### 1. In TLS, what is public-key (asymmetric) cryptography used for?

- A) Encrypting all the application data
- B) Proving the server's identity and agreeing on a shared key; the data itself is then encrypted with fast symmetric keys
- C) Compressing headers
- D) Checking the DNS answer

<details><summary>Answer</summary>

**B.** In TLS 1.3 the two sides agree on keys with ephemeral Diffie-Hellman, and the server proves who it is by signing with its certificate's private key. A symmetric cipher such as AES-GCM then encrypts the traffic.

</details>

### 2. What does HTTP/2 multiplexing fix that HTTP/1.1 keep-alive doesn't?

- A) Reusing one TCP connection for several requests
- B) Head-of-line blocking at the HTTP level: many requests and responses interleave on one connection
- C) Packet loss
- D) The cost of the TLS handshake

<details><summary>Answer</summary>

**B.** Keep-alive reuses a connection, but for one request at a time. HTTP/2 interleaves many streams on it. A lost TCP packet still stalls every stream, which is what HTTP/3 over QUIC fixes.

</details>

### 3. What does CORS protect?

- A) Your server from malicious requests
- B) Data while it travels over the network
- C) It fully prevents CSRF
- D) Your users: it stops a page from another origin reading your API's responses in their browser

<details><summary>Answer</summary>

**D.** Browsers enforce CORS; `curl` ignores it, and your server still receives the requests. Simple cross-site requests are still sent, only their responses can't be read, which is why CORS is not CSRF protection.

</details>

### 4. Which kind of load balancer can send `/api/*` and `/static/*` to different backends?

- A) Layer 4
- B) Both equally
- C) Layer 7
- D) Neither

<details><summary>Answer</summary>

**C.** A layer-4 balancer sees only IP addresses and ports. A layer-7 balancer reads the HTTP request, so it can route on path, host, headers or cookies.

</details>

### 5. Explain it: what happens when you type a URL and press Enter?

<details><summary>Model answer</summary>

1. The browser parses the URL and checks its HSTS list to decide on HTTPS.
2. DNS: the browser cache, the operating system cache, then a resolver that asks the root, TLD and authoritative servers for the IP.
3. A TCP handshake (or QUIC), then a TLS handshake: certificate check and key agreement.
4. The HTTP request goes through a CDN or load balancer to a reverse proxy, then the app, which may call a cache and a database.
5. The response comes back; the browser parses the HTML, fetches CSS, JavaScript and images, often over the same connection, and renders.

At each step, name what can fail: no DNS answer, an expired certificate, a 502 from the proxy, a timeout to the database.

</details>
