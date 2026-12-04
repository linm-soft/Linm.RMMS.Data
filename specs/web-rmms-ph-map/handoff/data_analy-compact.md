# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
writtenAt: 2026-11-13T21:59:27.101Z
taskId: task_12559733

## Decisions
- changeScope: edit_page (packet new_page+Asset = sai · Delta+CTX = edit_page Mobile)
- formPattern: Mobile Map(+tra cứu RO) · no ERP Kind B · no write/draw P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Gis + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/thong-tin` map · giữ map+mapSub · bỏ wait · → `/cuc/ban-do-so` · cấm `/ban-do`
- `/hoat-dong`: không có nút PH-map · no-op
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET gis/geojson/all · tuyen-duong · layers · tiles/… · opt incidents/basemap/focus
- Labels: useFormOptions web-rmms-cuc-public / LOOKUP_STATIC
- filterBar: N/A
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-PEER

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| map.host | tiles+overlays | Map | Live Gis |
| map.search | search | Text/Search | geojson query |
| pin.popup | Feature RO | Popup | no write |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-map · product `/cuc/ban-do-so`

## API / tasks (ids only)
- GET mobile-bff/api/v1/gis/geojson/all
- GET …/gis/geojson/tuyen-duong · GET …/gis/layers
- GET …/gis/tiles/{layer}/{z}/{x}/{y}.pbf
- opt: incidents · basemap-config · asset/road-assets/{id}
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map Live · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-HOAT-DONG · NOTE-SCOPE · NOTE-PEER

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-map.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
