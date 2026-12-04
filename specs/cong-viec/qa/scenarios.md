# QA — Scenarios — cong-viec

> Status: **fail** · 2026-11-19T22:01:28.000Z · task `task_6fd3c195`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (CLI abort trước A11/A3 · adb empty) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `cong-viec` |
| Title | [Mobile] Danh sách công việc |
| Role | `qa` |
| Device AC | AC-CV-01..18 · GV-W · DES-MOB-CV-LIST · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | Not run — CLI abort `Không có emulator adb · GAP-QA-E2E-MOB-02` (sau A10-BFF) | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | Not run | **FAIL** |
| 3 | Home/Work → `/cong-viec` GV-W | LargeTitle · orgBand · search · cards · hub qlHat | Not run | **FAIL** |
| 4 | Android fold list | Title + cards · 1080×1920 | Not run (adb empty) | **FAIL** |
| 5 | Real BFF | GET work-orders · road-routes/search | A10-BFF :5202 listen **PASS** · UI not exercised | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-CV-LIST khớp prototype #GV-W | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · cases A11,A10,A9,A3,P6,P6-2
- A10-BFF **PASS** · error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy · iPhone 17 Pro Max Booted · Android emulator **not attached** (adb empty · Pixel_2 start died).
- OUT: invent api/v1/cong-viec · ERP.* · mfeStdUrl · export · typed CRUD · gộp siblings.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở cong-viec | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Not run · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn cong-viec iPhone | Title + list khớp DES-MOB-CV-LIST | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn cong-viec Android | Title + list khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).
