# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:30:00.000Z
taskId: task_61366f9c
priorTaskId: task_e0c281f8
contentHash: sha256:giam-sat-ban-do-control-hint-20261118
bffContentHash: sha256:giam-sat-ban-do-bff-20261118
realDataHash: sha256:giam-sat-ban-do-real-data-20261118
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map + sheet · FormMode none)

## Decisions
- changeScope: new_page · map-only RO · cấm typed CRUD / invent giam-sat-ban-do API / ERP / WebView / mfeStdUrl / POST check-in
- route_confirm: route_a · `/giam-sat/ban-do` → `#sc-giam-sat-ban-do` · back pop Giám sát hub
- ios_repo_confirm / android_repo_confirm: path (repos tồn tại · không scaffold_new)
- mfe / be: BFF mobile-bff proxy+tiles · BE Patrol+Gis · Step4b=N/A · T-BE-*=n/a
- peer: ban-do-tuan clip/tiles only · ≠ Fit/Ghim/legend · cấm gộp
- OSRM-01 bake · fail→straight/skip · PHOTO-01 RO · RANGE-01 ≤62d · EMPTY float+toast · cấm fake pins
- Basemap: std·sat · locate · **cấm** Fit · **cấm** Ghim · **cấm** OSM.org
- dual chrome: iOS back «Giám sát» · Android icon · zones GSBD-00..11
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | GSBD-03 · MapLibre clip MVT |
| overlayTracks/Pins | Hành trình / Điểm | Polyline/MapPin | GSBD-09 · OSRM-01 |
| baseStd/Sat | Basemap | Chip | GSBD-04 · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | GSBD-05 · cấm fake |
| searchHint · date* · btnToday | Query | Search/Date | GSBD-06 · ≤62d |
| sheetList/Detail | Sheet | SegmentTab | GSBD-07..10 |
| caRow | (ca) | ListRow | select/fit |
| hit* · hitPhotos | Chi tiết | Text/PhotoGallery | PHOTO-01 |
| emptyFloat · toastErr | Feedback | Empty/Toast | GSBD-11 · map mở |

## Screens / zones (ids only)
- DES-MOB-GSBD `#sc-giam-sat-ban-do` · GSBD-00..11
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/ios/index.html#sc-giam-sat-ban-do`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/android/index.html#sc-giam-sat-ban-do`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · BY-URL `/giam-sat/ban-do` SuperviseMapPage
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / tasks (ids only)
- FormMode↔API: Map→GET patrol/check-ins (pageSize 500) · gis/tiles · media RO · CRUD n/a
- OUT: invent path · POST check-in · drawings* · asset geojson · Fit/Ghim/legend fork · ERP
- T-*: **T-IOS-GIAM-SAT-BAN-DO** · **T-AND-GIAM-SAT-BAN-DO** · T-BE-API/MIG **n/a** · T-KIT **n/a** · T-QA-GIAM-SAT-BAN-DO pending
- AC→task: AC-NAV/MAP/BASE/LOC/QRY/SHEET/PHOTO/OSRM/EMPTY/OUT/DUAL/PEER · OMS R1–R11 → T-IOS/AND · QA after Dev
- e2eQa: ON queued `/agent-qa*` only

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/task/giam-sat-ban-do.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/handoff/design-compact.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Dev | `/agent-dev-ios` + `/agent-dev-android` + OMS R1–R11 · T-IOS/AND-GIAM-SAT-BAN-DO |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · e2e/build/start:std ở TL · migration · implement code TL · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat-ban-do taskId=task_61366f9c -->
