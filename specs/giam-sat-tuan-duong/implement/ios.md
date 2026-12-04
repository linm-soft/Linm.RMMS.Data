# Dev — Implement iOS — giam-sat-tuan-duong

> Status: **done** · 2026-11-20 · task `task_ed15d029` · `/agent-dev-ios`

| | |
|--|--|
| Feature | `giam-sat-tuan-duong` |
| Screen | `#sc-giam-sat-tuan-duong` · `SuperviseRoadView` |
| BY-URL | `/giam-sat/tuan-duong` |
| API | `GET patrol/check-ins?patrolType=Tuần đường&…` |
| Build | xcodegen + xcodebuild iPhone 17 Pro OS=26.2 **PASS** |

## Decisions

- Reuse `SuperviseView` / `SuperviseViewModel` with `lockedPatrolType=Tuần đường` · separate VM instance.
- `SuperviseCheckinsQuery.patrolType` → repo query key (root `#sc-giam-sat` omits).
- Home tile `superviseRoad` → `openGiamSatTuanDuong` (không toast).
- Seg map → `#sc-giam-sat-ban-do` · card → SuperviseDetail · **cấm** invent API / POST / ERP.*.
- Step 4b **N/A** · BFF proxy reuse.

## Files

- `Presentation/Features/SuperviseRoad/SuperviseRoadView.swift`
- `Domain/Entities/SuperviseModels.swift` · `SuperviseRoadDefaults`
- `Data/Repositories/SuperviseRepositoryImpl.swift` · patrolType param
- `Presentation/Features/Supervise/SuperviseView(Model).swift` · lock + screenId/titleKey
- `App/FeatureDeepLink.swift` · `giamSatTuanDuong`
- `App/AppRouter.swift` · nav + deep link + home wire
- `Presentation/Features/TrangChu/TrangChuViewModel.swift`
- `Presentation/Shared/LinmCopy.swift` · `supervise.title.road`

## Tasks

| id | status |
|----|--------|
| T-GSTD-IOS-LIST | **done** |
| T-GSTD-FILTER | **done** |
| T-GSTD-NAV | **done** |

## Debt

- Thumb FileService hydrate (peer giam-sat) · kit promote RichCard/Summary
