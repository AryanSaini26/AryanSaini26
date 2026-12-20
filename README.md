# Aryan Saini

**Full-stack products and developer tools** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15 analyst-hours a week**. Here are three small experiments you can run in your browser.

[Interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

A budgeting app with a separate paper trading desk. [Try a $98 stop on a stock that opens at $90](https://aryansaini.dev/work/myfinance/#paper-desk). The simulator replayed **4,970 synthetic decisions** with zero cash or position mismatches.

For the bank feed, I stopped a Go worker after PostgreSQL committed a purchase and refund. Redelivery preserved both ledger IDs and the $95.25 balance. On 10,000 synthetic transactions, four workers achieved **2.45×** the throughput of one across three CI runs and **2.31×** on a separate repeat, with higher p95 latency.

[Replay an import](https://aryansaini.dev/work/myfinance/#demo) · [Inspect the latency cost](https://aryansaini.dev/work/myfinance/?case=trial-3#results) · [Read the crash test](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/lost_ack_test.go)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

A searchable code graph for developers and AI assistants. Prioritizing definitions improved mean recall **from 23.8% to 52.2%** on 27 complex queries. On 22 Python cookbook topics it dropped from 40.9% to 9.1%. My [ranking check](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/transfer/gate.py) compares all 87 queries by group so a win on one set can’t hide a loss on another.

[Trace a caller](https://aryansaini.dev/work/stratum/#graph-view) · [See where ranking lost LoggerAdapter](https://aryansaini.dev/work/stratum/?case=cookbook-9#results) · [Inspect the raw results](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

A review harness that runs code changes in Git worktrees and checks what each patch touched. On 12 scripted cases, tests alone let **6 of 8** bad patches through. Scope and sensitive-value checks missed just one, a hardcoded answer. Testing 1,681 input pairs caught it. The combined checks still blocked **1 of 4** valid patches. In a separate repair experiment, generated edits passed held-out tests on 9 of 26 eligible QuixBugs programs.

[Watch the review](https://aryansaini.dev/work/codetrials/#patch-video) · [Inspect the hardcoded fix](https://aryansaini.dev/work/codetrials/?case=I#results) · [See a false rejection](https://aryansaini.dev/work/codetrials/?case=H#results) · [Reproduce the benchmark](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/review)
