# Software Engineering Roadmap

A study path from JavaScript internals to system design, split into phases and topics. Each topic folder holds its plan in `README.md`, practice questions in `QUIZ.md`, and the notes written while studying it in `NOTES.md`. A small app shows the whole path, ticks items off, runs the quizzes and keeps the notes.

> **Not in here:** DSA. It runs as a separate daily habit, two problems a day. Once a week, do two of them typed, on a 60-minute clock, explaining out loud: that is the format interviews use.

## Run the app

Needs Node.js 18 or later. There is nothing to install.

```
node app/server.js
```

Then open http://127.0.0.1:4321 (set `PORT` for another port). Ticks are saved into each topic's `README.md` and notes into its `NOTES.md`, so all progress lives in plain files you can commit. The **Revision** tab shows every topic's notes in one place. The app loads its font from Google Fonts; offline, it falls back to the system font.

`node app/test.js` checks the app's two safety rules: only topic files can be written, and only this machine can connect.

## Put it online

The same page also works as a static site. Online, each visitor's ticks and notes stay in their own browser: nobody signs up, and nobody sees or changes anyone else's progress.

1. Push this folder to GitHub.
2. Import the repository on [Vercel](https://vercel.com/new). `vercel.json` already tells it to build with `node app/server.js --build` and publish `dist/`.

The site starts every visitor blank. The ticks and notes in the files are yours: you edit them by running the app locally, and anyone can read them on GitHub. Browser storage is lost if a visitor clears their site data, so the site's home page offers a backup download.

## How each topic works

| Part | What it is |
| :--- | :--- |
| **Study** | The mini topics |
| **Resources** | A short list, in the order to use them |
| **Hands-on** | Something you build, break or measure on your own machine, to prove you understood |
| **Quiz** | Multiple-choice and explain-it questions from `QUIZ.md`, answers hidden until you check |
| **Done when** | The test that says the topic is finished |

1. **Tick a box only for something you ran, built, measured or explained without notes.** Reading or watching doesn't count.
2. **A topic ends when its "Done when" passes,** not when the calendar says so.
3. **Every hands-on task ends with a number or a demo you can re-run,** recorded in the topic's notes.
4. **Type the code yourself.** Code you didn't write is code you can't defend in an interview.
5. **Answer the explain-it questions out loud** before opening the model answer.
6. **Write notes in your own words.** Copied text teaches nothing.

## The path

| Phase | Topics | Time | You build |
| :--- | :--- | :--- | :--- |
| [1. Language and runtime](01-language-and-runtime/) | JavaScript, Node internals | ~2 weeks | Promise utilities, a server you profiled and load-tested |
| [2. CS core](02-cs-core/) | Processes and memory, concurrency, I/O and networking, TLS and HTTP | ~4 weeks | Race and deadlock demos, a TCP server, Nginx in front of WebSockets |
| [3. Data layer](03-data-layer/) | SQL and modelling, indexes, transactions, replication, caching | ~6 weeks | A seeded store database, measured index fixes, concurrency tests, a cache with invalidation |
| [4. Backend engineering](04-backend-engineering/) | Security, API design, queues and resilience, running it, testing | ~5 weeks | One small API with auth, idempotency, a worker, metrics and CI |
| [5. LLD and machine coding](05-lld-and-machine-coding/) | OOP, patterns, eight builds, capstone | ~7 weeks | Eight timed builds and a wallet-and-ledger service |
| [6. System design](06-system-design/) | Building blocks, theory, method, twelve case studies | ~6 weeks | Three small implementations, a design document, twelve practised designs |
| [7. Convert it](07-convert-it/) | CV, stories, mocks | ~2 weeks | CV, deep-dive write-ups, mock interviews |

Times assume 15–18 study hours a week: about 32 weeks in all. At 22 hours a week it is about 24 weeks; at 30, about 18.

**Why this order.** It follows dependency. The runtime comes first because every hands-on task is written in it. Operating-system concurrency comes before database transactions, and networking before security and API design. The data and backend phases come before the capstone that uses them all. System design is last because it is assembled from every earlier phase.

*Designing Data-Intensive Applications* (DDIA) is cited by chapter title, because chapter numbers differ between editions. If your copy has no "Partitioning" chapter, it is the one called "Sharding".

## Hands-on setup

- **Where code goes:** a `code/` folder inside the topic. Two projects span a whole phase and live at the phase level: the store database in `03-data-layer/store-db/` and the API in `04-backend-engineering/api/`
- **Tools:** Node.js LTS and Docker. Run PostgreSQL, Redis and MongoDB in Docker; MongoDB as a replica set, because transactions need one
- **Linux:** the CS core tasks need a Linux shell. A Docker container is enough; start it with `--cap-add=SYS_PTRACE` so `strace` works

## Layout

```
README.md                    this file
vercel.json                  how Vercel builds the online version
app/                         the app: server.js, index.html, test.js
01-language-and-runtime/
  README.md                  what the phase covers and why it comes here
  01-javascript/
    README.md                the plan: study, resources, hands-on, done when
    QUIZ.md                  practice questions, answers folded away
    NOTES.md                 your notes, shown in the app's Revision tab
    code/                    your hands-on code, created when you start
  02-node-internals/
  ...
07-convert-it/
```

Phases and topics are folders named like `03-data-layer`: two digits, a hyphen, lowercase words. The app picks up any you add, as long as the topic folder has a `README.md`.

## Start fresh

Forked this and want a blank copy? Run:

```
node app/server.js --reset
```

It asks you to type `RESET`, then empties every `NOTES.md` back to its headings and unticks every box. The plans and quizzes are unchanged.

## Deliberately left out

Compilers, computer architecture, theory of computation, Kubernetes internals and frontend. Add one only if a target company is known to ask for it.
