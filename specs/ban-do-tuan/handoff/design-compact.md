# Handoff compact — design

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: design
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T02:45:00.000Z
taskId: task_31acc4f2
priorTaskId: task_c8c79eaa
contentHash: sha256:ban-do-tuan-control-hint-20261118
realDataHash: sha256:ban-do-tuan-real-data-20261118
autoApprove: ON
design_confirm: approve
formPattern: N/A (Map full · FormMode none)
real_view_parity: v1
analyReuse: hash skip · cấm re-scan demo

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- dual chrome: iOS back text · Android icon · same zones BDT-00..11
- Chainage: Ghim = GPS + opt GET gis/chainage label · POST = sibling
- Slug: ban-do-tuan owns `/ban-do-tuan` · peer patrol-map shared_action reuse · cấm fork
- Basemap: Tiêu chuẩn·Vệ tinh · locate · **cấm** Fit · **cấm** OSM.org chip
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | BDT-04 · R1 live · clip MVT |
| nextTitle | Điểm tiếp theo | Text | BDT-05 · plan-points |
| pinHere | Ghim… | PrimaryButton | BDT-06 · GPS+opt chainage |
| baseStd/Sat | Basemap | Chip | BDT-07 · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | BDT-08 · cấm Fit |
| lg* | Legend | Chip | BDT-09 · isolate |
| navCheckin | Ghi điểm tuần | TextButton | BDT-03 · sibling |
| toastErr | Lỗi | Toast | BDT-11 · map mở |

## Screens / zones (ids only)
- DES-MOB-BDT `#sc-ban-do-tuan` · BDT-00..11
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/prototype/ios/index.html#sc-ban-do-tuan`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/prototype/android/index.html#sc-ban-do-tuan`
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · peer visual `#sc-patrol-map`
- devSlash=`/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map`

## Map AC (ids)
- AC-BDT-01..13 + AC-BDT-OUT · dual iOS+Android · R1–R11

## API / bind (ids only)
- GET patrol/sessions · check-ins · plan-points · gis/tiles · opt gis/chainage
- OUT: invent path · drawings* · asset geojson · Fit · POST on map
- FormMode: none · Step 4b N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/review/demo-parity.md
- prototype ios/android: …/ui/prototype/{ios,android}/index.html
- prior compact: …/handoff/po-compact.md · data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| SA | Keep patrol/sessions* + Gis tiles/chainage · cấm invent · migration=none |
| TL/Dev | Dual native MapLibre · reuse peer · OMS R1–R11 |
| QA | After Dev · e2e queued |

## Cấm
- ERP.* · re-scan demo · Dev/BE/e2e/start:std ở Design · Fit chip · start role khác trong task này

<!-- compact schemaVersion=1 role=design feature=ban-do-tuan taskId=task_31acc4f2 -->
