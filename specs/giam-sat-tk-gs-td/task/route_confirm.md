# route_confirm — giam-sat-tk-gs-td

| Field | Value |
|-------|-------|
| feature | `giam-sat-tk-gs-td` |
| packKind | `list` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T08:56:00.000Z` |
| taskId | `task_1539f431` |

## route_a (selected)

| | |
|--|--|
| deep link | `/giam-sat/tk-gs-td` |
| page | SuperviseRoadJournalPage · `#sc-giam-sat-tk-gs-td` · DES-MOB-JRN · SUP-JRN-01…09 |
| boot | Guest → login · else appear → bulk `GET patrol/check-ins?patrolType=Tuần đường&pageSize=500&sort=asc` · scope `supervise-road` · seed `?group&from&to` |
| views | Segment chat↔card · group person · summary · CapHint ≤3 pages |
| filter | Sheet SUP-JRN-02 from/to · live reload · type lock hidden |
| sign | Sheet SIGN · POST `patrol/check-ins/receiver-sign` · clear ADMIN (deps T-GSTJ-BE-SIGN) |
| row | push `/giam-sat/tk-gs-td/:id` (pending_confirm stub OK) |
| OUT | map seg · POST check-in mới · omit patrolType · `mfeStdUrl` · invent tab · journal-lines primary · gộp tuan-duong/inspect/nhat-ky |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell / deep-link web |
| route_c | N/A — no web MFE / mfeStdUrl |
