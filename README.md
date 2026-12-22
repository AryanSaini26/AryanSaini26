# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University and am looking for a **Summer 2027 software engineering internship**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

At **RBC**, I built a policy search service with HR and Data Science that helped **3,000+ employees** check AI answers. Caching results per user cut p95 latency from 1.8 s to 630 ms on 1,000 repeat searches. At **CodeRise**, I automated cloud setup and added Jenkins tests that cut deployment failures from 12% to 4% across six services.

## Six merged contributions

- **Google** · Fixed [pagination in go-github](https://github.com/google/go-github/pull/4821) so clients keep reading when the next page appears in a separate HTTP Link header.
- **Datadog** · Fixed [Go packet sizing](https://github.com/DataDog/datadog-go/pull/422), [a shutdown race in Java](https://github.com/DataDog/java-dogstatsd-client/pull/359) and [a redundant DNS lookup in Ruby](https://github.com/DataDog/dogstatsd-ruby/pull/341) across three metrics clients.
- **Sourcegraph** · Fixed [go-diff’s handling of Git signatures](https://github.com/sourcegraph/go-diff/pull/108) so a signature separator no longer counts as a deleted line.
- **DuckDB** · Added [timestamp bounds checks](https://github.com/duckdb/duckdb-go/pull/276) to prevent nanosecond overflow in the Go client.

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a bank sync survive a crash?

I built a Go service that commits ledger entries and sync cursors together in PostgreSQL. I replayed [50,000 public payments twice](https://github.com/AryanSaini26/MyFinance/actions/runs/51127968716) with **zero duplicates**. In a [three-runner drill](https://github.com/AryanSaini26/MyFinance/actions/runs/51127968567), I recovered 12 interrupted imports, restored again and redelivered 24 payments. The ledger stayed unchanged.

[Retry a purchase](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Trace a budget correction](https://aryansaini.dev/demo/myfinance/#replay) · [Recovery tests](https://github.com/AryanSaini26/MyFinance/tree/main/verification/soak)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Where should I start reading?

I combined BM25 with identifiers and traceback paths. A file changed by the fix ranked in the top ten for **602 of 680 SWE-bench issues**, up from 578 with BM25 alone. With 8 KiB to show the code, one excerpt reached a changed line on 180 of 530 eligible issues. Splitting that space five ways dropped the count to 139.

[Search a snapshot](https://aryansaini.dev/demo/stratum/) · [Compare the four methods](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/CONTEXT.md) · [Reproduce the rankings](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/equal_budget.csv)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a higher pass count hide?

Across 164 Python tasks, a change in patch selection gained eight passes and **lost two**. For a separate study I trained a patch ranker on four Java projects and tested on the fifth, rotating through all five. With 145 review slots it flagged **124 overfitting patches**, up from 108 with fixed rules. It still missed 245, so I use it only to prioritize review.

[Inspect the regressions](https://aryansaini.dev/demo/codetrials/#decision) · [Check the Java results](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/review/PRIORITY.md) · [See the CI checks](https://github.com/AryanSaini26/CodeTrials/blob/main/ADVISORY.md)
