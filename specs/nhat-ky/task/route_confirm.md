# route_confirm — nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| packKind | `hub` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T08:15:00.000Z` |
| taskId | `task_5f51b73a` |

## route_a (selected)

| | |
|--|--|
| deep link | `/nhat-ky` |
| page | JournalEntryPage · `#sc-nhat-ky` · DES-MOB-NK-HUB · TD-04 |
| boot | GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `pageSize=50`) → pick first `patrolType=Tuần đường` |
| hit | **replace** → `nhat-ky-session` (session id) |
| miss | Empty + PrimaryButton «Về tuần đường» → `tuan-duong` |
| error | loadError banner · **cấm** fake session |
| OUT | list/form/POST journal trên hub · `mfeStdUrl` · invent tab |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
