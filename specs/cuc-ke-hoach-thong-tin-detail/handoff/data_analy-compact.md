# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-ke-hoach-thong-tin-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T20:20:00.000Z
taskId: task_48c1ae69
contentHash: sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034

## Decisions
- changeScope: new_page (native) · web PlanInfoDetailPage live RO
- formPattern: N/A (sheet detail · no submit on owner)
- mfe / be: web `/cuc/ke-hoach/thong-tin/:id` · BFF/BE `GET maintenance/work-orders/{id}` · cấm write/progress · cấm ERP.*
- CTX: written `docs/context/features/cuc-ke-hoach-thong-tin-detail.md`
- twin: `hoat-dong-ke-hoach-thong-tin-detail` pending_confirm
- open questions: none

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
- `#sc-cuc-ke-hoach-thong-tin-detail` · web `PH-10` · `data-testid=cuc-ke-hoach-thong-tin-detail`
- tabs: none
- entry: list `cuc-ke-hoach-thong-tin` row → `planInfoDetailPath`
- peerStdUrl: —
- toolbar/export: none (sheet)

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- BFF: `GET maintenance/work-orders/{id}` · Mobile.Bff proxy → WorkOrdersController
- real-data §A/B: PASS · §D map none · §E progress display-only
- sibling enqueue: `hoat-dong-ke-hoach-thong-tin-detail` pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ke-hoach-thong-tin-detail-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/STATUS.md
