# Dev — Implement — dot-tuan (Android)

> Status: **done** · `2026-11-20T03:18:00.000Z` · task `task_1baf1df3`  
> Role: `dev` · `/agent-dev-android`

| | |
|--|--|
| Feature | `dot-tuan` |
| Title | [Mobile] WaveDHubPage Kết ca `#sc-dot-tuan` |
| Route | `/dot-tuan` · Back → patrol-home (`tuan-duong`) |
| changeScope | `new_page` hub · FormMode=none · **cấm** PUT/POST |

## Delivered

| Task | Result |
|------|--------|
| T-DT-AND-01 | Shell `DotTuanScreen` · dual kit · deep link `/dot-tuan` · Field stack |
| T-DT-AND-02 | Same GET + filter + card RO · UiState phases · toast.loadFail |
| T-DT-AND-03 | CTA parity · btnInspect → tuan-kiem-home · `assembleDebug` **PASS** |

## Files

- `presentation/feature/dottuan/DotTuan{Screen,ViewModel,UiState}.kt`
- `presentation/navigation/{FeatureDeepLink,MainTabScreen,AppNavHost}.kt` · `app/MainActivity.kt`
- `presentation/copy/LinmCopy.kt`
- `domain/model/PatrolHomeModels.kt` · `data/mapper/PatrolDtoMapper.kt` (chainage)

## API

- Same BFF proxy `GET patrol/sessions` · reuse `FetchPatrolSessionsUseCase` · **không** BFF/BE change

## Build

```bash
cd Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
# → BUILD SUCCESSFUL
```

## Debt

- Sibling `tuan-duong-ket-ca` / `kien-nghi` toast-only until sibling packs land
- BFF `dotnet build` PASS (no code change · proxy reuse)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-android |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| analyHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| designHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
