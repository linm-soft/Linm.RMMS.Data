# QA — Scenarios — cuc-nghiem-thu-danh-sach

> Status: **FAIL** · e2e runtime `task_23a2360f` · 2026-11-19T04:25:52.000Z  
> method: `e2e runtime · yarn e2e-qa-mobile` · ios-phase=`phase1_iphone` · **1 run HARD**  
> **Cấm** re-run CLI / Maestro / xcodebuild / assemble trong task (e2e-runtime-mobile.md).

| | |
|--|--|
| Feature | `cuc-nghiem-thu-danh-sach` |
| Title | [Mobile] Nghiệm thu — danh sách · `#sc-cuc-nghiem-thu-danh-sach` |
| Role | `qa` |
| packKind | `list` |
| changeScope | `new_page` |
| demo account | Auth seed (chưa tới A9) |
| BFF | host `:5202` healthy · A10 **PASS** |
| API | host `:5101` healthy |
| iOS dest | iPhone 17 Pro Max (Booted · UDID `518BFF77-0941-448B-8D37-67678F4506C7`) |
| Android | Pixel_2 · emulator-5554 `device` · `boot_completed=1` (pre-run) |
| installed bundle | `com.drvn.rmms.store` (sim) |
| CLI launch bundle | `org.linmsoft.rmms` (default · mismatch) |

## Device AC (VN)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| AC-01 | Hub/entry → list Nghiệm thu | `#sc-cuc-nghiem-thu-danh-sach` | Không tới launch/capture | **FAIL** |
| AC-02 | GET `patrol/nghiem-thu` bind rows | code·route·status·result·km | Không capture | **FAIL** |
| AC-03 | Search PH-02 | page=1 refresh | Không capture | **FAIL** |
| AC-04 | Empty PH-04 | empty chrome | Không capture | **FAIL** |
| AC-05 | Error + retry PH-04 | error + retry CTA | Không capture | **FAIL** |
| AC-06 | Pager PH-05 | pageSize 20 | Không capture | **FAIL** |
| AC-07 | Row → detail | toast / sibling nav | Không capture | **FAIL** |
| AC-08 | Back | → CucDbvn / hub | Không capture | **FAIL** |
| AC-09 | No FAB / Kind B | list RO only | Không capture | **FAIL** |
| AC-10 | Dual iOS/Android parity | DES-MOB-ACCEPT-LIST PH-01..05 | Không PNG CORE | **FAIL** |

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px. **Không** = khớp design. QA **Read** CORE vs prototype · (`/review-align-ux-ios-android`). Ảnh thiếu → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App/BFF khi mở list | BFF `:5202` listen | Health OK · step PASS | **PASS** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/login đọc được | simctl launch FAIL `org.linmsoft.rmms` code=4 · **GAP-QA-E2E-MOB-01** | **FAIL** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → vào feature | Không chạy (blocked) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-cuc-nghiem-thu-danh-sach` iPhone | List khớp prototype | Không PNG · **GAP-MOB-E2E-VIS-01** | **FAIL** | — |
| P6-CORE | Cán bộ vào list Android | Cùng việc trên Pixel 2 | Không chạy (blocked by A11) | **FAIL** | — |
| P6-CORE-2 | Fold còn lại Android | Không màn đen | Không PNG | **FAIL** | — |

## Root cause

- **GAP-QA-E2E-MOB-01** — CLI abort sau A10-BFF (`ok:false`). `simctl launch` target `org.linmsoft.rmms` → FBSOpenApplicationServiceErrorDomain code=4. Sim đã cài **`com.drvn.rmms.store`** (verified `simctl listapps`). Packet cases không kèm `--bundle-id` / `--package-name`.
- Early-stop → A11/A9/A3/P6/P6-2 không capture · **không** PNG CORE dưới `qa/screens/`.
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → **cấm** PASS visual align.
- Docker API `:5101` + Mobile.BFF `:5202` healthy (A10 PASS) · Pixel_2 adb OK pre-run · **cấm** kill worker (**GAP-QA-E2E-KILL-01** avoided).
- Rollback hint: board **Pending capture** / `qa_fail_rollback` — re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`; **cấm** agent re-run trong task này.

## Align UX

- **blocked** — thiếu `qa/screens/A3-CORE.png` / `P6-CORE.png` → không Read CORE vs demo (`GAP-MOB-E2E-VIS-01`).
- Prototype: `ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach` · `ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach`.
- Zones: DES-MOB-ACCEPT-LIST · PH-01..05 · search · list · empty/error/retry · pager · `data-testid=cuc-nghiem-thu-danh-sach`.

## Notes

- List RO · GET `patrol/nghiem-thu` · Step 4b N/A · twin `hoat-dong-nghiem-thu-danh-sach` shared_action · **cấm** mfeStdUrl / start:std / ERP.* / invent path / FAB / Kind B.
- `e2e-no-kill-worker`: không kill node/yarn/worker.
- Queue → **failed** · board **`qa_fail_rollback`** · store_capture=**skip** · Pending capture khi queue xong.
- CLI 1× (packet flags): `--feature=cuc-nghiem-thu-danh-sach --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2` · default bundle `org.linmsoft.rmms`.
