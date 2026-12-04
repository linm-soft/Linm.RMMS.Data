# Handoff compact — po

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T19:45:00.000Z
taskId: task_c8c79eaa

## Decisions
- changeScope: new_page · map-only · cấm typed CRUD / invent ban-do-tuan API / ERP / WebView / mfeStdUrl
- DoD: `/ban-do-tuan` = live ca overlay + basemap + legend + locate + next-card + Ghim + dual chrome
- Chainage: Ghim = GPS + opt GET gis/chainage label only · POST/edit chainage = sibling check-in sheet
- Slug: ban-do-tuan owns `/ban-do-tuan` · peer patrol-map = shared_action reuse · cấm fork/re-enqueue
- autoApprove: ON · open Q analy closed

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| BDT-01..03 | Back / title / Ghi điểm tuần | Back/NavTitle/TextButton | sibling sheet |
| BDT-04 | Bản đồ | Map | MapLibre clip live |
| BDT-05 | Điểm tiếp theo | Text | plan-points |
| BDT-06 | Ghim… | PrimaryButton | GPS + opt chainage |
| BDT-07..09 | Basemap / Locate / Legend | Chip | cấm Fit · cấm OSM.org |
| BDT-10..11 | Me popup / Toast | MapPopup/Toast | map vẫn mở |

## Screens / zones (ids only)
- BDT-01..11 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A
- action: ban-do-tuan enqueue · chrome/GET/Ghim no enqueue · check-in sibling no start

## API / tasks (ids only)
- GET patrol/sessions · check-ins · plan-points · gis/tiles · opt gis/chainage
- OUT: invent path · drawings* · asset geojson · Fit chip · POST on map
- T-*: Design/SA/TL next

## AC (ids)
- AC-BDT-01..13 + AC-BDT-OUT · dual iOS+Android

## real-data
- §A/B cite analy · hash skip · no re-scan demo

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/handoff/data_analy-compact.md
