# Review — Findings — toi-gop-y

> Status: **confirmed** · 2026-11-19T08:45:00.000Z · task `task_b12c6e82`  
> Slash: `/agent-review-mobile` · autoApprove=ON · **cấm** e2e / yarn build ở role này  
> Mode: **review code** (no CORE PNG · visual SKIP)

| | |
|--|--|
| Feature | `toi-gop-y` |
| Title | [Mobile] Góp ý hệ thống · FEEDBACK-LIST |
| Role | `review` |
| packKind | `list` |
| changeScope | `new_page` |
| review_confirm | **approve** |
| analyHash | `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |

## Verdict

**PASS (artifact + code)** · dual iOS/Android peer `Feedback` list khớp PO/Design/SA/TL/Dev.  
**Residual:** `GAP-QA-E2E-MOB-02` — e2e ×1 `ok=false` (no emulator adb) · A11+ not run · visual **SKIP** · Pending capture (không re-run e2e ở Review).

## Cross-role consistency

| Gate | Result | Notes |
|------|--------|-------|
| Hash data_analy→…→qa | PASS | cùng `sha256:65b234…e31d461` |
| Zones FEEDBACK-LIST | PASS | pageTitle · btnNew · statusFilter · listEmpty/listError · row.* · OUT search/export/body |
| API slug | PASS | GET `integration/feedbacks?page=1&pageSize=50[&status=]` only · **cấm** invent / ERP.* |
| Route | PASS | `/toi/gop-y` · parent `toi` `#meFeedback` · back only |
| Nav siblings | PASS | CTA→`toi-gop-y-moi` · row→`toi-gop-y-detail` · **không** write trên slug · DEP-MOI/DETAIL draft |
| Dual kit | PASS | LargeTitle/TopBar · chip · LinmPrimaryButton · card/row · badge · EmptyChrome · toastFail |
| Dev VERIFY | PASS | iOS xcodegen+xcodebuild Pro Max+iPad M5 · Android assembleDebug · BFF · Step4b SKIP |
| QA e2e | FAIL infra | A10-BFF PASS · GAP-QA-E2E-MOB-02 · no PNG |
| Visual align | SKIP | no A3/P6 CORE · **cấm** AI vẽ PNG |

## Code spot-check (native)

| Platform | Evidence | Result |
|----------|----------|--------|
| iOS | `FeedbackListView` · chips `statusFilter` · `btnNew` · EmptyChrome dual · `senderName` meta · GET via `FetchAppFeedbacksUseCase` · **cấm** search UI | PASS |
| Android | `FeedbackListScreen` · same zones/tags · PullToRefresh · toastFail · mapper `senderName` · peer reuse list | PASS |
| OUT | no TextField search · no ERP.* · no invent `nhan-dan` / `ToiGopY` DTO on list | PASS |

## Device AC (code vs AC-TGY-01..14)

| AC group | Code | Live e2e |
|----------|------|----------|
| Open/bind/filter/title/meta/CTA/row/back/dual/no-search/auth | Aligned in implement + source | Not exercised (GAP-QA-E2E-MOB-02) |
| Empty/error EmptyChrome | Dual present | Not captured |

## Debt (tracked · không fix trong Review)

1. **GAP-QA-E2E-MOB-02** — Pending capture re-run `yarn e2e-qa-mobile` khi adb/emulator ổn · rồi visual CORE vs prototype.
2. **GAP-F-TGY-02** — BE `search` có · UI **cấm** invent search.
3. **DEP-MOI / DEP-DETAIL** — siblings draft · nav-only từ list.

## review_confirm

**approve** (autoApprove ON) · artifact+code DoR PASS · residual capture không đổi scope list.  
**Cấm** implement · **cấm** e2e tại role này.

## Next

- Queue task review → completed.
- Capture: Pending (QA infra) — không chain role khác trong task này (GAP-PKT-ROLE-01).
