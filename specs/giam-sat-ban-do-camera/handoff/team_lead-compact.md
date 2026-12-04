# Handoff compact — team_lead

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:25:00.000Z
taskId: task_c6282a52
priorTaskId: task_a41c0cb8
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
bffContentHash: sha256:cameras-gis-tiles-live-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map + sheet + live · FormMode none)

## Decisions
- changeScope: new_page · map+live RO · cấm typed CRUD / invent API / ERP / WebView / mfeStdUrl / wall / patrol / hardcode pins
- route_confirm: route_a · `/giam-sat/ban-do-camera` → `#sc-giam-sat-ban-do-camera` · back close slide → pop hub
- ios_repo_confirm / android_repo_confirm: path (repos tồn tại · không scaffold_new)
- mfe / be: BFF mobile-bff proxy+tiles · BE Camera+Gis · Step4b=N/A · T-BE-*=n/a
- peer: ≠ gis-camera-map wall · ≠ giam-sat-ban-do patrol · reuse cameras+clip only
- LIVE-01 HLS dual · COORD-01 no Lat/Lng → list only · EMPTY sheet+toast · map mở · cấm fake pins
- Basemap: std·sat · locate hide when slide · **cấm** OSM.org
- dual chrome: iOS chevron · Android icon · zones GSCAM-00..09
- open: LIVE-01 · COORD-01 → Dev (không chặn TL DoR)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | GSCAM-03 · MapLibre clip MVT |
| overlayPins | (camera) | MapPin | GSCAM-06 · online/offline |
| baseStd/Sat | Basemap | Chip | GSCAM-04 · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | GSCAM-05 · hide when slide |
| searchHint · camRow · btnMore | Sheet | Search/List/Button | GSCAM-07 · pageSize 200 |
| livePane · hit* | Live slide | VideoPlayer/Text | GSCAM-08 · LIVE-01 |
| guestMsg · btnLogin | Gate | Empty/Button | GSCAM-02 |
| emptySheet · toastErr | Feedback | Empty/Toast | GSCAM-09 · map mở |

## Screens / zones (ids only)
- DES-MOB-GSCAM `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · BY-URL `/giam-sat/ban-do-camera` SuperviseCameraMapPage
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / tasks (ids only)
- FormMode↔API: Map→GET cameras (200) · gis/tiles · optional geojson · live start/heartbeat/stop · CRUD n/a
- OUT: invent path · wall · patrol · hardcode pins · OSM · ERP · WebView
- T-*: **T-IOS-GIAM-SAT-BAN-DO-CAMERA** · **T-AND-GIAM-SAT-BAN-DO-CAMERA** · T-BE-API/MIG **n/a** · T-KIT **n/a** · T-QA-GIAM-SAT-BAN-DO-CAMERA pending
- AC→task: AC-NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT · LIVE-01 · COORD-01 · OMS R1–R11 → T-IOS/AND · QA after Dev
- e2eQa: ON queued `/agent-qa*` only

## UNCLEAR
- none blocking TL DoR
- LIVE-01 · COORD-01 → Dev

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/task/giam-sat-ban-do-camera.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/handoff/design-compact.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Dev | `/agent-dev-ios` + `/agent-dev-android` + OMS R1–R11 · T-IOS/AND · LIVE-01 · COORD-01 |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · e2e/build/start:std ở TL · migration · implement code TL · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=giam-sat-ban-do-camera taskId=task_c6282a52 -->
