# Dev — Implement iOS — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| platform | iOS |
| this role | `dev` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · BY-URL `/van-de/moi` · `#INC-N` / `DES-MOB-INC-FORM` |
| taskId | `T-IOS-VDM` · queue `task_1bb4b7ed` |
| updatedAt | `2026-11-20T15:00:00.000Z` |
| autoApprove | ON |
| peer | `incident-create` **keep** · `phan-anh` **keep** · PhotoRow → `anh-vi-tri` · **cấm** overwrite |

## Delta this turn

| Area | Note |
|------|------|
| BY-URL | `FeatureDeepLink.isVanDeMoi` · `/van-de/moi` → `AppRouter.openVanDeMoi()` |
| Sheet | New `VanDeMoiView` / VM / UiState · pick→form→Create · full screen · **cấm** bottom-sheet |
| Entry | van-de FAB → `#INC-N` · trang-chu quick → `openVanDeMoiFromHome()` |
| PhotoRow | → peer `PhotoGeoCapture` (`anh-vi-tri`) · MediaIds ≤10 |
| GPS | `GpsDenyModal` DES-MOB-GPS-DENY · Create blocked until GPS |
| Sessions | GET `patrol/sessions` live-only · empty/fail toast · **cấm** itemsOrDemo |
| Checklist | GET `incident/checklist?assetTypeCode=` · **cấm** invent CRUD |
| GIS | `gis/streets/search` + chainage stamp · fail→manual RouteChainage |
| Create | POST `incident/incidents` · offline queue via `CreateIncidentUseCase` |
| Tab | Shell tabs **giữ** · incident tab active · `tabs: none` |
| Step 4b | **N/A** |

## Build gate

| Check | Result |
|-------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` dest **iPhone 17 Pro** | **PASS** |
| Invent `van-de*` / ERP.* / mfeStdUrl | **none** |
| Step 4b / BFF write | **n/a** |

## Paths

- `Presentation/Features/VanDeMoi/*` · `Domain/Entities/VanDeMoiModels.swift`
- `App/FeatureDeepLink.swift` · `isVanDeMoi`
- `App/AppRouter.swift` · `showVanDeMoiFromList/Home` · `openVanDeMoi*`
- `Presentation/Features/TrangChu/TrangChuViewModel.swift` · quickIncident
- Copy: `vdm.pick.title` · `vdm.form.title` · `vdm.back` · `vdm.pick.back`

## UI review (frame)

- Must: `#INC-N` · `#sc-pick` · `#sc-form` · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- Debt: ResolvedOnSite append description (BE body reuse CreateIncidentRequest) · optional image-marks post-create not wired

## Covers

T-VDM-IOS-01…03 · T-IOS-VDM

---
<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 -->
