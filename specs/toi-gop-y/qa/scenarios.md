# QA — Scenarios — toi-gop-y

> Status: **fail** · 2026-11-19T08:37:12.000Z · task `task_6e01e822`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (GAP-QA-E2E-MOB-02 trước A11) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `toi-gop-y` |
| Title | [Mobile] Góp ý hệ thống |
| Role | `qa` |
| Device AC | AC-TGY-01..14 · GET integration/feedbacks · chips · CTA moi · dual |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | Emulator adb mất · GAP-QA-E2E-MOB-02 · A11 not run | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | Not run (blocked) | **FAIL** |
| 3 | Vào `/toi/gop-y` → Góp ý hệ thống | Title · chips · CTA · list | Not run | **FAIL** |
| 4 | Android fold FEEDBACK-LIST | Chips + rows · 1080×1920 | Not run | **FAIL** |
| 5 | Real BFF | GET integration/feedbacks live | A10-BFF :5202 listen **PASS** · capture blocked | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-FEEDBACK-LIST khớp prototype | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · A10-BFF PASS · error: `Không có emulator adb · GAP-QA-E2E-MOB-02`.
- Bundle/package: `com.drvn.rmms.store` · iPhone 17 Pro Max Booted lúc start · Pixel_2 boot trước CLI nhưng adb mất khi check emulator.
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy tại lúc chạy.
- OUT: search UI (GAP-F-TGY-02) · invent feedback/nhan-dan · ERP.* · DEP-MOI / DEP-DETAIL siblings.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở toi-gop-y | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Not run · GAP-QA-E2E-MOB-02 | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn toi-gop-y iPhone | Title + chips/list khớp prototype | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn toi-gop-y Android | Title + chips/list khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed · next: Pending capture / review code (worker skip capture).
