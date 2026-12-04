# QA — Scenarios — cham-cong-day

> Status: **fail** · 2026-11-20T02:22:18.000Z · task `task_a07d6afb`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (CLI abort sau A10 · simctl launch FAIL) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `cham-cong-day` |
| Title | [Mobile] Chi tiết ngày công |
| Role | `qa` |
| Device AC | AC-NAV/DATA/LOG/PACK · DES-MOB-ATT-DAY · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | Not run — `simctl launch FAIL` org.linmsoft.rmms (FBSOpenApplicationServiceErrorDomain code=4) | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | Not run | **FAIL** |
| 3 | Hub → day row → `#sc-attendance-day` | TopBar · dayHero · badge · rows · logs/empty | Not run | **FAIL** |
| 4 | Android fold day detail | Title + summary + logs · 1080×1920 | Not run | **FAIL** |
| 5 | Real BFF | GET patrol/attendance-logs + client dayKey | A10-BFF :5202 listen **PASS** · UI not exercised | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-ATT-DAY khớp prototype `#sc-attendance-day` | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · cases A11,A10,A9,A3,P6,P6-2 · cwd AI-AutoCode
- A10-BFF **PASS** (store A10/P11) · error: `simctl launch FAIL` · domain=FBSOpenApplicationServiceErrorDomain code=4 · bundle `org.linmsoft.rmms`
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy · iPhone 17 Pro Max Booted · emulator-5554 device · screensDir empty.
- OUT: invent path · ERP.* · mfeStdUrl · Excel · typed CRUD · gộp siblings cham-cong-log/report.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở day | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch FAIL · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào day detail iPhone | DES-MOB-ATT-DAY · `#sc-attendance-day` | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào day detail Android | Title + summary + logs | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).
