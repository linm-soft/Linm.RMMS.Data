# Handoff compact — po

schemaVersion: 1
feature: cuc-tuan-tuan-duong-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T01:00:00.000Z
taskId: task_97ef67b4
priorContentHash: sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149

## Decisions
- changeScope: new_page (native) · web PatrolRoadDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet detail RO · hide-null · no submit)
- packKind: sheet confirmed · Grid/Report AC **N/A** · Leave **N/A**
- mfe / be: native dual · BFF `GET patrol/sessions/{id}` · Step 4b N/A · **cấm** ERP.* / mfeStdUrl / write/check-in
- CTX: reuse `docs/context/features/cuc-tuan-tuan-duong-detail.md`
- twin: `hoat-dong-tuan-tuan-duong-detail` pending_confirm · share · cấm auto-start
- peerStdUrl: — · peer visual web PatrolRoadDetailPage PH-10
- autoApprove ON · chain this turn: **no** (roleOnly=po)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title / navBack | Chi tiết tuần đường / back | Text / BackButton | LinmTopBar · pop list |
| code/patrolType/route/km/status | Mã/Loại/Tuyến/KM/TT | Text (RO) | hide-null · label 13 · value ≥16 |
| plannedDate/startedAt | Ngày tuần / Bắt đầu | DateText (RO) | ICT · hide-null |
| user/zone | Người tuần / Khu | Text (RO) | fallback derived |
| checkInCount/coveragePercent/note | Điểm / Phủ sóng / Ghi chú | Text (RO) | count · `{n}%` · hide-null · no nested |
| emptyMiss / btnRetry / toast | miss / Thử lại / err | EmptyChrome / Button / Toast | 404/null/catch |
| loading | Đang tải… | Progress | in-flight |

## Screens / zones (ids only)
- `#sc-cuc-tuan-tuan-duong-detail` · `PH-10` · Pattern=Sheet detail RO · formPattern=N/A
- tabs: none · entry: `cuc-tuan-tuan-duong` row → `patrolRoadDetailPath`
- Leave=N/A · Grid/Report=N/A · controlHint cite DA-01
- reviewUrl= (Design next · dual prototype)
- peerStdUrl= — (native · **cấm** mfeStdUrl)
- demo=N/A · DEM=web PatrolRoadDetailPage

## API / tasks (ids only)
- FormMode↔API: read-only GET by id
- GET `patrol/sessions/{id}` only · OUT write/list/export/check-in
- twin enqueue pending_confirm · T-*: (TL next)
- devSlash=/agent-dev-ios+/agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/po/requirement.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-tuan-tuan-duong-detail.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-tuan-tuan-duong-detail-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/STATUS.md
