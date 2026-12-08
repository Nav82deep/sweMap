# TLS, HTTP, real time and infrastructure

> About 1 week

## Study

- [ ] TLS 1.3 handshake: symmetric vs asymmetric keys, certificates and chains, SNI; mutual TLS
- [ ] HTTP/1.1 (keep-alive, head-of-line blocking) vs HTTP/2 (multiplexing, HPACK) vs HTTP/3 (QUIC)
- [ ] Browser rules: same-origin policy, CORS and preflight, cookies
- [ ] Real time and RPC: short and long polling, server-sent events, WebSockets, gRPC
- [ ] Infrastructure: forward vs reverse proxy, layer-4 vs layer-7 load balancing, balancing algorithms, health checks, CDN, API gateway

## Resources

- [HPBN](https://hpbn.co): the TLS, HTTP/1.x, HTTP/2, server-sent events and WebSocket chapters
- Kurose and Ross, "Application Layer" chapter
- [alex/what-happens-when](https://github.com/alex/what-happens-when), to check your answer to the URL question

## Hands-on

- [ ] Run `openssl s_client -connect <host>:443` against a real site. Read the certificate chain, the protocol version and the cipher
- [ ] `curl -v` one URL over HTTP/1.1 and then HTTP/2, and explain every difference in the output
- [ ] Build three tiny endpoints: long polling, server-sent events, WebSocket. Note what each costs the server per connected client
- [ ] Put Nginx in front of two copies of your server with Docker Compose. Kill one copy and watch Nginx route around it. Set a proxy timeout shorter than a slow endpoint and see what the client receives. Then proxy the WebSocket through it
- [ ] Trigger a CORS preflight from a page on another origin, then make it pass

## Done when

- [ ] You can talk for ten minutes on "what happens when you type a URL and press Enter", naming what can fail at each step
