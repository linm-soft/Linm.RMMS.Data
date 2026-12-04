# Implement iOS — bien-ban

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| platform | iOS SwiftUI |
| taskId | `task_9703644b` |
| changeScope | `new_page` · list BB-01 only |
| writtenAt | `2026-11-20T02:52:00.000Z` |
| contentHash | `sha256:bien-ban-ios-impl-20261120a` |
| priorTlHash | `sha256:bien-ban-tl-task-20261120a` |
| priorSaHash | `sha256:bien-ban-sa-sol-20261120a` |

## Done

- `#sc-bien-ban` · DES-MOB-BB-LIST · TopBar + search debounce 350ms + CTA chips BB-07 + list cards
- GET `patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` via Mobile.Bff · live-only · **cấm** mock
- Bind: code / status badge / kind · route · kmText · content≤120 · empty/error/retry · guest→login
- CTA TD/TK + row → toast pending (siblings `bien-ban-td-new` / `tk-new` / `detail` enqueue)
- PatrolHome quick `bien-ban` → Field push · back → Field
- DI: `BienBanRepositoryImpl` · `FetchBienBanListUseCase` · `AppContainer` · `AppRouter`

## Files

| Layer | Path |
|-------|------|
| UI | `Presentation/Features/BienBan/BienBanView.swift` · `BienBanViewModel.swift` |
| Domain | `Domain/Entities/BienBanModels.swift` · `Repositories/BienBanRepository.swift` · `UseCases/BienBanUseCases.swift` |
| Data | `Data/Dto/BienBanDto.swift` · `Repositories/BienBanRepositoryImpl.swift` |
| Wire | `App/AppContainer.swift` · `App/AppRouter.swift` · `PatrolHome*` · `LinmCopy.swift` |

## VERIFY

| Gate | Result |
|------|--------|
| xcodegen generate | PASS |
| xcodebuild · iPhone 17 Pro sim | **BUILD SUCCEEDED** |
| BFF `dotnet build` | PASS (catch-all · no BFF code change) |
| Step 4b BE | SKIP (SA · petitions LIVE · BFF catch-all) |

## Debt / OUT

- Child sheets create/detail · filter chips · export · invent `api/v1/bien-ban` · ERP.* · mfeStdUrl · GPS list
