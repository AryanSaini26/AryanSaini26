# Aryan Saini

**Backend services and developer tools** · Toronto, ON · Computer Science at Western University

At RBC, **3,000+ employees** used my HR search service to find and verify company policies. Automating a separate banking data pipeline saved **15 analyst-hours a week**. These projects show how I test the systems I build in Go and Python.

[Interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

MyFinance turns bank transactions into a plan for bills and savings. In a recovery test, I stopped a Go worker after PostgreSQL committed a purchase and refund. Redelivery preserved **both ledger IDs and the $95.25 balance**. Four workers processed 10,000 synthetic transactions **2.45×** as fast as one across three CI runs and **2.31×** as fast on a separate repeat, but individual imports took longer at p95.

[Replay an import](https://aryansaini.dev/work/myfinance/#demo) · [Inspect the latency cost](https://aryansaini.dev/work/myfinance/?case=trial-3#results) · [Read the crash test](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/lost_ack_test.go)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

[![Changing verify_token affects two callers.](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/stratum/#graph-view)

A searchable code graph for developers and AI assistants. Prioritizing definitions improved mean recall **from 23.8% to 52.2%** on 27 complex queries. On 22 Python cookbook topics, hybrid search did better. I kept the boost optional.

[Trace a caller](https://aryansaini.dev/work/stratum/#graph-view) · [See where ranking lost LoggerAdapter](https://aryansaini.dev/work/stratum/?case=cookbook-9#results) · [Inspect the raw results](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

[![Three patches pass tests and one clears every check.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/codetrials/#patch-video)

A review harness that runs code changes in Git worktrees and checks what each patch touched. On 12 scripted cases, tests alone let **6 of 8** bad patches through. Adding scope and sensitive-value checks reduced that to **1 of 8** and blocked **1 of 4** valid patches. The separate repair benchmark passed held-out examples on 9 of 26 eligible QuixBugs programs.

[Watch the review](https://aryansaini.dev/work/codetrials/#patch-video) · [Inspect a missed bug](https://aryansaini.dev/work/codetrials/?case=I#results) · [See a false rejection](https://aryansaini.dev/work/codetrials/?case=H#results) · [Reproduce the benchmark](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/review)
