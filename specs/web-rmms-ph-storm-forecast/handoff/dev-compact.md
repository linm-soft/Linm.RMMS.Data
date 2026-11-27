# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-storm-forecast
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032
writtenAt: 2026-11-14T18:35:00.000Z
taskId: task_11f75b72
autoApprove: true
e2eQa: queued
dev_confirm: approve
sourceFormReady: no
changeScope: edit_page
route_confirm: alias→hub-focus

## Decisions
- changeScope: edit_page · formPattern: Mobile hub placeholder · Kind B/DES-GRID/filterBar: N/A
- mfe: Linm.Web.RMMS.Mobile · be: WebService Report · **no** P1 HTTP · Step 4b SKIP
- route: alias `/web-rmms-ph-storm-forecast` → Navigate `/cuc/thien-tai?focus=stormForecast` · **cấm** `/du-bao` P1
- 1 nút hub forecast/stormForecast (+ twin) · **giữ** data-placeholder=1 · **cấm** Nav · sibling Out write · no Forecast*
- Auth: ActivityScreen guest → `/dang-nhap?next=/cuc/thien-tai…`
- yarn build PASS · BE untouched · E2E cấm @ Dev
- open: GAP-PH-STORM-FORECAST-API → Live

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.forecast | stormForecast | Placeholder | data-placeholder=1 · data-feature · cấm Nav |
| hub.forecastSub | stormForecastSub | Text RO | giữ |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» |
| list.* | — | — | N/A P1 deferred |
| auth.gate | login | Navigate | next=/cuc/thien-tai |
| std.alias | PH-STD | Navigate | → /cuc/thien-tai?focus=stormForecast |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC
- PH-LIST / twin deferred
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-forecast
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/ui/prototype/index.html

## API / tasks (ids only)
- Live GET/Write: none · FormMode: Placeholder hub
- entity/migration/BFF invent: none
- cite only: Report peer rpt-thien-tai ≠ forecast · cấm disasters-as-forecast
- T-01…T-06: **done**
- T-QA-*: pending (queued e2e)
- APIs bound: none · debt: GAP-PH-STORM-FORECAST-API

## UNCLEAR
- none blocking Dev P1
- GAP-PH-STORM-FORECAST-API reopen when Live list

## Full paths
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/implement/web-rmms-ph-storm-forecast.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/handoff/team_lead-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-forecast/STATUS.md
