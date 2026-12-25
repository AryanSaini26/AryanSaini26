# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University. I’m open to **Summer 2027 internships and new grad software engineering roles**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf?v=8469ccbc54d1) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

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

My Go service writes payments and sync cursors in one PostgreSQL transaction. Replaying [50,000 public payments twice](https://github.com/AryanSaini26/MyFinance/actions/runs/51127968716) produced **zero duplicates**. A separate [recovery test](https://github.com/AryanSaini26/MyFinance/actions/runs/51708707626/job/159847365477) validated **1 million synthetic transactions** across 2,000 simulated bank connections.

[Open MyFinance](https://aryansaini.dev/myfinance/) · [Retry a purchase](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost) · [Trace a $32 budget gap](https://aryansaini.dev/work/myfinance/#budget) · [Compare a strategy with buy-and-hold](https://aryansaini.dev/terminal/?view=strategy)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · When should you look past the traceback?

Stratum ranks files to inspect after a Python failure. In the CLI evaluation, its first suggestion matched a changed file in **370 of 680 SWE-bench reports**. I also [replayed 1,000 edits to Poetry](https://github.com/AryanSaini26/CodeAtlas/actions/runs/51709212659/job/159849076462). Incremental indexing took **13.5 seconds** versus 31.2 for full rebuilds, with no differences at 100 checkpoints.

[Try three real fixes](https://aryansaini26.github.io/CodeAtlas/try/) · [Replay your own bug](https://aryansaini26.github.io/CodeAtlas/try/#local) · [Inspect all 680 outcomes](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/PATHS.md)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a higher pass count hide?

A new selector raised the pass count from 61 to 67 across 164 Python tasks. Comparing each task exposed **eight gains and two regressions**. I separated the evaluator from the experimental tools, [cutting the installable wheel by 94%](https://github.com/AryanSaini26/CodeTrials/pull/19) and testing it in a clean environment.

[Play Break the AI Patch](https://aryansaini.dev/break/) · [Inspect the regressions](https://aryansaini.dev/demo/codetrials/#decision) · [Compare the same issues](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/paired/CONTEXT.md) · [Check the Java patch rankings](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/review/PRIORITY.md)
