# Aryan Saini

**Backend & infrastructure engineering** · Computer Science, Western University · Expected April 2028 · [LinkedIn](https://www.linkedin.com/in/aryansaini26/)

I build backend services, data pipelines, and developer infrastructure in **Go, Python, and SQL**. Across two RBC internships, I worked on bank-data ingestion, internal HR retrieval, and device-certification workflows.

## Selected engineering projects

| Project | What I built | Evidence |
| --- | --- | --- |
| [**MyFinance v2**](https://github.com/AryanSaini26/MyFinance/tree/feature/myfinance-v2) · Go, PostgreSQL | Transaction synchronization with advisory locks, idempotent writes, and atomic cursor commits. Replay and rollback tested using simulated accounts and Plaid Sandbox. | [Architecture](https://github.com/AryanSaini26/MyFinance/blob/feature/myfinance-v2/docs/ARCHITECTURE.md) · [Integration tests](https://github.com/AryanSaini26/MyFinance/blob/feature/myfinance-v2/services/sync/internal/syncer/store_integration_test.go) · [CI](https://github.com/AryanSaini26/MyFinance/actions?query=branch%3Afeature%2Fmyfinance-v2) |
| [**Stratum / CodeAtlas**](https://github.com/AryanSaini26/CodeAtlas) · Python, Tree-sitter, SQLite | Code graph, hybrid retrieval, and dependency-impact analysis. Indexed 481 files and 11,077 symbols in 2.28 s in a local benchmark. | [Index benchmark](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/perf/report.md) · [External dataset results](https://github.com/AryanSaini26/CodeAtlas/blob/main/benchmarks/oss/report.md) · [CI](https://github.com/AryanSaini26/CodeAtlas/actions) |
| [**CodeTrials**](https://github.com/AryanSaini26/CodeTrials) · Python, Git, Docker | Repeatable coding-agent evaluations using isolated worktrees, actual repository tests, and scope checks. Four deterministic demo fixtures require no model credentials. | [Walkthrough](https://github.com/AryanSaini26/CodeTrials/blob/main/docs/demo.md) · [Technical reference](https://github.com/AryanSaini26/CodeTrials/blob/main/PROJECT_REFERENCE.md) · [CI](https://github.com/AryanSaini26/CodeTrials/actions) |

All benchmarks are workload-specific. Each project links to its setup instructions, verification results, and limitations.
