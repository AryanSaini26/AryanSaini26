# Aryan Saini

**Software engineering · Toronto, ON**  
Computer Science at Western University · Expected April 2028

I build backend services and developer tools in Go, Python and SQL. At RBC I worked on HR policy search, data pipelines and device certification. My projects explore how systems behave under load and how to tell when a result is correct.

[Portfolio](https://aryansaini.aryansaini2626.chatgpt.site/) · [Résumé](https://aryansaini.aryansaini2626.chatgpt.site/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## Project demos

| [MyFinance](https://github.com/AryanSaini26/MyFinance) | [Stratum](https://github.com/AryanSaini26/CodeAtlas) | [CodeTrials](https://github.com/AryanSaini26/CodeTrials) |
|:---|:---|:---|
| [![A fictional household in MyFinance](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/overview.jpg)](https://aryansaini.aryansaini2626.chatgpt.site/work/myfinance/#finance-view) | [![A code dependency graph](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/screenshots/03-graph.png)](https://aryansaini.aryansaini2626.chatgpt.site/work/stratum/#graph-view) | [![The exported CLI run report](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/codetrials-report.png)](https://aryansaini.aryansaini2626.chatgpt.site/work/codetrials/#report-view) |
| [Interrupt a bank sync](https://aryansaini.aryansaini2626.chatgpt.site/work/myfinance/#demo) | [Inspect a search query](https://aryansaini.aryansaini2626.chatgpt.site/work/stratum/#results) | [Watch a patch review](https://aryansaini.aryansaini2626.chatgpt.site/work/codetrials/#patch-video) |

### How much parallelism helps a bank import?

I used Go and PostgreSQL to commit transactions and sync cursors together. Four workers delivered **2.45×** the throughput of one at the median across three CI runs of 10,000-record synthetic imports (2.28× to 2.59×). Under skewed load, two and four workers both beat eight on p95 completion time. All 11,520 requests reconciled without discrepancies.

[Replay the experiment](https://github.com/AryanSaini26/MyFinance/blob/main/docs/REPLAY.md) · [See the measurements](https://aryansaini.aryansaini2626.chatgpt.site/work/myfinance/#results)

### Does search return the actual implementation?

I combined a Tree-sitter graph, SQLite and FAISS. Prioritizing definitions raised mean symbol recall **from 23.8% to 52.2%** on 27 harder queries. Median retrieval time rose from 39 to 53 ms. In a separate transfer test the policy found 17 of 20 targets in Flask and Jinja.

[Compare all four retrieval policies](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

### Does finding the right file lead to a working patch?

I built a parallel evaluator using Git worktrees and a separate Docker verifier for historical bugs. Four workers cut median time for a scripted 12-attempt batch **61%**. In a separate 60-attempt model study, Stratum found the correct file for all ten bugs. Neither retrieval method produced a verified repair.

[Review all 60 attempts](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/paired) · [Run the CLI demo](https://github.com/AryanSaini26/CodeTrials/blob/main/docs/demo.md)
