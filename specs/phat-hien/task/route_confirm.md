# route_confirm — phat-hien

| Field | Value |
|-------|-------|
| feature | `phat-hien` |
| packKind | `hub` |
| decision | **route_a** |
| autoApprove | ON |
| confirmedAt | `2026-11-20T01:46:00.000Z` |
| taskId | `task_505abaca` |

## route_a (selected)

| | |
|--|--|
| deep link | `/phat-hien` |
| page | FindingEntryPage · `#sc-phat-hien` · DES-MOB-PH-HUB · TK-02 |
| entry | Home/Field · guest → login · forward `?status=` to list |
| boot | GET `patrol/sessions` (`status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50`) → filter `patrolType=Tuần kiểm` · first match |
| hit | **replace** → `/phat-hien/:sessionId` (`phat-hien-session`) |
| miss | Empty «Chưa có đợt» + PrimaryButton «Về tuần kiểm» → `/tuan-kiem` |
| error | errorText toast/inline · **cấm** fake session / hardcode sessionId |
| OUT | list/form/findings CRUD trên hub · `mfeStdUrl` · invent tab · invent PhatHienController |

## Rejected

| Option | Why |
|--------|-----|
| route_b | N/A — no alternate shell |
| route_c | N/A — no web MFE / mfeStdUrl |
