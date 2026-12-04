# Review — Findings — tai-san-ai

> Status: **confirmed** · `review_confirm=fix_gaps` · autoApprove ON · task `task_30f14733`  
> skillVersion: 2026.11.18.1 · schemaVersion: 1 · writtenAt: 2026-11-20T05:50:00.000Z

| | |
|--|--|
| Feature | `tai-san-ai` |
| Title | [Mobile] Camera AI detect sheet |
| Role | `review` · `/agent-review-mobile` |
| packKind | `sheet` |
| changeScope | `new_page` |
| formPattern | detect (Pattern B) |
| verdict | **fix_gaps** |
| prior QA | **FAIL** · `task_81fe2ee0` |
| prior Dev | **PASS** · T-IOS + T-AND · `task_b7f9aa4a` |

## review_confirm

**fix_gaps** (autoApprove ON) — không chặn DoR review; feature **chưa** ship-ready.

| Gate | Result |
|------|--------|
| Spec chain (analy→PO→Design→SA→TL) | **PASS** · compact aligned · UNCLEAR none · SCORE ẩn detect closed |
| Dev dual (iOS/Android) | **PASS** prior · xcodegen + assembleDebug · Step 4b N/A · **cấm** re-build @ review |
| QA e2e + store | **FAIL** · A3/P6 missing · visual SKIP · store skip |
| Visual vs prototype | **N/A** (no CORE PNG · GAP-MOB-E2E-VIS-01) |
| ERP / mfeStdUrl / invent | **PASS** (OUT respected across roles) |

## Spec / design / SA / TL alignment

- Sheet `#sc-tai-san-ai` · AA-01..AA-09 · Pattern B · route `/tai-san/ai`
- APIs: uploads init+object · POST detect-assets · road-routes/search · opt sessions/nearby · **cấm ERP.***
- SCORE % **OUT** detect · HITL sibling `tai-san-ai-hitl`
- route_a: hub `#tile-ai` toast→push · tabs none
- AA-07 nearby soft optional deferred — accepted debt

## Dev (code DoR)

- T-IOS-TAI-SAN-AI / T-AND-TAI-SAN-AI: **PASS** (prior compact)
- BFF catch-all proxy · **cấm** invent controller / Excel / overwrite AssetAi
- Confirm/Dismiss OUT → sibling enqueue only

## QA gaps (blocking ship)

| GAP | Severity | Evidence | Action |
|-----|----------|----------|--------|
| GAP-QA-E2E-FLOW-01 | P0 | auto-gen yaml ≠ hub `#tile-ai`→`#sc-tai-san-ai`; Maestro assert `sc-home` FAIL post-login | Fix Maestro flow (peer asset-ai) · Pending capture |
| GAP-QA-STORE-01 | P0 | A3-CORE missing | Re-run QA after flow fix · store capture |
| GAP-QA-STORE-03 | P0 | P6 / P6-2 missing | Same |
| GAP-MOB-E2E-VIS-01 | P1 | visual SKIP (no CORE) · **cấm** PASS static | Visual only after CORE PNG |

PASS only: A10-BFF · A11-LAUNCH · A9-LOGIN (PNG 1320×2868). Store capture **skip** (FAIL default).

## Decisions (review)

1. `review_confirm=fix_gaps` — pipeline stop ship; next **qa_fail_rollback** / Pending capture only.
2. **Cấm** mark feature done · **cấm** e2e/start:std/xcodegen/assemble @ review.
3. Dev code **not** rolled back — gaps are E2E/store path, not compile DoR.
4. Sibling `tai-san-ai-hitl` remains enqueue (HITL Confirm OUT).
5. open questions: none · UNCLEAR none.

## Next

| Role | Do |
|------|----|
| QA re-run | Pending capture · peer asset-ai flow · `--bundle-id=com.drvn.rmms.store` · **cấm** CLI ×2 without flow fix |
| Review re-entry | After QA PASS → `review_confirm=done` |

## Cấm

- ERP.* · invent API · mfeStdUrl · yarn start:std · e2e @ review · PASS visual without CORE · completed feature @ QA FAIL

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked contentHash=sha256:tsai-review-fixgaps-20261120a contentHashPrior=sha256:tsai-qa-fail-20261119a -->
