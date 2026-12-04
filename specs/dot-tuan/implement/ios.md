# Dev — Implement — dot-tuan (iOS)

> Status: **done** · `2026-11-20T03:18:00.000Z` · task `task_1baf1df3`  
> Role: `dev` · `/agent-dev-ios`

| | |
|--|--|
| Feature | `dot-tuan` |
| Title | [Mobile] WaveDHubPage Kết ca `#sc-dot-tuan` |
| Route | `/dot-tuan` · Back → `tuan-duong` |
| changeScope | `new_page` hub · FormMode=none · **cấm** PUT/POST |

## Delivered

| Task | Result |
|------|--------|
| T-DT-IOS-01 | Shell `DotTuanView` · NavTitle «Kết ca» · `LinmTopBar` · `#sc-dot-tuan` · deep link `/dot-tuan` |
| T-DT-IOS-02 | GET `patrol/sessions` audience=self pageSize=50 patrolType=Tuần đường · first `isActive` → card RO (code/status/route/chainage) · empty/loading/error · `dt.toast.loadFail` |
| T-DT-IOS-03 | CTA: btnClose/btnPetitions → sibling toast · btnInspect → `fieldHub=.tuanKiem` · xcodegen + xcodebuild **PASS** |

## Files

- `Presentation/Features/DotTuan/DotTuan{View,ViewModel,UiState}.swift`
- `App/AppRouter.swift` · `App/FeatureDeepLink.swift` · `Presentation/Shared/LinmCopy.swift`
- `Domain/Entities/PatrolHomeModels.swift` · `Data/Dto/PatrolDto.swift` (chainage on session)

## API

- `GET mobile-bff/api/v1/patrol/sessions?audience=self&pageSize=50&patrolType=Tuần đường`
- Client filter `status==Đang tuần` via `isActive` · **không** invent DotTuanController · Step 4b N/A

## Build

```bash
cd Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
# → BUILD SUCCEEDED
```

## Debt

- Sibling screens `tuan-duong-ket-ca` / `kien-nghi` = pending_confirm (toast only)
- Entry CTA from PatrolHome quick-actions = optional (deep link `/dot-tuan` live)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-ios |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| analyHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| designHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
