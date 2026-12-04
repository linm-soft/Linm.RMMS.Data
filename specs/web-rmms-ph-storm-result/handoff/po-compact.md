# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-storm-result
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78
writtenAt: 2026-11-14T12:20:00.000Z
taskId: task_34a30f82
sourceFormReady: no
changeScope: edit_page

## Decisions
- changeScope: edit_page (packet new_page+Asset = sai)
- packKind: list **confirm** (CTX report = NOTE-PACKKIND · không đổi)
- DoD P1: hub 1 nút `result` · giữ stormResult+stormResultSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav / mount /ket-qua
- Twin hub `/hoat-dong/thien-tai` cùng rule nếu hàng có
- PH-LIST(+twin) deferred · Live bind none · cấm disasters-as-storm-result · cấm invent StormResult* · cấm POST/PUT/DELETE
- filterBar/DES-GRID/Kind B: N/A phone · labels LOOKUP web-rmms-activity
- Auth: /dang-nhap?next= · public giữ /cuc + /cuc/duong-day-nong
- mfe: Mobile · phone ≤430 · be: Linm.RMMS.WebService · cấm ERP.* / Web BFF client
- Leave: sibling doc/forecast/work · mock SSOT · GPS/map · legacy routes · analy rescan

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.result | stormResult/Sub | Placeholder | giữ placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.doc/forecast/work | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-result · product hub `/cuc/thien-tai`

## List AC (ids)
- LIST-AC-01..05 PASS required (labels/placeholder/no-Nav/no-disasters-bind/twin)
- LIST-AC-00 deferred GAP-API · LIST-AC-06 N/A filter · LIST-AC-07 write out · LIST-AC-08 optional feature= meta

## API / tasks (ids only)
- Live: none P1 · sourceFormReady=no
- Cite only: GET report/disasters · mobile-bff proxy · rpt-thien-tai
- SA: DOMAIN-MAP row khi có API đúng · cấm map disasters=storm-result

## UNCLEAR
- GAP-PH-STORM-RESULT-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-PACKKIND(confirmed list) · NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-result-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-result/STATUS.md
