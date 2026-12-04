# route_confirm — tuan-duong-lich-su

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| packKind | `list` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T11:00:00.000Z` |
| taskId | `task_1c631a26` |

## route_a (selected)

| | |
|--|--|
| deep link | `/tuan-duong/lich-su` |
| page | HistoryPage · `#sc-patrol-history` · DES-MOB-TDLS-LIST |
| entry | hub `tuan-duong` → Lịch sử |
| boot | GET `patrol/check-ins` + **`patrolType=Tuần đường`** · search/status/from/to · sort=asc |
| journal | groupJournal day→ca→points |
| filter | sheet `sheet-history-filter` · scope `patrol-journal` · ≤62d |
| print | official road **local** · disable empty · ≠ Excel |
| row | caHead → push `tuan-duong-detail` (pending_confirm stub OK) |
| OUT | sessions-as-primary · Excel · `mfeStdUrl` · invent tab · fake rows |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
