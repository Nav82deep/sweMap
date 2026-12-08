# Running it: Docker, delivery, observability

> About 1 week, closer to 20 hours

## Study

- [ ] Shell fluency for operations: pipes, `grep`, `sed`, `awk`, `jq`, `curl`, `ssh`
- [ ] Docker: images, layers, multi-stage builds, volumes, networks, compose
- [ ] In front of the app: Nginx as a reverse proxy, timeouts, keep-alive, sticky sessions for WebSockets
- [ ] Delivery: CI pipeline (lint, test, build), rolling vs blue-green vs canary, rollbacks, database changes that are safe to deploy
- [ ] Configuration: environment variables, secrets, validation at boot, the twelve-factor rules
- [ ] Observability: logs vs metrics vs traces; structured logs with request IDs; the four golden signals (latency, traffic, errors, saturation); metrics (the Prometheus model), traces (OpenTelemetry), error tracking, dashboards and alerts
- [ ] Reliability targets: SLIs, SLOs, error budgets, health and readiness checks

## Resources

- MIT's [The Missing Semester](https://missing.csail.mit.edu) (free): the shell, data-wrangling and command-line lectures
- Docker's [Get started](https://docs.docker.com/get-started/) guide; [12factor.net](https://12factor.net)
- Google SRE book (free): [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/) and [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- The getting-started pages of the [Prometheus](https://prometheus.io/docs/introduction/overview/) and [OpenTelemetry](https://opentelemetry.io/docs/) docs

## Hands-on

- [ ] A Dockerfile with a multi-stage build, and Docker Compose for the API, the worker, PostgreSQL, Redis, RabbitMQ and Nginx
- [ ] Structured JSON logs (`pino`) with a request ID that follows a request into the worker
- [ ] A `/metrics` endpoint (`prom-client`), Prometheus and Grafana in Compose, and one dashboard showing the four golden signals, event-loop delay and queue depth
- [ ] Health and readiness endpoints. Restart one of two API containers under load and lose zero requests
- [ ] Validate configuration at boot: a missing variable stops the process with a clear message
- [ ] GitHub Actions on your repository: lint, test and build on every push
- [ ] Break something on purpose (a slow query, a blocked event loop, a dead dependency) and find it from the dashboard alone

## Done when

- [ ] When your service gets slow, you can say within five minutes whether it's the app, the database, a dependency or the machine, from the dashboard and not from guessing
