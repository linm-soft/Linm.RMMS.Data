# Handoff compact — sa

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T02:50:00.000Z
taskId: task_2e36e29e
priorTaskId: task_31acc4f2
contentHash: sha256:ban-do-tuan-control-hint-20261118
bffContentHash: sha256:ban-do-tuan-bff-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
solution_confirm: approve
formPattern: N/A (Map full · FormMode none)
changeScope: new_page

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- mfe / be: BY-URL `/ban-do-tuan` · BE Patrol+Gis · BFF mobile-bff proxy+tiles · **cấm** invent path
- peer: patrol-map shared_action reuse · no fork DTO
- FormMode↔API: Map View → sessions · check-ins · plan-points · gis/tiles · opt gis/chainage · Create/Edit n/a
- entity/migration: none · reuse Patrol+Gis · Step 4b N/A
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- dual chrome: iOS back text · Android icon · zones BDT-00..11
- Chainage: Ghim GPS + opt GET label · POST = sibling
- Basemap: std·sat · locate · **cấm** Fit · **cấm** OSM.org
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
- FormMode=Map View only · demo=N/A
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## API / tasks (ids only)
- FormMode↔API: Map→GET sessions · check-ins · plan-points · gis/tiles · opt chainage · CRUD n/a
- OUT: invent ban-do-tuan · drawings* · asset geojson · Fit · POST on map
- T-*: T-IOS-BAN-DO-TUAN · T-AND-BAN-DO-TUAN · T-BE n/a · next=/agent-tl-mobile
- TZ=tz_na · XCO=xco_na · SHARE=share_na · migration=none · Step4b=N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| TL | T-IOS/AND-BAN-DO-TUAN · MapLibre dual · live overlay · cấm Fit/OSM/POST-on-map |
| Dev | `/agent-dev-ios` + `/agent-dev-android` + OMS R1–R11 after TL |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Cấm
- ERP.* · invent API · migration/e2e/build/start:std ở SA · Write MFE/native · start role khác

<!-- compact schemaVersion=1 role=sa feature=ban-do-tuan taskId=task_2e36e29e -->
