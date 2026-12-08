# Testing and architecture styles

> About 1 week

## Study

- [ ] Unit vs integration vs end-to-end, and what belongs where
- [ ] Mocks, stubs, fakes, and when mocking hides the defect
- [ ] Integration tests against a real database (in-memory or containerised)
- [ ] Flaky tests: causes (shared state, time, ordering, network) and cures
- [ ] What a meaningful load test looks like
- [ ] Architecture styles: monolith, modular monolith, microservices and the cost of each; layered and hexagonal architecture; event-driven architecture; CQRS as a concept
- [ ] Writing decisions down: architecture decision records

## Resources

- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) on martinfowler.com
- [k6 docs](https://grafana.com/docs/k6/latest/); [Testcontainers for Node](https://node.testcontainers.org)
- Martin Fowler, [Microservices](https://martinfowler.com/articles/microservices.html) and [MonolithFirst](https://martinfowler.com/bliki/MonolithFirst.html)
- Michael Nygard, [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

## Hands-on

- [ ] Unit tests for the pure logic in your API, integration tests against a real PostgreSQL in a container, and one end-to-end test over HTTP
- [ ] Find a case where a mock passes and the real thing fails (a unique-index violation is a good one), and test it against the real database
- [ ] Write a flaky test three ways (shared state, real time, test order), then cure each
- [ ] Load test with k6: ramp the request rate until p95 doubles, record that capacity figure and name the bottleneck
- [ ] Write two architecture decision records for choices you made earlier in this phase

## Done when

- [ ] The suite is green on every run, CI runs it, and you can state the capacity of your service with the graph to back it
