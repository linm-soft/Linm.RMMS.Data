# Review — Findings — ban-do-tuan

> Status: **confirmed** · writtenAt `2026-11-19T03:10:00.000Z` · task `task_cabeeb04`  
> Skill: `/agent-review-mobile` · packKind=`map` · autoApprove=ON · **cấm** e2e/build ở role này

| | |
|--|--|
| Feature | `ban-do-tuan` |
| Title | [Mobile] ban-do-tuan |
| Role | `review` |
| review_confirm | **approve** |
| changeScope | `new_page` · map-only |
| contentHash | `sha256:ban-do-tuan-control-hint-20261118` |
| prior QA | `failed` · A11-LAUNCH (harness) · A10-BFF PASS · visual BLOCKED |

## Verdict

**approve** — dual native BanDoTuan khớp design/SA/TL/dev compact (zones BDT-00..11 · OMS map AC · cấm Fit/OSM/invent/ERP). Dev build PASS (iOS/Android/BFF). Residual **GAP-QA-E2E-01** = e2e harness bundleId (không phải defect feature code) → Pending capture sau fix harness; **cấm** re-e2e trong review.

## Checklist (code · compact prior)

| Gate | Result | Notes |
|------|--------|-------|
| Dual chrome | PASS | iOS `leadingText` back · Android `ArrowBack` icon · same zones |
| Host / a11y | PASS | `#sc-ban-do-tuan` · `map-bdt-host` · `mb-clip`/`mb-sat`/`mb-locate` · `btn-pin-here` · `lg-*` · `btn-map-back`/`btn-map-checkin` |
| Basemap + locate | PASS | clip·sat only · locate `followToken` · **no** mb-fit chip · **no** OSM.org |
| Chainage | PASS | Ghim → GPS + snap + opt `FetchGisChainageUseCase` · POST = sibling handoff sheet |
| API reuse | PASS | sessions · overlay UC · tiles template · **no** invent ban-do-tuan path / drawings / asset geojson |
| Peer reuse | PASS | PatrolMap models/UC · hub CTA `ban-do-tuan` · peer `patrol-map` kept |
| Route | PASS | iOS AppRouter nav · Android `composable("ban-do-tuan")` · back pop |
| Toast / map open | PASS | session/toast hub · map không dismiss on err |
| QA e2e | FAIL (harness) | A11 simctl launched `org.linmsoft.rmms` on iOS · product bundle `com.drvn.rmms.store` (iOS+Android applicationId) |
| Visual CORE | BLOCKED | no PNG · deferred Pending capture |

## Findings

| id | sev | area | note | action |
|----|-----|------|------|--------|
| REV-BDT-01 | — | code | Dual MapLibre BanDoTuan + peer reuse · DoR map PASS | none |
| GAP-QA-E2E-01 | P1 harness | e2e | A11 wrong package on iOS sim · screens empty · visual blocked | fix e2e launch bundle → `com.drvn.rmms.store` · Pending capture (QA/Capture only) |

**P0 feature code:** none  
**fix_gaps (product):** none

## Evidence paths

- iOS: `Linm.RMMS.Mobile.iOS/Presentation/Features/BanDoTuan/*`
- Android: `…/presentation/feature/bandotuan/*`
- Bundle: iOS `PRODUCT_BUNDLE_IDENTIFIER=com.drvn.rmms.store` · Android `applicationId=com.drvn.rmms.store`
- QA: `qa/scenarios.md` · `handoff/qa-compact.md` · store CAPTURE FAIL
- Prior: `handoff/{design,sa,team_lead,dev,qa}-compact.md`

## review_confirm

- Gate: **approve** (autoApprove=ON)
- Residual: GAP-QA-E2E-01 → Capture/QA harness — **không** block code handoff
- Next: pipeline review **confirmed** · e2eQa queued chỉ `/agent-qa*` sau fix harness (không chạy ở task này)

## Cấm

- ERP.* · invent API · yarn build/e2e/start:std · Step 4b/migration · start role khác trong task này
