# Review — Findings — tai-san-ai-hitl

> Status: **confirmed** · `review_confirm=fix_gaps` · autoApprove ON · task `task_ff642fe6`  
> skillVersion: 2026.11.18.1 · schemaVersion: 1 · writtenAt: 2026-11-20T00:55:00.000Z

| | |
|--|--|
| Feature | `tai-san-ai-hitl` |
| Title | [Mobile] HITL confirm sheet — `/tai-san/ai/hitl/:id` |
| Role | `review` · `/agent-review-mobile` |
| packKind | `sheet` |
| changeScope | `new_page` |
| formPattern | HITL |
| verdict | **fix_gaps** |
| prior QA | **FAIL** · `task_92f321db` |
| prior Dev | **PASS** · T-IOS + T-AND · `task_bb5d7f3e` |

## review_confirm

**fix_gaps** (autoApprove ON) — không chặn DoR review; feature **chưa** ship-ready.

| Gate | Result |
|------|--------|
| Spec chain (analy→PO→Design→SA→TL) | **PASS** · compact aligned · UNCLEAR none · SCORE SHOW · AA-10…14 |
| Dev dual (iOS/Android) | **PASS** prior · xcodegen + assembleDebug + BFF · Step 4b N/A · **cấm** re-build @ review |
| QA e2e + store | **FAIL** · A11 launch · A9/A3/P6 not run · visual SKIP · store skip |
| Visual vs prototype | **N/A** (no CORE PNG · GAP-MOB-E2E-VIS-01) |
| ERP / mfeStdUrl / invent | **PASS** (OUT respected across roles) |

## Spec / design / SA / TL alignment

- Sheet `#sc-tai-san-ai-hitl` · DES-MOB-TSAIH · AA-10…14 · route `/tai-san/ai/hitl/:id`
- APIs: GET asset-candidates/{id} · POST confirm · POST dismiss · Note pinLocal · **cấm ERP.***
- SCORE-01 **SHOW** pill RO · **không** gate CTA · parent `tai-san-ai` detect → push `:id`
- MAP-01 design: MapKit/GMaps · Note pinLocal · **cấm** invent map API
- route_a · tabs none · success → hub `tai-san` replace · guestGate · leave dirty
- CTX created (GAP-MOB-TSAIH-CTX-01 closed) · Step 4b **N/A**

## Dev (code DoR)

- T-IOS-TAI-SAN-AI-HITL / T-AND-TAI-SAN-AI-HITL: **PASS** (prior compact)
- BFF AiVision live · client DELTA get/confirm/dismiss · **cấm** invent controller / Excel
- Debt (non-block compile): MapLibre peer vs design MapKit/GMaps wording · det-hitl stub kept for asset-ai

## QA gaps (blocking ship)

| GAP | Severity | Evidence | Action |
|-----|----------|----------|--------|
| GAP-QA-E2E-MOB-01 | P0 | simctl `org.linmsoft.rmms` code=4 ≠ installed `com.drvn.rmms.store` sau A10-BFF | `qa_fail_rollback` · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |
| GAP-QA-STORE-01 | P0 | A3-CORE missing · store_capture skip | Pending capture after launch OK |
| GAP-QA-STORE-03 | P0 | P6 / P6-2 missing | Same |
| GAP-MOB-E2E-VIS-01 | P1 | visual SKIP (no CORE) · **cấm** PASS static | Visual only after CORE PNG |

PASS only: A10-BFF. A11-LAUNCH **FAIL** → A9/A3/P6/P6-2 **not run**. Store capture **skip** (FAIL default).

## Decisions (review)

1. `review_confirm=fix_gaps` — pipeline stop ship; next **qa_fail_rollback** / Pending capture only.
2. **Cấm** mark feature done · **cấm** e2e/start:std/xcodegen/assemble @ review.
3. Dev code **not** rolled back — gaps are E2E/bundle/store, not compile DoR.
4. MapLibre wording debt — document only · **không** enqueue Dev dual fix @ review.
5. open questions: none · UNCLEAR none.

## Next

| Role | Do |
|------|----|
| QA re-run | Pending capture · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** CLI ×2 without bundle fix |
| Review re-entry | After QA PASS → `review_confirm=done` |

## Cấm

- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e @ review · PASS visual without CORE · completed feature @ QA FAIL

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked contentHash=sha256:tai-san-ai-hitl-review-fixgaps-20261120 contentHashPrior=sha256:tai-san-ai-hitl-qa-fail-20261120 -->
