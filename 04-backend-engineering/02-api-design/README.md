# API design

> About 1 week

## Study

- [ ] REST: resources and naming, methods, safe vs idempotent, status codes
- [ ] Contracts: request validation, one error format, OpenAPI
- [ ] Collections: offset vs cursor pagination, filtering, sorting, a limit on every list
- [ ] Evolution: versioning, backward compatibility, deprecation
- [ ] Safe retries: idempotency keys, deduplicating webhooks and double-clicks
- [ ] Rate-limiting algorithms: token bucket, leaky bucket, fixed and sliding window
- [ ] Beyond request and response: webhooks (retries, signatures), long-running jobs (202 plus polling), server-sent events
- [ ] Alternatives and their costs: gRPC with protobuf, GraphQL and the N+1 problem

## Resources

- Google's [API Design Guide](https://cloud.google.com/apis/design); MDN, [HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- Stripe's [API reference](https://docs.stripe.com/api) as the worked example, and its engineering post [Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency)

## Hands-on

- [ ] Write the OpenAPI description for orders first (create, get, list, cancel), then build to it with request validation and one error format
- [ ] Cursor pagination over the million orders, with a hard limit. Compare it with offset pagination at a deep page
- [ ] Idempotency key on "create order": the same request fired twice in parallel creates one order and returns the same response both times. Keep it as a test
- [ ] Rate-limiting middleware: a token bucket in Redis, made atomic with a Lua script, tested from two server processes at once
- [ ] Send a webhook on "order paid", signed with HMAC and retried with backoff. Write the receiver that verifies the signature and ignores duplicates

## Done when

- [ ] You can answer "the client POSTs a payment, times out, and retries: what happens?" with your own code open
