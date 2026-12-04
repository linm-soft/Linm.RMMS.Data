# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-tuan-kiem
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:15:00.000Z
taskId: task_0485df8a

## Decisions
- changeScope: new_page (native greenfield · web SuperviseInspectPage SSOT · BY-URL `/giam-sat/tuan-kiem`)
- formPattern: N/A (list · no submit · RO check-ins)
- mfe / be: native only · BFF `mobile-bff/api/v1` · `GET patrol/check-ins?patrolType=Tuần kiểm` · filterScope `supervise-inspect` · BE Linm.RMMS.WebService Patrol · **cấm ERP.***
- open questions: none (CTX created · peer root/road/hub/journal kept separate)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần kiểm | NavTitle | lookup `supervise.title.inspect` |
| navFilter | Lọc | Text+icon | sheet SUP-02 · scope supervise-inspect |
| segList / segMap | Danh sách / Bản đồ | Segment | map → giam-sat-ban-do |
| filterSearch/Route/From/To | Lọc | Sheet fields | query live |
| summaryKhu/Vp/Phong | Tổng | SummaryCell | Summary.* + group |
| card* | Điểm tuần | RichCard | §B check-ins inspect |
| loadMore | Tải thêm | Button | HasMore |
| empty/error/retry | — | Empty/Error | live · cấm fake |
| export | — | — | **none** |
| patrolType | Tuần kiểm | Hidden lock | required query |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · DES-MOB-SUP-FILTER
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần kiểm · search/route/from/to/group/page/pageSize)
- real-data §A/B: PASS · map: none (sibling) · progress: none · export: none
- siblings pending_confirm: giam-sat-detail
- siblings cite: giam-sat-ban-do · giam-sat · giam-sat-tuan-duong · tuan-kiem · giam-sat-tk-gs-td

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-kiem-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-tuan-kiem.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-kiem/STATUS.md
