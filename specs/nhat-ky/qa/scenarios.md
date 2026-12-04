# QA — Scenarios — nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| title | [Mobile] Sổ nhật ký (hub) |
| this role | `qa` · `/agent-qa-mobile` |
| status | **failed** |
| changeScope | `new_page` (hub JournalEntryPage) |
| packKind | **`hub`** |
| taskId | `task_50b24ee4` |
| autoApprove | ON |
| e2eQa | ON · `yarn e2e-qa-mobile` **×1** · **ok:false** |
| ios_test_phase | `phase1_iphone` · dest **iPhone 17 Pro Max** · **A4-IPAD DEFER** |
| method | e2e runtime · yarn e2e-qa-mobile |
| visual | `/review-align-ux-ios-android` · **BLOCKED** (no CORE PNG) |
| updatedAt | `2026-11-20T08:15:00.000Z` |

## Device AC

| # | Scenario | Expected | Result | Evidence |
|---|----------|----------|--------|----------|
| 1 | Cold start guest home | `#sc-home` · CTA Đăng nhập | **SKIP** | A11-LAUNCH not reached |
| 2 | Login Auth seed | seed → `#sc-home` | **SKIP** | A9-LOGIN not reached |
| 3 | BFF reachable | Mobile.Bff `:5202` healthy | **PASS** | A10-BFF |
| 4 | Hub resolve `/nhat-ky` | loading → hit-redirect / empty / error | **SKIP** | A3 / P6 blocked |
| 5 | Empty CTA | btnBackPatrol → tuan-duong | **SKIP** | no CORE |
| 6 | Dual OS | iOS 6.9" + Android Pixel | **SKIP** | launch fail iOS |
| 7 | No fake session / ERP / mfeStdUrl | live GET only | **N/A** | not exercised |
| 8 | Watermark / placeholder | none | **BLOCKED** | no PNG Read |

## Store × feature

| AC | Apple | Play | Result | Evidence |
|----|-------|------|--------|----------|
| Core UX | A3 · A11 | P6 · P11 | **FAIL** | A11 launch |
| Login + BFF | A9 · A10 | P10 · P11 | **PARTIAL** | A10 PASS · A9 SKIP |
| ≥2 phone core | — | P6 | **SKIP** | — |
| READY_TO_SUBMIT | — | — | **không** | FAIL capture |

## E2E screenshots

CLI **PASS** = Maestro + PNG + store px only — **not** visual vs demo. QA **Read** A3-CORE + P6-CORE vs prototype (`/review-align-ux-ios-android`).

| Case | Store | Result | Evidence |
|------|-------|--------|----------|
| A10-BFF | A10 · P11 | **PASS** | — |
| A11-LAUNCH | A11 | **FAIL** | simctl launch `org.linmsoft.rmms` → FBSOpenApplicationServiceErrorDomain code=4 · installed=`com.drvn.rmms.store` |
| A9-LOGIN | A9 · P10 | **SKIP** | blocked by A11 |
| A3-CORE | A3 · A11 | **SKIP** | blocked |
| P6-CORE | P6 · P11 | **SKIP** | blocked |
| P6-CORE-2 | P6 | **SKIP** | blocked |

## Align UX

| Pair | Verdict | Notes |
|------|---------|-------|
| A3-CORE ↔ prototype iOS `#sc-nhat-ky` | **BLOCKED** | no PNG |
| P6-CORE ↔ prototype Android `#sc-nhat-ky` | **BLOCKED** | no PNG |
| Must gaps | — | GAP-QA-E2E-LAUNCH-01 (bundleId) · GAP-MOB-E2E-VIS-01 (vision skip) |

## Gaps / blockers

| Id | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-LAUNCH-01 | **Must** | e2e CLI launches `org.linmsoft.rmms`; sim has `com.drvn.rmms.store` (LinmRmms.app) |
| GAP-MOB-E2E-VIS-01 | Should | visual Align skipped — no CORE PNG |

## Verdict

- `yarn e2e-qa-mobile` **×1** · **ok:false** · **cấm** CLI/Maestro/xcodebuild/assemble lần 2
- DoR **not PASS** · Worker **skip** Pending capture · enqueue **review code**
- Re-run capture chỉ từ Pending capture khi queue xong + bundleId fix

## Cấm

- mfeStdUrl · yarn start:std · kill yarn/node worker · e2e lần 2 · ERP.*
