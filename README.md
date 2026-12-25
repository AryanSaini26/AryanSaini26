# Aryan Saini

I build backend systems and developer tools in **Go and Python**. I study computer science at Western University. I’m looking for **Summer 2027 internships** and **2028 new grad software engineering roles**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf?v=2c60131cf001) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

At **RBC**, I built a search service with HR and Data Science that helped **3,000+ employees** check AI answers against HR policies. Caching results per user cut p95 latency from 1.8 s to 630 ms across 1,000 repeat searches. At **CodeRise**, I automated cloud setup and added Jenkins tests that cut deployment failures from 12% to 4% across six services.

## 9 merged pull requests across 5 organizations

- **Google** · Fixed [pagination in go-github](https://github.com/google/go-github/pull/4821) when the next page appears in a separate HTTP Link header.
- **Reddit** · Cleared [stale Kubernetes controller metrics](https://github.com/reddit/achilles-sdk/pull/155) after a resource moved between shards. [Why I kept the counters](https://github.com/reddit/achilles-sdk/pull/155#discussion_r5035102682).
- **DuckDB** · Prevented [partial parameter reuse after a failed bind](https://github.com/duckdb/duckdb-go/pull/277) and [nanosecond timestamp overflow](https://github.com/duckdb/duckdb-go/pull/276) in the Go client.
- **Datadog** · Fixed [a Java shutdown race](https://github.com/DataDog/java-dogstatsd-client/pull/359), [Go packet sizing](https://github.com/DataDog/datadog-go/pull/422), [a trace buffer limit](https://github.com/DataDog/dd-trace-go/pull/6240) and [a redundant Ruby DNS lookup](https://github.com/DataDog/dogstatsd-ruby/pull/341).
- **Sourcegraph** · Corrected [a Go diff parser](https://github.com/sourcegraph/go-diff/pull/108) that counted a Git signature separator as a deleted line.

[Inside the Datadog review](https://github.com/DataDog/dd-trace-go/pull/6240#discussion_r5035018169) · A reviewer spotted two paths my test missed. I added exact-fit and one-byte-over cases for all three paths. All three oversized cases failed before the fix. All six passed afterward.

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · Why did slower syncs finish sooner?

I replayed [50,000 public payments twice](https://github.com/AryanSaini26/MyFinance/actions/runs/51715857553/job/159870612982) through Go and PostgreSQL with **zero duplicates**. In a separate 20-account simulation, four workers reduced p95 completion from **4.49 s to 2.07 s**. In [another CI run](https://github.com/AryanSaini26/MyFinance/actions/runs/50891654941/job/157089183135), four workers imported **1 million synthetic transactions in 93.9 s**. I checked owners and amounts after the timer stopped.

[Open MyFinance](https://aryansaini.dev/myfinance/) · [Compare rule risk and fees](https://aryansaini.dev/myfinance/#strategies/BTC/trend/120/5) · [Compare queue times](https://aryansaini.dev/work/myfinance/#replay-evidence) · [Inspect the five paired runs](https://github.com/AryanSaini26/MyFinance/actions/runs/51715857576/job/159870613523)

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which file would you open first?

With optional definition matching, the first result matched a file in the fix on **390 of 680** SWE-bench issues, versus 367 by default and 319 with weighted BM25. Incremental indexing cut the time to replay 1,000 Poetry edits from **35.6 s to 16.9 s**. All 100 checkpoints matched full rebuilds.

[Try three real fixes](https://aryansaini26.github.io/CodeAtlas/try/) · [Check the rankings](https://github.com/AryanSaini26/CodeAtlas/actions/runs/51716163019/job/159873196493) · [Replay 1,000 Poetry edits](https://github.com/AryanSaini26/CodeAtlas/actions/runs/51716163019/job/159871613423)

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · What did a higher pass count hide?

I used a model to rank code edits across 164 Python tasks. Passes rose from 61 to 67, hiding **eight gains and two regressions**. I retested [82 passing repairs](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/external.md) on **60,913 extra inputs**. Three repairs produced all **723 wrong answers**.

[Play Break the AI Patch](https://aryansaini.dev/break/) · [Inspect the regressions](https://aryansaini.dev/demo/codetrials/#decision) · [Reproduce the evaluation](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/official/README.md)
