# Dev — Implement — toi-ly-trinh (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_e2273830` · **T-AND-TLT**

| Feature | `toi-ly-trinh` |
| Tree | `presentation/feature/mechainage` · push từ `toi` `#meChainage` |
| dest | **assembleDebug** **PASS** |
| Kit | `LinmTopBar` · `LinmCard` · `LinmPrimaryButton` · toast fail · **cấm** raw AlertDialog |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeChainageScreen` · `MeChainageViewModel` · `MeChainageUiState` · route `me-chainage` · BY-URL `/toi/ly-trinh` → `MeDeepLinkTarget.Chainage` |
| Domain | `RouteSegment` · `RouteConfirmation` · `RouteChainageFormat` · reuse `AuthRepository.fetchProfile` |
| Data | **API-01** GET `auth/profile` enrich `segments` + `confirmations` · Bearer · **cấm** ERP.* / invent ly-trinh / POST route-confirm |

## IA / zones

- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · `#meChainage`
- e2e: `nav-back` · `current` · `currentEmpty` · `currentLines` · `line-{i}` · `history` · `historyEmpty` · `historyList` · `hist-when/meta-{i}` · `chainageUpdate` · `loading` · `error`
- CTA `updateChainage` → sibling toast `/xac-nhan-tuyen?cap-nhat=1` (DEP-XNT · **không** POST trên slug)

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · AuthProfileEnrichMiddleware live).

## Debt

- DEP-XNT: sibling `xac-nhan-tuyen` draft — CTA toast path only until sibling ships

## Notes

changeScope=`new_page` · packKind=`sheet` · formPattern N/A · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
