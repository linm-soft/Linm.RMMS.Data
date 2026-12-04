# QA — Scenarios — cham-cong

> Status: **fail** · 2026-11-19T17:18:39.000Z · task `task_e7eef4e3`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (simctl launch FAIL trước A11) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `cham-cong` |
| Title | [Mobile] Chấm công |
| Role | `qa` |
| Device AC | AC-ATT hub · GET+POST attendance-logs · GpsDeny · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | simctl launch `org.linmsoft.rmms` FAIL · FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store` | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ / Field | Not run (blocked by A11) | **FAIL** |
| 3 | Field → seg Chấm công → `#sc-attendance` | LargeTitle · Hero · CTA · 7-day | Not run | **FAIL** |
| 4 | Android fold ATT-01 | Hero + CTA · 1080×1920 | Not run (adb empty; blocked) | **FAIL** |
| 5 | Real BFF | GET/POST patrol/attendance-logs live | A10-BFF :5202 listen **PASS** · app launch FAIL | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-ATT khớp prototype | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · A10-BFF PASS · error: `simctl launch FAIL` Simulator failed to launch `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4). Sim has `com.drvn.rmms.store` installed.
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy · iPhone 17 Pro Max Booted · Android emulator **not attached** (adb empty).
- OUT: invent /attendance/report|zones · ERP.* · Excel · Face-NFC · mfeStdUrl.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở cham-cong | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn cham-cong iPhone | Title + hero khớp DES-MOB-ATT | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn cham-cong Android | Title + hero khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).
