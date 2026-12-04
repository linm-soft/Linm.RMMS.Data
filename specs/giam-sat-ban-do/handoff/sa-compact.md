# Handoff compact — sa

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:20:00.000Z
taskId: task_e0c281f8
priorTaskId: task_2f6eec60
contentHash: sha256:giam-sat-ban-do-control-hint-20261118
bffContentHash: sha256:giam-sat-ban-do-bff-20261118
realDataHash: sha256:giam-sat-ban-do-real-data-20261118
autoApprove: ON
solution_confirm: approve
formPattern: N/A (Map + sheet · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · map-only RO · cấm typed CRUD / invent giam-sat-ban-do API / ERP / WebView / mfeStdUrl / POST check-in
- mfe / be: BY-URL `/giam-sat/ban-do` SuperviseMapPage · BE Patrol+Gis · BFF mobile-bff proxy+tiles · **cấm** invent path
- peer: ban-do-tuan = clip/tiles only · ≠ Fit/Ghim/legend · cấm gộp
- FormMode↔API: Map View → GET patrol/check-ins · gis/tiles · media RO · Create/Edit n/a
- entity/migration: none · Step 4b N/A
- TZ/XCO/SHARE: tz_client_range (≤62d) · xco_na · share_na
- dual chrome: iOS back «Giám sát» · Android icon · zones GSBD-00..11
- OSRM-01 bake · fail→straight/skip · PHOTO-01 RO · EMPTY float+toast · cấm fake pins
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
- FormMode=Map View only · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / tasks (ids only)
- FormMode↔API: Map→GET patrol/check-ins (pageSize 500) · gis/tiles · media RO · CRUD n/a
- OUT: invent path · POST check-in · drawings* · asset geojson · Fit/Ghim/legend fork · ERP
- T-*: T-IOS-GIAM-SAT-BAN-DO · T-AND-GIAM-SAT-BAN-DO · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_client_range · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/giam-sat-ban-do-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-GIAM-SAT-BAN-DO · MapLibre dual · check-ins overlay · sheet · cấm Fit/Ghim/POST/fake |
| Dev | `/agent-dev-ios` + `/agent-dev-android` + OMS R1–R11 after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=giam-sat-ban-do taskId=task_e0c281f8 -->
