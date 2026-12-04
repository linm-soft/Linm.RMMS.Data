# Capture — ban-do-tuan

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | simctl launch `org.linmsoft.rmms` on iOS |
| A9-LOGIN | A9 · P10 | **SKIP** | — |
| A3-CORE | A3 · A11 | **SKIP** | no PNG |
| P6-CORE | P6 · P11 | **SKIP** | no PNG |
| P6-CORE-2 | P6 | **SKIP** | no PNG |

iOS device: iPhone 17 Pro Max (launch abort)  
Android device: not reached  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON  
bundleId expected: `com.drvn.rmms` · package: `org.linmsoft.rmms`  
capturedAt: `2026-11-18T20:06:51.000Z`  
ok: **false**

CLI FAIL = no store-px CORE. Visual blocked. **cấm** CLI/Maestro/xcodebuild/assemble lần 2.
Re-run chỉ Pending capture sau fix bundleId.
