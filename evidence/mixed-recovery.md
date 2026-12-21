# Can the ledger reconcile after a sync worker dies?

I stopped a worker after it claimed a sync but before the provider returned. For two hours I then scheduled eight deliveries per second across eight other synthetic connections. Half went to one busy connection. The second hour repeated the first hour's transaction IDs. A separate retry reclaimed the ninth connection after its lease expired.

[Job and logs](https://github.com/AryanSaini26/MyFinance/actions/runs/50734998233/job/156557217485) · [Exact test revision](https://github.com/AryanSaini26/MyFinance/blob/31fda5bf5ca5034a510b285b7ec4276b1b78c05a/services/sync/internal/syncer/mixed_test.go) · [Rerun the workflow in wall mode](https://github.com/AryanSaini26/MyFinance/actions/workflows/mixed.yml)

## Two-hour result

| Check | Observed |
| --- | ---: |
| Duration | 7200.05 s |
| Scheduled deliveries | 57,600 |
| Distinct IDs in the scheduled stream | 28,800 |
| Extra item recovered after process exit | 1 |
| Transaction rows / ledger changes | 28,801 / 28,801 |
| Pending connections at completion | 0 |
| Recovery after start of scheduled traffic | 120.14 s |
| Scheduled arrival to completion, p95 | 11.46 ms |
| Scheduled arrival to completion, p99 | 13.02 ms |
| Time until work began, p99 | 1.09 ms |
| Maximum time until work began | 2.86 ms |

The test reconciles expected transaction IDs, amounts and owners against PostgreSQL, checks the ledger change count and fails on an outstanding lease or request. The latency distribution covers the 57,600 scheduled calls. It excludes the deliberately stalled item. The retry was scheduled after a two-minute lease. The recovery time includes that wait.

## Boundaries

The feed is synthetic. No live bank participated. The fixed arrival rate is a test condition, not a measured capacity limit. These single-record syncs exercise a different path from the [10,000-row paired bulk benchmark](https://github.com/AryanSaini26/MyFinance/blob/main/docs/paired-sync.md). The long test used the branch linked above, before bulk statement reuse was merged. A [short run on main](https://github.com/AryanSaini26/MyFinance/actions/runs/50737992672) checked recovery on that build.

### Original summary

```text
MIXED elapsed_s=7200.05 deliveries=57600 rate=8 accounts=9 rows=28801 changes=28801 pending=0 recovery_s=120.14 p95_us=11459 p99_us=13021 queue_p99_us=1091 queue_max_us=2857
```
