# Implement — Android · nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| platform | Android · Compose |
| taskId | `task_d5820532` |
| tasks | **T-NK-AND-01..03** done |
| route | `/nhat-ky` → `#sc-nhat-ky` · DES-MOB-NK-HUB |
| changeScope | `new_page` · hub resolver · FormMode=none |
| Step 4b | **SKIP** (SA) |
| build | `./gradlew :app:assembleDebug` → **PASS** |
| updatedAt | `2026-11-20T08:45:00.000Z` |
| contentHash | `sha256:nhat-ky-control-hint-20261120` |

## What shipped

| Zone | Impl |
|------|------|
| Shell | `presentation/feature/nhatky/NhatKyScreen.kt` · `LinmTopBar` · `testTag("sc-nhat-ky")` |
| Loading / Empty / Error | dual parity · `EmptyChrome` + `LinmPrimaryButton` / `LinmSecondaryButton` |
| Resolve | `NhatKyViewModel` · `FetchPatrolSessionsUseCase` (`self` · 50 · `Tuần đường`) · first `isActive` |
| Hit | toast sessionPending · `popBackStack("nhat-ky", inclusive=true)` |
| Miss CTA | navigate `patrol-home` (tuan-duong) |
| Deep link | `AppDeepLinkTarget.NhatKy` · MainActivity → Field tab → FieldStack `composable("nhat-ky")` |

## OUT (locked)

- journal write trên hub · invent ctrl · ERP.* · mfeStdUrl · FilterBar · fake · ≠ cong-viec-nhat-ky

## Debt

- Sibling `nhat-ky-session` pending_confirm (toast stub)
- BFF reuse Live patrol/sessions — no Android BFF change

## Gaps closed

GAP-MOB-NK-HUB-01..06 → Dev closed dual
