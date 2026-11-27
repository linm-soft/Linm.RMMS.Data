# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-storm-forecast
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032
writtenAt: 2026-11-14T11:26:00.000Z
taskId: task_f9c7bba8
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub placeholder · no fake list)
- 1 nút: hub `/cuc/thien-tai` (+ twin) row `forecast` / LOOKUP `stormForecast`+`stormForecastSub`+`placeholder` · **giữ** data-placeholder=1 · cấm Nav
- product hub `/cuc/thien-tai` · list `/du-bao` deferred · alias `/web-rmms-ph-storm-forecast` = hub-focus stub
- Live P1: **none** · cấm invent Forecast* · cấm cite disasters as forecast · write Out
- sibling doc/work/result Out · bare legacy activity routes Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard / DES-RPT: N/A
- Leave: N/A dirty · cấm alert
- open: GAP-PH-STORM-FORECAST-API · GAP-PH-DOMAIN-MAP → SA · ROUTE-ALIAS hub-focus CLOSED Design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.forecast | stormForecast | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.forecastSub | stormForecastSub | Text RO | giữ sub tờ |
| hub.placeholder | placeholder | Text RO | giữ «Chưa có màn hình.» |
| hub.doc/work/result | — | — | OUT peer |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next= khi cần |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-storm-forecast
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-forecast

## API / tasks (ids only)
- Live bind: none P1
- nearest: none (cấm invent · cấm disasters as forecast)
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A

## UNCLEAR
- GAP-PH-STORM-FORECAST-API → SA/BE (cấm invent)
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → hub-focus stub (Design chốt)
- NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SCOPE → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/STATUS.md
