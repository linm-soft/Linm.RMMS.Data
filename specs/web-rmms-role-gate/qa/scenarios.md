# QA — Scenarios — web-rmms-role-gate

> Status: **FAIL** · e2eQa=ON · task `task_a2d342bb` · 2026-11-18T13:52:44.000Z  
> Role: `/agent-qa-mobile` · packKind=`shell` · changeScope=`edit_page`  
> method: `e2e runtime · yarn e2e-qa-mobile` · **cấm** start:std / mfeStdUrl  
> iosPhase: `phase1_iphone` · dest **iPhone 17 Pro Max** · `A4-IPAD` **DEFER**

| | |
|--|--|
| Feature | `web-rmms-role-gate` |
| Title | Hồ sơ vai trò — QL_HAT / roleCaps gate |
| Role | `qa` |
| Runtime | Auth/API/BFF host listen · PG/Redis docker · Maestro |

## Environment

| Item | Expect | Actual | Result |
|------|--------|--------|--------|
| VERIFY GATE iOS | xcodegen + xcodebuild Pro Max | **BUILD SUCCEEDED** (id=`518BFF77-…`) | PASS |
| VERIFY GATE Android | assembleDebug | `app-w3-debug.apk` | PASS |
| VERIFY GATE BFF | `dotnet build` Mobile.Bff | 0 error | PASS |
| Auth/API :5101 + BFF :5202 | Listen | Host `dotnet` (compose image **NuGet 401** → `--skip-start`) | PASS |
| Maestro + sim/emulator | Booted Pro Max + Pixel 2 | OK · bundle/package `com.drvn.rmms.store` | PASS |
| e2e CLI | cases A11/A10/A9/A3/P6/P6-2 | `ok=false` · GAP-QA-STORE-01/03 | **FAIL** |

## Device AC (T-QA-RG-01)

| Id | Scenario | Expect | Actual | Result | Evidence |
|----|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF | BFF :5202 listen · không mock | Chưa mô tả actual — QA Read PNG vs prototype | **PASS** | — |
| A11-LAUNCH | Mở app iPhone | Guest/home đọc được · không crash | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | Đăng nhập | Form VI · vào Trang chủ | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| A3-CORE | Me/roleCaps iPhone | Chip chức danh/package + roleCaps · việc cán bộ | Không có ảnh màn này từ luồng vừa chạy — cấm dùng shot simctl rác | **FAIL** | — |
| P6-CORE | Me/roleCaps Android | Cùng việc · không đen | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | ![P6-fail](screens/P6-CORE-fail-login.png) |
| P6-CORE-2 | Fold tiếp Android | Fold tiếp | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |

## Root cause (Dev · **cấm** QA tự fix)

1. **GAP-DEV-MOB-CRASH-01 / GAP-QA-STORE-01** — `LinmCopy.swift` **6 key trùng** → `Dictionary.init(dictionaryLiteral:)` assertion → app chết ngay cold start khi init `TrangChuViewModel` → `LinmCopy.t`:
   - `estimate.toast.dueRequired` · `estimate.toast.assignDenied`
   - `estimate.leave.title` · `estimate.leave.body` · `estimate.leave.stay` · `estimate.leave.leave`
   - lines ~139–144 **và** ~1071–1078
2. **GAP-QA-STORE-03** — Android: default `qa/e2e/*.yaml` auto-gen không guest→`btn-home-login` trước fill (đã **rewrite** yaml guest→login→Tôi cho re-QA).
3. Visual Aligned **chưa** chạy — CLI FAIL · **cấm** PASS visual (`GAP-MOB-E2E-VIS-01` nếu bỏ Read).

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Maestro + PNG không đen + store px + ảnh không trùng case khác. **Không** = khớp design. QA **Read** CORE vs prototype · title · tính năng · việc cán bộ làm được (`/review-align-ux-ios-android` · `enduser-mismatch.md`). Ảnh đen → **GAP-MOB-E2E-BLANK-01**. Ảnh trùng → **GAP-MOB-E2E-DUP-01**. Bỏ vision → **GAP-MOB-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | App gọi BFF khi mở web-rmms-role-gate | BFF listen; dữ liệu thật — không mock in-app | Chưa mô tả actual — QA Read PNG vs prototype | **PASS** | — |
| MAESTRO-IOS | Luồng tự động iPhone tới web-rmms-role-gate | Mọi bước tap/assert tới màn tính năng | Luồng iPhone dừng trước màn tính năng — cán bộ chưa vào được việc | **FAIL** | — |
| MAESTRO-AND | Luồng tự động Android tới web-rmms-role-gate | Mọi bước tap/assert tới màn tính năng | Luồng Android dừng — chưa thấy màn tính năng (thường sc-home / màn đen) | **FAIL** | — |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Thấy màn khách/home, title đọc được, không màn đen | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A11-LAUNCH](screens/A11-LAUNCH.png) |
| A9-LOGIN | Cán bộ đăng nhập | Form tiếng Việt, vào được Trang chủ | PNG có nội dung, đúng px store — chưa = khớp design (QA Read) | **PASS** | ![A9-LOGIN](screens/A9-LOGIN.png) |
| A3-CORE | Cán bộ vào màn web-rmms-role-gate trên iPhone | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng shot simctl rác | **FAIL** | — |
| P6-CORE | Cán bộ vào màn web-rmms-role-gate trên Android | Title và việc chính khớp prototype; làm được việc như người dùng cuối | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |
| P6-CORE-2 | Cán bộ xem phần còn lại của màn web-rmms-role-gate trên Android | Fold tiếp theo cùng việc, không màn đen | Không có ảnh màn này từ luồng vừa chạy — cấm dùng adb rác / màn đen | **FAIL** | — |

## Align UX (`/review-align-ux-ios-android`)

| Check | Result |
|-------|--------|
| Read A3-CORE / P6-CORE vs prototype RG-* | **BLOCKED** — thiếu CORE PNG |
| Title / tính năng / việc cán bộ | **FAIL** — cán bộ chưa vào được việc (crash / login) |
| Must open | GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-DEV-MOB-CRASH-01 |

## T-QA-* 

| Task | Status |
|------|--------|
| T-QA-RG-01 | **FAIL** · e2e mobile |
| T-QA-FILTER-01/02 | **WAIVE** shell |
| Store pack Ready | **FAIL** · cấm READY_TO_SUBMIT |

## Gate

| Gate | Status |
|------|--------|
| e2eQa runtime (not static-only) | **RAN** · FAIL |
| PNG CORE + store | **FAIL** |
| phase≠done | kept |
| next | `qa_fail_rollback` → Dev fix `LinmCopy` dups · re-QA |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-qa-mobile | 2026.11.15.2 | 1 |
