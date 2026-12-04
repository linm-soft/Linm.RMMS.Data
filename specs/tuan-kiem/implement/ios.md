# Implement — iOS · tuan-kiem

| Field | Value |
|-------|-------|
| feature | `tuan-kiem` |
| platform | iOS SwiftUI |
| tasks | T-TK-IOS-01..04 **done** |
| screen | `#sc-tuan-kiem` / DES-MOB-TK-HUB |
| peer | cite `PatrolHome` / `#sc-tuan-duong` · **không** overwrite |
| Step 4b | SKIP · reuse Live patrol APIs |
| build | xcodegen + xcodebuild dest **iPhone 17 Pro Max** **PASS** |
| updatedAt | `2026-11-20T06:12:00.000Z` |

## Files

| Path | Role |
|------|------|
| `Presentation/Features/TuanKiemHome/TuanKiemHomeView.swift` | Shell + zones |
| `Presentation/Features/TuanKiemHome/TuanKiemHomeViewModel.swift` | GET bind + gates |
| `Presentation/Features/TuanKiemHome/TuanKiemHomeUiState.swift` | UiState / Intent |
| `Domain/Entities/TuanKiemHomeModels.swift` | InspectSessionDefaults · work ×6 |
| `App/AppRouter.swift` | `fieldHub` branch · TrangChu tile |
| `App/FeatureDeepLink.swift` | `/tuan-kiem` · `/field/tuan-kiem` |
| `Domain/Repositories/PatrolRepository.swift` (+ Impl / UseCase) | optional `patrolType` |

## Zones

| a11y | Bind |
|------|------|
| `pageTitle` | LargeTitle Tuần kiểm |
| `inspect-hero` | active / idle `—` / multi · **ẩn** checkInCount |
| `btn-open-inspect` | Mở ca / Thêm ca → toast sibling mo-dot |
| `inspect-assigned-routes` | GET start-options · display / toast |
| `inspect-work` · `work-*` | ×6 · needSession / pickSession |
| `inspect-active` | active cards → detail stub toast |
| `inspect-ended` | ended day self\|staff + badge |

## APIs (App→Bff)

- GET `patrol/sessions` `patrolType=Tuần kiểm` audience=self (+ staff ended)
- GET `patrol/sessions/start-options` `patrolType=Tuần kiểm`
- **OUT** POST/PUT/findings trên hub

## Nav

- Deep link `/tuan-kiem` · alias `/field/tuan-kiem` → Field + `#sc-tuan-kiem`
- TrangChu tile Tuần kiểm → same
- ViewRole `.tuanKiem` onAppear Field → switch hub

## Debt

- Sibling mo-dot / detail / nhom / so / tan-suat / ket-ca = toast stub (pending_confirm)
- KPI check-in intentionally hidden (GAP-TK-CTX-05)
