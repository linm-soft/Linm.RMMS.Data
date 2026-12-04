# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat-tuan-duong
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:11:32.000Z
taskId: task_0c064757

## Decisions
- changeScope: new_page (native greenfield · web SuperviseRoadPage SSOT · BY-URL `/giam-sat/tuan-duong`)
- formPattern: N/A (list · no submit · RO check-ins)
- mfe / be: native only · BFF `mobile-bff/api/v1` · `GET patrol/check-ins?patrolType=Tuần đường` · filterScope `supervise-road` · BE Linm.RMMS.WebService Patrol · **cấm ERP.***
- open questions: none (CTX created · peer root/inspect/journal kept separate)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | lookup `supervise.title.road` |
| navFilter | Lọc | Text+icon | sheet SUP-02 · scope supervise-road |
| segList / segMap | Danh sách / Bản đồ | Segment | map → giam-sat-ban-do |
| filterSearch/Route/From/To | Lọc | Sheet fields | query live |
| summaryKhu/Vp/Phong | Tổng | SummaryCell | Summary.* + group |
| card* | Điểm tuần | RichCard | §B check-ins road |
| loadMore | Tải thêm | Button | HasMore |
| empty/error/retry | — | Empty/Error | live · cấm fake |
| export | — | — | **none** |
| patrolType | Tuần đường | Hidden lock | required query |

## Screens / zones (ids only)
- SUP-01…04 · SUP-07…10 · DES-MOB-SUP-FILTER
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET patrol/check-ins (+ patrolType=Tuần đường · search/route/from/to/group/page/pageSize)
- real-data §A/B: PASS · map: none (sibling) · progress: none · export: none
- siblings pending_confirm: giam-sat-detail
- siblings cite: giam-sat-ban-do · giam-sat · giam-sat-tuan-kiem · giam-sat-tk-gs-td

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-tuan-duong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-tuan-duong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/STATUS.md
