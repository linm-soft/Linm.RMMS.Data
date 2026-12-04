# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:18:35.000Z
taskId: task_6ef51e8b

## Decisions
- changeScope: new_page (native) · web NetDetailPage live RO
- formPattern: N/A (sheet detail · no submit on owner)
- mfe / be: web `/cuc/mang-luoi/:id` · BFF/BE `GET integration/road-routes/{id}` · cấm write · cấm ERP.*
- CTX: MISSING `docs/context/features/cuc-mang-luoi-detail.md` — PO tạo từ artifacts
- open questions: none (UI) · CTX file gap for PO

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code | Mã | Text (RO) | GET dto.code |
| name | Tên | Text (RO) | GET dto.name |
| routeKind | Loại tuyến | Text (RO) | GET |
| roadClass | Cấp đường | Text (RO) | optional |
| parent | Tuyến cha | Text (RO) | conditional parentCode/Name |
| notes | Ghi chú | Text (RO) | conditional |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | 404/null/error |

## Screens / zones (ids only)
- `#sc-cuc-mang-luoi-detail` · web `PH-10` · `data-testid=cuc-mang-luoi-detail`
- tabs: none
- entry: list `cuc-mang-luoi` row → `netDetail(id)`
- peerStdUrl: —
- toolbar/export: none (sheet)

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- BFF: `GET integration/road-routes/{id}` · RoadRoutesMobileController → RoadRoutesController
- real-data §A/B: PASS · §D map none · §E progress none
- sibling enqueue: none (no new CTA on detail)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md
