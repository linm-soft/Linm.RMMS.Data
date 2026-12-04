# QA — Scenarios — giam-sat-tk-gs-td

> Status: **fail** · 2026-11-20T09:13:08.000Z · task `task_cf763cbc`  
> method: `e2e runtime · yarn e2e-qa-mobile` ×1 · phase1_iphone · Maestro ON  
> visual: **SKIP** — no CORE PNG (CLI abort sau A10 · simctl launch) · `/review-align-ux-ios-android` N/A  
> CLI: `ok=false` · **cấm** re-run Maestro/xcodebuild/assemble (GAP-QA-E2E ×1)

| | |
|--|--|
| Feature | `giam-sat-tk-gs-td` |
| Title | [Mobile] Giám sát tuần đường (journal) |
| Role | `qa` |
| Device AC | AC journal `#sc-giam-sat-tk-gs-td` · GET patrol/check-ins?patrolType=Tuần đường&pageSize=500 · dual · SUP-JRN-01 |
| Store | A11 · A10 · A9 · A3 · P6 · P6-2 |

## Device AC — Scenario / Expect / Actual

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở app (guest) | Màn khách / home · CTA Đăng nhập | Not run — CLI abort `simctl launch FAIL org.linmsoft.rmms` (sau A10-BFF) · GAP-QA-E2E-MOB-01 | **FAIL** |
| 2 | Đăng nhập demo | Form VN · vào Trang chủ / Field | Not run | **FAIL** |
| 3 | Field → `/giam-sat/tk-gs-td` → `#sc-giam-sat-tk-gs-td` | Loading/empty/error · LargeTitle · chat/card · group · summary · sign · pageSize 500 | Not run | **FAIL** |
| 4 | Android fold journal | Chat/card/filter/sign khớp prototype · 1080×1920 | Not run (blocked by A11) | **FAIL** |
| 5 | Real BFF | GET check-ins · type road · from/to/group · receiver-sign | A10-BFF :5202 listen **PASS** · UI not exercised | **PARTIAL** |
| 6 | Align live vs demo | DES-MOB-JRN khớp `#sc-giam-sat-tk-gs-td` | No PNG · visual SKIP | **FAIL** |

## Notes

- yarn e2e-qa-mobile **×1** · cases A11,A10,A9,A3,P6,P6-2 · packet flags (không `--bundle-id`)
- A10-BFF **PASS** · error: `simctl launch FAIL: … open "org.linmsoft.rmms" failed` · installed store id `com.drvn.rmms.store` (GAP-QA-E2E-MOB-01 / GAP-QA-STORE-01)
- Pixel_2 + iPhone 17 Pro Max Booted trước CLI · adb attached lúc start
- **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task này
- Worker: skip capture (default) · enqueue review code · re-run capture ở Pending capture khi queue xong
- Runtime: API :5101 · BFF :5202 healthy · sim Booted
- OUT: invent · ERP.* · mfeStdUrl · start:std · omit patrolType · pageSize 20 · map

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. Visual = Read CORE vs prototype.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở giam-sat-tk-gs-td | BFF listen; dữ liệu thật | :5202 listen · store A10/P11 | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | simctl launch `org.linmsoft.rmms` FAIL | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | Not run | **FAIL** | — |
| A3-CORE | Cán bộ vào journal iPhone | Title + chat/card khớp DES-MOB-JRN | Not run · visual N/A | **FAIL** | — |
| P6-CORE | Cán bộ vào journal Android | Title + list khớp prototype | Not run | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | Not run | **FAIL** | — |

## Verdict

**FAIL** · e2eQa ×1 · capture incomplete · DoR QA **không PASS** · **không** mark queue completed → queue `failed` · next: Pending capture / review code (worker skip capture).

---
<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
