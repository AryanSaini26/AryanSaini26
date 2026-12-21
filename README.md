# Aryan Saini

I build backend systems and developer tools in Go and Python. I study computer science at Western University and have completed two software engineering internships each at RBC and CodeRise. I’m available for **Summer 2027**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

## Open source

**[Merged into Datadog’s Go client · #422](https://github.com/DataDog/datadog-go/pull/422)**

A fixed estimate for the sample rate could reject a metric that fit or let a packet exceed its size limit. I changed the client to measure and reuse the encoded bytes and added regression tests for both boundaries.

**[Proposed Go fix for Tesla Fleet Telemetry · #627](https://github.com/teslamotors/fleet-telemetry/pull/627)**

When a VIN channel also appeared in the subscriber list, Redis received the same message twice. My proposed fix preserves the other subscribers and sends one message per destination. [Ten race-enabled regression runs on my fork](https://github.com/AryanSaini26/fleet-telemetry/actions/runs/50859105956) passed.

[Selected proposals and tests](https://aryansaini.dev/#open-source) · [All upstream pull requests](https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAryanSaini26+-user%3AAryanSaini26)

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · What happens if the commit succeeds but the reply disappears?

**[Retry a bank import after a lost reply](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost)** · The fictional ledger already has nine entries. Retry the same two purchases and check that the count stays at nine. [Try paper trading](https://aryansaini.dev/#try-myfinance).

The Go service replayed 50,000 public Chicago payment records twice. PostgreSQL retained 50,000 ledger events with zero row mismatches. [Inspect the run and Grafana traces](https://github.com/AryanSaini26/MyFinance/tree/main/verification/production).

Four Go workers imported [1,000,000 synthetic transactions in 93.896 seconds](https://github.com/AryanSaini26/MyFinance/actions/runs/50891654941/job/157089183135) across 2,000 connections. Every row was checked after timing. [See how 64 retries leave one follow-up](https://aryansaini.dev/demo/myfinance/#reliability).

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Where should a developer start reading?

**[Search Stratum’s source](https://aryansaini.dev/demo/stratum/?symbol=search%2Flocalize.py%3A28)** · Inspect `rank_files` and trace its caller across a snapshot of 172 Python functions. [Try the three-function example](https://aryansaini.dev/#try-stratum).

Combining issue text with path and symbol clues put a changed file in the first five suggestions on **410 of 500 SWE-bench Verified issues**, up from 394 using issue text alone. [Compare the per-issue ranks](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/comparison.csv).

Incremental indexing matched full rebuilds after [100 batches of 1,000 total file operations](https://github.com/AryanSaini26/CodeAtlas/actions/runs/50894337208/job/157098380181), taking **18.046 seconds** versus **45.830 seconds**. [Reproduce the mixed-read race](https://aryansaini.dev/demo/stratum/#reliability).

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · How much can a passing test tell us?

**[Compare two recorded patches](https://aryansaini.dev/demo/codetrials/?issue=sympy__sympy-23950&a=20250415_openhands&b=20250612_trae)** · Both passed four regression tests. Only one passed the repair test. [Try the scripted review](https://aryansaini.dev/#try-codetrials).

I reproduced all 50 published verdicts on ten selected SymPy issues using the official SWE-bench harness. [Inspect the recorded outcomes](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/official/comparison.json). In a separate [HumanEvalPack audit](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/expanded-audit.json), three patches that passed standard tests produced 723 wrong outputs on additional inputs.

I bounded capture of stdout and stderr on Linux. In a [32 MiB output test](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/runtime/capture.py), median peak Python allocations in the parent fell from **80.04 MiB to 5.00 MiB**. [Try five baseline outcomes](https://aryansaini.dev/demo/codetrials/#reliability).
