# Aryan Saini

**Backend and full-stack software engineer** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15+ analyst-hours a week**. Here are three small experiments you can run in your browser.

[Interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

[Move the opening price](https://aryansaini.dev/work/myfinance/#compare-opens) and see what a $98 stop does when a stock opens at $90. I built a React and Next.js planner with a paper trading desk. Deferring eight views [cut compressed JavaScript by 14%](https://github.com/AryanSaini26/MyFinance/blob/main/verification/bundle.json). The [order tests](https://github.com/AryanSaini26/MyFinance/blob/main/hosted/scripts/test-market.mjs) check 4,970 simulated decisions and 3,060 additional spread, halt and fill-limit scenarios.

**When do more workers hurt?** Four Go workers reached **2.45×** single-worker bulk throughput across three CI runs. With half the requests hitting one slow connection, two workers had **71% fewer median busy retries** than four at nearly the same p95 completion time. That observation led to a [controller that defers work after persisting it in PostgreSQL](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/pressure.go).

**Can it recover?** In a [two-hour PostgreSQL soak](https://aryansaini.dev/assets/soak.txt), 7,200 syncs left 3,600 unique transactions and zero duplicate entries. A separate [outage drill](https://github.com/AryanSaini26/MyFinance/actions/runs/50707816363) delayed 25 of 100 accounts. The other 75 synced immediately and all 100 reconciled after two retries. Both tests used a simulated bank.

[Replay an import](https://aryansaini.dev/work/myfinance/#demo) · [Inspect the latency cost](https://aryansaini.dev/work/myfinance/?case=trial-3#results) · [Read the crash test](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/lost_ack_test.go)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

I built a code graph for developers and AI assistants. [Plain-English search](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/prose.md) ranked the right function first **75 times out of 202**, up from 31. In a [separate scale test](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/scale.md), local search took **5.6 ms at p95** over 5,764 functions extracted from a million lines of Python.

**Where would you start debugging?** I added `codeatlas locate` to rank files from an issue title. It put a changed file in the [first five results for 242 of 360 historical fixes](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/locations.md) across 18 repositories. Matching exact identifiers gained 21 first-place hits and lost 20. I left it optional.

[Trace a caller](https://aryansaini.dev/work/stratum/#graph-view) · [See where ranking lost LoggerAdapter](https://aryansaini.dev/work/stratum/?case=cookbook-9#results) · [Inspect the raw results](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

A review harness that runs code changes in Git worktrees and checks what each patch touched. On 12 scripted cases, tests alone let **6 of 8** bad patches through. Scope and sensitive-value checks missed just one, a hardcoded answer. Testing 1,681 input pairs caught it. The combined checks still blocked **1 of 4** valid patches.

**Would you trust a passing patch?** Expanding the search raised repairs passing the standard tests from **68 to 82 of 164** HumanEvalPack tasks with the same model ranker. After [60,900+ additional comparisons](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/external.md), 67 passed every input, three failed and 12 had incomplete reference coverage.

[Watch the review](https://aryansaini.dev/work/codetrials/#patch-video) · [Inspect the hardcoded fix](https://aryansaini.dev/work/codetrials/?case=I#results) · [See a false rejection](https://aryansaini.dev/work/codetrials/?case=H#results) · [Reproduce the benchmark](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/review)
