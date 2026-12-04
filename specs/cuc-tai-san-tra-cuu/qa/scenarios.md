# QA — Scenarios — cuc-tai-san-tra-cuu

> Status: **FAIL** · e2e runtime `task_4840d292` · 2026-11-18T21:59:10.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone`  
> **Cấm** re-run CLI trong task (e2e-runtime-mobile.md · 1 lần HARD).

| | |
|--|--|
| Feature | `cuc-tai-san-tra-cuu` |
| Title | [Mobile] Tra cứu, thống kê tài sản — `/cuc/tai-san/tra-cuu` |
| Role | `qa` |
| packKind | `list` |
| demo account | Auth seed `linm-soft` / `Linm@2026` |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 emulator-5554 online |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở Tra cứu tài sản | Title + search + cards + pager `#sc-cuc-tai-san-tra-cuu` | Không tới màn (Maestro dừng trước) | **FAIL** |
| 2 | Search mã / loại / tuyến → page=1 | List GET `asset/road-assets` | Không capture CORE | **FAIL** |
| 3 | Pager Trang {page}/{total} pageSize=20 | PH-05 | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | DES-MOB-ASSET-SEARCH-LIST | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ (`/review-align-ux-ios-android`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Ảnh trùng → **GAP-MOB-E2E-DUP-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở feature | BFF `:5202` listen | Health · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app iPhone | Màn khách/login đọc được | PNG 1320×2868 RGB · store PASS | **PASS** | `qa/screens/A11-LAUNCH.png` |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | PNG form PASS · nhưng sau submit **không** thấy `sc-home` (Maestro assert FAIL) | **PASS*** | `qa/screens/A9-LOGIN.png` |
| A3-CORE | Cán bộ vào `#sc-cuc-tai-san-tra-cuu` iPhone | Title + search + cards khớp proto | Không PNG · **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào màn trên Android | Cùng việc trên Pixel 2 | Không PNG · launch assert `"Đăng nhập"` FAIL · **GAP-QA-STORE-03** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG · **GAP-QA-STORE-03** | **FAIL** | — |

\*CLI đánh dấu A9 PNG PASS (form trước submit); luồng Maestro-iOS vẫn **FAIL** tại assert `sc-home` → không harvest A3-CORE.

## Root cause

- **GAP-QA-STORE-01** — Maestro iOS: login flow hoàn tất input + tap Đăng nhập, nhưng `id: sc-home` không visible → dừng trước deep link `/cuc/tai-san/tra-cuu` · không A3-CORE.
- **GAP-QA-STORE-03** — Maestro Android: sau `launchApp clearState` không thấy text `"Đăng nhập"` · không P6-CORE / P6-CORE-2.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- API `:5101` + Mobile.Bff `:5202` healthy · bundleId đúng `com.drvn.rmms.store` · **không** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — kiểm tra post-login (password save / role gate / home testid) + Android cold-start login chrome; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu` · `ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu`.
- Zones: DES-MOB-ASSET-SEARCH-LIST · PH-01..05 · `data-testid=cuc-tai-san-tra-cuu`.
- Partial: A11/A9 login chrome only — **không** đủ Aligned feature.

## Notes

- List RO · GET `asset/road-assets` · form N/A · siblings pending_confirm không test body.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`**.
- Store capture: **skip** (default khi FAIL) · re-run capture từ Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone`.
