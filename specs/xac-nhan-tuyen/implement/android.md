# Dev — Implement — xac-nhan-tuyen (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_401adf38` · **T-AND-XNT**

| Feature | `xac-nhan-tuyen` |
| Tree | `presentation/feature/xac_nhan_tuyen` · shell overlay + sibling from `me-chainage` |
| assembleDebug | **BUILD SUCCESSFUL** |
| Kit | `LinmTopBar` · Toggle/Checkbox row · `LinmTextField` · `LinmPrimaryButton` · inline formError · **cấm** AlertDialog |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `XacNhanTuyenScreen` · `XacNhanTuyenViewModel` · `XacNhanTuyenUiState` · `MainTabScreen`/`AppNavHost` overlay · hide tab · BY-URL `/xac-nhan-tuyen` |
| Domain | `RouteConfirmRow` · `ConfirmRouteBody` · `ConfirmRouteUseCase` · `SearchRoadRoutesLookupUseCase` · profile gate fields |
| Data | **API-01** GET `auth/profile` · **API-02** POST `integration/users/me/route-confirm` · **API-03** GET `integration/road-routes/search?search=` · Bearer · **cấm** ERP.* / invent |

## IA / zones

- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · `testTag=rmms-route-confirm-page`
- Parity zones: pageTitle · lead · isManager · routeHint · route.* · add/remove · save · formError
- Validate needOne / needRoute / kmOrder · manager empty OK · offline formError · locate soft
- Success !updating → trang-chu · updating → me-chainage · shell `needsRouteConfirm` gate

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a).

## Debt

- none blocking · DEP-XNT closes on this ship

## Notes

changeScope=`new_page` · packKind=`sheet` · dual parity iOS · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
