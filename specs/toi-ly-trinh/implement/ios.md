# Dev — Implement — toi-ly-trinh (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_e2273830` · **T-IOS-TLT**

| Feature | `toi-ly-trinh` |
| Tree | `Presentation/Features/MeChainage` · push từ `toi` `#meChainage` |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** |
| xcodegen | **PASS** (`LinmRmms.xcodeproj`) |
| Kit | `LinmTopBar` · `LinmCard` · `LinmPrimaryButton` · toast fail · **cấm** raw UIAlert |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `MeChainageView` · `MeChainageViewModel` · `MeChainageUiState` · `AppRouter` `showMeChainageFromMe` · BY-URL `/toi/ly-trinh` |
| Domain | `RouteSegment` · `RouteConfirmation` · `RouteChainageFormat` · reuse `AuthRepository.fetchProfile` |
| Data | **API-01** GET `auth/profile` enrich `segments` + `confirmations` · Bearer · **cấm** ERP.* / invent ly-trinh / POST route-confirm |

## IA / zones

- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · `#meChainage`
- e2e: `nav-back` · `current` · `currentEmpty` · `currentLines` · `line-{i}` · `history` · `historyEmpty` · `historyList` · `hist-when/meta-{i}` · `chainageUpdate` · `loading` · `error`
- CTA `updateChainage` → sibling toast `/xac-nhan-tuyen?cap-nhat=1` (DEP-XNT · **không** POST trên slug)

## VERIFY GATE

`xcodegen generate` + `xcodebuild -project LinmRmms.xcodeproj -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · AuthProfileEnrichMiddleware live).

## Debt

- DEP-XNT: sibling `xac-nhan-tuyen` draft — CTA toast path only until sibling ships

## Notes

changeScope=`new_page` · packKind=`sheet` · formPattern N/A · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
