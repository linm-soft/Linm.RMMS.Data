# Capture — tai-san-ai-hitl

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | — (simctl launch FAIL org.linmsoft.rmms code=4) |
| A9-LOGIN | A9 · P10 | **FAIL** | — (không chạy) |
| A3-CORE | A3 · A11 | **FAIL** | — (no PNG) |
| P6-CORE | P6 · P11 | **FAIL** | — (no PNG) |
| P6-CORE-2 | P6 | **FAIL** | — (no PNG) |

iOS device: (not launched)
iPad device: DEFER Phase 1
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · ×1
capturedAt: 2026-11-20T00:48:43.000Z
verdict: **FAIL**
store_capture: **skip**
GAP: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML · **SKIP** (no CORE).

Pending capture: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** CLI×2 trong task này.
