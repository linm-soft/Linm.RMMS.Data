# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-storm-forecast
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032
writtenAt: 2026-11-14T11:20:30.000Z
taskId: task_0e08568d
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind=list confirm · P1 = hub placeholder only · PH-LIST deferred (GAP API)
- changeScope=edit_page · 1 nút forecast · giữ stormForecast+stormForecastSub+placeholder · data-placeholder=1 · cấm Nav
- Twin hub cùng StormHubPage nếu hàng có · cấm sibling doc/work/result
- Live bind: none P1 · cấm invent Forecast* · cấm ERP.* · cấm Web BFF · cấm POST/PUT/DELETE
- Auth: guest → /dang-nhap?next= · giữ mở /cuc + /cuc/duong-day-nong
- Grid AC: N/A deferred · filterBar Kind B N/A · GPS out · no demo re-scan
- Labels: LOOKUP_STATIC web-rmms-activity only
- open: GAP-PH-STORM-FORECAST-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.forecast | stormForecast/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.doc/work/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-forecast · product hub `/cuc/thien-tai`

## AC / Leave (ids only)
- AC-HUB-01/02 · AC-STD-01 · AC-AUTH-01 · AC-PUB-01 · AC-API-01 · AC-LEAVE-01/02 · AC-CAT-01 · AC-FRAME-01
- GRID-01..05 N/A deferred · HUB-GRID-PROXY = keep placeholder
- Leave: sibling · list mount · invent API · ERP.* · mock · Kind B · legacy routes

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Auth session / dang-nhap next=
- handoff Design: phone 430 · hub-only prototype+reviewUrl

## UNCLEAR
- GAP-PH-STORM-FORECAST-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/STATUS.md
