# QA — Scenarios — cuc

> Status: **FAIL** · e2e runtime `task_e760f491` · 2026-11-18T15:32:10.671Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · `--skip-start`  
> **Cấm** re-run CLI trong task (e2e-runtime-mobile.md · 1 lần HARD).

| | |
|--|--|
| Feature | `cuc` |
| Title | [Mobile] Cục — hub `/cuc` |
| Role | `qa` |
| packKind | `hub` |
| demo account | Auth seed `linm-soft` / `Linm@2026` (chưa tới A9) |
| BFF | host `:5202` listen · A10 **PASS** |
| API | host `:5101` listen |
| iOS dest | iPhone 17 Pro Max (Booted · reuse) |
| Android | Pixel_2 emulator-5554 online (chưa tới capture) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở hub Cục offline | Thấy brand + 3 cửa `#sc-cuc` | Không launch được app iOS đúng bundle | **FAIL** |
| 2 | Cửa Thông tin / Hoạt động (guest) | Gate → loginNextPath | Không capture | **FAIL** |
| 3 | Cửa Đường dây nóng | Public · vào sibling toast/pending | Không capture | **FAIL** |
| 4 | Dual iOS/Android | Parity DES-MOB-CUC | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ (`/review-align-ux-ios-android` · `enduser-mismatch.md`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Ảnh trùng → **GAP-MOB-E2E-DUP-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở cuc | BFF `:5202` listen | Health 200 · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home đọc được | `simctl launch` FAIL · CLI mặc định `org.linmsoft.rmms` · sim chỉ có `com.drvn.rmms.store` | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào hub | Không chạy (blocked sau launch) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc` iPhone | Brand + 3 cửa khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào `#sc-cuc` Android | Cùng việc trên Pixel 2 | Không PNG | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — `simctl launch` `org.linmsoft.rmms` (CLI default) trong khi app đã cài = `com.drvn.rmms.store` (xem `simctl listapps`).
- Rollback hint: Dev/tooling hoặc QA re-run board với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** agent tự re-run trong task này.
- Docker compose rebuild API/BFF image: NuGet GitHub auth fail — dùng host process đã listen (`--skip-start`).

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc` · `ui/prototype/android/index.html#sc-cuc`.

## Notes

- Hub · BFF none trên slug · form N/A · siblings pending_confirm không test body.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`**.
