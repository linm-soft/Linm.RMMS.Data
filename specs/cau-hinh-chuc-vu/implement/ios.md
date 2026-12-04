# Dev — Implement — cau-hinh-chuc-vu (iOS)

> Status: **done** · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review`  
> task `task_ccbc5da7` · **T-IOS-CV**

| Feature | `cau-hinh-chuc-vu` |
| Tree | `Presentation/Features/CauHinhChucVu` · Me `#meChucVu` · hide tab |
| dest | **iPhone 17 Pro** **BUILD SUCCEEDED** |
| xcodegen | **PASS** (`LinmRmms.xcodeproj`) |
| Kit | `LinmTopBar` · `LinmSearchField` · list row · Toggle/Radio · `LinmTextField` · `LinmPrimaryButton`/`LinmSecondaryButton` · inline formError · **cấm** UIAlert |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `CauHinhChucVuView` · `CauHinhChucVuViewModel` · `CauHinhChucVuUiState` · `AppRouter` `showCauHinhChucVuFromMe` · Me `#meChucVu` LinmSoft gate · tabBar hidden |
| Domain | `JobTitleItem` · `JobTitleFormState` · `LinmSoftSessionGate` · Fetch/Create/Update JobTitles use cases · normalizeView legacy→`quan-ly` |
| Data | **API-01** GET `integration/job-titles/init-data` · **API-02** GET `integration/job-titles?search=&page=1&pageSize=200` · **API-03** POST · **API-04** PUT `{id}` carry titleGroup+packageHint · Bearer · **cấm** ERP.* / invent |

## IA / zones

- DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane`
- e2e: `btnBack` · `search` · `btnAdd` · `row.*` · `enable.*` · `default.*` · `requireRouteConfirm` · `allowUserDataAccess` · `userDataAccess` · `isActive` · `code` · `name` · `save` · `cancel` · `formError` · `empty` · `badgeHidden`
- Validate needName/Code/Default/Access · offline formError · code create-only · deny→Me (role-gate)

## VERIFY GATE

`xcodegen generate` + `xcodebuild -project LinmRmms.xcodeproj -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP** (T-BE n/a · JobTitlesMobileController live).

## Debt

- none blocking · native mimic host flag chưa port (gate = platform admin id · align `AppFeedbackAdminGate`)

## Notes

changeScope=`new_page` · packKind=`sheet` · formPattern search list + in-page form · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
