# Dev — Implement iOS — phan-anh

> Status: **done** · task `task_5fc2f885` · T-IOS-PA  
> skillVersion: 2026.11.18.1 · writtenAt: 2026-11-20T14:00:00.000Z

| | |
|--|--|
| Feature | `phan-anh` |
| Title | [Mobile] Phản ánh hiện trường |
| Role | `dev` · `/agent-dev-ios` |
| Route | BY-URL `/phan-anh` · `#FR-REFLECT` / `#sc-pick` / `#sc-form` |
| Peer | `field-reflect` **keep** · PhotoRow → `anh-vi-tri` (PhotoGeoCapture) |

## Ship

- Feature pack: `Presentation/Features/PhanAnh/` (`PhanAnhView` · `PhanAnhViewModel` · `PhanAnhUiState`)
- Domain: `PhanAnhModels` · `FetchIncidentChecklistUseCase` · `SearchGisStreetsUseCase`
- Data: `incident/checklist` · `gis/streets/search` on existing repos
- Entry: Field hub quick action `phan-anh` · `AppRouter` navigationDestination
- Zones: identifyKnown/Unknown · assetSearch/Grid · kindPills · checklist · photos/addPhoto · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- APIs: GET asset-types · checklist · sessions (live-only) · streets/search · POST incidents (+ MediaIds ≤10) · offline queue via CreateIncidentUseCase
- Device: GPS deny DES-MOB-GPS-DENY · camera peer · **cấm** invent `phan-anh*` / ERP.* / mfeStdUrl

## Verify

- `xcodegen generate` PASS
- `xcodebuild` dest **iPhone 17 Pro** — see STATUS / build log

## Out / debt

- CreateIncidentRequest live **không** có ResolvedOnSite field → bind UI + append mô tả «Xử lý tại chỗ»
- Checklist empty/fail → soft fallback local KCHT catalog (không invent CRUD)
- Step 4b / T-BE / T-BFF **n/a**
