# I/O, Linux and networking basics

> About 1 week

## Study

- [ ] Files and I/O: file descriptors, inodes, hard vs soft links, `fsync`
- [ ] Blocking vs non-blocking vs asynchronous I/O; I/O multiplexing with `select`, `poll`, `epoll` (the core of Node and Nginx)
- [ ] IPC: pipes, sockets, shared memory, signals
- [ ] Diagnostics: `ps`, `top`, `lsof`, `ss`, `strace`; reading load average and memory
- [ ] Network models: the TCP/IP layers, OSI as vocabulary, the life of a packet
- [ ] Addressing: MAC vs IP, ARP, IPv4, subnets and CIDR, NAT, `ping`, `traceroute`
- [ ] DNS: the resolution hierarchy (root, TLD, authoritative), record types (A, AAAA, CNAME, MX, TXT), TTL and caching
- [ ] Transport: ports and sockets; UDP; TCP three-way handshake, four-way teardown, sequence and acknowledgement numbers, retransmission
- [ ] TCP flow control (sliding window) vs congestion control (slow start, AIMD)

## Resources

- [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/), chapter 36 (I/O devices) and chapters 39–40 (files and file systems)
- Netflix tech blog, [Linux Performance Analysis in 60,000 Milliseconds](https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55)
- [High Performance Browser Networking](https://hpbn.co) by Ilya Grigorik (HPBN, free): the TCP and UDP chapters
- Kurose and Ross, *Computer Networking: A Top-Down Approach*, "Transport Layer" chapter

## Hands-on

- [ ] Write a TCP echo server with Node's `net` module. Connect with `nc`, then find the listening socket and the connection with `ss` and `lsof`
- [ ] Capture the handshake and teardown of one connection with `tcpdump` or Wireshark, and label every packet
- [ ] `strace` a Node process while it serves a request. Find `epoll_wait` or `epoll_pwait`, `accept`, `read` and `write` in the output
- [ ] Run `dig +trace` on a domain and write down which server answered at each step
- [ ] Open 10,000 idle connections to your echo server and record the memory used. If you hit a limit first, find out which one it was

## Done when

- [ ] You can explain what `epoll` gives Node that a thread per connection doesn't, and what it costs
