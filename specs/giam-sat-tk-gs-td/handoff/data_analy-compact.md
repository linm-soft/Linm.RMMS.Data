# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-tk-gs-td
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:40:17.000Z
taskId: task_d04d1100

## Decisions
- changeScope: new_page (native greenfield · web SuperviseRoadJournalPage SSOT · BY-URL `/giam-sat/tk-gs-td`)
- formPattern: list + receiver-sign sheet (RO check-ins bulk · **không** POST check-in mới)
- mfe / be: native only · BFF `mobile-bff/api/v1` · `GET patrol/check-ins?patrolType=Tuần đường` pageSize 500 · ≤3 pages · sort=asc · filterScope `supervise-road` · sign POST `patrol/check-ins/receiver-sign` (+clear) · BE Linm.RMMS.WebService Patrol · **cấm ERP.***
- open questions: GAP-MOB-GSTJ-SIGN-01 — BE `PatrolCheckInsController` hiện GET-only · SA verify/add receiver-sign (web client đã gọi)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | lookup `supervise.title.road` |
| navFilter | Lọc | Text+icon | sheet SUP-JRN-02 · from/to · scope supervise-road |
| viewChat / viewCard | Dòng thời gian / Danh sách | Segment | ≠ list↔map |
| groupPerson | Group theo nhân sự | Checkbox | client sort |
| summaryKhu/Vp/Phong | Tổng | SummaryCell | Summary.* + group |
| rowChat / rowCard | Điểm tuần | Thread/Card | §B check-ins road bulk |
| reviewBtn / signSheet | Nhận xét / ký | Button+Sheet | POST receiver-sign |
| empty/error/retry/cap | — | Empty/Error/Text | live · cấm fake |
| export / map | — | — | **none** |
| patrolType | Tuần đường | Hidden lock | pageSize 500 |

## Screens / zones (ids only)
- SUP-JRN-01…09
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · from/to/group/page/pageSize=500/sort=asc)
- POST patrol/check-ins/receiver-sign · POST …/clear (SA GAP)
- real-data §A/B: PASS · map: none · progress: none · export: none
- siblings pending_confirm: giam-sat-tk-gs-td-detail
- siblings cite: giam-sat-tuan-duong · giam-sat · giam-sat-tuan-kiem · nhat-ky

## UNCLEAR
- GAP-MOB-GSTJ-SIGN-01: receiver-sign BE missing vs web client — handoff SA (không block DoR list GET)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tk-gs-td-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-tk-gs-td.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tk-gs-td/STATUS.md
