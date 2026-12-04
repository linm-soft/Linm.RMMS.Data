# Handoff compact — dev

schemaVersion: 1
feature: giam-sat-ban-do
packKind: map
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:45:00.000Z
taskId: task_68737295
priorTaskId: task_61366f9c
contentHash: sha256:giam-sat-ban-do-control-hint-20261118
bffContentHash: sha256:giam-sat-ban-do-bff-20261118
realDataHash: sha256:giam-sat-ban-do-real-data-20261118
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map + sheet · FormMode none)
e2eQa: ON queued `/agent-qa*` only

## Decisions
- Dual native `#sc-giam-sat-ban-do` shipped · Supervise map CTA → GSBD · peer ban-do-tuan clip/tiles only
- API reuse `GET patrol/check-ins` pageSize 500 + gis/tiles + files RO · Step4b=N/A · **cấm** invent / POST / Fit / Ghim / legend / OSM.org / mfeStdUrl / ERP
- OSRM-01 client bake · fail→straight · EMPTY float+toast · map mở · PHOTO RO
- VERIFY: iOS xcodegen+iPhone 17 Pro · Android assembleDebug · BFF dotnet build · **PASS**
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| mapHost | Map | GSBD-03 · GisClipMapView · corridors |
| overlayTracks/Pins | Polyline/MapPin | GSBD-09 · OSRM |
| baseStd/Sat · locateMe | Chip | GSBD-04/05 · cấm Fit |
| search/date/today | Query | GSBD-06 · ≤62d |
| sheetList/Detail · caRow | Segment+List | GSBD-07..10 |
| hitPhotos · emptyFloat | Gallery/Empty | PHOTO-01 · GSBD-11 |

## Screens / zones (ids only)
- `#sc-giam-sat-ban-do` · GSBD-00..11
- iOS `Presentation/Features/GiamSatBanDo/*`
- Android `presentation/feature/giamsatbando/*` · route `giam-sat/ban-do`
- mfeStdUrl= — (**cấm**)
- reviewUrlIos/Android= prototype paths (Design)

## API / bind
- GET `patrol/check-ins` · `gis/tiles` · `files/{id}/object`
- OUT: invent path · POST check-in · Fit/Ghim · ERP · mfeStdUrl
- FormMode↔API: Map View only

## Build / debt
- iOS PASS · Android PASS · BFF PASS
- debt: date text fields · single corridor paint color
- e2e: **không** chạy ở Dev — queued QA

## UNCLEAR
- none

## Full paths
- implement/ios.md · implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/STATUS.md
- prior TL: …/handoff/team_lead-compact.md

## Handoff next
| Role | Do |
|------|----|
| QA | `/agent-qa*` · `yarn e2e-qa-mobile` · store PNG · **cấm** mfeStdUrl / start:std |
| Review | after QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · mfeStdUrl · start role khác trong task này

<!-- compact schemaVersion=1 role=dev feature=giam-sat-ban-do taskId=task_68737295 -->
