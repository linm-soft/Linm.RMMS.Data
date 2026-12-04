# Implement Android — bien-ban

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| platform | Android Compose |
| taskId | `task_9703644b` |
| changeScope | `new_page` · list BB-01 only |
| writtenAt | `2026-11-20T02:52:00.000Z` |
| contentHash | `sha256:bien-ban-and-impl-20261120a` |
| priorTlHash | `sha256:bien-ban-tl-task-20261120a` |
| priorSaHash | `sha256:bien-ban-sa-sol-20261120a` |

## Done

- `#sc-bien-ban` · DES-MOB-BB-LIST · TopBar + search debounce 350ms + CTA chips BB-07 + list cards
- GET `patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` via Mobile.Bff · live-only · **cấm** mock
- Bind: code / status badge / kind · route · kmText · content≤120 · empty/error/retry · guest→login
- CTA TD/TK + row → toast pending (siblings enqueue)
- PatrolHome quick `bien-ban` → FieldStack `navigate("bien-ban")` · back → Field
- Hilt: `BienBanRepositoryImpl` · `FetchBienBanListUseCase` · `ApiService.bienBanList` · `NetworkModule`

## Files

| Layer | Path |
|-------|------|
| UI | `presentation/feature/bienban/BienBanScreen.kt` · `BienBanViewModel.kt` · `BienBanUiState.kt` |
| Domain | `domain/model/BienBanModels.kt` · `repository/BienBanRepository.kt` · `usecase/BienBanUseCases.kt` |
| Data | `data/remote/BienBanDto.kt` · `mapper/BienBanDtoMapper.kt` · `repository/BienBanRepositoryImpl.kt` |
| Wire | `ApiService.kt` · `NetworkModule.kt` · `MainTabScreen.kt` · `PatrolHome*` · `LinmCopy.kt` |

## VERIFY

| Gate | Result |
|------|--------|
| `./gradlew assembleDebug` | **BUILD SUCCESSFUL** |
| BFF `dotnet build` | PASS (catch-all · no BFF code change) |
| Step 4b BE | SKIP (SA · petitions LIVE · BFF catch-all) |

## Debt / OUT

- Child sheets create/detail · filter chips · export · invent `api/v1/bien-ban` · ERP.* · mfeStdUrl · GPS list
