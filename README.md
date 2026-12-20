# Aryan Saini

**Backend services and developer tools** · Toronto, ON · Computer Science at Western University

I build in Go and Python. At RBC, I built an HR policy search service used by **3,000+ employees**. A separate pipeline that processed banking websites and PDFs saved **15 analyst-hours a week**.

[Interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## [MyFinance](https://github.com/AryanSaini26/MyFinance) · Can a purchase be counted twice?

[![Fictional transaction replay. The same six-dollar purchase is delivered again and the balance stays at 94 dollars.](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/walkthrough.gif)](https://aryansaini.dev/work/myfinance/#demo)

I stopped a Go worker after PostgreSQL committed a purchase and refund. Redelivery preserved **both ledger IDs and the $95.25 balance**. Four workers processed 10,000 synthetic transactions **2.31×** as fast as one on the repeat, but individual imports took longer at p95.

[Replay an import](https://aryansaini.dev/work/myfinance/#demo) · [Compare all five trials](https://aryansaini.dev/work/myfinance/#results) · [Read the crash test](https://github.com/AryanSaini26/MyFinance/blob/main/services/sync/internal/syncer/lost_ack_test.go)

## [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Which callers might break?

A searchable code graph for developers and AI assistants. Prioritizing definitions improved mean recall **from 23.8% to 52.2%** on 27 complex queries. On 22 Python cookbook topics, hybrid search did better. I kept the boost optional.

[Trace a caller](https://aryansaini.dev/work/stratum/#graph-view) · [Compare the rankings](https://aryansaini.dev/work/stratum/#results) · [Inspect the raw results](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

## [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · Would you merge a passing patch?

A review harness that runs code changes in Git worktrees and checks what each patch touched. On 12 scripted cases, tests alone let **6 of 8** bad patches through. Adding scope and sensitive-value checks reduced that to **1 of 8** and blocked **1 of 4** valid patches. The separate repair benchmark passed held-out examples on 9 of 26 eligible QuixBugs programs.

[Watch the review](https://aryansaini.dev/work/codetrials/#patch-video) · [Inspect the decisions](https://aryansaini.dev/work/codetrials/#results) · [Reproduce the benchmark](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/review)
