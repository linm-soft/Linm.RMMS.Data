# Review — Findings — anh-vi-tri

> Status: **confirmed** · `2026-11-20T04:35:20.000Z` · task `task_a7552f70`  
> Slash: `/agent-review-mobile` · autoApprove=ON · `review_confirm=approve`

| | |
|--|--|
| Feature | `anh-vi-tri` |
| Title | [Mobile] anh-vi-tri — PhotoGeo sheet BY-URL |
| Role | `review` |
| Pack | `sheet` · changeScope=`new_page` |
| Verdict | **PASS** · residual E2E infra debt (không block artifact DoR) |

## Scope checked

| Lane | Source | Result |
|------|--------|--------|
| Compact chain | data_analy→po→design→sa→tl→dev→qa | Aligned · hashes `…-20261120` · UNCLEAR=none |
| Design ↔ Dev | zones `#sheet-pgc` … `#btn-use` dual | PASS · peer `photo-geo-capture` keep |
| SA ↔ Dev | files `purpose=photo-geo-capture` · Step 4b N/A · no invent API | PASS |
| TL tasks | T-IOS-AVT / T-AND-AVT done · T-BE/T-BFF n/a | PASS |
| Code spot | iOS `PhotoGeoCaptureView` + `FeatureDeepLink`/`AppRouter` · Android `PhotoGeoCaptureSheet` + `MainTabScreen` | PASS · BY-URL `/anh-vi-tri` |
| QA e2e | 1× FAIL · A10 PASS · A11+ visual FAIL | Residual · **cấm** re-run e2e ở Review |
| Visual PNG | `qa/screens/` empty | Residual GAP-MOB-E2E-VIS-01 |

## Findings

| Sev | Id | Note | Action |
|-----|----|------|--------|
| Risk | GAP-QA-E2E-MOB-02 | CLI launch `org.linmsoft.rmms` · installed `com.drvn.rmms.store` · A11 FAIL | Follow-up re-QA (align bundle) · **không** Dev rewrite |
| Risk | GAP-MOB-E2E-VIS-01 | No CORE PNG · visual align blocked | Capture after bundle fix · **cấm** PASS visual giả |
| Could | REV-AVT-A11Y-01 | Proto `#validation-banner` · native id=`banner` (dual) | Optional alias · Maestro map `banner` |
| Could | REV-AVT-A11Y-02 | Proto `#meta-card` · native = row-* only (no wrapper id) | Optional wrapper · rows đủ |
| Debt | DEV-OFFLINE-QUEUE | Offline file upload = fail toast · cấm fake attachmentId | Known · Dev debt keep |

**Must:** 0 · **Should:** 0 · **Could:** 2 · **Risk/Debt:** 3 (tracked · không reopen Dev)

## Gate checklist

- [x] changeScope=new_page · packKind=sheet · demo=N/A
- [x] Dual proto reviewUrl present · mfeStdUrl **cấm**
- [x] photographer ≠ object · gim 1 pin · HITL · GPS deny
- [x] API allowlist files/* + optional detect · **cấm** ERP.* / invent anh-vi-tri*
- [x] Peer photo-geo-capture keep · hosts PhotoRow openCapture
- [x] Build prior Dev PASS · Review **cấm** xcodegen/assemble/e2e
- [x] autoApprove → `review_confirm=approve`

## review_confirm

**approve** · next pipeline closed for review · residual E2E → Pending capture / re-QA ngoài task này (e2eQa queue riêng nếu board enqueue).

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 rulesVersion=2026.11.15.2 schemaVersion=1 contentHash=sha256:anh-vi-tri-review-sheet-20261120 -->
