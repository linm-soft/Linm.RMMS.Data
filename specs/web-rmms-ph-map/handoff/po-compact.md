# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-map
packKind: map
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e
writtenAt: 2026-11-13T22:15:00.000Z
taskId: task_e87d3a80

## Decisions
- changeScope: edit_page (bác new_page+Asset)
- formPattern: Mobile Map(+tra cứu RO) Full phone ≤430 · no ERP Kind B · no write/draw P1
- packKind: map confirmed
- Grid AC: false · Report AC: false · Leave: true (dirty→LeaveConfirmModal · cấm native alert)
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · product `/cuc/ban-do-so` · std `/web-rmms-ph-map`
- be: Linm.RMMS.WebService Gis + Mobile.Bff :5202 · cấm ERP.* / Web BFF
- 1 nút hub `/cuc/thong-tin` map → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · cấm `/ban-do`
- `/hoat-dong`: no-op · Auth next=/cuc/ban-do-so · public `/cuc`+hotline giữ
- devSlash: /agent-dev-oms-map · peerStdUrl: http://localhost:9301/web-rmms-gis
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-PEER

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.map | map/mapSub | Button/Nav | → `/cuc/ban-do-so` |
| map.host | tiles+overlays | Map | Live Gis |
| map.search | search | Text/Search | geojson query |
| pin.popup | Feature RO | Popup | no write |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD
- Pattern: Full phone Map · tabs: none
- reviewUrl: (Design)
- peerStdUrl: http://localhost:9301/web-rmms-gis
- mfeStdUrl: http://localhost:9301/web-rmms-ph-map
- controlHint cite: specs/_data-analy/features/web-rmms-ph-map-control-hint.md

## API / tasks (ids only)
- GET mobile-bff/api/v1/gis/geojson/all · tuyen-duong · layers · tiles/…
- opt: incidents · basemap-config · asset/road-assets/{id}
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D Live · §E PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-HOAT-DONG · NOTE-PEER

## Full paths (Read only if needed)
- po: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/STATUS.md
