# Handoff compact — data_analy

schemaVersion: 1
feature: giam-sat
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:24:56.000Z
taskId: task_88dfa348

## Decisions
- changeScope: new_page (native list · web SuperviseListPage SSOT · **cấm** typed CRUD / gộp map-detail)
- formPattern: GET patrol/check-ins (±search/route/from/to/group) · summary Khu/VP/Phòng · rich cards · filter sheet live · seg map → `/giam-sat/ban-do` · card → `/giam-sat/:id` · **không** POST
- mfe / be: BY-URL `/giam-sat` → SuperviseListPage · Mobile.Bff proxy · DOMAIN Patrol · **cấm ERP.*** · **≠** legacy attendance-logs `supervise`
- entry: home/Field/Cuc `?group&from&to` · guest → login
- open questions: CTX `giam-sat.md` MISSING (GAP-MOB-GS-CTX-01) — PO tạo từ peer `web-rmms-supervise.md`; không block DoR analy
- filter: sheet SUP-02 (search·route·from/to) · export: none · toolbar: filter only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Giám sát tuần đường | NavTitle | SUP-01 |
| navFilter | Lọc | Text+icon | open sheet |
| segList / segMap | Danh sách / Bản đồ | Segment | map → ban-do |
| filterSearch/Route/From/To | Lọc | Sheet fields | live query |
| summaryKhu/Vp/Phong | Totals | SummaryCell | + group drill |
| card* | Check-in row | RichCard | planned/actual/weather/… |
| loadMore | Tải thêm | Ghost | HasMore |
| empty/error/retry | states | Empty/Error | cấm fake |

## Screens / zones (ids only)
- SUP-01…10 · #sc-giam-sat · DES-MOB-SUP-FILTER
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=sheet · export=none

## API / tasks (ids only)
- GET patrol/check-ins?search&route&from&to&group&page&pageSize
- OUT on list: POST check-ins · invent giam-sat · ERP.* · export · primary attendance-logs
- peers cite/enqueue: giam-sat-ban-do (cite) · giam-sat-detail (pending_confirm) · child lists/maps/hub cite
- cite peer: web-rmms-supervise · giam-sat-ban-do · giam-sat-tai-san
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (sibling) · §E: auth/filter/list RO

## UNCLEAR
- none (CTX MISSING = GAP for PO · analy DoR PASS)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-action-tree.md
- ctx: MISSING → peer /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-supervise.md
