# Handoff compact — sa

schemaVersion: 1
feature: ban-do
packKind: map
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:50:00.000Z
taskId: task_5ab44015

## Decisions
- changeScope: new_page
- formPattern: N/A (Map full · FormMode none)
- solution_confirm: approve (autoApprove ON)
- mfe / be: BY-URL `/ban-do` · BE Gis+tiles+Asset · BFF mobile-bff · **cấm** invent ban-do / ERP.* / mfeStdUrl
- peer: gis-map reuse APIs · no fork DTO
- FormMode↔API: Map View → geojson all/incidents/tuyen-duong · tiles MVT · focus GetById · Create/Edit n/a
- entity/migration: none · reuse Gis + RoadAssets · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_tenant
- dual chrome: iOS Lớp+search+Hành lang · Android Danh sách
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | API-01..03 + tiles |
| overlayTs/Sc | Pin TS/SC | MapPin | all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong |
| baseStd/Sat/fit | Basemap | Chip | MVT clip · Fit |
| lg* | Legend | Chip | isolate · corridor iOS |
| searchHint | Tìm… | SearchField | iOS local/?search= |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| focusPin | Focus | MapPin | GetById |
| toastErr | Lỗi | Toast | map mở |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08
- reviewUrlIos/Android=design compact paths
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- FormMode=Map View only

## API / tasks (ids only)
- FormMode↔API: Map→API-01..05 (+06..09 opt) · CRUD n/a
- GET gis/geojson/{all|incidents|tuyen-duong} · gis/tiles · asset/road-assets/{id} · opt layers/basemap/clusters/?search=
- OUT: drawings* · heatmap · invent ban-do · incident/incidents pin
- T-*: T-IOS-BAN-DO · T-AND-BAN-DO · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_na · XCO=xco_na · SHARE=share_tenant · migration=none

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
