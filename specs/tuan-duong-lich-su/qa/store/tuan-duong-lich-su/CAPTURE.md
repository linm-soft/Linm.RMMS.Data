# Capture — tuan-duong-lich-su

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | docker API :5101 · BFF :5202 healthy |
| A11-LAUNCH | A11 | **FAIL** | — |
| A9-LOGIN | A9 · P10 | **FAIL** | — |
| A3-CORE | A3 · A11 | **FAIL** | — |
| P6-CORE | P6 · P11 | **FAIL** | — |
| P6-CORE-2 | P6 | **FAIL** | — |

iOS device: iPhone 17 Pro Max (Booted) · launch **FAIL**
iPad device: DEFER Phase 1
Android: no adb at CLI start · skipped after iOS launch FAIL
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro **not started**
error: `simctl launch` FBSOpenApplicationServiceErrorDomain code=4 · org.linmsoft.rmms
gap: GAP-QA-E2E-LAUNCH-01

CLI FAIL = no PNG · store_qa=**skip** · re-run từ Pending capture · **cấm** AI vẽ / GenerateImage.
Visual = BLOCKED until A3/P6 exist (`/review-align-ux-ios-android`).
