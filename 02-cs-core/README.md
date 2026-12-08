# CS core

> About 4 weeks

Operating systems and networking, learned by poking at a running process. They come before the data layer because database transactions are operating-system concurrency again, and before backend engineering because security and API design sit on top of TCP, TLS and HTTP.

The hands-on tasks need a Linux shell. A Docker container is enough; start it with `--cap-add=SYS_PTRACE` so `strace` works.

## Topics

1. [Processes, scheduling and memory](01-processes-and-memory/)
2. [Concurrency](02-concurrency/)
3. [I/O, Linux and networking basics](03-io-and-networking/)
4. [TLS, HTTP, real time and infrastructure](04-tls-http-and-realtime/)
