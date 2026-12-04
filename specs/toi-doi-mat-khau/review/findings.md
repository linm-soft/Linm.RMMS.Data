# Review — Findings — toi-doi-mat-khau

> Status: **confirmed** · `review_confirm=fix_gaps` · 2026-11-19T09:09:28.000Z · task `task_01371512`  
> Slash: `/agent-review-mobile` · autoApprove=ON · packKind=sheet · **cấm** e2e / store capture tại role này

| | |
|--|--|
| Feature | `toi-doi-mat-khau` |
| Title | [Mobile] Đổi mật khẩu (ME-PASSWORD sheet) |
| Role | `review` |
| analyHash | `sha256:tdmk-control-20261119a` |
| contentHashPrior (SA) | `sha256:tdmk-sa-20261119a` |
| skillVersion | `2026.11.18.1` |

## Verdict

| Gate | Result | Notes |
|------|--------|-------|
| Spec chain (data→po→design→sa→tl→dev) | **PASS** | Compact aligned · changeScope=`new_page` · sheet ME-PASSWORD only |
| Design / SA / TL confirms | **PASS** | design/solution/route_confirm=approve · dual kit · Step 4b skip · **cấm ERP.*** / mfeStdUrl |
| Dev VERIFY (iOS+Android+BFF) | **PASS** | T-IOS/AND-TDMK done · gaps NAV/SCR/POST/POLICY/LEAVE/PEER/OFF closed |
| QA e2e + store capture | **FAIL** | GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip |
| Visual align CORE vs demo | **blocked** | no CORE PNG under `qa/screens/` |
| **review_confirm** | **fix_gaps** | Spec+Dev OK · e2e/visual phải re-QA trước PASS cuối |

## Findings

### F-01 Spec / inventory parity — PASS
- Inventory ổn định: `pageTitle` · 3 SecureField · `ruleLength/Digit/Match` · `showPass` · `btnSave` · `toastOk`/`formError` · `leaveModal` DES.
- API-01: `POST auth/change-password { currentPassword, newPassword }` · againPassword local only · session Bearer giữ sau 200.
- OUT đúng: confirm wire · GET load · forgot · invent doi-mat-khau · peer me-profile overwrite · export/filter.
- Zone: S-TDMK-01 · DES-MOB-PASSWORD · ME-PASSWORD · `#passwordSheet`.

### F-02 Dev dual + leave DES — PASS
- iOS/Android kit: LinmSecureTextField · Rule · LinmPrimaryButton · Leave Confirm · LinmToast.
- Leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi · **cấm** UIAlert.
- Peer `me-profile` pwd **không** overwrite · VERIFY xcodegen/assembleDebug/BFF PASS (prior Dev).

### F-03 QA e2e / capture — FAIL (blocking)
- A10-BFF **PASS** · A11/A9/A3/P6/P6-2 **FAIL** (Pixel_2 adb empty @ CLI · early-stop).
- Align blocked · GAP-MOB-E2E-VIS-01 · CAPTURE skip · **cấm** re-run e2e trong task review.
- qa_fail_rollback: Pending capture — giữ Pixel_2 adb stable rồi `/agent-qa-mobile` lại.

### F-04 Scope hygiene — PASS
- **cấm** ERP.* · **cấm** mfeStdUrl · Step 4b N/A · T-BE n/a · demo N/A · packKind=sheet.

## Open gaps (handoff next)

| id | severity | action |
|----|----------|--------|
| GAP-QA-E2E-MOB-02 | blocker | Stabilize Pixel_2 adb · re-run `yarn e2e-qa-mobile` 1-run HARD |
| GAP-MOB-E2E-VIS-01 | blocker | Capture CORE PNG · then `/review-align-ux-ios-android` |

## Decisions

- `review_confirm` = **fix_gaps** (autoApprove)
- Không implement · không e2e · không store capture tại role này
- Next slash: `/agent-qa-mobile` (re-QA) sau khi adb ổn · **không** chain Dev lại trừ khi re-QA phát hiện regress code

## Evidence paths

- qa-compact: `handoff/qa-compact.md`
- CAPTURE: `qa/store/toi-doi-mat-khau/CAPTURE.md`
- scenarios: `qa/scenarios.md`
- prototype: `ui/prototype/ios|android/index.html` (path only · không nhét HTML)
