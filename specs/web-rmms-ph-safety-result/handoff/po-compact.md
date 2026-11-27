# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-safety-result
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c
writtenAt: 2026-11-14T12:56:10.000Z
taskId: task_52ff1a6f
sourceFormReady: no
changeScope: edit_page

## Decisions
- packKind=list confirm · DoD hub-only placeholder · PH-LIST deferred (GAP API)
- changeScope=edit_page (bác new_page/Asset) · Mobile phone ≤430 · cấm ERP.* / Web BFF / native
- 1 nút: hub `/cuc/atgt` (+ twin `/hoat-dong/atgt`) row `result` · LOOKUP safetyResult+safetyResultSub+placeholder
- giữ data-placeholder=1 · «Chưa có màn hình.» · cấm Nav / mount /ket-qua · cấm bind incidents-as-ATGT-result · cấm invent SafetyResult* · cấm POST/PUT/DELETE
- Auth: chưa token → /dang-nhap?next= · giữ mở /cuc + /cuc/duong-day-nong
- Grid AC: filterBar/Kind B N/A · list columns N/A P1 · Live none · HUB row add = Dev P1
- Labels: useFormOptions web-rmms-activity · cấm hardcode VN · sheet visual only
- Sibling report OUT · legacy activity routes OUT · GPS/map OUT
- autoApprove ON → Design next · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | safetyResult/Sub | Placeholder | data-placeholder=1 · no Nav · Dev add if missing |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.report | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design) · mfeStdUrl: http://localhost:9301/web-rmms-ph-safety-result · product hub /cuc/atgt

## AC summary
- HUB-01..04 · AUTH-01..02 PASS (doc) · GRID list/filter Live N/A P1 · sourceFormReady=no
- Leave: invent API · mock SSOT · touch sibling · Kind B · demo rescan

## UNCLEAR
- GAP-PH-SAFETY-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-MFE-ROW-MISSING (+ carry notes)

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/STATUS.md
