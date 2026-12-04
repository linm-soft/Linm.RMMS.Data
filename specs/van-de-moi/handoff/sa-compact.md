# Handoff compact — sa

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: sa
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:05:00.000Z
taskId: task_df33c368
slash: /agent-sa-mobile
mode: solution
changeScope: new_page
solution_confirm: approve
autoApprove: ON
e2eQa: ON
be_repo_confirm: rmms
contentHash: sha256:van-de-moi-sa-sol-20261120
bffContentHash: sha256:van-de-moi-bff-20261120
priorDesignHash: sha256:van-de-moi-control-hint-20261120

## Decisions
- Sheet `#INC-N`/`DES-MOB-INC-FORM` BY-URL `/van-de/moi` · pick→form→INC-CAP→Create · **cấm** invent `api/v1/van-de*` / VanDeMoiController / ERP.* / mfeStdUrl
- Domain reuse: Integration asset-types · Incident checklist+init-data+create+image-marks · Patrol sessions · Gis streets · File via peer anh-vi-tri
- **GAP-MOB-VDM-SESS-01 CLOSED:** GET sessions live-only · empty/fail toast · **cấm** itemsOrDemo
- **GAP-MOB-VDM-CHK-01 CLOSED:** GET checklist?assetTypeCode= only · **cấm** invent CRUD
- **GAP-MOB-VDM-GIS-01 CLOSED:** GET gis/streets/search stamp · fail→manual RouteChainage
- **GAP-MOB-VDM-CAP-01 CLOSED:** PhotoRow→anh-vi-tri · MediaIds≤10 · **cấm** invent upload slug
- **GAP-MOB-VDM-CREATE-01 CLOSED:** POST CreateIncidentRequest + offline queue · **cấm** invent body
- Step 4b **N/A** · GPS deny DES-MOB-GPS-DENY · Dual same contract · DUAL-01 Design closed
- peer incident-create / phan-anh keep · **không** overwrite
- solution_confirm: **approve** · next: **team-lead** (`/agent-team-lead-mobile`) · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pickTitle/formTitle | Chọn loại TS · Ghi sự cố | SheetTitle · LargeTitle | INC-N owns chrome |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/INC-CAP | Ảnh · Chụp+pin | PhotoRow · Sheet | → anh-vi-tri · max 10 |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY · medium |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST · offline |

## Screens / zones (ids only)
- `#INC-N` · `DES-MOB-INC-FORM` · `#sc-pick` · `#sc-form` · `#INC-CAP` · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html`
- peerStdUrl: N/A · demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · incident/incidents/init-data · patrol/sessions · gis/streets/search
- POST incident/incidents · incident/image-marks · files/* via anh-vi-tri
- OUT: invent van-de* · ERP.* · checklist CRUD · mfeStdUrl · Step 4b
- T-VDM-IOS-01..03 · T-VDM-AND-01..03 · T-VDM-QA-01 · T-BE n/a
- next: /agent-team-lead-mobile · Dev dual · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/van-de-moi-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/STATUS.md
