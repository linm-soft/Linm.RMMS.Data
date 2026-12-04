# Capture — nhat-ky

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | simctl launch FAIL · bundleId `org.linmsoft.rmms` (installed `com.drvn.rmms.store`) |
| A9-LOGIN | A9 · P10 | **SKIP** | blocked |
| A3-CORE | A3 · A11 | **SKIP** | no PNG |
| P6-CORE | P6 · P11 | **SKIP** | no PNG |
| P6-CORE-2 | P6 | **SKIP** | no PNG |

iOS device: iPhone 17 Pro Max (booted)
Android device: Pixel_2 emulator-5554 (booted · cases not reached)
method: e2e runtime · yarn e2e-qa-mobile · **×1** · ok:false

CLI FAIL = stop. Visual = `/review-align-ux-ios-android` **BLOCKED** (no CORE PNG).

Error:
```
simctl launch FAIL: FBSOpenApplicationServiceErrorDomain, code=4
Simulator device failed to launch org.linmsoft.rmms
```

Listing official → Pending capture sau fix bundleId (cấm AI vẽ · cấm CLI lần 2 trong task này).
