# Capture — cuc-tuan-tuan-duong-detail

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | BFF `:5202` healthy |
| A11-LAUNCH | A11 | **PASS** | `A11-LAUNCH.png` · login form readable |
| A9-LOGIN | A9 · P10 | **PASS** (PNG) / job **FAIL** | `A9-LOGIN.png` · password trống · không vào home |
| MAESTRO-IOS | A3 · A9 · A11 | **FAIL** | assert `sc-home` · GAP-QA-STORE-01 |
| MAESTRO-AND | P6 | **FAIL** | assert `sc-home` · GAP-QA-STORE-03 |
| A3-CORE | A3 · A11 | **FAIL** | no PNG · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 |
| P6-CORE | P6 · P11 | **FAIL** | no PNG · GAP-QA-STORE-03 |
| P6-CORE-2 | P6 | **FAIL** | no PNG |

iOS device: iPhone 17 Pro Max (Booted) · bundle `com.drvn.rmms.store`  
iPad device: DEFER Phase 1  
Android: Pixel_2 · `com.drvn.rmms.store` installed · Maestro ran rồi die adb sau CLI  
method: e2e runtime · yarn e2e-qa-mobile · Maestro ON · **1× HARD**  
taskId: `task_dcd94e88` · generatedAt: `2026-11-19T01:26:30.000Z`

CLI PASS = capture+px only. Visual = `/review-align-ux-ios-android` Read CORE vs demo HTML.  
Align: **blocked** (no CORE PNG) · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01.

Root: login không vào home — post-assert shot vẫn form Đăng nhập · password field empty sau Maestro input.

Capture **skipped** after CLI FAIL (1 lần HARD). Re-run chỉ Pending capture.

Listing official → `/store-image-capture` confirm file live (cấm AI vẽ).
