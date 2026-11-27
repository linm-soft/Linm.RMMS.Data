# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
writtenAt: 2026-11-14T04:08:04.524Z
taskId: task_b303317a

## Decisions
- changeScope: edit_page (packet new_page+Asset = sai · Delta+STATUS+InfoHub = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Integration road-route + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/thong-tin` infoNet · giữ net+netSub · bỏ wait · → `/cuc/mang-luoi`
- `/hoat-dong`: không có nút PH-net · no-op
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET integration/road-routes/search (+ list/detail RO) · cấm invent PhNet* · cấm POST/PUT/DELETE P1
- Labels: useFormOptions web-rmms-cuc-public / LOOKUP_STATIC
- filterBar: N/A
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.net | net/netSub | Button/Nav | → `/cuc/mang-luoi` |
| list.search | search | Text/Search | Live GET |
| list.row | Code/Name/Kind/Class | ListRow | RO |
| detail | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg (M2 row1)
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-net · product `/cuc/mang-luoi`

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/road-routes/search
- GET …/road-routes · GET …/road-routes/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-HOAT-DONG · NOTE-SCOPE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-net.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
