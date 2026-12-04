# Handoff compact — po

schemaVersion: 1
feature: ban-do
packKind: map
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:29:45.000Z
taskId: task_2bbead93

## Decisions
- changeScope: new_page
- formPattern: N/A (Map full · FormMode none)
- packKind: map confirmed · Grid/Report AC **N/A** · Leave **N/A**
- mfe / be: BY-URL `/ban-do` · GisMapPage · BE Gis + Asset focus · BFF mobile-bff · **cấm** invent ban-do API / ERP.* / mfeStdUrl
- peer: gis-map reuse APIs/chrome · no fork · ban-do = VN route owner
- dual chrome: iOS Lớp+search+Hành lang · Android Danh sách (no search/corridor chip P1)
- SC: gis/geojson/incidents only · Focus: asset/road-assets/{id}
- Step 4b: N/A · autoApprove ON · chain this turn: **no** (roleOnly=po)
- open questions: none (PO chốt §7)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | R1 live · clip MVT |
| overlayTs/Sc | Pin TS/SC | MapPin | geojson/all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong |
| baseStd/Sat/fit | Basemap | Chip | clip · Fit |
| lg* | Legend | Chip | isolate · corridor iOS |
| searchHint | Tìm… | SearchField | iOS P1 |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| focusPin | Focus | MapPin | GetById |
| toastErr | Lỗi | Toast | map mở |

## Screens / zones (ids only)
- BD-00..08 · Pattern=Map full+overlay · peer `#sc-gis-map`
- reviewUrl= (Design next · dual file:// + pack stub)
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · DEM peer mobile-p1 `#sc-gis-map`
- Leave=N/A · controlHint cite DA-01

## API / tasks (ids only)
- GET gis/geojson/{all|incidents|tuyen-duong} · gis/layers · gis/basemap-config · gis/tiles · gis/clusters · asset/road-assets/{id}
- OUT: drawings* · heatmap · invent ban-do · incident/incidents pin
- T-*: (TL next) · devSlash=/agent-dev-ios+/agent-dev-android(+oms-map)

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
