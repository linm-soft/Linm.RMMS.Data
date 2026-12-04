# QA scenarios — tai-san-ket-cau

feature: `tai-san-ket-cau`  
packKind: hub  
method: `e2e runtime · yarn e2e-qa-mobile`  
verdict: **FAIL**  
writtenAt: `2026-11-19T15:29:30.000Z`  
taskId: `task_9fb0cdaf`  
cliOnce: yes · **cấm** re-run Maestro/xcodebuild/assemble

## Device AC

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ login → Tài sản → tile KCHT → hub Kết cấu hạ tầng | Title `Kết cấu hạ tầng` · search AK-03 · grid AK-04 Live · tile AK-06 → list?type= | CLI dừng sau A10-BFF — `simctl launch` FAIL `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain code=4) | **FAIL** |
| 2 | Real BFF | GET integration/asset-types qua Mobile.Bff :5202 | A10-BFF health PASS · CORE không chạy | **PASS** (BFF only) |
| 3 | Dual-OS CORE PNG | A3 iPhone + P6/P6-2 Android harvest | screens/ trống · không PNG CORE | **FAIL** · GAP-QA-STORE-01 |
| 4 | Visual Aligned vs `#sc-tai-san-ket-cau` | Title + grid khớp prototype | Không PNG → **N/A** · GAP-MOB-E2E-VIS-01 | **FAIL** |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A11-LAUNCH | Cán bộ mở app trên iPhone | Guest home / login entry | Không chạy — launch app FAIL trước case | **FAIL** | — |
| A10-BFF | App gọi BFF | BFF :5202 listen | Health 200 · CLI step PASS | **PASS** | — |
| A9-LOGIN | Cán bộ đăng nhập | Form VN → Trang chủ | Không chạy (blocked by launch) | **FAIL** | — |
| A3-CORE | Cán bộ vào `#sc-tai-san-ket-cau` trên iPhone | Title + search + type-grid Live | Không harvest | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE | Cán bộ vào hub trên Android | Title + grid Live | Không harvest | **FAIL** · GAP-QA-STORE-01 | — |
| P6-CORE-2 | Fold tiếp Android | Fold khác / không đen | Không harvest | **FAIL** · GAP-QA-STORE-01 | — |

CLI JSON (1 run): `ok=false` · steps=`[{id:A10-BFF,result:PASS}]` · error=`simctl launch FAIL … org.linmsoft.rmms … code=4`

## Visual align (`/review-align-ux-ios-android`)

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE iOS vs prototype `#sc-tai-san-ket-cau` | **N/A** | Thiếu PNG |
| P6-CORE Android vs prototype | **N/A** | Thiếu PNG |
| Title / end-user job | **N/A** | Không vào được hub runtime |
| GAP | GAP-QA-E2E-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 | simctl launch · empty screens |

## Gaps

| Gap | Severity | Repro |
|-----|----------|-------|
| GAP-QA-E2E-02 | Must | `simctl launch org.linmsoft.rmms` → code=4 · installed on Booted = `com.drvn.rmms.store` (bundle mismatch · peer GAP-QA-E2E-MOB-01) |
| GAP-QA-STORE-01 | Must | `qa/screens/` empty — thiếu A11/A9/A3/P6/P6-2 PNG |
| GAP-MOB-E2E-VIS-01 | Must | Không vision-align CORE vs demo (thiếu PNG) |

## T-QA-TAI-SAN-KET-CAU

- Runtime e2e **ran once** (not static-only) · exit yarn=1
- Store pack incomplete — **cấm** READY_TO_SUBMIT · **cấm** phase=review as PASS
- Handoff → **không** completed

## Handoff → rollback

| Field | Value |
|-------|-------|
| verdict | FAIL |
| next | `qa_fail_rollback` · queue `failed` |
| fix hint | Align e2e launch bundleId với app cài trên sim (`com.drvn.rmms.store` ≠ `org.linmsoft.rmms`) · Pending capture sau queue · **cấm** re-run CLI trong task này |
