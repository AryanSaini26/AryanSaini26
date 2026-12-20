# Aryan Saini

**Backend and full-stack software engineer** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15+ analyst-hours a week**. Here are three small experiments you can run in your browser.

[Interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

I built a budget planner and a paper trading simulator with React, Next.js and TypeScript. [Move the opening price](https://aryansaini.dev/work/myfinance/#compare-opens) to see when a $98 stop can lose more than $2 per share. Across **4,970 synthetic decisions** and 4,745 fills, reconstructed cash and positions matched at every step. [Inspect the replay tests](https://github.com/AryanSaini26/MyFinance/blob/main/hosted/scripts/test-market.mjs).

For the bank feed, I stopped a Go worker after PostgreSQL committed a purchase and refund. Redelivery preserved both ledger IDs and the $95.25 balance. On 10,000 synthetic transactions, four workers achieved **2.45×** the throughput of one across three CI runs and **2.31×** on a separate repeat, with higher p95 latency.

[Replay an import](https://aryansaini.dev/work/myfinance/#demo) · [Inspect the latency cost](https://aryansaini.dev/work/myfinance/?case=trial-3#results) · [Read the crash test](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/lost_ack_test.go)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

I built a code graph for developers and AI assistants. When the function name is unknown, [plain-English search](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/prose.md) recovered **135 of 202** targets in the first ten results, up from 98 with the previous reranker.

In a separate hybrid search benchmark, prioritizing definitions improved mean recall **from 23.8% to 52.2%** on 27 complex queries. On 22 Python cookbook topics it dropped from 40.9% to 9.1%. My [ranking check](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/gate.py) compares all 87 queries by group so a win on one set can’t hide a loss on another.

[Trace a caller](https://aryansaini.dev/work/stratum/#graph-view) · [See where ranking lost LoggerAdapter](https://aryansaini.dev/work/stratum/?case=cookbook-9#results) · [Inspect the raw results](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

A review harness that runs code changes in Git worktrees and checks what each patch touched. On 12 scripted cases, tests alone let **6 of 8** bad patches through. Scope and sensitive-value checks missed just one, a hardcoded answer. Testing 1,681 input pairs caught it. The combined checks still blocked **1 of 4** valid patches.

I then replayed every patch selected by a rules-based editor. Out of 31 attempted QuixBugs programs, 11 got patches and nine passed the held-out tests. [Testing 5,982 additional inputs](https://aryansaini.dev/work/codetrials/#repair-audit) exposed 264 errors in the same two overfit patches. A [separate assisted replay](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/transfer#assisted-regression-replay) shows what changed after inspecting the failures.

[Watch the review](https://aryansaini.dev/work/codetrials/#patch-video) · [Inspect the hardcoded fix](https://aryansaini.dev/work/codetrials/?case=I#results) · [See a false rejection](https://aryansaini.dev/work/codetrials/?case=H#results) · [Reproduce the benchmark](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/review)
