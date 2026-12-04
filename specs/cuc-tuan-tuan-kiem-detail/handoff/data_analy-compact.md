# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tuan-tuan-kiem-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:41:47.000Z
taskId: task_654f9f30
contentHash: sha256:cttkd-detail-analy-20261119-024147

## Decisions
- changeScope: new_page (native) · web PatrolInspectDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet detail · no submit on owner · hide-null)
- mfe / be: web `/cuc/tuan/tuan-kiem/:id` · BFF/BE `GET patrol/findings/{id}` · cấm write/recheck · cấm ERP.*
- CTX: written `docs/context/features/cuc-tuan-tuan-kiem-detail.md`
- twin: `hoat-dong-tuan-tuan-kiem-detail` pending_confirm
- toolbar/export: none (sheet pack)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code | Mã | Text (RO) | GET dto.code · hide-null |
| findingKind | Loại | Text (RO) | GET |
| status | Trạng thái | Text (RO) | GET raw |
| hangMuc | Hạng mục | Text (RO) | GET |
| km | KM | Text (RO) | kmFrom–kmTo + sessionRoute derived |
| side | Phía | Text (RO) | GET |
| scope | Phạm vi | Text (RO) | GET |
| source | Nguồn | Text (RO) | GET |
| sessionRoute | Tuyến | Text (RO) | GET |
| dueAt | Hạn xử lý | DateText (RO) | ICT |
| description | Mô tả | Text (RO) | GET |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | 404/null/error |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-kiem-detail` · web `PH-10` · `data-testid=cuc-tuan-tuan-kiem-detail`
- tabs: none
- entry: list `cuc-tuan-tuan-kiem` row → `patrolInspectDetailPath`
- peerStdUrl: —
- toolbar/export: none (sheet)

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- BFF: `GET patrol/findings/{id}` · Mobile.Bff proxy → PatrolFindingsController
- real-data §A/B: PASS · §D map none · §E status/dueAt display-only
- sibling enqueue: `hoat-dong-tuan-tuan-kiem-detail` pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-kiem-detail-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan-tuan-kiem-detail.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/STATUS.md
