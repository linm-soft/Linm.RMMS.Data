# Implement — iOS · nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| platform | iOS · SwiftUI |
| taskId | `task_d5820532` |
| tasks | **T-NK-IOS-01..03** done |
| route | `/nhat-ky` → `#sc-nhat-ky` · DES-MOB-NK-HUB |
| changeScope | `new_page` · hub resolver · FormMode=none |
| Step 4b | **SKIP** (SA) |
| build | `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build` → **PASS** |
| updatedAt | `2026-11-20T08:45:00.000Z` |
| contentHash | `sha256:nhat-ky-control-hint-20261120` |

## What shipped

| Zone | Impl |
|------|------|
| Shell | `Presentation/Features/NhatKy/NhatKyView.swift` · `LinmTopBar` «Sổ nhật ký» · a11y `sc-nhat-ky` |
| Loading | `nk.loading` · tag `loading` |
| Empty | `EmptyChromeView` + `LinmPrimaryButton` «Về tuần đường» · tags `empty` / `btn-back-patrol` |
| Error | banner chrome + `LinmSecondaryButton` retry · tags `loadError` / `btn-retry` |
| Resolve | `NhatKyViewModel` · GET `patrol/sessions` via `FetchPatrolSessionsUseCase` (`audience=self` · `pageSize=50` · `patrolType=Tuần đường`) · pick first `isActive` road |
| Hit | toast `nk.toast.sessionPending` · dismiss hub (sibling `nhat-ky-session` pending_confirm · **cấm** gộp screen) |
| Miss CTA | dismiss → `fieldHub=.tuanDuong` · tab `.field` |
| Deep link | `FeatureDeepLink.isNhatKy` · `AppRouter.openNhatKy()` · field stack destination |

## OUT (locked)

- journal POST/PUT trên hub · invent NhatKyController · ERP.* · mfeStdUrl · FilterBar/export · fake session · cong-viec-nhat-ky

## Debt

- Sibling `nhat-ky-session` / `moi` / `line` → pending_confirm (toast stub on hit)
- CTA `tuan-duong` lands PatrolHome field hub (live)

## Gaps closed

GAP-MOB-NK-HUB-01..06 → Dev closed (shell · GET · hit/miss/error · dual kit · deep link · live-only)
