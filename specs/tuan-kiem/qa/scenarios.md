# QA — Scenarios — tuan-kiem

> Status: **fail** · 2026-11-19T23:46:26.387Z · task `task_fc78677d`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (xcodebuild DB locked trước A11) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `tuan-kiem` |
| Title | [Mobile] Tuần kiểm |
| Role | `qa` |
| Device AC | AC hub `#sc-tuan-kiem` · GET sessions+start-options · dual · ẩn checkInCount |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Hub Khách · CTA Đăng nhập | xcodebuild FAIL · build.db locked (concurrent) · no launch | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ / Field | Not run (blocked by A11) | **FAIL** |
| 3 | Field → Tuần kiểm → `#sc-tuan-kiem` | LargeTitle · Hero · routes · work×6 · active · ended · **ẩn** checkIn | Not run | **FAIL** |
| 4 | Android fold hub | Hero + CTA · 1080×1920 | Not run (blocked after A10) | **FAIL** |
| 5 | Real BFF | GET sessions (active/ended) + start-options | A10-BFF :5202 listen **PASS** · app build FAIL | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-TK-HUB khớp prototype | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --skip-start`
- A10-BFF **PASS** · error: `xcodebuild FAIL: unable to attach DB … build.db: database is locked Possibly there are two concurrent builds`
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này.
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong.
- Runtime: API :5101 · BFF :5202 healthy · iPhone 17 Pro Max Booted · Pixel_2 emulator attached · app installed `com.drvn.rmms.store` (sim+emu).
- OUT: invent TuanKiemController · ERP.* · mfeStdUrl · POST/PUT trên hub · FilterBar · KPI check-in.

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở tuan-kiem | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | xcodebuild DB locked · no PNG | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào màn tuan-kiem iPhone | Title + hero khớp DES-MOB-TK-HUB · ẩn checkIn | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào màn tuan-kiem Android | Title + hero khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
