# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-report-chart
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6
writtenAt: 2026-11-14T15:00:00.000Z
taskId: task_548b3ed8
sourceFormReady: no
changeScope: edit_page
autoApprove: ON

## Decisions
- Goal P1: giữ 1 nút hub Biểu đồ, phân tích (tile chart · LOOKUP reportChart) = placeholder · không Live chart
- formPattern: Mobile hub placeholder · no Kind B · no write · phone ≤430
- mfe: Linm.Web.RMMS.Mobile · be: Linm.RMMS.WebService · BFF Mobile :5202 · cấm ERP.* / Web BFF
- Giữ data-placeholder=1 · giữ «Chưa có màn hình.» (LOOKUP placeholder) · cấm Nav · cấm mount /bieu-do
- Twin hub /hoat-dong/bao-cao cùng 1 nút nếu có · cấm đụng sibling period/sudden/stat/journal/inspect
- List / chart engine deferred · GAP API · cấm invent ChartReport* · cấm bind maintenance-summary như biểu đồ · cấm hardcode số
- Auth: guest → /dang-nhap?next= · giữ mở /cuc + /cuc/duong-day-nong
- Labels: useFormOptions web-rmms-activity · reportChart+placeholder only (no reportChartSub)
- packKind: list (STATUS) · CTX dashboard = NOTE only
- Grid AC: N/A phone hub · Report AC Live chart: N/A/GAP · Hub entry PASS
- DoD: hub-only placeholder · sourceFormReady=no · không DoD Live chart
- open: GAP-PH-REPORT-CHART-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-PEER-STAT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.chart | reportChart | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.period/sudden/stat/journal/inspect | — | — | OUT sibling |
| list.* / chart.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-chart · product hub /cuc/bao-cao

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Cite-only: GET report/maintenance-summary · GET report/assets (≠ biểu đồ · peer=report-stat)
- Auth session / dang-nhap next=
- next role: design · ui/design.md + prototype + reviewUrl

## UNCLEAR
- GAP-PH-REPORT-CHART-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-* (carry)

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/STATUS.md
