# Handoff compact — data_analy

schemaVersion: 1
feature: ban-do
packKind: map
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T16:25:07.000Z
taskId: task_b71109b8

## Decisions
- changeScope: new_page (map-only · **cấm** typed CRUD)
- formPattern: N/A (map view)
- mfe / be: BY-URL `/ban-do` → GisMapPage · BE `Linm.RMMS.WebService` Gis · BFF mobile-bff proxy
- peer: gis-map same overlay APIs · reuse · no fork
- open questions: dual search/Lớp/Hành lang parity (PO/Design)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| mapHost | Bản đồ | Map | clip MVT live |
| overlayTs/Sc | Pin TS/SC | MapPin | geojson/all · incidents |
| corridor | Hành lang | Polyline | tuyen-duong |
| baseStd/Sat | Basemap | Chip | clip · cấm OSM.org |
| fitAll | Toàn tuyến | Chip | Fit |
| lg* | Legend | Chip | isolate |
| searchHint | Tìm… | SearchField | local/?search= |
| navLayers/List | Lớp/Danh sách | TextButton | dual chrome |
| focusPin | Focus | MapPin | asset/{id} |

## Screens / zones (ids only)
- BD-00..08 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET gis/geojson/{layer|incidents|tuyen-duong} · gis/layers · gis/basemap-config · gis/tiles · gis/clusters · asset/road-assets/{id}
- OUT: drawings* · heatmap · invent ban-do · incident/incidents pin
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: yes (view-only) · §E: overlay refresh only

## UNCLEAR
- none on live GIS paths
- dual SEARCH/LAYER/CORRIDOR · slug alias vs gis-map owner

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/ban-do-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/ban-do.md
