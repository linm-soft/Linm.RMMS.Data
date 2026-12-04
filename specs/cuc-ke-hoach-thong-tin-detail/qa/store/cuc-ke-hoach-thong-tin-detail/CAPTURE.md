# Capture — cuc-ke-hoach-thong-tin-detail

> task `task_74539383` · capturedAt `2026-11-18T20:45:20.399Z` · sheet RO detail · `ok:false`

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | — (debug only `_maestro_ios/.../step-004-assertCondition-sc-home.png` · login · **cấm** promote) |
| A9-LOGIN | A9 · P10 | **FAIL** | — |
| A3-CORE | A3 · A11 | **FAIL** | — |
| P6-CORE | P6 · P11 | **FAIL** | — (debug only `_maestro_android/.../step-004-assertCondition-sc-home.png`) |
| P6-CORE-2 | P6 | **FAIL** | — |

iOS device: iPhone 17 Pro Max
iPad device: DEFER Phase 1
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · `--skip-start` · `--skip-build` · `--bundle-id=com.drvn.rmms.store` · `--package-name=com.drvn.rmms.store`

Root: cold start store → **Đăng nhập** (không `#sc-home`) · Maestro assert `sc-home` FAIL · không harvest CORE PNG.

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML · **blocked** (no CORE).

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ) · **skip** capture this run.
