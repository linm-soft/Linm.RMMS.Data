# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-patrol-road
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb
writtenAt: 2026-11-14T08:33:00.000Z
taskId: task_b7fd4eaf

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Patrol sessions + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/tuan` patrolRoad · giữ nhãn+sub · bỏ «Chưa có màn hình.» · → `/cuc/tuan/tuan-duong`
- Twin: `/hoat-dong/tuan` + list `/hoat-dong/tuan/tuan-duong` nếu hàng có · cấm nút anh em (patrolInspect out)
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize (+ detail RO) · cấm invent PhPatrolRoad* · cấm POST/PUT/DELETE P1
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC patrolRoad+patrolRoadSub
- filterBar: N/A · GPS out · bare `/tuan-duong` out từ hub
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-INSPECT · NOTE-OLD-ROUTE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolRoad | patrolRoad/Sub | Button/Nav | → `/cuc/tuan/tuan-duong` |
| list.search | search | Text/Search | Live GET |
| list.patrolType | Tuần đường | Query | cite AllowedPatrolTypes |
| list.row | code/route/status/date | ListRow | RO |
| detail | PatrolSessionDto RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-road · product `/cuc/tuan/tuan-duong`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize
- GET …/patrol/sessions/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-INSPECT · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-patrol-road.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/STATUS.md
