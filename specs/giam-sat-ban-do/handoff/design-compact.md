# Handoff compact — design

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:15:00.000Z
taskId: task_2f6eec60
priorTaskId: task_01653f35
contentHash: sha256:giam-sat-ban-do-control-hint-20261118
realDataHash: sha256:giam-sat-ban-do-real-data-20261118
autoApprove: ON
design_confirm: approve
formPattern: N/A (Map + sheet · FormMode none)
real_view_parity: v1
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page · map-only RO · cấm typed CRUD / invent API / ERP / WebView / mfeStdUrl / POST check-in / camera CTA
- dual chrome: iOS back text «Giám sát» · Android icon · same zones GSBD-00..11
- OSRM-01: bake when ready · fail → straight/skip · map mở
- PHOTO-01: gallery RO · empty OK · cấm upload/camera
- RANGE-01: max 62d · EMPTY: float+toast · map mở · cấm fake pins
- peer: ≠ ban-do-tuan UX · reuse clip/tiles only · cấm Fit/Ghim/legend fork
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | GSBD-03 · R1 live · clip MVT |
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

## Map AC (ids)
- AC-NAV/MAP/BASE/LOC/QRY/SHEET/PHOTO/OSRM/EMPTY/OUT/DUAL/PEER · R1–R11

## API / bind (ids only)
- GET patrol/check-ins · gis/tiles
- OUT: invent path · POST check-in · ERP · CRUD · WebView · gộp ban-do-tuan · Fit chip
- FormMode: none · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/html-to-native-map.md
- prototype ios/android: …/ui/prototype/{ios,android}/index.html
- prior compact: …/handoff/po-compact.md · data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| SA | Keep patrol/check-ins + Gis tiles · cấm invent · migration=none |
| TL/Dev | Dual native MapLibre · OMS R1–R11 · §B bind |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=giam-sat-ban-do taskId=task_2f6eec60 -->
