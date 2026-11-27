# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-report-sudden
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20
writtenAt: 2026-11-14T14:10:00.000Z
taskId: task_18a1a753
sourceFormReady: no

## Decisions
- changeScope: edit_page (bác new_page+Asset)
- packKind: list (STATUS) · CTX report = note only
- formPattern: Mobile hub placeholder · no Kind B · no write · phone ≤430
- DoD P1: hub-only GAP · giữ tile sudden · reportSudden + placeholder · data-placeholder=1 · cấm Nav
- Twin hub /hoat-dong/bao-cao cùng 1 nút nếu có · cấm sibling period/stat/chart/journal/inspect
- List /cuc/bao-cao/dot-xuat (+twin) deferred · PH-STD alias hub-focus only
- Live bind: none P1 · cấm invent SuddenReport* · cấm bind worklogs như đột xuất · cấm POST/PUT/DELETE
- Auth: /dang-nhap?next= · giữ /cuc + /cuc/duong-day-nong
- Labels: useFormOptions web-rmms-activity · cấm hardcode VN · cấm invent reportSuddenSub
- filterBar/Grid AC: N/A P1 · GPS out · legacy activity routes out
- open GAP: GAP-PH-REPORT-SUDDEN-API · DOMAIN-MAP · ROUTE-ALIAS · SOURCE-FORM · NOTE-*

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.sudden | reportSudden | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.period/stat/chart/journal/inspect | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-report-sudden · product hub `/cuc/bao-cao`

## Report AC (ids)
- R1–R12: label · placeholder · no Nav · twin · STD hub-focus · auth/public · no Live · no write · no sibling · toast · phone 430 · sourceFormReady=no
- Grid AC: N/A P1

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite-only: GET report/worklogs · GET report/maintenance-work-logs (≠ đột xuất)
- Auth session / dang-nhap next=
- handoff Design → SA → TL → Dev → QA

## UNCLEAR
- GAP-PH-REPORT-SUDDEN-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · GAP-PH-SOURCE-FORM · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-OLD-ROUTE · NOTE-SUBKEY · NOTE-FEATURE-PROP

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-report-sudden-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-report-sudden/STATUS.md
