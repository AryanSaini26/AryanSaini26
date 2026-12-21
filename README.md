# Aryan Saini

**Backend and full-stack software engineer** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15+ analyst-hours a week**. I'm looking for a **Summer 2027 internship** building financial systems, data infrastructure or developer tools.

[Portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[Try the trading simulator](https://aryansaini.dev/#try-myfinance) · [Replay a bank import](https://aryansaini.dev/work/myfinance/#demo) · [Source](https://github.com/AryanSaini26/MyFinance)

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

I built a React planner and trading simulator with a Go import service. In a [two-hour PostgreSQL soak](https://aryansaini.dev/assets/soak.txt), **7,200 syncs** produced **3,600 unique transactions** without duplicates. In a [two-process test](https://github.com/AryanSaini26/MyFinance/actions/runs/50721702741), I stalled one worker past its lease and verified that its late write could not overwrite the second worker’s result.

Four workers delivered **2.45×** the bulk throughput of one across three synthetic runs, but individual requests got slower. [Why throughput and latency moved in opposite directions](https://aryansaini.dev/notes/worker-throughput/) · [How I tested crash recovery](https://aryansaini.dev/notes/crash-recovery/)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[Trace a caller](https://aryansaini.dev/#try-stratum) · [Inspect the benchmark](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/locations.md) · [Source](https://github.com/AryanSaini26/CodeAtlas)

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

I built a Python code graph and a command that ranks files from an issue title. Using historical fix titles and pre-fix code, it ranked a changed file in the **top five for 242 of 360 fixes** across 18 repositories.

Matching exact identifiers gained 21 first-place hits and lost 20. [Why I kept that option off by default](https://aryansaini.dev/notes/search-tradeoffs/)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[Inspect a patch](https://aryansaini.dev/#try-codetrials) · [Reproduce the evaluation](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/external.md) · [Source](https://github.com/AryanSaini26/CodeTrials)

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

I expanded the search for candidate repairs while keeping the model ranker fixed. Standard test passes rose from **68 to 82 of 164** Python tasks in HumanEvalPack.

Across [60,913 additional comparisons](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/expanded-audit.json), 67 repairs passed, three produced **723 incorrect outputs** and 12 remained inconclusive. [How those errors survived the original tests](https://aryansaini.dev/notes/passing-patches/)

## Proposed open-source changes

Each link opens the upstream pull request with tests and review status.

- [Stripe · pg-schema-diff #335](https://github.com/stripe/pg-schema-diff/pull/335) — Warn when a PostgreSQL type change can silently round or truncate stored values.
- [Uber · ratelimit #149](https://github.com/uber-go/ratelimit/pull/149) — Reserve distinct time slots for concurrent callers when the clock starts at the Unix epoch.
- [Google · gax-go #584](https://github.com/googleapis/gax-go/pull/584) — Report a truncated JSON array instead of treating a partial response as a complete stream.
- [Datadog · datadog-go #422](https://github.com/DataDog/datadog-go/pull/422) — Use the encoded sample rate to keep aggregated metrics within their packet limit.
- [Microsoft · Kiota #8784](https://github.com/microsoft/kiota/pull/8784) — Keep generated TypeScript line endings consistent across Windows and Linux.
