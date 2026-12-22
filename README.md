# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University and am looking for a **Summer 2027 software engineering internship**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

- **RBC · two internships.** I built a Python service with HR and Data Science that helped 3,000+ employees verify AI answers against HR policies. Per-user caching cut p95 latency from 1.8 seconds to 630 ms on 1,000 repeat searches. I also built a device certification dashboard that cut manual triage 80% in tests.
- **CodeRise · two internships.** I automated EC2 setup with Terraform and Docker and added API and data pipeline tests in Jenkins. Deployment failures fell from 12% to 4% across six services.

## Open source

**[Merged into Datadog’s Go client · #422](https://github.com/DataDog/datadog-go/pull/422)**

A fixed estimate for the sample rate could reject a metric that fit or let a packet exceed its size limit. I changed the client to measure and reuse the encoded bytes and added regression tests for both boundaries.

**[Proposed Go fix for Tesla Fleet Telemetry · #627](https://github.com/teslamotors/fleet-telemetry/pull/627)**

When a VIN channel also appeared in the subscriber list, Redis received the same message twice. My proposed fix preserves the other subscribers and sends one message per destination. [Ten race-enabled regression runs on my fork](https://github.com/AryanSaini26/fleet-telemetry/actions/runs/50859105956) passed.

[Selected proposals and tests](https://aryansaini.dev/#open-source) · [All upstream pull requests](https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAryanSaini26+-user%3AAryanSaini26)

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Why did a saved budget change?

[Decision Replay](https://aryansaini.dev/demo/myfinance/#replay) traces an over-budget month to a late purchase. I used Go and PostgreSQL to group linked corrections and find the first revision that changed the verdict. A separate Python model checked [10,000 revisions across 100 synthetic histories](https://github.com/AryanSaini26/MyFinance/tree/main/verification/decision).

I built a Go service that imports bank transactions into PostgreSQL. I interrupted 12 simulated imports by terminating their workers, restored the database on another runner and recovered **all 12 imports** from encrypted checkpoints. The workers made just 12 more fetches, one per unfinished page. I checked all 24 transactions and ledger events for duplicates and ownership.

In two 15-run tests, a second worker cut p95 completion time for 24 healthy feeds by **62% and 68%** while one bank stalled. All 750 simulated imports reconciled.

[Step through recovery](https://aryansaini.dev/demo/myfinance/?reading=6#decision) · [Cross-runner test](https://github.com/AryanSaini26/MyFinance/actions/runs/50939010566) · [First run](https://github.com/AryanSaini26/MyFinance/blob/main/verification/isolation.csv) · [Repeat](https://aryansaini.dev/assets/feed-repeat.csv)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which file should I read first?

I built a code search engine that ranks source files from a bug report. I replayed **680 reports** at their original Git revisions. Combining text, identifiers and traceback paths found a file from the fix in the first ten suggestions for 602 reports, up from 578 with BM25. It gained 34 matches and lost ten.

Incremental indexing cut rebuild time **61–65%** in three replays of 1,000 edits. Each batch matched a full rebuild.

[Compare rankings](https://aryansaini.dev/demo/stratum/#decision) · [Inspect first-result losses](https://aryansaini.dev/demo/stratum/?reading=5#decision) · [Try two searches](https://aryansaini.dev/demo/stratum/#experiment) · [Reproduce the comparison](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/EQUAL_BUDGET.md)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Which patches need closer review?

I built a CLI that tests AI-generated fixes in isolated Git worktrees and compares patch rankings. Across 164 Python tasks, the pass count rose from 61 to 67, hiding **eight gains and two regressions**. Additional tests found 723 wrong outputs across three patches that passed the standard tests.

I also checked a lightweight review tool against 571 externally labeled Java patches. Of 145 alerts, 108 identified overfitting. The rules missed 261 cases, so the tool prioritizes review and never approves a patch.

[Inspect false alarms and misses](https://aryansaini.dev/demo/codetrials/?reading=3#decision) · [Why 68 tasks had no patch](https://aryansaini.dev/demo/codetrials/?reading=4#decision) · [Review the 164 tasks](https://aryansaini.dev/demo/codetrials/?reading=1#decision) · [Reproduce the Java results](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/review/TRIAGE.md)
