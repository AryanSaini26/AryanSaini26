# Aryan Saini

**Backend and full-stack software engineer** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15+ analyst-hours a week**. I'm looking for a **Summer 2027 internship** building financial systems, data infrastructure or developer tools.

[Portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[Try the trading simulator](https://aryansaini.dev/#try-myfinance) · [Replay a bank import](https://aryansaini.dev/work/myfinance/#demo) · [Source](https://github.com/AryanSaini26/MyFinance)

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

I built a React finance planner and trading simulator with a Go import service. After a worker exit, a [two-hour PostgreSQL test](https://github.com/AryanSaini26/AryanSaini26/blob/main/evidence/mixed-recovery.md) reconciled **57,600 deliveries** into **28,800 distinct purchases**, plus the recovered item. No duplicates or pending work remained.

I reused a prepared PostgreSQL statement for large batches. At four workers, [five paired trials](https://github.com/AryanSaini26/MyFinance/actions/runs/50736060370) showed throughput rising from **4,602 to 7,432 rows/s** while p95 per sync fell from **489 to 340 ms**. Each trial loaded 10,000 synthetic records.

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[Trace a caller](https://aryansaini.dev/#try-stratum) · [Inspect the benchmark](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/locations.md) · [Source](https://github.com/AryanSaini26/CodeAtlas)

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

I built a Python code graph for tracing callers and tests. When I tried locating files from the original issue text, [plain text beat my symbol index](https://github.com/AryanSaini26/CodeAtlas/actions/runs/50735161538). I added search over committed source, giving paths and definitions more weight.

On a [separate set of 51 SWE-bench Verified issues](https://github.com/AryanSaini26/CodeAtlas/actions/runs/50735842573), the first five suggestions included a changed file **42 times**. Plain text scored 40 and symbol search scored 38. The [installed CLI](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/cli-replay.json) reproduced all 51 ordered lists.

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[Inspect a patch](https://aryansaini.dev/#try-codetrials) · [Reproduce the evaluation](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/external.md) · [Source](https://github.com/AryanSaini26/CodeTrials)

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

I expanded the search for candidate repairs while keeping the model ranker fixed. Standard test passes rose from **68 to 82 of 164** Python tasks in HumanEvalPack.

Across [60,913 extra checks](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/expanded-audit.json), three passing patches produced **723 wrong answers**. I [rechecked the 12 cases with incomplete reference coverage](https://github.com/AryanSaini26/CodeTrials/actions/runs/50735302563) and tested [whether patches changed protected tests](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/repository.md) on 500 real patch pairs.

## Proposed open-source changes

Each link opens the upstream pull request with tests and review status.

- [Stripe · pg-schema-diff #335](https://github.com/stripe/pg-schema-diff/pull/335) — Warn when a PostgreSQL type change can silently round or truncate stored values.
- [Uber · ratelimit #149](https://github.com/uber-go/ratelimit/pull/149) — Reserve distinct time slots for concurrent callers when the clock starts at the Unix epoch.
- [Google · gax-go #584](https://github.com/googleapis/gax-go/pull/584) — Report a truncated JSON array instead of treating a partial response as a complete stream.
- [Datadog · datadog-go #422](https://github.com/DataDog/datadog-go/pull/422) — Use the encoded sample rate to keep aggregated metrics within their packet limit.
- [Microsoft · Kiota #8784](https://github.com/microsoft/kiota/pull/8784) — Keep generated TypeScript line endings consistent across Windows and Linux.
