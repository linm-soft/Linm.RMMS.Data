# Dev — Implement — van-de-checklist (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_47b49ec2` · **T-IOS-VDC**

| Feature | `van-de-checklist` |
| Tree | `Presentation/Features/VanDeChecklist` · entry van-de `btnChecklist` · BY-URL `/van-de/checklist` |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** |
| xcodegen | **PASS** (`LinmRmms.xcodeproj`) |
| Kit | `LinmTopBar` · `LinmSearchField` · ListRow pick · `LinmSegment` · EditRow (compose) · confirm · `LinmBanner` · **cấm** UIAlert / bottom-sheet |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `VanDeChecklistView` · `VanDeChecklistViewModel` · `VanDeChecklistUiState` · `AppRouter` `showVanDeChecklistFromList` · `IncidentListViewModel.setOnOpenChecklist` · deep-link `FeatureDeepLink.isVanDeChecklist` |
| Domain | `FetchChecklistCatalog` · Create/Patch/Delete Tab·Line UseCases · Admin `packageCode` ADMIN\|ADMIN-RMMS · offline soft |
| Data | GET `integration/asset-types` · GET `incident/checklist?assetTypeCode=` · POST/PATCH/DELETE `incident/checklist/tabs|lines` · `ApiClient.patch` · **cấm** invent `van-de*` / ERP.* |

## IA / zones

- DES-MOB-INC-CFG · INC-CFG · `#incCfgPage` · `#assetSearch` · `#assetPickList` · `#tabs` · `#checklist` · `#checklist-confirm` · `#errorBanner` · `#btnAddTab` · `#btnAddLine`
- Flow: pick→catalog→draft→confirm→reload · back→van-de · Segment when tabs>1 · Admin delete hide non-admin · DELETE 403 banner
- GAP closed: DEL/WIRE/NAV/PICK/CAT · toast stub replaced

## VERIFY GATE

`xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **N/A** (reuse IncidentChecklist + AssetTypes).

## Debt

- none blocking · platform-admin username allowlist not mirrored (packageCode gate matches SA/web primary)

## Notes

changeScope=`new_page` · packKind=`sheet` · peer van-de-moi GET ticks keep · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
