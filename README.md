# Aryan Saini

I build backend systems and developer tools in **Go and Python**. My projects test what happens when a provider stalls, a search misses or a patch passes the wrong tests. I study computer science at Western University and am available for **Summer 2027** internships.

- **RBC · two internships.** I built HR policy search for 3,000+ employees. Per-user caching cut p95 response time from 1.8 seconds to 630 ms on 1,000 repeat searches. A separate daily pipeline saved analysts 15 hours a week. On the device certification team, I improved API throughput 65% in a 50-client test.
- **CodeRise · two internships.** Terraform and Docker cut setup time 30% in tests. Jenkins checks reduced deployment failures from 12% to 4% across six services. Earlier, I cut p95 API latency 25% in a 100-user Locust test.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

## Open source

**[Merged into Datadog’s Go client · #422](https://github.com/DataDog/datadog-go/pull/422)**

A fixed estimate for the sample rate could reject a metric that fit or let a packet exceed its size limit. I changed the client to measure and reuse the encoded bytes and added regression tests for both boundaries.

**[Proposed Go fix for Tesla Fleet Telemetry · #627](https://github.com/teslamotors/fleet-telemetry/pull/627)**

When a VIN channel also appeared in the subscriber list, Redis received the same message twice. My proposed fix preserves the other subscribers and sends one message per destination. [Ten race-enabled regression runs on my fork](https://github.com/AryanSaini26/fleet-telemetry/actions/runs/50859105956) passed.

[Selected proposals and tests](https://aryansaini.dev/#open-source) · [All upstream pull requests](https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAryanSaini26+-user%3AAryanSaini26)

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can one slow bank hold up the rest?

I stalled one simulated feed for 1.5 seconds. A second Go worker let the other 24 finish first in every round. Median p95 completion time fell **68%**, from 2,255 to 722 ms. [All 375 imports reconciled across 15 PostgreSQL runs](https://github.com/AryanSaini26/MyFinance/blob/main/verification/isolation.csv) on one host.

In separate tests I replayed 50,000 public payments twice with no duplicates and cut contention retries from 5,110 to zero with per-connection scheduling. Prepared statements raised median throughput 61.5% in CI and 28.1% in a local repeat.

[Compare worker counts](https://aryansaini.dev/demo/myfinance/#decision) · [Retry a lost reply](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Check the recovery tests](https://github.com/AryanSaini26/MyFinance/blob/main/verification/RECOVERY.md)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which file should I read first?

I combined text, code identifiers and traceback paths to find a file changed by the fix on the first try in **271 of 500** SWE-bench Verified issues, up from 238. The improvement came from reports with a Python path. When the first five files miss, an optional second list adds up to five more. It recovered a match for 23 of 130 misses across 680 reports.

Incremental indexing cut rebuild time 60.6% across 1,000 historical file operations. All 100 batches matched a full rebuild.

[Explore the missed files](https://aryansaini.dev/demo/stratum/#decision) · [Try two timed searches](https://aryansaini.dev/demo/stratum/#experiment) · [Review the evidence](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/GENERALIZATION.md)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you ship the new patch ranking?

My comparison CLI found **eight gains and two regressions** when a model ranked patches across 164 Python tasks. The overall score rose from 61 to 67 full passes. Testing 60,913 additional inputs detected 723 incorrect outputs across three patches that passed standard tests.

I capped each output buffer at 1 MiB, reducing median peak Python allocations in the parent process 93.8% in a 32 MiB test.

[Inspect the regressions](https://aryansaini.dev/demo/codetrials/?reading=1#decision) · [Compare two recorded patches](https://aryansaini.dev/demo/codetrials/?issue=sympy__sympy-23950&a=20250415_openhands&b=20250612_trae) · [Run the comparison](https://github.com/AryanSaini26/CodeTrials/blob/main/src/codetrials/paired_review.py)
