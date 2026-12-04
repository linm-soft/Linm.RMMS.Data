# Handoff compact — design

schemaVersion: 1
feature: ban-do
packKind: map
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:45:00.000Z
taskId: task_47b74d1d

## Decisions
- changeScope: new_page
- formPattern: N/A (Map full · FormMode none)
- design_confirm: approve (autoApprove ON)
- mfe / be: BY-URL `/ban-do` · GisMapPage · BE Gis + Asset focus · BFF mobile-bff · **cấm** invent ban-do / ERP.* / mfeStdUrl
- peer: gis-map reuse chrome/APIs · ban-do = VN route owner
- dual chrome: iOS Lớp+search+Hành lang · Android Danh sách (no search/corridor chip P1)
- real_view_parity: v1 · peer `#sc-gis-map`
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BD-03 · R1 live · clip MVT |
| overlayTs/Sc | Pin TS/SC | MapPin | geojson/all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong |
| baseStd/Sat/fit | Basemap | Chip | Tiêu chuẩn·Vệ tinh·Fit |
| lg* | Legend | Chip | isolate · corridor iOS |
| searchHint | Tìm… | SearchField | iOS P1 |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| focusPin | Focus | MapPin | GetById |
| toastErr | Lỗi | Toast | map mở |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/prototype/ios/index.html#sc-ban-do`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/prototype/android/index.html#sc-ban-do`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · peer visual `#sc-gis-map`

## API / tasks (ids only)
- GET gis/geojson/{all|incidents|tuyen-duong} · gis/layers · gis/basemap-config · gis/tiles · gis/clusters · asset/road-assets/{id}
- OUT: drawings* · heatmap · invent ban-do · incident/incidents pin
- T-*: (TL next) · next=/agent-sa-mobile · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/review/demo-parity.md
- prototype ios/android: …/ui/prototype/{ios,android}/index.html
- prior compact: …/handoff/po-compact.md · data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
