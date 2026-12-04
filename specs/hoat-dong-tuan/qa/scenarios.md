# QA — Scenarios — hoat-dong-tuan

> Status: **FAIL** · e2e runtime `task_5bb7e025` · 2026-11-20T10:30:05.934Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `hoat-dong-tuan` |
| Title | [Mobile] Hoạt động Tuần đường và Tuần kiểm — `/hoat-dong/tuan` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed `linm-soft` / `Linm@2026` |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 · emulator-5554 · `boot_completed=1` · package `com.drvn.rmms.store` |
| bundleId / package | `com.drvn.rmms.store` (CLI flags) |
| verdict | **FAIL** · T-QA-HDTUHUB |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Tuần đường / Tuần kiểm | Title LOOKUP + 2 tiles live | Login không vào `sc-home` → không tới hub | **FAIL** |
| 2 | Tap tileRoad | Nav → twin `hoat-dong-tuan-tuan-duong` | Không capture CORE | **FAIL** |
| 3 | Tap tileInspect | Nav → twin `hoat-dong-tuan-tuan-kiem` | Không capture CORE | **FAIL** |
| 4 | Dual iOS/Android parity | `#sc-hoat-dong-tuan` LAY-PAT / PH-HUB | Không PNG A3/P6 | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở hub | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | PNG 1320×2868 · form login VN (empty) · không đen | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào Trang chủ | PNG có `linm-soft` · sau tap Đăng nhập **không** thấy `sc-home` · **GAP-QA-STORE-01** | **PASS*** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| MAESTRO-IOS | Luồng iPhone tới hub | Assert tới `#sc-hoat-dong-tuan` | Fail assert `sc-home` sau login · **GAP-QA-STORE-01** | **FAIL** | — |
| MAESTRO-AND | Luồng Android tới hub | Assert tới feature | Fail assert `sc-home` · **GAP-QA-STORE-03** | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-hoat-dong-tuan` iPhone | Hub khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** / **GAP-QA-STORE-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào hub Android | Cùng việc trên Pixel 2 | Không PNG · **GAP-QA-STORE-03** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG · **GAP-QA-STORE-03** | **FAIL** | — |

\*CLI harvest PNG px = PASS; end-user login→home = FAIL (Maestro).

## Root cause

- **GAP-QA-STORE-01** — Maestro iOS: fill login + tap `#btn-login` → assert `id: sc-home` **FAILED** → early-stop trước nav hub `hoat-dong-tuan`.
- **GAP-QA-STORE-03** — Maestro Android: cùng fail `sc-home` (một số label optional WARN) → không harvest P6.
- **GAP-MOB-E2E-VIS-01** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → **cấm** PASS visual align CORE vs demo.
- A10-BFF **PASS** · API `:5101` + Mobile.BFF `:5202` healthy · Pixel_2 adb ổn trước/trong run · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Hint: A9 shot còn form login (user filled · pass empty/secure) — auth/session chưa vào home; Pending capture / fix login→home rồi re-QA.
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu CORE PNG → không Read A3/P6 vs demo (`GAP-MOB-E2E-VIS-01`).
- A11/A9 Read: login shell RMMS VN (title · Tài khoản · Mật khẩu · Đăng nhập) — **không** = hub `#sc-hoat-dong-tuan` / 2 tiles.
- Prototype: `ui/prototype/ios/index.html#sc-hoat-dong-tuan` · `ui/prototype/android/index.html#sc-hoat-dong-tuan`.
- Zones: DES-MOB-HDTU · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT.

## Notes

- Hub · api — · BFF none · Step 4b N/A · đúng 2 tiles live · **cấm** mfeStdUrl / start:std / ERP.* · twin share `cuc-tuan` · sibling pending_confirm.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1×: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --ios-phase=phase1_iphone --skip-start --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2`.
