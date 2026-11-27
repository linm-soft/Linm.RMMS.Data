# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-storm-doc
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de
writtenAt: 2026-11-14T17:53:17.782Z
taskId: task_844e1b13
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope=edit_page · packKind=list confirm · packet new_page+Asset = bác
- Goal: 1 nút hub `/cuc/thien-tai` row `doc` · giữ stormDoc+stormDocSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin `/hoat-dong/thien-tai` cùng StormHubPage nếu hàng có · **cấm** sibling forecast/work/result
- List `/cuc/thien-tai/van-ban` (+ twin) **deferred** · **cấm** mount P1
- Live bind: **none P1** · cấm GET report/official-docs as storm-doc · cấm invent StormDoc* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity · LOOKUP stormDoc+stormDocSub+placeholder · cấm hardcode VN
- filterBar Kind B: N/A · Report AC: N/A · GPS out · Web BFF / ERP.* / native out
- Auth: chưa token → `/dang-nhap?next=` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- formPattern: Mobile hub placeholder · phone 430 · no Kind B write
- open: GAP-PH-STORM-DOC-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-OFFICIAL · NOTE-OLD-ROUTE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.doc | stormDoc/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.forecast/work/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- Grid AC: G1–G10 hub-placeholder
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-doc · product hub `/cuc/thien-tai`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/report/official-docs · mobile-bff proxy · web-bff cite
- Auth session / dang-nhap next=
- Leave → SA/Design/Dev/QA per requirement §8–§10

## UNCLEAR
- GAP-PH-STORM-DOC-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-OFFICIAL · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-doc-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-doc/STATUS.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-storm-doc.md
