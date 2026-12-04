# Handoff compact — data_analy

schemaVersion: 1
feature: ban-do-tuan
packKind: map
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T19:40:00.000Z
taskId: task_1dd64697

## Decisions
- changeScope: new_page (map-only · **cấm** typed CRUD)
- formPattern: N/A (map view)
- mfe / be: BY-URL `/ban-do-tuan` → PatrolMapPage · BE `Linm.RMMS.WebService` Patrol+Gis · BFF mobile-bff proxy
- peer: patrol-map same overlay APIs · reuse · no fork
- open questions: chainage on Ghim vs sibling sheet · slug alias vs patrol-map owner (PO/Design)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT live |
| overlayTrack/Done/Next | Hành trình / Đã ghi / Kế tiếp | Polyline/MapPin | plan-points · check-ins |
| nextTitle | Điểm tiếp theo | Text | plan / Route |
| baseStd/Sat | Basemap | Chip | clip · cấm OSM.org |
| locateMe | Vị trí của tôi | Chip | me-dot · cấm Fit chip |
| lg* | Legend | Chip | isolate |
| pinHere | Ghim… | PrimaryButton | GPS + opt chainage |
| navCheckin | Ghi điểm tuần | TextButton | sibling sheet |

## Screens / zones (ids only)
- BDT-00..08 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET patrol/sessions · …/{id}/check-ins · …/{id}/plan-points · gis/tiles · opt gis/chainage
- OUT: invent ban-do-tuan · drawings* · gis/geojson asset overlay · Fit chip
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: yes (view/locate/Ghim) · §E: overlay refresh only · POST check-in = sibling

## UNCLEAR
- none on live patrol/sessions* + gis/tiles
- CHAINAGE UX · peer alias ownership

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-tuan-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/ban-do-tuan.md
