# QA — Scenarios — phat-hien

> Status: **fail** · 2026-11-20T01:57:45.000Z · task `task_6d5ebbf1`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (CLI abort sau A10 · adb empty) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `phat-hien` |
| Title | [Mobile] Phiếu phát hiện (hub) |
| Role | `qa` |
| Device AC | AC hub `#sc-phat-hien` · GET sessions resolve · dual · TK-02 |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | Not run — CLI abort `Không có emulator adb · GAP-QA-E2E-MOB-02` (sau A10-BFF) | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ / Field | Not run | **FAIL** |
| 3 | Field → `/phat-hien` → `#sc-phat-hien` | Loading/empty/error/guest/resolve · LargeTitle Phiếu phát hiện | Not run | **FAIL** |
| 4 | Android fold hub | Empty/resolve khớp prototype · 1080×1920 | Not run (adb empty) | **FAIL** |
| 5 | Real BFF | GET patrol/sessions · audience=self · patrolType=Tuần kiểm | A10-BFF :5202 listen **PASS** · UI not exercised | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-PH-HUB khớp `#sc-phat-hien` | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --skip-start` · cases A11,A10,A9,A3,P6,P6-2
- A10-BFF **PASS** · error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- Runtime: API :5101 · BFF :5202 healthy · iPhone 17 Pro Max Booted · Android adb **empty** at CLI gate (Pixel_2 died / detach).
- OUT: invent PhatHienController · ERP.* · mfeStdUrl · findings CRUD · hardcode sessionId · Step 4b.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở phat-hien | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Not run · adb gate | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn phat-hien iPhone | Title + hub khớp DES-MOB-PH-HUB | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn phat-hien Android | Title + hub khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
