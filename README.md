# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University and am looking for a **Summer 2027 software engineering internship**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

- **RBC · two internships.** I built a Python service with HR and Data Science that helped 3,000+ employees verify AI answers against HR policies. Per-user caching cut p95 latency from 1.8 seconds to 630 ms on 1,000 repeat searches. I also built a device certification dashboard that cut manual triage 80% in tests.
- **CodeRise · two internships.** I automated EC2 setup with Terraform and Docker and added API and data pipeline tests in Jenkins. Deployment failures fell from 12% to 4% across six services.

## Merged open source

- **Datadog** · Fixed [Go packet sizing](https://github.com/DataDog/datadog-go/pull/422), [a shutdown race in Java](https://github.com/DataDog/java-dogstatsd-client/pull/359) and [a redundant DNS lookup in Ruby](https://github.com/DataDog/dogstatsd-ruby/pull/341) across three metrics clients.
- **Sourcegraph** · Fixed [go-diff’s handling of Git signatures](https://github.com/sourcegraph/go-diff/pull/108) so a signature separator no longer counts as a deleted line.
- **DuckDB** · Added [timestamp bounds checks](https://github.com/duckdb/duckdb-go/pull/276) to prevent nanosecond overflow in the Go client.

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a bank sync recover safely?

I built a Go service that commits ledger entries and sync cursors together in PostgreSQL. I [replayed 50,000 public payments twice](https://github.com/AryanSaini26/MyFinance/actions/runs/51102673671) with **zero duplicates and zero row mismatches**. In a [separate restore test](https://github.com/AryanSaini26/MyFinance/actions/runs/51102673442), workers recovered 12 interrupted imports on a fresh host.

My [two-process scheduling experiment](https://github.com/AryanSaini26/MyFinance/tree/main/verification/fair) eliminated 1,278 busy retries across 12 paired trials. At the highest skew, other requests waited longer. That kept the queue experimental.

[Retry a bank sync](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Trace a budget correction](https://aryansaini.dev/demo/myfinance/#replay) · [Check 10,000 revisions](https://github.com/AryanSaini26/MyFinance/tree/main/verification/decision)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which file should I read first?

I combined BM25 with identifier and traceback evidence. A changed file appeared in the first ten results for **602 of 680 SWE-bench issues**, up from 578. In [56 additional issues](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/SIGNALS.md), reranking with symbol definitions and imports raised first hits from 29 to 34. Plain BM25 still led on reports without paths.

[Search a snapshot](https://aryansaini.dev/demo/stratum/) · [Check all 680 ranks](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/equal_budget.csv) · [Try timed search](https://aryansaini.dev/demo/stratum/#experiment)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a higher pass count hide?

I compared patch selectors on **164 Python tasks**. Passes rose from 61 to 67, hiding eight gains and two regressions. My [advisory check](https://github.com/AryanSaini26/CodeTrials/pull/12) tests 625 combinations of task outcomes against a separate decision table. These are generated cases. Independent review outcomes are still unknown.

[Review both regressions](https://aryansaini.dev/demo/codetrials/#decision) · [Inspect missed defects](https://aryansaini.dev/demo/codetrials/?reading=3#decision) · [Reproduce the Java results](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/review/TRIAGE.md)
