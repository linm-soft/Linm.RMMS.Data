# Handoff compact — dev

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T19:59:47.000Z
taskId: task_16f5c25d
priorTaskId: task_37f624c3
contentHash: sha256:ban-do-tuan-control-hint-20261118
bffContentHash: sha256:ban-do-tuan-bff-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map full · FormMode none)

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- route_a: `/ban-do-tuan` → `#sc-ban-do-tuan` · host `map-bdt-host` · back pop hub
- peer: patrol-map shared_action reuse DTO/UC · hub map CTA → BanDoTuan · peer route kept
- Basemap: std·sat · locate `mb-locate` · **cấm** Fit · **cấm** OSM.org
- Chainage: Ghim GPS + opt GET `gis/chainage` label · POST = sibling only
- dual chrome: iOS back text · Android icon · zones BDT-00..11
- Step4b: **N/A** · T-BE=* n/a · BFF proxy+tiles live
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BDT-04 · GisClipMapView · map-bdt-host |
| nextTitle | Điểm tiếp theo | Text | BDT-05 · plan-points |
| pinHere | Ghim… | PrimaryButton | BDT-06 · GPS+opt chainage |
| baseStd/Sat | Basemap | Chip | BDT-07 · mb-clip/mb-sat |
| locateMe | Vị trí của tôi | Chip | BDT-08 · mb-locate · cấm Fit |
| lg* | Legend | Chip | BDT-09 · isolate |
| navCheckin | Ghi điểm tuần | TextButton | BDT-03 · sibling |
| toastErr | Lỗi | Toast | BDT-11 · map mở |

## Screens / zones (ids only)
- DES-MOB-BDT `#sc-ban-do-tuan` · BDT-00..11
- iOS: `Presentation/Features/BanDoTuan/*`
- Android: `presentation/feature/bandotuan/*`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- mfeStdUrl= —

## API / tasks (ids only)
- GET patrol/sessions · check-ins · plan-points · gis/tiles · opt gis/chainage
- OUT: invent ban-do-tuan · drawings* · asset geojson · Fit · POST on map
- T-IOS-BAN-DO-TUAN · T-AND-BAN-DO-TUAN **done** · T-BE n/a · T-QA pending

## Build
- iOS: xcodegen + xcodebuild iPhone 17 Pro **PASS**
- Android: `./gradlew :app:assembleDebug` **PASS**
- Mobile.Bff: `dotnet build` **PASS**
- debt: none blocking

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md
- tl compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/team_lead-compact.md

## Handoff next
| Role | Do |
|------|----|
| QA | `/agent-qa*` · e2eQa ON · `yarn e2e-qa-mobile` — **cấm** mfeStdUrl / start:std |
| Review | After QA |

## Cấm
- ERP.* · invent API · e2e ở Dev · Fit/OSM · fork peer DTO · start role khác trong task này

<!-- compact schemaVersion=1 role=dev feature=ban-do-tuan taskId=task_16f5c25d -->
