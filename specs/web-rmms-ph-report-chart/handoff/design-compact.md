# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-report-chart
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6
writtenAt: 2026-11-14T15:10:00.000Z
taskId: task_85e745d1
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: no

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile hub placeholder card · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1 (hub-only placeholder · cấm mock chart/list SSOT · cấm hardcode số)
- 1 nút: hub `/cuc/bao-cao` (+ twin) tile `chart` / LOOKUP `reportChart` · **giữ** data-placeholder=1 + placeholder · **cấm** Nav
- product list `/cuc/bao-cao/bieu-do` (+ twin) **deferred** · alias `/web-rmms-ph-report-chart` → hub-focus stub (GAP-PH-ROUTE-ALIAS hub-focus)
- Live chart: **none P1** · cite-only GET maintenance-summary / report/assets ≠ biểu đồ · cấm invent ChartReport* · write Out
- Labels: useFormOptions web-rmms-activity / LOOKUP reportChart+placeholder · cấm reportChartSub / hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A · Report R-00 hub PASS · R-01 Live chart N/A/GAP · R-02/R-04 Out
- Leave: N/A dirty · cấm alert · GPS/map/chart engine Out
- sibling period/sudden/stat/journal/inspect Out · bare legacy activity routes Out
- open→SA: GAP-PH-REPORT-CHART-API · GAP-PH-DOMAIN-MAP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.chart | reportChart | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.period/sudden/stat/journal/inspect | — | — | OUT sibling |
| list.* / chart.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next=/cuc/bao-cao |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-report-chart
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-chart
- product: hub /cuc/bao-cao · list /bieu-do deferred · twin hub /hoat-dong/bao-cao

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Cite-only: GET …/report/maintenance-summary · GET …/report/assets (≠ chart · peer=report-stat)
- Auth dang-nhap next=/cuc/bao-cao · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · R-00 hub · R-01 N/A

## UNCLEAR
- GAP-PH-REPORT-CHART-API → SA/BE (cấm invent · cấm bind summary như chart)
- GAP-PH-DOMAIN-MAP → SA (row khi có chart API · Mobile MFE)
- GAP-PH-ROUTE-ALIAS → RESOLVED hub-focus (list deferred · Dev không mount)
- GAP-PH-SOURCE-FORM · NOTE-PEER-SIBLING · NOTE-SUBKEY · NOTE-OLD-ROUTE · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-STAT → CLOSED Design

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-chart/STATUS.md
