# Handoff compact — dev

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: dev
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T15:00:00.000Z
taskId: task_1bb4b7ed
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
contentHash: sha256:van-de-moi-dev-20261120
priorTlHash: sha256:van-de-moi-tl-sheet-20261120
analyHash: sha256:van-de-moi-control-hint-20261120

## Decisions
- changeScope: new_page · BY-URL `/van-de/moi` · `#INC-N`/`DES-MOB-INC-FORM` · **≠** overwrite incident-create / phan-anh
- formPattern: pick→form→INC-CAP→Create · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline queue
- mfeStdUrl: **cấm** · native_dual · App→Mobile.Bff only
- Step 4b / T-BE / T-BFF: **n/a** · reuse CreateIncidentRequest · **cấm** invent van-de* / ERP.*
- Entry: van-de FAB · trang-chu quick → `/van-de/moi` · back → van-de · shell tabs keep
- Verify: xcodegen + xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet build PASS
- debt: ResolvedOnSite→description · optional image-marks post-create
- next: `/agent-qa-mobile` · e2eQa queued · **cấm** e2e ở Dev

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
- #INC-N · DES-MOB-INC-FORM · #sc-pick · #sc-form · #INC-CAP · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- iOS: Presentation/Features/VanDeMoi · Android: presentation/feature/vandemoi
- peerStdUrl= — · mfeStdUrl=cấm · demo=N/A · route `/van-de/moi`

## API / tasks (ids only)
- GET integration/asset-types · incident/checklist · patrol/sessions · gis/streets/search
- POST incident/incidents · files/* via anh-vi-tri · optional image-marks
- OUT: invent van-de* · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl
- **T-IOS-VDM** done · **T-AND-VDM** done · T-BE/T-KIT/T-BFF n/a · **T-QA-VDM** pending

## real-data
- §A/B: yes · BFF live · Step 4b N/A · debt: ResolvedOnSite→description

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/STATUS.md
