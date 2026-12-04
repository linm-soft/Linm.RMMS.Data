# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:22:30.000Z
taskId: task_36ad3fe8
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
autoApprove: ON
route_confirm: route_a

## Decisions
- changeScope: new_page (native) · formPattern: N/A (sheet RO · no submit)
- mfe / be: native · GET `maintenance/work-orders/{id}` · Mobile.Bff proxy live · **cấm** invent / mfeStdUrl / ERP.*
- T-BE-API / T-BE-MIG: **n/a** · T-BFF: **reuse** · Step 4b **N/A**
- route_a: list `#sc-cuc-ke-hoach-thong-tin` row → push detail + Id (thay toast detailPending) · Back → list
- kit_missing_confirm: N/A · **cấm** T-KIT-*
- twin pending_confirm: hoat-dong-ke-hoach-thong-tin-detail · **cấm** auto start
- progressPercent: display-only · **cấm** PATCH/POST progress trên slug
- next: /agent-dev-ios → /agent-dev-android · e2eQa queued `/agent-qa*` · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code/title/routeName/workType/status | Mã/Tiêu đề/Tuyến/Loại/Trạng thái | Text (RO) | GET · LOOKUP workType/status |
| dueAt/progress/team/assignee/note | Hạn/Tiến độ/Đơn vị/Người nhận/Ghi chú | DateText/Text (RO) | progress `{n}%` · note\|\|description |
| emptyMiss / btnRetry / toast / loading | miss / retry / err / load | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach-thong-tin-detail` · `DES-MOB-PLAN-INFO-DETAIL` · `PH-10` · data-testid=cuc-ke-hoach-thong-tin-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos/Android: dual proto (design-compact)
- peerStdUrl: — · formPattern: N/A · real_view_parity: v1

## API / tasks (ids only)
- FormMode↔API: View RO ↔ API-01 GET `maintenance/work-orders/{id}`
- T-IOS-PLAN-INFO-LIST-WIRE · T-IOS-PLAN-INFO-DETAIL · T-AND-PLAN-INFO-LIST-WIRE · T-AND-PLAN-INFO-DETAIL
- T-BE-API/MIG: n/a · T-BFF-01: reuse · T-QA-PLAN-INFO-DETAIL: queued
- Live: detail UI MISSING dual · fetchWorkOrder(id) LIVE (MntProgress) · list row = toast → wire push
- next=/agent-dev-ios · then=/agent-dev-android · **cấm** e2e ở TL

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/task/cuc-ke-hoach-thong-tin-detail.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
