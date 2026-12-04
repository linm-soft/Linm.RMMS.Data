# Handoff compact — sa

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:25:00.000Z
taskId: task_5906bba9
slash: /agent-sa-mobile
mode: solution
changeScope: new_page
solution_confirm: approve
autoApprove: ON
e2eQa: ON
be_repo_confirm: rmms
contentHash: sha256:phan-anh-sa-sol-20261120
bffContentHash: sha256:phan-anh-bff-20261120
priorDesignHash: sha256:phan-anh-control-hint-20261120

## Decisions
- Sheet `DES-MOB-FIELD-REFLECT` `#FR-REFLECT`/`FR-00` BY-URL `/phan-anh` · pick→form→Create · **cấm** invent `api/v1/phan-anh*` / PhanAnhController / ERP.* / mfeStdUrl
- Domain reuse: Integration asset-types · Incident checklist+create+image-marks · Patrol sessions · Gis streets · File via peer anh-vi-tri
- **GAP-MOB-PA-SESS-01 CLOSED:** GET sessions live-only · empty/fail toast · **cấm** itemsOrDemo
- **GAP-MOB-PA-CHK-01 CLOSED:** GET checklist?assetTypeCode= only · **cấm** invent CRUD
- **GAP-MOB-PA-GIS-01 CLOSED:** GET gis/streets/search stamp · fail→manual RouteChainage
- **GAP-MOB-PA-MEDIA-01 CLOSED:** PhotoRow→anh-vi-tri · MediaIds≤10 · **cấm** invent upload slug
- Step 4b **N/A** · GPS deny DES-MOB-GPS-DENY · offline Create queue · Dual same contract · DUAL-01 Design closed
- peer field-reflect keep · **không** overwrite van-de-moi
- solution_confirm: **approve** · next: **team-lead** (`/agent-team-lead-mobile`) · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | DES-MOB-FIELD-REFLECT |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | → anh-vi-tri |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST · offline |

## Screens / zones (ids only)
- `#FR-REFLECT` · `FR-00` · `#sc-pick` · `#sc-form` · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/ui/prototype/android/index.html`
- peerStdUrl: N/A · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent phan-anh · ERP.* · checklist CRUD · mfeStdUrl · Step 4b
- T-PA-IOS-01..03 · T-PA-AND-01..03 · T-PA-QA-01 · T-BE n/a
- next: /agent-team-lead-mobile · Dev dual · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phan-anh-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/STATUS.md
