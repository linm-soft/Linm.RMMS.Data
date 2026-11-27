# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
writtenAt: 2026-11-14T09:20:00.000Z
taskId: task_7a05ac3d
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)

## Decisions
- DoD: 1 nút hub `/cuc/tuan` inspect · giữ patrolInspect/Sub · bỏ pending · → `/cuc/tuan/tuan-kiem`
- Twin `/hoat-dong/tuan` + list nếu hàng có · cấm nút anh em / bare old routes
- Live: picker sessions?patrolType=Tuần kiểm → sessionId required · GET findings?sessionId= · reviewed-journal-lines · detail RO · cấm write P1 · cấm invent PhPatrolInspect* · cấm ERP.* / Web BFF
- Auth next= · giữ `/cuc`+hotline · phone ≤430 · toast retry · cấm alert/mock
- filterBar Kind B: N/A · GPS/Map out · NOTE-SCOPE closed edit_page Mobile
- Grid AC: AC-G01..G14 · Leave §2 requirement

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | → product list |
| session.picker | Tuần kiểm | Select/List | sessions?patrolType=Tuần kiểm |
| list.sessionId | sessionId | Query | required for findings |
| list.row | kind/status/km/hangMuc | ListRow | RO findings |
| journal.lines | reviewed | ListRow RO | reviewed-journal-lines |
| detail | PatrolFindingDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect · product `/cuc/tuan/tuan-kiem`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần kiểm (picker)
- GET …/patrol/findings?sessionId=&page&pageSize
- GET …/patrol/findings/{id} RO
- GET …/patrol/sessions/{id}/reviewed-journal-lines
- Auth /dang-nhap?next=
- AC-G01..G14 · Leave peer road / write / invent / Kind B / without-session

## UNCLEAR
- GAP-PH-DOMAIN-MAP (SA) · GAP-PH-ROUTE-ALIAS (Design/Dev) · GAP-PH-SESSION-ID (Design/Dev)
- NOTE-PEER-ROAD · NOTE-OLD-ROUTE · NOTE-WRITE = Leave

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md
- prior compact: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
