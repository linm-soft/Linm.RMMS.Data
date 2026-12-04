# Dev — Implement — xac-nhan-tuyen (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_401adf38` · **T-IOS-XNT**

| Feature | `xac-nhan-tuyen` |
| Tree | `Presentation/Features/XacNhanTuyen` · shell overlay + sibling from `toi-ly-trinh` |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** |
| xcodegen | **PASS** (`LinmRmms.xcodeproj`) |
| Kit | `LinmTopBar` · `LinmToggle` · `LinmTextField` · `LinmPrimaryButton` · inline formError · **cấm** UIAlert |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `XacNhanTuyenView` · `XacNhanTuyenViewModel` · `XacNhanTuyenUiState` · `AppRouter` `showXacNhanTuyen` · hide tab · BY-URL `/xac-nhan-tuyen` |
| Domain | `RouteConfirmRow` · `ConfirmRouteBody` · `ConfirmRouteUseCase` · `SearchRoadRoutesLookupUseCase` · profile gate fields |
| Data | **API-01** GET `auth/profile` · **API-02** POST `integration/users/me/route-confirm` · **API-03** GET `integration/road-routes/search?search=` · Bearer · **cấm** ERP.* / invent |

## IA / zones

- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · `#rmms-route-confirm-page`
- e2e: `nav-back` · `lead` · `isManager` · `routeHint` · `routeRow-*` · `routeCode-*` · `kmFrom/To-*` · `locate-*` · `addRoute` · `removeRoute-*` · `formError` · `save` · `loading` · `loadError`
- Validate needOne / needRoute / kmOrder · manager empty OK · offline formError · locate soft
- Success !updating → `/trang-chu` · updating → `/toi/ly-trinh` · shell `needsRouteConfirm` gate

## VERIFY GATE

`xcodegen generate` + `xcodebuild -project LinmRmms.xcodeproj -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · ConfirmRoute + enrich + search live).

## Debt

- none blocking · DEP-XNT closes on this ship · kit Checkbox → `LinmToggle` (implement_kit)

## Notes

changeScope=`new_page` · packKind=`sheet` · formPattern multi-row RouteChainage · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
