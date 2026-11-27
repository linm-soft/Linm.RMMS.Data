# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-storm-result
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78
writtenAt: 2026-11-14T12:12:00.000Z
taskId: task_5d70868e
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService cite Report disasters/rpt-thien-tai (≠ storm-result) + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/thien-tai` row `result` · giữ stormResult+stormResultSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/thien-tai` cùng StormHubPage nếu hàng có · cấm nút anh em (doc/forecast/work out)
- List `/cuc/thien-tai/ket-qua` (+ twin) **deferred** — chờ API kết quả ứng phó
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm bind GET report/disasters as storm-result · cấm invent StormResult* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC stormResult+stormResultSub+placeholder
- packKind: chốt `list` (STATUS/packet) · CTX header `report` = NOTE-PACKKIND
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- open: GAP-PH-STORM-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | stormResult/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.doc/forecast/work | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-result · product hub `/cuc/thien-tai`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/report/disasters · mobile-bff proxy · web-bff cite · rpt-thien-tai
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-STORM-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PACKKIND · NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-storm-result.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/STATUS.md
