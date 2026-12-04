# CAPTURE — tai-san-thu-thap

| | |
|--|--|
| Feature | `tai-san-thu-thap` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| verdict | **FAIL** |
| writtenAt | `2026-11-19T20:26:38.000Z` |
| taskId | `task_6289a14e` |

## Shots

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | simctl launch `org.linmsoft.rmms` code=4 |
| A9-LOGIN | A9 · P10 | **FAIL** | not run |
| A3-CORE | A3 · A11 | **FAIL** | no PNG |
| P6-CORE | P6 · P11 | **FAIL** | no PNG |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

| Slot | Device | px | file |
|------|--------|-----|------|
| A3 / A11 | iPhone 17 Pro Max 6.9" | — | **missing** |
| P6 | Pixel 2 / wm 1080×1920 | — | **missing** |
| A4 | iPad | — | **DEFER** Phase 1 |

iOS device: iPhone 17 Pro Max (booted) · app installed as `com.drvn.rmms.store`  
Android: Pixel_2 AVD (emulator-5554) booted · not reached  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON · **cấm** GenerateImage

CLI FAIL = capture incomplete. Visual = SKIP (no CORE). Worker **skip** capture → Pending capture.

Error: `Simulator device failed to launch org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4). Installed CFBundleIdentifier=`com.drvn.rmms.store`.

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
