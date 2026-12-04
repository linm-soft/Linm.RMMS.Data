# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-ph-storm-forecast
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T11:30:00.000Z
contentHash: sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032
taskId: task_cb629785
autoApprove: ON
solution_confirm: approve
changeScope: edit_page
sourceFormReady: no
nextRole: team_lead

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder ≤430 · Kind B / DES-GRID / filterBar N/A
- domain: Report/report · DOMAIN-MAP row applied · GAP-PH-DOMAIN-MAP closed (ownership) · Live deferred
- FormMode↔API: hub=Placeholder keep · list deferred · auth=session next= · no Create/Edit write · Live none P1
- API mới: none · entity/migration: none/skip · parent JSON: n/a · Step 4b skip
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent Forecast* · cấm bind disasters-as-forecast
- TZ=n/a · XCO=n/a · SHARE=n/a (autoApprove gates)
- Hub: `/cuc/thien-tai` (+twin) row forecast/stormForecast+Sub · giữ data-placeholder=1 + «Chưa có màn hình.» · cấm Nav · sibling doc/work/result Out
- List `/cuc/thien-tai/du-bao` deferred · alias `/web-rmms-ph-storm-forecast` hub-focus CLOSED Design
- GAP-PH-STORM-FORECAST-API open (non-blocking P1) · ROUTE-ALIAS CLOSED Design
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.forecast | stormForecast | Placeholder | giữ data-placeholder=1 · cấm Nav |
| hub.forecastSub | stormForecastSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| hub.doc/work/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= hub path |
| public.keep | — | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST deferred · PH-LIST-TWIN deferred · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html
- mfeStdUrl=http://localhost:9301/web-rmms-ph-storm-forecast
- productRoute hub=/cuc/thien-tai · list=/du-bao deferred
- DES-GRID / filterBar Kind B: N/A

## API / tasks (ids only)
- FormMode↔API: hub Placeholder only · Live none P1
- Cite only: Report peer rpt-thien-tai ≠ forecast · cấm bind · cấm disasters-as-forecast
- TZ=n/a · XCO=n/a · SHARE=n/a
- T-* (TL): giữ placeholder · auth next= · mount alias hub-focus · no invent · no Nav list · no sibling · no disasters-as-forecast

## UNCLEAR
- GAP-PH-STORM-FORECAST-API = open (BE trước Live · non-blocking P1)
- GAP-PH-DOMAIN-MAP = resolved (Report ownership)
- GAP-PH-ROUTE-ALIAS = CLOSED Design → Dev mount
- NOTE-PEER-SIBLING / NOTE-OLD-ROUTE / NOTE-SCOPE = CLOSED Design

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-forecast-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/STATUS.md
- next: team_lead · task/web-rmms-ph-storm-forecast.md
