# Capture — van-de

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | — (simctl launch · app missing) |
| A9-LOGIN | A9 · P10 | **FAIL** | — (not reached) |
| A3-CORE | A3 · A11 | **FAIL** | — (not reached) |
| P6-CORE | P6 · P11 | **FAIL** | — (not reached) |
| P6-CORE-2 | P6 | **FAIL** | — (not reached) |

iOS device: iPhone 17 Pro Max (booted · `org.linmsoft.rmms` **not installed**)
Android device: Pixel_2 / emulator-5554 (booted · cases not reached)
iPad device: DEFER Phase 1
method: e2e runtime · yarn e2e-qa-mobile · **1 run** · Maestro not started
store_qa: **skip_capture** (CLI FAIL)

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML — **blocked** (no PNG).

error: `simctl launch FAIL` · FBSOpenApplicationServiceErrorDomain code=4 · open `org.linmsoft.rmms` failed.

Listing official → Pending capture when queue allows (**cấm** 2nd CLI in this task).
