# Aryan Saini

**Backend software engineer · Toronto, ON**

Computer Science at Western University

I build services and developer tools in Go and Python. At RBC, I built an MCP service that 3,000+ employees used to search HR policies. I also built a daily pipeline that cleaned and deduplicated website and PDF text, split it into passages and published vector embeddings to Amazon S3.

[Try my interactive portfolio](https://aryansaini.dev/) · [Résumé](https://aryansaini.dev/resume/) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

## Three projects you can try

| [MyFinance](https://github.com/AryanSaini26/MyFinance) | [Stratum](https://github.com/AryanSaini26/CodeAtlas) | [CodeTrials](https://github.com/AryanSaini26/CodeTrials) |
|:---|:---|:---|
| [![A fictional household in MyFinance](https://raw.githubusercontent.com/AryanSaini26/MyFinance/main/docs/assets/overview.jpg)](https://aryansaini.dev/work/myfinance/#finance-view) | [![A code dependency graph](https://raw.githubusercontent.com/AryanSaini26/CodeAtlas/main/docs/assets/screenshots/03-graph.png)](https://aryansaini.dev/work/stratum/#graph-view) | [![The exported CLI run report](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/codetrials-report.png)](https://aryansaini.dev/work/codetrials/#report-view) |
| [Interrupt a bank sync](https://aryansaini.dev/work/myfinance/#demo) | [Inspect a search query](https://aryansaini.dev/work/stratum/#results) | [Watch a patch review](https://aryansaini.dev/work/codetrials/#patch-video) |

## Engineering results

**[MyFinance](https://aryansaini.dev/work/myfinance/#results) · When does adding workers stop helping?**

Four workers delivered **2.45× the import throughput** of one at the median across three CI runs with 10,000 synthetic transactions per trial. When half the traffic hit one slow bank connection, two workers nearly tied four and beat eight. All 11,520 requests reconciled. [Reproduce the Go and PostgreSQL tests](https://github.com/AryanSaini26/MyFinance/blob/main/docs/REPLAY.md)

**[Stratum](https://aryansaini.dev/work/stratum/#results) · Can search find the definition behind an import?**

I fixed dropped FAISS matches by joining on symbol IDs. Ranking definitions first then raised mean recall **from 23.8% to 52.2%** on 27 complex queries. Median latency rose from 39 to 53 ms. The interactive explorer includes the four regressions across all 65 queries. [Inspect the scoring](https://github.com/AryanSaini26/CodeAtlas/tree/main/benchmarks/transfer)

**[CodeTrials](https://aryansaini.dev/work/codetrials/#results) · Which patches survive new tests?**

My scoped editor passed the affected upstream test files for **10/10 development cases** after I tailored rules to those bugs. A separate Python AST search passed held-out examples for **9/26 eligible QuixBugs programs** (31 attempted). Two patches passed only the visible examples. [See every outcome and rerun the experiments](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/transfer).

### The original single-line baseline

I traced 51 of 60 model responses to a format mismatch. My rules-based Python editor passed **3 of 10 historical cases** with Stratum retrieval. The model matched two by choosing from those edits. Rotating the choices exposed a bias toward the first option.

<details>
<summary>See which patches passed and how I checked them</summary>

[![Two bugs passed with model selection and three with rules. Free generation passed none.](https://raw.githubusercontent.com/AryanSaini26/CodeTrials/main/docs/assets/repair-matrix.svg)](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/paired)

Each passing patch cleared a hidden regression assertion and a control in offline Docker. Two passed their upstream test files unchanged. The third broke short durations. A [reviewed correction](https://github.com/AryanSaini26/CodeTrials/actions/runs/50667075578) matched all 7,302 reference outputs. [Try the failing inputs](https://aryansaini.dev/work/codetrials/#rounding-lab).

</details>

[Compare all 220 evaluations](https://github.com/AryanSaini26/CodeTrials/tree/main/benchmarks/paired) · [Run the CLI demo](https://github.com/AryanSaini26/CodeTrials/blob/main/docs/demo.md)
