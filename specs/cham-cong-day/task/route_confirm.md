# route_confirm — cham-cong-day

| Field | Value |
|-------|-------|
| feature | `cham-cong-day` |
| packKind | `list` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T02:45:00.000Z` |
| taskId | `task_ee3b2d4f` |

## route_a (selected)

| | |
|--|--|
| deep link | `/cham-cong/day/:key` |
| page | Day detail · `#sc-attendance-day` · DES-MOB-ATT-DAY · `data-feature=cham-cong-day` |
| entry | Hub `#sc-attendance` 7-day ListRow · pass `dayKey`+`dayTitle` |
| back | TopBar Back «Chấm công» → pop hub |
| load | GET `patrol/attendance-logs` · client filter `dayKey` |
| empty | Nghỉ · EmptyChrome · hide sectionLogs · **cấm** demoDays |
| fail | empty+toast · **cấm** invent queue |
| log tap | push sibling `cham-cong-log` (pending → stub OK) |
| OUT | invent attendance-day path · sheet · `mfeStdUrl` · FilterBar/export · typed CRUD · invent tab |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell / modal sheet (PACK list chốt) |
| route_c | N/A — no web MFE / mfeStdUrl |
