# Aryan Saini

**Backend systems and developer tools** · Computer Science at Western University · Toronto, Canada

I build tools for following a code change, checking a patch and recovering from a failed transaction sync. At RBC, I worked on data pipelines, policy search and device certification.

[LinkedIn](https://www.linkedin.com/in/aryansaini26/) · [Code search](https://github.com/AryanSaini26/CodeAtlas) · [Transaction sync](https://github.com/AryanSaini26/MyFinance/tree/feature/myfinance-v2) · [Agent evaluation](https://github.com/AryanSaini26/CodeTrials)

## Three problems I've worked on

| Project | Engineering question | Where to start |
| --- | --- | --- |
| **[Stratum / CodeAtlas](https://github.com/AryanSaini26/CodeAtlas)** · Python, Tree-sitter, SQLite | If I change a function, which callers might break? I built a searchable graph and exposed it through 30 MCP tools. | [See an example change](https://github.com/AryanSaini26/CodeAtlas#follow-a-change) |
| **[MyFinance v2](https://github.com/AryanSaini26/MyFinance/tree/feature/myfinance-v2)** · Go, PostgreSQL, TypeScript | What happens if a sync fails while saving its cursor? I use database transactions and replay tests to keep the ledger consistent in a sandbox. | [Inspect 7 integration tests](https://github.com/AryanSaini26/MyFinance/blob/feature/myfinance-v2/services/sync/internal/syncer/store_integration_test.go) |
| **[CodeTrials](https://github.com/AryanSaini26/CodeTrials)** · Python, Git worktrees, Docker | Can a patch pass tests while changing unrelated files? I compare the actual diff with the task and rerun repository checks. | [Try the 4 scripted cases](https://github.com/AryanSaini26/CodeTrials#quick-start) |

## One decision from the benchmarks

I kept reranking optional in Stratum. On **30 local tasks**, a cross-encoder cut the amount of context returned, but mean latency rose from **426 ms to 1,918 ms** and the first relevant result moved down the rankings on average.

[Compare the 7 retrieval strategies](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/rerank-report.md) · [Explore the separate evaluation on Requests, Click and Rich](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/oss/report.md)
