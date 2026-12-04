# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-safety-result
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c
writtenAt: 2026-11-14T12:53:08.168Z
taskId: task_ba63eefc
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai → Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService cite Incident incidents (≠ kết quả xử lý ATGT) + peers field-reflect/incident + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/atgt` row `result` · giữ safetyResult+safetyResultSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/atgt` cùng SafetyHubPage nếu hàng có · cấm nút anh em (`report` out)
- List `/cuc/atgt/ket-qua` (+ twin) **deferred** — chờ API kết quả xử lý ATGT
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm bind GET incident/incidents as ATGT-result · cấm invent SafetyResult* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC safetyResult+safetyResultSub+placeholder
- MFE now: SafetyHubPage thiếu item `result` (LOOKUP đã có) → Dev P1 add placeholder row + optional focus map
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- open: GAP-PH-SAFETY-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-INCIDENT · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-ROW-MISSING

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | safetyResult/Sub | Placeholder | giữ data-placeholder=1 · no Nav · Dev add if missing |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.report | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-safety-result · product hub `/cuc/atgt`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/incident/incidents · mobile-bff proxy · web-bff cite · DOMAIN peers field-reflect/incident
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder; row add Dev)

## UNCLEAR
- GAP-PH-SAFETY-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-INCIDENT · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-ROW-MISSING

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-safety-result-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-safety-result.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-safety-result/STATUS.md
