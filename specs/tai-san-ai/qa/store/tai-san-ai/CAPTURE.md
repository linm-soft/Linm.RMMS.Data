# CAPTURE — tai-san-ai

| | |
|--|--|
| Feature | `tai-san-ai` |
| method | `e2e runtime · yarn e2e-qa-mobile` |
| verdict | **FAIL** |
| writtenAt | `2026-11-19T22:41:40.999Z` |
| taskId | `task_81fe2ee0` |
| bundle | `com.drvn.rmms.store` |
| package | `com.drvn.rmms.store` |

## Shots

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **PASS** | `qa/screens/A11-LAUNCH.png` · 1320×2868 |
| A9-LOGIN | A9 · P10 | **PASS** | `qa/screens/A9-LOGIN.png` · 1320×2868 |
| A3-CORE | A3 · A11 | **FAIL** | missing · GAP-QA-STORE-01 |
| P6-CORE | P6 · P11 | **FAIL** | missing · GAP-QA-STORE-03 |
| P6-CORE-2 | P6 | **FAIL** | missing · GAP-QA-STORE-03 |

| Slot | Device | px | file |
|------|--------|-----|------|
| A11 / A9 | iPhone 17 Pro Max 6.9" | 1320×2868 | A11-LAUNCH.png · A9-LOGIN.png |
| A3 | iPhone 17 Pro Max | — | **missing** |
| P6 | Pixel_2 / wm 1080×1920 | — | **missing** |
| A4 | iPad | — | **DEFER** Phase 1 |

iOS device: iPhone 17 Pro Max (518BFF77-…) booted · app `com.drvn.rmms.store`  
Android: Pixel_2 AVD (emulator-5554) booted · wm 1080×1920  
method: e2e runtime · yarn e2e-qa-mobile ×1 · Maestro ON · `--skip-start --skip-build` · **cấm** GenerateImage

CLI FAIL = capture incomplete. Visual = SKIP (no CORE). Worker **skip** capture → Pending capture.

Error: Maestro iOS/Android assert `id: sc-home` FAILED after login · auto-gen flow ≠ `#tile-ai`→`#sc-tai-san-ai` · gaps GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-FLOW-01.

Debug: `qa/screens/_maestro_ios/` · `qa/screens/_maestro_android/` · log `/tmp/e2e-qa-mobile-tai-san-ai.log`

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
