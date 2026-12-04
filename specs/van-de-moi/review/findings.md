# Review — Findings — van-de-moi

> Status: **confirmed** · `2026-11-20T08:04:06.000Z` · task `task_a1208359`  
> Slash: `/agent-review-mobile` · autoApprove=ON · `review_confirm=approve`

| | |
|--|--|
| Feature | `van-de-moi` |
| Title | [Mobile] Ghi sự cố — `/van-de/moi` |
| Role | `review` |
| Pack | `sheet` · changeScope=`new_page` |
| Verdict | **PASS** · residual E2E infra debt (không block artifact DoR) |

## Scope checked

| Lane | Source | Result |
|------|--------|--------|
| Compact chain | data_analy→po→design→sa→tl→dev→qa | Aligned · hashes `…-20261120` · UNCLEAR=none |
| Design ↔ Dev | zones `#INC-N` · DES-MOB-INC-FORM · `#sc-pick`/`#sc-form` · INC-CAP dual | PASS · peer incident-create / phan-anh keep · PhotoRow→anh-vi-tri |
| SA ↔ Dev | asset-types · checklist · sessions live-only · gis/streets · POST incidents · Step 4b N/A · no invent API | PASS · GAP-MOB-VDM-* CLOSED |
| TL tasks | T-IOS-VDM / T-AND-VDM done · T-BE/T-BFF/T-KIT n/a | PASS |
| Code spot | iOS `Presentation/Features/VanDeMoi` + AppRouter · Android `presentation/feature/vandemoi` + MainTab | PASS · BY-URL `/van-de/moi` · a11y `INC-N` / `sc-pick`/`sc-form` / `kindPills` / `btnCreate` / `gpsDeny` |
| QA e2e | 1× FAIL · A10 PASS · A11+ visual FAIL | Residual · **cấm** re-run e2e ở Review |
| Visual PNG | `qa/screens/` empty | Residual GAP-MOB-E2E-VIS-01 |

## Findings

| Sev | Id | Note | Action |
|-----|----|------|--------|
| Risk | GAP-QA-E2E-MOB-02 | CLI launch `org.linmsoft.rmms` · installed `com.drvn.rmms.store` · A11 FAIL · adb empty | Follow-up re-QA (align bundle + Pixel) · **không** Dev rewrite |
| Risk | GAP-MOB-E2E-VIS-01 | No CORE PNG · visual align blocked | Capture after bundle fix · **cấm** PASS visual giả |
| Debt | DEV-RESOLVED-ONSITE | CreateIncidentRequest thiếu ResolvedOnSite → UI + append description «Xử lý tại chỗ» | Known · Dev debt keep |
| Debt | DEV-IMAGE-MARKS | optional image-marks post-create | Known · Dev debt keep |

**Must:** 0 · **Should:** 0 · **Could:** 0 · **Risk/Debt:** 4 (tracked · không reopen Dev)

## Gate checklist

- [x] changeScope=new_page · packKind=sheet · demo=N/A
- [x] Dual proto reviewUrl present · mfeStdUrl **cấm**
- [x] pick→form→INC-CAP→Create · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline Create queue
- [x] API allowlist Integration/Incident/Patrol/Gis · **cấm** ERP.* / invent `van-de*`
- [x] Peer incident-create / phan-anh keep · **≠** overwrite
- [x] Build prior Dev PASS · Review **cấm** xcodegen/assemble/e2e
- [x] autoApprove → `review_confirm=approve`

## review_confirm

**approve** · next pipeline closed for review · residual E2E → Pending capture `cap_task_0f5c9a12` / re-QA ngoài task này (e2eQa queue riêng nếu board enqueue).

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 rulesVersion=2026.11.15.2 schemaVersion=1 contentHash=sha256:van-de-moi-review-sheet-20261120 -->
