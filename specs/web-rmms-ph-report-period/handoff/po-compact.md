# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-report-period
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b
writtenAt: 2026-11-14T13:24:00.000Z
taskId: task_4c1e50a4
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind: **list** (STATUS) · CTX report = note only
- changeScope: edit_page · bác new_page/Asset · Mobile phone ≤430
- DoD: hub-only GAP · 1 nút `period` · giữ reportPeriod + placeholder + data-placeholder=1 · **cấm** Nav / mount /dinh-ky
- Live: none P1 · cấm invent PeriodReport* · cấm bind worklogs như định kỳ · cấm POST/PUT/DELETE · cấm ERP.* / Web BFF
- Twin hub `/hoat-dong/bao-cao` cùng rule · sibling sudden/stat/chart/journal/inspect **OUT**
- Auth: guest → /dang-nhap?next= · giữ /cuc + /cuc/duong-day-nong
- Grid AC: G-01..G-03/G-07/G-08 PASS hub · G-04/G-05 N/A GAP · list columns Out P1
- Report AC: R-01 Out GAP · peer cite only
- Labels: LOOKUP web-rmms-activity · cấm hardcode VN · cấm invent reportPeriodSub
- Handoff Design: PH-* · hub placeholder prototype + reviewUrl · **không** list UI P1
- open: GAP-PH-REPORT-PERIOD-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.period | reportPeriod | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.sudden/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-period · product hub `/cuc/bao-cao`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite-only: GET report/worklogs · GET report/maintenance-work-logs
- Auth session / dang-nhap next=
- Grid AC hub-only · list mount Out

## UNCLEAR
- GAP-PH-REPORT-PERIOD-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-* (carry analy)

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-period-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-period-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-period/STATUS.md
