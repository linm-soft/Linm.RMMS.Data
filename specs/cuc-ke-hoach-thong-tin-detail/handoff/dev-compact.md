# Handoff compact — dev

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:33:21.000Z
taskId: task_def98f30
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A
route_confirm: route_a
mfeStdUrl: —

## Decisions
- Dual native sheet RO `#sc-cuc-ke-hoach-thong-tin-detail` · GET by id only · **cấm** write/PATCH/mfeStdUrl
- API-01 reuse live · Step 4b **N/A** · BFF **reuse** · **cấm ERP.***
- build: iOS xcodegen+iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF `dotnet build` **PASS**
- List wire: rowTap → push detail+Id (toast detailPending removed) · Back → list
- WorkOrderDetail widen: workType/teamName/assigneeName · note\|\|description
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết kế hoạch / Thông tin chung | LinmTopBar | iOS text · Android icon |
| code/title/route/workType/status | Mã/Tiêu đề/Tuyến/Loại/Trạng thái | DetailField RO 13/≥16 | empty→— · LOOKUP |
| dueAt/progress/team/assignee/note | Hạn/Tiến độ/Đơn vị/Người nhận/Ghi chú | DateText/Text RO | `{n}%` · note\|\|description |
| emptyMiss / btnRetry / toast / loading | miss / Thử lại / err / load | EmptyChrome / Secondary / Toast / Busy | 404/null/catch |

## Screens / zones (ids only)
- DES-MOB-PLAN-INFO-DETAIL · `#sc-cuc-ke-hoach-thong-tin-detail` · NAV·FIELDS·EMPTY·LOADING · tabs:none
- reviewUrlIos/Android: dual proto `#sc-cuc-ke-hoach-thong-tin-detail`
- peerStdUrl= — · mfeStdUrl= —

## API / tasks (ids only)
- FormMode↔API: View RO ↔ API-01 GET `maintenance/work-orders/{id}` · Retry=same
- T-IOS-PLAN-INFO-LIST-WIRE · **done** · T-IOS-PLAN-INFO-DETAIL · **done**
- T-AND-PLAN-INFO-LIST-WIRE · **done** · T-AND-PLAN-INFO-DETAIL · **done**
- T-BE-* n/a · T-BFF-01 reuse
- debt: deep-link `…/thong-tin/{id}` opens list only · kit LinmDetailField local

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md

## Next
| Role | Need |
|------|------|
| QA | `/agent-qa-mobile` · e2eQa ON · **cấm** start:std |
