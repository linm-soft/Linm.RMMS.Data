# Handoff compact — team_lead

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T19:47:39.000Z
taskId: task_37f624c3
priorTaskId: task_2e36e29e
contentHash: sha256:ban-do-tuan-control-hint-20261118
bffContentHash: sha256:ban-do-tuan-bff-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
route_confirm: route_a
changeScope: new_page
formPattern: N/A (Map full · FormMode none)

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- route_confirm: route_a · `/ban-do-tuan` → `#sc-ban-do-tuan` · back pop hub
- ios_repo_confirm / android_repo_confirm: path (repos tồn tại · không scaffold_new)
- mfe / be: BFF mobile-bff proxy+tiles · BE Patrol+Gis · Step4b=N/A · T-BE-*=n/a
- peer: patrol-map shared_action reuse · cấm fork DTO / re-enqueue
- Chainage: Ghim GPS + opt GET label · POST = sibling
- Basemap: std·sat · locate · **cấm** Fit · **cấm** OSM.org
- dual chrome: iOS back text · Android icon · zones BDT-00..11
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BDT-04 · MapLibre clip MVT |
| nextTitle | Điểm tiếp theo | Text | BDT-05 · plan-points |
| pinHere | Ghim… | PrimaryButton | BDT-06 · GPS+opt chainage |
| baseStd/Sat | Basemap | Chip | BDT-07 · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | BDT-08 · cấm Fit |
| lg* | Legend | Chip | BDT-09 · isolate |
| navCheckin | Ghi điểm tuần | TextButton | BDT-03 · sibling |
| toastErr | Lỗi | Toast | BDT-11 · map mở |

## Screens / zones (ids only)
- DES-MOB-BDT `#sc-ban-do-tuan` · BDT-00..11
- reviewUrlIos=`…/ui/prototype/ios/index.html#sc-ban-do-tuan`
- reviewUrlAndroid=`…/ui/prototype/android/index.html#sc-ban-do-tuan`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · peer visual `#sc-patrol-map`
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / tasks (ids only)
- FormMode↔API: Map→GET sessions · check-ins · plan-points · gis/tiles · opt chainage · CRUD n/a
- OUT: invent ban-do-tuan · drawings* · asset geojson · Fit · POST on map
- T-*: **T-IOS-BAN-DO-TUAN** · **T-AND-BAN-DO-TUAN** · T-BE-API/MIG **n/a** · T-KIT **n/a** · T-QA-BAN-DO-TUAN pending
- AC→task: AC-BDT-01..13+OUT · OMS R1–R11 → T-IOS/AND · QA after Dev
- e2eQa: ON queued `/agent-qa*` only

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/task/ban-do-tuan.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/design-compact.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| Dev | `/agent-dev-ios` + `/agent-dev-android` + OMS R1–R11 · T-IOS/AND-BAN-DO-TUAN |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · e2e/build/start:std ở TL · migration · implement code TL · start role khác

<!-- compact schemaVersion=1 role=team_lead feature=ban-do-tuan taskId=task_37f624c3 -->
