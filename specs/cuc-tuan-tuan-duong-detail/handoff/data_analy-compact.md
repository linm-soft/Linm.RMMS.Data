# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T00:50:00.000Z
taskId: task_c1659201
contentHash: sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149

## Decisions
- changeScope: new_page (native) · web PatrolRoadDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet detail · no submit on owner · hide-null)
- mfe / be: web `/cuc/tuan/tuan-duong/:id` · BFF/BE `GET patrol/sessions/{id}` · cấm write/check-in · cấm ERP.*
- CTX: written `docs/context/features/cuc-tuan-tuan-duong-detail.md`
- twin: `hoat-dong-tuan-tuan-duong-detail` pending_confirm
- toolbar/export: none (sheet pack)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code | Mã | Text (RO) | GET dto.code · hide-null |
| patrolType | Loại tuần | Text (RO) | GET |
| route | Tuyến | Text (RO) | routeName/route derived |
| km | KM | Text (RO) | fromKm–toKm derived |
| status | Trạng thái | Text (RO) | GET raw |
| plannedDate | Ngày tuần | DateText (RO) | ICT |
| startedAt | Bắt đầu | DateText (RO) | ICT |
| user | Người tuần | Text (RO) | displayName/userName/assigneeCode |
| zone | Khu | Text (RO) | khuName/zoneOrgName/assigneeOrgName |
| checkInCount | Điểm tuần | Text (RO) | count only · no nested |
| coveragePercent | Phủ sóng | Text (RO) | `{n}%` · no PATCH |
| note | Ghi chú | Text (RO) | GET |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | 404/null/error |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-duong-detail` · web `PH-10` · `data-testid=cuc-tuan-tuan-duong-detail`
- tabs: none
- entry: list `cuc-tuan-tuan-duong` row → `patrolRoadDetailPath`
- peerStdUrl: —
- toolbar/export: none (sheet)

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- BFF: `GET patrol/sessions/{id}` · Mobile.Bff proxy → PatrolSessionsController
- real-data §A/B: PASS · §D map none · §E status/coverage/checkIns display-only
- sibling enqueue: `hoat-dong-tuan-tuan-duong-detail` pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan-tuan-duong-detail.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md
