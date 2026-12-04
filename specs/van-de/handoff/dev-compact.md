# Handoff compact — dev

schemaVersion: 1
feature: van-de
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:55:00.000Z
taskId: task_dad481ae
slash: /agent-dev-ios + /agent-dev-android
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e ở Dev)
contentHash: sha256:van-de-dev-20261120
contentHashPrior: sha256:van-de-tl-task-20261120

## Decisions
- changeScope: new_page DELTA · reuse IncidentList/* dual · **cấm** fork VanDe/
- formPattern: N/A (list + filter sheet/chips/orgBand)
- thisAction: List INC-L · GET incident/incidents + filter · write-nav peers · checklist toast P1
- mfeStdUrl: **cấm** · native only · route `/van-de` · `#sc-van-de`
- Step 4b: SKIP · BFF catch-all · **cấm** invent api/v1/van-de · ERP.*
- empty: live-only [] · **cấm** mock
- siblings: checklist toast P1 · create/detail/chat/vis = peer screens shipped
- open questions: none · GAP-F-VD-04 siblings pending_confirm

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý vấn đề | LargeTitle | INC-L |
| btnFilter | Lọc | Toolbar | filter.sheet |
| btnChecklist | Mẫu kiểm tra | Toolbar | toast P1 |
| segment | Danh sách / Bản đồ sự cố | Segment | map=peer ban-do |
| chips | status/severity | Chip | ''/open · high/medium |
| orgBand | summary | Band | totalCount + filter |
| banner.vis | Nhận diện | Banner | → VisCapture peer |
| card.* | title/type/place/… | Card | GET + HasGps |
| fabCreate | Tạo | FAB | → IncidentCreate peer |
| filter.sheet | search/route/kind/… | Bottom sheet | Apply → GET |

## Screens / zones (ids only)
- DES-MOB-VD-LIST · INC-L · #sc-van-de · filter.sheet · chips · orgBand · banner.vis · fabCreate · card.*
- filter=sheet+chips+orgBand · export=none · toolbar=filter(+checklist)
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L
- mfeStdUrl=cấm

## API / verify
- API-01 GET incident/incidents (+ filter query)
- API-02 GET integration/road-routes/search
- OUT: invent van-de · ERP.* · POST list · export · invent GeoJSON
- VERIFY: iOS xcodegen + iPhone 17 Pro + iPad Pro 13" M5 PASS · Android assembleDebug PASS · BFF dotnet build PASS
- full: implement/ios.md · implement/android.md

## UNCLEAR
- none

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md
- next: /agent-qa-mobile (e2eQa queued)
