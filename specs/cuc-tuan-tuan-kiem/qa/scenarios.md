# QA — Scenarios — cuc-tuan-tuan-kiem

> Status: **FAIL** · e2e runtime `task_3a06f891` · 2026-11-19T02:37:04.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-tuan-tuan-kiem` |
| Title | [Mobile] Cục — Tuần kiểm (list RO) |
| Role | `qa` |
| packKind | `list` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted) · `com.drvn.rmms.store` installed · **not reached** (early-stop) |
| Android | Pixel_2 AVD start attempted · process died (mem pressure / software GL) · **adb empty** tại CLI |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở list Tuần kiểm | Title + session picker + rows live GET | Không tới launch/capture | **FAIL** |
| 2 | Session gate HARD | Không findings khi chưa chọn phiên | Không capture | **FAIL** |
| 3 | Search mã → page=1 | Filter haystack · list refresh | Không capture | **FAIL** |
| 4 | Pager size 20 | Trang {page}/{total} | Không capture | **FAIL** |
| 5 | Empty/error + retry | EmptyState / retry · no mock | Không capture | **FAIL** |
| 6 | Dual iOS/Android parity | `#sc-cuc-tuan-tuan-kiem` PH-00..05 | Không PNG CORE | **FAIL** |
| 7 | Twin deep link same surface | `/cuc/tuan/tuan-kiem` = twin shared | Không verify live | **FAIL** |
| 8 | Row tap detail stub | Nav sibling (không embed GET `{id}`) | Không capture | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở list | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | Early-stop trước iOS · adb empty | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-tuan-tuan-kiem` iPhone | List khớp prototype PH-00..05 | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào list Android | Cùng việc trên Pixel 2 | `adb devices` trống · **GAP-QA-E2E-MOB-02** | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-02** — CLI early-stop: `Không có emulator adb` · Pixel_2 AVD start attempted nhưng process exit (software GL / mem pressure · Available ~3GB < Required 5GB) · `adb devices` trống tại lúc `yarn e2e-qa-mobile`.
- Early-stop sau A10-BFF → A11/A9/A3/P6 không chạy · không PNG CORE · **GAP-MOB-E2E-VIS-01**.
- iPhone 17 Pro Max Booted + app `com.drvn.rmms.store` đã cài · CLI truyền `--bundle-id=com.drvn.rmms.store` nhưng không tới launch vì gate adb trước.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · **cấm** kill worker (**GAP-QA-E2E-KILL-01**).

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem` · `ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem`.

## Notes

- List RO · GET `patrol/sessions?patrolType=Tuần kiểm` + `findings?sessionId=` + `reviewed-journal-lines` · session gate HARD · twin shared · detail sibling · **cấm** mfeStdUrl / start:std / ERP.*.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Capture **skip** (FAIL default) · Queue → **failed** · board **`qa_fail_rollback`** · Pending capture khi queue xong (boot Pixel_2 adb `boot_completed=1` + đủ RAM rồi re-QA · keep `--bundle-id=com.drvn.rmms.store`).
