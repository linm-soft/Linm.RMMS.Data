# Review — Findings — toi-gop-y-detail

> Status: **confirmed** · `/agent-review-mobile` · 2026-11-19T15:05:00.000Z · task `task_230a8481`  
> `review_confirm=approve` · autoApprove=ON · store_capture=skip (QA FAIL infra)

| | |
|--|--|
| Feature | `toi-gop-y-detail` |
| Title | [Mobile] toi-gop-y-detail · FEEDBACK-DETAIL |
| Role | `review` |
| Pack | sheet · S-TGYD-01 · `#feedbackDetail` |
| analyHash | `sha256:tgyd-hint-20261119a` |
| bffContentHash | `sha256:tgyd-bff-20261119a` |
| contentHashPrior | `sha256:tgyd-dev-20261119a` |

## Verdict

**PASS (code)** · `review_confirm=approve` · **không** fix_gaps product.

QA e2e **FAIL** (`GAP-QA-E2E-MOB-02` · adb empty @ CLI · no CORE PNG) → visual **skip** (`GAP-MOB-E2E-VIS-01`) · Worker path = **review code**. Dual native sheet detail + admin status/reply khớp PO/Design/SA/TL/Dev/QA compact. Residual = re-QA khi adb Pixel_2 ổn — **không** block review DoR.

## Checklist

| Gate | Result | Notes |
|------|--------|-------|
| Prior roles compact | PASS | data_analy→qa all exist · hash align |
| changeScope new_page sheet | PASS | FEEDBACK-DETAIL only · cấm typed CRUD |
| Dual kit zones | PASS | TopBar · read cards · Image+pin RO · Badge · admin Copy/Reject/Next · confirmForm · replyForm 0–10 · leave Confirm · Toast |
| Read + admin POST | PASS | GET by id · POST `…/{id}/status` · files/commit reply · marks soft |
| Admin gate | PASS | `AppFeedbackAdminGate` linm-soft\|linm-admin · non-admin RO |
| Offline require-net | PASS | load/status offline → toastFail · **cấm** fake 200 |
| Peer `feedback` P1 | PASS | FeedbackDetail* snapshot unrouted · P1 Feedback* untouched |
| Route `/toi/gop-y/:id` | PASS | iOS `feedbackDetail` · Android `toi_gop_y_detail` · deep link |
| Leave DES · cấm UIAlert | PASS | custom leave modal when dirty |
| OUT filter/export/GPS/ERP/mfe | PASS | none invented · Step 4b SKIP |
| Dev build | PASS (prior) | iOS xcodegen+xcodebuild · Android assembleDebug · BFF PASS |
| Visual PNG vs prototype | **SKIP** | no `qa/screens` PNG · cấm PASS visual · cấm invent |
| E2E cases | FAIL (infra) | A10 PASS · A11/A9/A3/P6 FAIL early-stop · **cấm** re-run CLI ở review |

## Code spot-check

| Platform | Path | Align |
|----------|------|-------|
| iOS | `Presentation/Features/ToiGopYDetail/*` · `GetAppFeedbackByIdUseCase` · `UpdateAppFeedbackStatusUseCase` · `#feedbackDetail` | PASS |
| Android | `presentation/feature/toi_gop_y_detail/*` · same use cases · `testTag(feedbackDetail)` | PASS |
| API | GET/POST `integration/feedbacks/{id}` · files · marks · purpose `app-feedback` reply | PASS |
| Limits | reply images 0–10 · ticket/reply max · pin RO | PASS |
| Soft debt | nextTicketId fallback · URL-MAP soft doc GAP | info · không P0 |

## Findings

| Severity | ID | Summary | Action |
|----------|-----|---------|--------|
| — | — | No product P0/P1 from code review | — |
| info | GAP-QA-E2E-MOB-02 | adb empty after A10 · early-stop | re-QA (queue) · giữ Pixel_2 |
| info | GAP-MOB-E2E-VIS-01 | no CORE PNG · store skip | capture after re-QA |
| info | soft-debt | nextTicketId fallback · URL-MAP doc GAP | BE omit / doc · live CLOSED |

## review_confirm

- **action:** `approve`
- **reason:** Dual FEEDBACK-DETAIL implement khớp compact SSOT; QA FAIL = tooling/adb, không lệch contract code.
- **next:** roleOnly=review **completed** · visual re-QA optional ngoài task này nếu board mở lại QA.

## Non-goals (honored)

- **cấm** implement · e2e · yarn build · Step 4b · ERP.* · mfeStdUrl · overwrite peer
