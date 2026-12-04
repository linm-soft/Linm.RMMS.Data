# Dev — Implement — van-de-checklist (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_47b49ec2` · **T-AND-VDC**

| Feature | `van-de-checklist` |
| Tree | `presentation/feature/vandechecklist` · entry van-de `btnChecklist` · BY-URL `/van-de/checklist` |
| assembleDebug | **PASS** (`./gradlew :app:assembleDebug`) |
| Kit | `LinmTopBar` · `LinmSearchField` · ListRow pick · `LinmSegment` · EditRow (compose) · confirm · `LinmBanner` · **cấm** AlertDialog / bottom-sheet |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `VanDeChecklistScreen` · `VanDeChecklistViewModel` · `VanDeChecklistUiState` · `IncidentStack` route `van-de-checklist` · `IncidentListViewModel.setOnOpenChecklist` · `FeatureDeepLink.VanDeChecklist` |
| Domain | `FetchChecklistCatalog` · Create/Patch/Delete Tab·Line UseCases · Admin `packageCode` ADMIN\|ADMIN-RMMS · offline soft |
| Data | GET asset-types · GET/POST/PATCH/DELETE `incident/checklist` tabs·lines · Retrofit `@PATCH` · **cấm** invent `van-de*` / ERP.* |

## IA / zones

- DES-MOB-INC-CFG · INC-CFG · `#incCfgPage` · zones 1-1 iOS/proto (`GAP-MOB-VDC-DUAL-01` closed)
- Flow dual: pick→catalog→CRUD confirm→reload · Admin delete · offline soft · 403 banner

## VERIFY GATE

`./gradlew :app:assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **N/A**.

## Debt

- none blocking

## Notes

changeScope=`new_page` · packKind=`sheet` · peer van-de-moi keep · e2eQa queued QA only · **cấm** e2e Dev.
