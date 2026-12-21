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

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a worker restart without duplicating payments?

The Go service [replayed 50,000 public Chicago payments twice](https://github.com/AryanSaini26/MyFinance/tree/main/verification/production) with zero row mismatches. I then stopped a worker during a sync. Its replacement recovered the payment automatically after **121.2 seconds**. An exit after commit required **zero additional writes**.

Prepared statements raised median throughput **61.5%** in a [four-worker PostgreSQL comparison](https://github.com/AryanSaini26/MyFinance/blob/main/docs/paired-sync.md) and **28.1%** in a separate local repeat. Each used five paired trials of 10,000 synthetic rows per load.

[Compare queue policies](https://aryansaini.dev/demo/myfinance/#experiment) · [Retry a lost response](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Crash, rollout and replication tests](https://aryansaini.dev/work/myfinance/#experiment)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Where should a developer start reading?

Combining text, identifiers and traceback paths raised first-result hits from **238 to 271** on 500 SWE-bench Verified reports. The gains concentrated in reports containing Python paths. Without a path, first hits fell from 162 to 160. On 100 commit subjects from four other repositories, Stratum scored 58 first hits versus 57 for BM25.

[Try two timed searches](https://aryansaini.dev/demo/stratum/#experiment) · [Review the raw comparisons](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/GENERALIZATION.md) · [Reproduce a mixed read](https://aryansaini.dev/demo/stratum/#reliability)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a passing test miss?

[Extra checks](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/expanded-audit.json) caught **723 incorrect outputs across three patches** that passed standard tests. In a separate study, 494 of 498 scorable archived verdicts agreed with published labels. Four disagreed and two more logs could not be scored.

I added cancellation during pipe reads and exit waits, then tested cleanup with quiet, noisy and child processes. [Inspect disputed verdicts](https://aryansaini.dev/demo/codetrials/#experiment) · [Compare two patches](https://aryansaini.dev/demo/codetrials/?issue=sympy__sympy-23950&a=20250415_openhands&b=20250612_trae) · [Review the cancellation and memory tests](https://github.com/AryanSaini26/CodeTrials/blob/main/ADVISORY.md)
