# QA — Scenarios — cong-viec-nhat-ky

> Status: **fail** · 2026-11-20T00:16:40.000Z · task `task_93baa4be`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (CLI abort sau A10 · GAP-QA-E2E-MOB-02) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `cong-viec-nhat-ky` |
| Title | [Mobile] Nhật ký công việc |
| Role | `qa` |
| Device AC | AC-CVNK · DES-MOB-CVNK · WORK-G · FormMode=view |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | Not run — CLI abort `Không có emulator adb · GAP-QA-E2E-MOB-02` (sau A10-BFF) | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ | Not run | **FAIL** |
| 3 | Entry act.log (done) → `/cong-viec/nhat-ky?id=` | `#sc-cv-nhat-ky` · WO header · timeline/empty · roHint | Not run | **FAIL** |
| 4 | Android fold nhat-ky | Title + timeline · 1080×1920 | Not run (adb empty) | **FAIL** |
| 5 | Real BFF | GET maintenance/work-orders/{id} | A10-BFF :5202 listen **PASS** · UI not exercised | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-CVNK khớp prototype `#sc-cv-nhat-ky` | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · flags: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · cases A11,A10,A9,A3,P6,P6-2
- A10-BFF **PASS** · error: `Không có emulator adb · GAP-QA-E2E-MOB-02`
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- BFF :5202 · API :5101 healthy · iPhone 17 Pro Max Booted · Android emulator **not attached** at CLI gate (adb empty · Pixel_2 prep dropped).
- OUT: invent `…/logs` · ERP.* · mfeStdUrl · export · typed CRUD · POST invent · comments (CMT sibling).

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở nhat-ky | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | Not run · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn nhat-ky iPhone | Title + WO + timeline khớp DES-MOB-CVNK | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn nhat-ky Android | Title + timeline khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
