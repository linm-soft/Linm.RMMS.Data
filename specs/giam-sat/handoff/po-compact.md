# Handoff compact — po

schemaVersion: 1
feature: giam-sat
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:35:00.000Z
taskId: task_418697fa

## Decisions
- changeScope: new_page (native list · SuperviseListPage SSOT · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins (±search/route/from/to/group) · summary · rich cards · filter sheet live · seg→ban-do · card→detail · **không** POST
- BY-URL: `/giam-sat` · Mobile.Bff · DOMAIN Patrol · **cấm ERP.*** · **≠** attendance-logs `supervise`
- CTX: `docs/context/features/giam-sat.md` created (GAP-MOB-GS-CTX-01 closed)
- filter: sheet SUP-02 · export: none · DTL pending_confirm · MAP cite
- autoApprove: ON → Design next

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | SUP-01 |
| navFilter | Lọc | Text+icon | open sheet |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet | live query |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group |
| card* | Check-in row | RichCard | §B bind |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry | states | Empty/Error | cấm fake |

## Screens / zones (ids only)
- SUP-01…10 · #sc-giam-sat · DES-MOB-SUP-FILTER
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=sheet · export=none
- action-tree: 1 owner `giam-sat` · chrome/GET **không** enqueue

## API / tasks (ids only)
- GET patrol/check-ins?search&route&from&to&group&page&pageSize
- OUT: POST check-ins · invent giam-sat · ERP.* · export · attendance primary
- peers: giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · child cite
- AC: AUTH/LOAD/SEED/FILTER/SUM/CARD/MORE/NAV-MAP/NAV-DTL/EMPTY/ERR/OFFLINE/DUAL/PEER
- T-*: TL next

## real-data
- §A/B: yes · §D map: none (sibling) · §E: auth/filter/list RO

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-action-tree.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat/handoff/data_analy-compact.md
