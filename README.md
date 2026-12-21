# Aryan Saini

I build backend systems and developer tools in Go and Python. I study computer science at Western University and have completed four software engineering internships, including two at RBC in Toronto. I’m available for **Summer 2027**.

[Portfolio](https://aryansaini.dev/) · [Résumé PDF](https://aryansaini.dev/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Contact](https://aryansaini.dev/#contact)

## Open source

**[Merged into Datadog’s Go client · #422](https://github.com/DataDog/datadog-go/pull/422)**

A fixed estimate for the sample rate could reject a metric that fit or let a packet exceed its size limit. I changed the client to measure and reuse the encoded bytes and added regression tests for both boundaries.

[Selected proposals and tests](https://aryansaini.dev/#open-source) · [All upstream pull requests](https://github.com/search?type=pullrequests&q=is%3Apr+author%3AAryanSaini26+-user%3AAryanSaini26)

## Projects

### [MyFinance](https://github.com/AryanSaini26/MyFinance) · What happens if the commit succeeds but the reply disappears?

**[Retry a bank import after a lost reply](https://aryansaini.dev/demo/myfinance/?scenario=after&step=lost)** · The fictional ledger already has nine entries. Retry the same two purchases and check that the count stays at nine. [Try paper trading](https://aryansaini.dev/#try-myfinance).

The Go service replayed 50,000 public Chicago payment records twice. PostgreSQL retained 50,000 ledger events with zero row mismatches. [Inspect the run and Grafana traces](https://github.com/AryanSaini26/MyFinance/tree/main/verification/production).

### [Stratum](https://github.com/AryanSaini26/CodeAtlas) · Where should a developer start reading?

**[Search Stratum’s source](https://aryansaini.dev/demo/stratum/?symbol=search%2Flocalize.py%3A28)** · Inspect `rank_files` and trace its caller across a snapshot of 172 Python functions. [Try the three-function example](https://aryansaini.dev/#try-stratum).

Combining issue text with path and symbol clues put a changed file in the first five suggestions on **410 of 500 SWE-bench Verified issues**, up from 394 using issue text alone. [Compare the per-issue ranks](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/workspace/comparison.csv).

### [CodeTrials](https://github.com/AryanSaini26/CodeTrials) · How much can a passing test tell us?

**[Compare two recorded patches](https://aryansaini.dev/demo/codetrials/?issue=sympy__sympy-23950&a=20250415_openhands&b=20250612_trae)** · Both passed four regression tests. Only one passed the repair test. [Try the scripted review](https://aryansaini.dev/#try-codetrials).

I reproduced all 50 published verdicts on ten selected SymPy issues using the official SWE-bench harness. [Inspect the recorded outcomes](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/official/comparison.json). In a separate [HumanEvalPack audit](https://github.com/AryanSaini26/CodeTrials/blob/main/benchmarks/transfer/expanded-audit.json), three patches that passed standard tests produced 723 wrong outputs on additional inputs.
