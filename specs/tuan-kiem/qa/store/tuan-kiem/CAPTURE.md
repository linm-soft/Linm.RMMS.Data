# CAPTURE — tuan-kiem

| | |
|--|--|
| Feature | `tuan-kiem` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| verdict | **FAIL** |
| writtenAt | `2026-11-19T23:46:26.387Z` |
| taskId | `task_fc78677d` |
| store_capture | **skip** |

## Shots

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | xcodebuild build.db locked |
| A9-LOGIN | A9 · P10 | **FAIL** | not run |
| A3-CORE | A3 · A11 | **FAIL** | no PNG |
| P6-CORE | P6 · P11 | **FAIL** | no PNG |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

| Slot | Device | px | file |
|------|--------|-----|------|
| A3 / A11 | iPhone 17 Pro Max 6.9" | — | **missing** |
| P6 | Pixel 2 / wm 1080×1920 | — | **missing** |
| A4 | iPad | — | **DEFER** Phase 1 |

iOS device: iPhone 17 Pro Max (booted) · app installed `com.drvn.rmms.store`  
Android: Pixel_2 AVD attached · app installed `com.drvn.rmms.store` · not reached (early-stop)  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON · **cấm** GenerateImage · **cấm** re-run

CLI FAIL = capture incomplete. Visual = SKIP (no CORE). Worker **skip** capture → Pending capture.

Error: `xcodebuild FAIL: unable to attach DB …/build/e2e-dd/…/build.db: database is locked Possibly there are two concurrent builds running in the same filesystem location.`

Bundle flags used: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (GAP-QA-E2E-MOB-02 mitigation).

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
