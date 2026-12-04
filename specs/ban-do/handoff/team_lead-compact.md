# Handoff compact — team_lead

schemaVersion: 1
feature: ban-do
packKind: map
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:42:00.000Z
taskId: task_8c5b07aa

## Decisions
- changeScope: new_page (specs) · native = **reuse** peer gis-map · **cấm** fork BanDo/
- formPattern: N/A (Map full · FormMode none)
- route_confirm: route_a (autoApprove ON) · VN `/ban-do` · `#sc-ban-do`
- ios_repo_confirm / android_repo_confirm: path (repos tồn tại · không scaffold_new)
- mfe / be: BFF mobile-bff · BE Gis+Asset · **cấm** invent ban-do / ERP.* / mfeStdUrl
- peer: gis-map STATUS done · same APIs · ban-do = VN route owner
- dual chrome: iOS Lớp+search+Hành lang · Android Danh sách (no search/corridor chip P1)
- T-BE-*: n/a · Step 4b N/A · TZ/XCO/SHARE na/na/tenant
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | reuse GisMap · clip MVT |
| overlayTs/Sc | Pin TS/SC | MapPin | all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong · iOS legend |
| baseStd/Sat/fit | Basemap | Chip | clip · Fit |
| lg* | Legend | Chip | isolate |
| searchHint | Tìm… | SearchField | iOS P1 |
| navLayers/List | Lớp/Danh sách | TextButton | dual |
| focusPin | Focus | MapPin | GetById |

## Screens / zones (ids only)
- DES-MOB-BD `#sc-ban-do` · BD-00..08 · peer `#sc-gis-map`
- reviewUrlIos=`…/prototype/ios/index.html#sc-ban-do`
- reviewUrlAndroid=`…/prototype/android/index.html#sc-ban-do`
- peerStdUrl= — (native · **cấm** mfeStdUrl)

## API / tasks (ids only)
- FormMode↔API: Map→GET gis/geojson/{all|incidents|tuyen-duong} · tiles · asset/road-assets/{id}
- OUT: drawings* · heatmap · invent ban-do · incident/incidents pin
- T-*: **T-IOS-BAN-DO** devSlash=`/agent-dev-ios`+`/agent-dev-oms-map` · **T-AND-BAN-DO**=`/agent-dev-android`+`/agent-dev-oms-map` · T-BE-API/MIG **n/a** · T-QA-BAN-DO pending · T-KIT **n/a**
- deps: SA · route_a · peer GisMap shipped

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/task/ban-do.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/handoff/design-compact.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/STATUS.md
