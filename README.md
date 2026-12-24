# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University and am looking for a **Summer 2027 software engineering internship or new grad positions**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf?v=efca06b5f73a) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

At **RBC**, I built a search service with HR and Data Science that helped **3,000+ employees** check AI answers against HR policies. Caching results per user cut p95 latency from 1.8 s to 630 ms across 1,000 repeat searches. At **CodeRise**, I automated cloud setup and added Jenkins tests that cut deployment failures from 12% to 4% across six services.

## 9 merged pull requests across 5 organizations

- **Google** · Fixed [pagination in go-github](https://github.com/google/go-github/pull/4821) when the next page appears in a separate HTTP Link header.
- **Reddit** · Cleared [stale Kubernetes controller metrics](https://github.com/reddit/achilles-sdk/pull/155) after a resource moved between shards. [Why I kept the counters](https://github.com/reddit/achilles-sdk/pull/155#discussion_r5035102682).
- **DuckDB** · Prevented [partial parameter reuse after a failed bind](https://github.com/duckdb/duckdb-go/pull/277) and [nanosecond timestamp overflow](https://github.com/duckdb/duckdb-go/pull/276) in the Go client.
- **Datadog** · Fixed [a Java shutdown race](https://github.com/DataDog/java-dogstatsd-client/pull/359), [Go packet sizing](https://github.com/DataDog/datadog-go/pull/422), [a trace buffer limit](https://github.com/DataDog/dd-trace-go/pull/6240) and [a redundant Ruby DNS lookup](https://github.com/DataDog/dogstatsd-ruby/pull/341).
- **Sourcegraph** · Corrected [a Go diff parser](https://github.com/sourcegraph/go-diff/pull/108) that counted a Git signature separator as a deleted line.

[Inside the Datadog review](https://github.com/DataDog/dd-trace-go/pull/6240#discussion_r5035018169) · A reviewer spotted two paths my test missed. I added exact-fit and one-byte-over cases for all three paths. All three oversized cases failed before the fix. All six passed afterward.

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · What happens when a bank sends the same payment twice?

My Go service commits payments and sync cursors together in PostgreSQL. Replaying [50,000 public payments twice](https://github.com/AryanSaini26/MyFinance/actions/runs/51127968716) produced **zero duplicates**. In a separate paper trading test, 100,000 synthetic quotes and 20,000 repeat deliveries produced 3,000 unique fills. Cash and positions matched an independent calculation after every quote.

[Retry a purchase](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Trace a $32 budget gap](https://aryansaini.dev/work/myfinance/#budget) · [Compare a strategy with buy-and-hold](https://aryansaini.dev/terminal/?view=strategy)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · When should you look past the traceback?

I built a local Python CLI that ranks files from a failure, then checks its suggestions against a past fix. Across **680 SWE-bench reports**, the first file matched a file in the patch 370 times. The top five matched 550 times. When the first lead and last local path disagreed, Stratum alone matched 19 times and the path alone matched 13.

[Try three real fixes](https://aryansaini26.github.io/CodeAtlas/try/) · [Replay your own bug](https://aryansaini26.github.io/CodeAtlas/try/#local) · [Inspect all 680 outcomes](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/PATHS.md)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a higher pass count hide?

A new patch selector gained eight passes and **lost two** across 164 Python tasks. In a separate experiment on 74 scorable issues, changing how I selected code excerpts raised changed-line hits from 23 to 24. Comparing each issue revealed **nine gains and eight losses**. I also tested MyFinance pricing against a Python decimal reference on 25,000 inputs and caught all three intentionally flawed variants.

[Inspect the regressions](https://aryansaini.dev/demo/codetrials/#decision) · [Compare the same issues](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/paired/CONTEXT.md) · [Check the Java patch rankings](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/review/PRIORITY.md)
