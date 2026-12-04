# Handoff compact — sa

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T03:20:00.000Z
taskId: task_f63670bf
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
solution_confirm: approve
autoApprove: ON

## Decisions
- changeScope: new_page (native) · formPattern: N/A (sheet RO · no submit)
- domain: Maintenance · WorkOrdersController · **cấm ERP.***
- mfe / be: native · Mobile.Bff proxy `mobile-bff/api/v1` · GET `maintenance/work-orders/{id}` · **cấm** invent / mfeStdUrl
- FormMode↔API: View RO → API-01 GET by id · Retry=same · OUT list/write/PATCH progress
- entity / migration / Step 4b: **none** / **N/A** (reuse live)
- TZ: get_only (`dueAt` ICT) · XCO: get_only · SHARE: tenant_keep
- Offline: error+empty+retry · GPS/Camera: n/a · Store: no new claim · **cấm** localhost
- progressPercent: display-only `{n}%` · **cấm** PATCH trên slug · **cấm** parent JSON
- twin pending_confirm: hoat-dong-ke-hoach-thong-tin-detail · **cấm** auto start
- next: /agent-tl-mobile · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code/title/routeName/workType/status | Mã/Tiêu đề/Tuyến/Loại/Trạng thái | Text (RO) | GET · LOOKUP workType/status |
| dueAt/progress/team/assignee/note | Hạn/Tiến độ/Đơn vị/Người nhận/Ghi chú | DateText/Text (RO) | progress display-only · note\|\|description |
| emptyMiss / btnRetry / toast / loading | miss / retry / err / load | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach-thong-tin-detail` · `DES-MOB-PLAN-INFO-DETAIL` · `PH-10` · data-testid=cuc-ke-hoach-thong-tin-detail
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos/Android: dual proto (paths in design-compact)
- peerStdUrl: — · formPattern: N/A · real_view_parity: v1

## API / tasks (ids only)
- FormMode↔API: View RO ↔ **API-01** GET `maintenance/work-orders/{id}`
- entity/migration: WorkOrder · **none**
- TZ/XCO/SHARE: get_only · get_only · tenant_keep
- T-*: (TL next) · T-BE n/a · next=/agent-tl-mobile · devSlash=/agent-dev-ios+/agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
