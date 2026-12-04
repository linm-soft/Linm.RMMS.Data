# QA — Scenarios — thong-bao

> Status: **FAIL** · e2e runtime `task_9ff85d5c` · 2026-11-19T10:34:42.437Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `thong-bao` |
| Title | [Mobile] Thông báo — `/thong-bao` |
| Role | `qa` |
| packKind | `list` |
| demo account | `linm-soft` / seed (A9 form filled · post-login stuck) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 · emulator-5554 · boot_completed=1 |
| bundleId / package | `com.drvn.rmms.store` |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở inbox Thông báo | Title + list/empty/guest khớp OP-02 | Không tới `#sc-thong-bao` (login stuck) | **FAIL** |
| 2 | Tap Làm mới | GET inbox refetch | Không capture | **FAIL** |
| 3 | Tap unread → mark-read | POST · badge clear · toast | Không capture | **FAIL** |
| 4 | Dual iOS/Android parity | DES-MOB-INBOX LAY-PAT | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở inbox | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | Login cold · PNG 1320×2868 | **PASS** | `screens/A11-LAUNCH.png` |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | PNG form filled user · **không** vào `sc-home` sau tap Đăng nhập | **PASS*** | `screens/A9-LOGIN.png` (*px only) |
| A3-CORE | Cán bộ vào `#sc-thong-bao` iPhone | Inbox khớp prototype | Maestro assert `sc-home` FAIL · **GAP-QA-STORE-01** · no CORE | **FAIL** | — |
| P6-CORE | Cán bộ vào inbox Android | Cùng việc trên Pixel 2 | ANR “System UI isn't responding” · **GAP-QA-STORE-03** | **FAIL** | `_maestro_android/.../step-004-…png` |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Blocked by P6 | **FAIL** | — |

\*A9 CLI marks PNG harvest PASS; end-user job (home/inbox) **FAIL** — password field empty @ assert · keyboard open · vẫn login screen.

## Root cause

- **GAP-QA-STORE-01** — Maestro iOS: sau tap Đăng nhập, assert `id: sc-home` FAIL; hierarchy vẫn login (`Đăng nhập` · `Hiện mật khẩu` · keyboard) · password chưa commit → không vào shell/home → **không** navigate `/thong-bao`.
- **GAP-QA-STORE-03** — Maestro Android: launch → ANR System UI dialog · assert `"Đăng nhập"` FAIL · không harvest CORE.
- **GAP-MOB-E2E-VIS-01** — thiếu `A3-CORE.png` / `P6-CORE.png` → **cấm** PASS visual align vs prototype.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · bundle `com.drvn.rmms.store` · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — fix login→home (iOS password/submit) + Android ANR/stability rồi re-QA; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu CORE PNG → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- A11/A9 Read: login DES-MOB-LOGIN visible (brand RMMS · form VN) — **không** thay CORE inbox.
- Prototype: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zones DES-MOB-INBOX · OP-02/03/04/06 · `#sc-thong-bao`.

## Notes

- List · GET `notification/inbox` · POST mark-read · Step 4b SKIP · peer `ops` no-overwrite · **cấm** mfeStdUrl / start:std / ERP.* / filter / mark-all.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`.
