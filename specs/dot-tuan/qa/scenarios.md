# QA — Scenarios — dot-tuan

> Status: **fail** · e2e-qa-mobile ×1 · task `task_a9956f8f` · 2026-11-20T03:20:31.000Z  
> Role: `qa` · slash `/agent-qa-mobile` · e2eQa=ON · **cấm** re-run CLI/Maestro/xcodebuild/assemble

| | |
|--|--|
| Feature | `dot-tuan` |
| Title | [Mobile] Kết ca hub |
| Zone | `#sc-dot-tuan` · DES-MOB-DT-HUB |
| changeScope | new_page · WaveDHubPage · hub RO |
| Devices | iOS iPhone 17 Pro Max (Booted) · Android AVD none attached |
| Runtime | API:5101 healthy · BFF:5202 healthy · **cấm** mfeStdUrl / start:std |

## Cases (official listing)

| Case | Scenario | Expect | Result |
|------|----------|--------|--------|
| A10-BFF | App gọi BFF khi mở dot-tuan | BFF listen · dữ liệu thật — không mock | **PASS** |
| A11-LAUNCH | Cán bộ mở app trên iPhone | Màn khách/home, không đen | **FAIL** |
| A9-LOGIN | Cán bộ đăng nhập | Form VN · vào Trang chủ | **FAIL** (blocked) |
| A3-CORE | Cán bộ vào `#sc-dot-tuan` iPhone | Title Kết ca · card RO · CTA khớp prototype | **FAIL** (blocked) |
| P6-CORE | Cán bộ vào `#sc-dot-tuan` Android | Title + card + CTA khớp prototype | **FAIL** (blocked) |
| P6-CORE-2 | Fold còn lại Android | Fold tiếp · không đen | **FAIL** (blocked) |

## Visual align (`/review-align-ux-ios-android`)

- CORE PNG: **none** → visual **SKIP** (CLI PASS ≠ Aligned; không PNG để Read vs demo)
- Prototype refs: `ui/prototype/ios/index.html#sc-dot-tuan` · `ui/prototype/android/index.html#sc-dot-tuan`

## Root cause

- CLI launch bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` (sim Booted)
- Android emulator **not attached** (`adb devices` empty)
- **GAP-QA-E2E-MOB-02** (bundle) · capture incomplete

## Verdict

- CLI `ok=false` · A10-BFF PASS · A11+ FAIL/blocked
- DoR **không PASS** · worker **skip** capture → Pending capture / review-code path
- Re-run **chỉ** từ Pending capture khi queue xong · **cấm** lần 2 trong task này
