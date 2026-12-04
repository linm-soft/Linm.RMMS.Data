# Handoff compact — dev

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T14:05:00.000Z
taskId: task_5fc2f885
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
contentHash: sha256:phan-anh-dev-20261120
priorTlHash: sha256:phan-anh-tl-sheet-20261120
analyHash: sha256:phan-anh-control-hint-20261120

## Decisions
- changeScope: new_page · BY-URL `/phan-anh` · `#FR-REFLECT` · **≠** overwrite field-reflect / van-de-moi
- formPattern: pick→form→Create · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline queue
- mfeStdUrl: **cấm** · native_dual · App→Mobile.Bff only
- Step 4b / T-BE / T-BFF: **n/a** · reuse CreateIncidentRequest · **cấm** invent phan-anh* / ERP.*
- ResolvedOnSite: UI + append description (BE request thiếu field) · debt note
- Checklist GET live · empty/fail soft fallback local KCHT · **cấm** invent CRUD
- GIS streets/search stamp · fail→manual RouteChainage
- Verify: xcodegen + xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet build PASS
- next: `/agent-qa-mobile` · e2eQa queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle | FR-REFLECT |
| identify/assetGrid | Đã/Chưa · pick | Radio · AssetTypeGrid | GET asset-types |
| kindPills | Loại ghi nhận | PillSelect | DES-MOB-INC-KIND |
| checklist | Hạng mục | TunnelCheck | GET checklist |
| photos/addPhoto | Ảnh hiện trường | PhotoRow · Camera | anh-vi-tri ≤10 |
| chainage/session/assignee | Tuyến·Km · Ca · NV | RouteChainage · ListRow RO | live sessions |
| gpsLock/severity/description | Định vị · Mức · Mô tả | GpsBar · Select · Textarea | GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo vấn đề | Checkbox · Primary | POST · offline |

## Screens / zones (ids only)
- #FR-REFLECT · FR-00 · #sc-pick · #sc-form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- iOS: Presentation/Features/PhanAnh · Android: presentation/feature/phananh
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/phan-anh`

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search
- POST incident/incidents · files/* via anh-vi-tri · optional image-marks
- OUT: invent phan-anh · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl
- **T-IOS-PA** done · **T-AND-PA** done · T-BE/T-KIT/T-BFF n/a · **T-QA-PA** pending

## real-data
- §A/B: yes · BFF live · Step 4b N/A · debt: ResolvedOnSite→description

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/STATUS.md
