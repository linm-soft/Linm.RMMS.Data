# Handoff compact — po

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:15:00.000Z
taskId: task_3434c512
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034

## Decisions
- changeScope: new_page (native) · web PlanInfoDetailPage live
- formPattern: N/A (sheet RO · no submit)
- Pattern: Sheet RO · LinmDetailField · empty/retry · PH-10
- Grid Kind B / Report AC / FAB/export/edit: **N/A** · cấm invent
- mfe / be: cấm mfeStdUrl · GET `maintenance/work-orders/{id}` · Mobile.Bff · DOMAIN Maintenance · cấm ERP.*
- Leave dirty: N/A · Device AC: auth · offline error+retry · dual parity · typography 13/≥16 · progress display-only
- controlHint cite: specs/_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md
- open questions: none · autoApprove ON

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code | Mã | Text (RO) | GET dto.code |
| title | Tiêu đề | Text (RO) | GET dto.title |
| routeName | Tuyến | Text (RO) | GET |
| workType | Loại việc | Text (RO) | LOOKUP workType.* |
| status | Trạng thái | Text (RO) | LOOKUP status.* |
| dueAt | Hạn | DateText (RO) | ICT ymd |
| progressPercent | Tiến độ | Text (RO) | `{n}%` · no PATCH |
| teamName | Đơn vị | Text (RO) | GET |
| assigneeName | Người nhận | Text (RO) | GET |
| note | Ghi chú | Text (RO) | note \|\| description |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | 404/null/error |

## Screens / zones (ids only)
- `#sc-cuc-ke-hoach-thong-tin-detail` · PH-10 · data-testid=cuc-ke-hoach-thong-tin-detail
- tabs: none · entry list cuc-ke-hoach-thong-tin row
- twin: /hoat-dong/ke-hoach/thong-tin/:id (share · pending_confirm)
- grid_standard: N/A · reviewUrl: Design

## API / tasks (ids only)
- GET `maintenance/work-orders/{id}` · FormMode none
- write/progress: cấm trên owner
- enqueue pending_confirm: hoat-dong-ke-hoach-thong-tin-detail
- real-data §A/B: PASS · progress: display-only
- next: design · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
