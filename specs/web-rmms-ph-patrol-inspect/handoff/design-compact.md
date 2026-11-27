# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
writtenAt: 2026-11-14T09:35:00.000Z
taskId: task_0337c11c
autoApprove: true
e2eQa: queued
design_confirm: approve
sourceFormReady: yes
real_view_parity: v1

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- 1 nút: hub `/cuc/tuan` (+ twin) LOOKUP `patrolInspect`+`patrolInspectSub` · **bỏ** placeholder · **giữ** Sub · Nav → `/cuc/tuan/tuan-kiem`
- product list `/cuc/tuan/tuan-kiem` · detail `/:id` · alias `/web-rmms-ph-patrol-inspect` → product (GAP-PH-ROUTE-ALIAS RESOLVED)
- SESSION-ID RESOLVED: picker `GET sessions?patrolType=Tuần kiểm` trước · **cấm** findings-without-session
- Live: GET findings?sessionId= · reviewed-journal-lines · detail RO · cấm invent PhPatrolInspect* · write Out
- Labels: useFormOptions web-rmms-activity / LOOKUP patrolInspect+Sub · cấm hardcode VN
- DES-GRID / LinErpListFilterBar / filter-bar / DES-RPT: N/A
- Leave: N/A dirty · cấm alert · GPS/map Out · peer road Out · bare old routes Out
- open→SA: GAP-PH-DOMAIN-MAP

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | drop placeholder · → /cuc/tuan/tuan-kiem |
| hub.twin | same | Button/Nav | twin list nếu hàng có |
| session.picker | Tuần kiểm | Select/List | sessions?patrolType=Tuần kiểm → sessionId |
| list.sessionId | sessionId | Query | required for findings |
| list.search | search | Text/Search | optional · giữ sessionId |
| list.row | code/kind/status/km/hangMuc/dueAt | ListRow | RO + pager |
| journal.lines | reviewed | ListRow RO | reviewed-journal-lines |
| detail | PatrolFindingDto | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/tuan/tuan-kiem |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect
- product: /cuc/tuan/tuan-kiem · /:id

## API / tasks (ids only)
- GET …/patrol/sessions?patrolType=Tuần kiểm (picker)
- GET …/patrol/findings?sessionId=&page&pageSize
- GET …/patrol/sessions/{id}/reviewed-journal-lines
- GET …/patrol/findings/{id} RO
- Auth dang-nhap next= · public /cuc+hotline keep
- design_confirm approve · Grid Kind B N/A · DES A–D PASS · AC-G01..G14

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA (Patrol findings+journal · cấm invent)
- GAP-PH-ROUTE-ALIAS → RESOLVED (alias → product)
- GAP-PH-SESSION-ID → RESOLVED (picker trước)

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
