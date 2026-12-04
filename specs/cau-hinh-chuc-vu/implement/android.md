# Dev — Implement — cau-hinh-chuc-vu (Android)

> Status: **done** · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review`  
> task `task_ccbc5da7` · **T-AND-CV**

| Feature | `cau-hinh-chuc-vu` |
| Tree | `presentation/feature/cau_hinh_chuc_vu` · Me `#meChucVu` · hide tab |
| assembleDebug | **BUILD SUCCESSFUL** |
| Kit | `LinmTopBar` · `LinmSearchField` · list row · Checkbox/Radio · `LinmTextField` · `LinmPrimaryButton`/`LinmSecondaryButton` · inline formError · **cấm** AlertDialog |
| mfeStdUrl | — (**cấm**) |

## Layers

| Presentation | `CauHinhChucVuScreen` · `CauHinhChucVuViewModel` · `CauHinhChucVuUiState` · MeNav `cau-hinh-chuc-vu` · opsHidesTab · Me `#meChucVu` |
| Domain | same dual models/use cases · `LinmSoftSessionGate` · normalizeView |
| Data | same BFF paths · `ApiService` job-titles · IntegrationRepository · **cấm** ERP.* / invent |

## IA / zones

Parity iOS · DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane` · same zone ids / validate / offline / carry PUT

## VERIFY GATE

`./gradlew assembleDebug` **PASS**.  
BFF `dotnet build` **PASS** · Step 4b **SKIP**.

## Debt

- none blocking · same LinmSoft gate note as iOS

## Notes

changeScope=`new_page` · packKind=`sheet` · dual kit · e2eQa queued `/agent-qa*` only · **cấm** e2e Dev.
