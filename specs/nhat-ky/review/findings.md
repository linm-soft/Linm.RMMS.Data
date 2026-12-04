# Review — Findings — nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| title | [Mobile] Sổ nhật ký (hub) |
| role | `review` · `/agent-review-mobile` |
| packKind | `hub` |
| taskId | `task_ffec8d24` |
| autoApprove | ON |
| review_confirm | **approve** |
| changeScope | `new_page` |
| route_confirm | `route_a` · `/nhat-ky` → `#sc-nhat-ky` |
| contentHash | `sha256:nhat-ky-control-hint-20261120` |
| bffContentHash | `sha256:nhat-ky-bff-20261120` |
| analyHash | `sha256:nhat-ky-control-hint-20261120` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T08:20:00.000Z` |

## Verdict

- **Code DoR PASS** (dual hub resolver) · design/SA/TL/Dev inventory aligned · **≠** cong-viec-nhat-ky.
- **QA e2e FAIL** cited (A11) — root = launch id mismatch, **not** product hub logic.
- `review_confirm=approve` (autoApprove=ON) · Must dưới đây → Capture / e2e harness — **cấm** re-e2e trong role này.

## Scope check

| Gate | Result |
|------|--------|
| changeScope=new_page hub only | PASS · no typed CRUD / FilterBar / journal POST on hub |
| API-01 GET patrol/sessions | PASS · `self` · `pageSize=50` · `patrolType=Tuần đường` · first `isActive` |
| Zones `#sc-nhat-ky` | PASS · loading / empty+`btn-back-patrol` / loadError+retry / hit toast+replace |
| Kit dual | PASS · EmptyChrome · Primary/Secondary · Toast |
| OUT locked | PASS · no invent NhatKyController · no ERP.* · no mfeStdUrl · no fake session · Step 4b SKIP |
| Peer | PASS · cite web-rmms-cam-journal · **≠** cong-viec-nhat-ky |
| Hash chain | PASS · analy/control-hint / bff hashes match priors |
| Dev builds | PASS (cited) · iOS xcodegen+xcodebuild · Android assembleDebug · BFF |
| QA e2e ×1 | **FAIL** A11 · A10 PASS · A9/A3/P6 SKIP · visual BLOCKED |

## Code spot-check

| Platform | Path | Notes |
|----------|------|-------|
| iOS | `Presentation/Features/NhatKy/NhatKyView.swift` · `NhatKyViewModel.swift` | a11y `sc-nhat-ky` / `loading` / `empty` / `btn-back-patrol` / `loadError` / `btn-retry` · live GET only |
| Android | `…/feature/nhatky/NhatKyScreen.kt` · `NhatKyViewModel.kt` | `testTag` parity · same resolve/hit/miss/error |
| Bundle | `PRODUCT_BUNDLE_IDENTIFIER=com.drvn.rmms.store` | matches installed sim app · e2e CLI wrongly launches `org.linmsoft.rmms` |

## Findings

| ID | Sev | Area | Finding | Owner next |
|----|-----|------|---------|------------|
| GAP-QA-E2E-LAUNCH-01 | **Must** | e2e harness | CLI/simctl launches `org.linmsoft.rmms` · installed `com.drvn.rmms.store` → A11 FAIL · CORE PNG missing | Capture / e2e config — set appId=`com.drvn.rmms.store` · **cấm** change product bundle to linmsoft for this fail |
| GAP-MOB-E2E-VIS-01 | **Should** | visual | Align UX BLOCKED (no A3/P6 CORE PNG) | Pending capture sau fix A11 |
| DEBT-NK-SESSION-01 | Nice | sibling | Hit path toast stub until `nhat-ky-session` ships | sibling feature · pending_confirm |

## Align UX

| Pair | Verdict | Notes |
|------|---------|-------|
| Code ↔ design zones | **PASS** (static) | zone ids + kit match design-compact |
| A3-CORE ↔ prototype iOS | **BLOCKED** | no PNG · cite QA |
| P6-CORE ↔ prototype Android | **BLOCKED** | no PNG · cite QA |

## Cấm

- re-e2e / Maestro / xcodebuild / assemble / start:std trong review
- mfeStdUrl · ERP.* · invent ctrl · fake session · gộp sibling screen
- start role khác trong task (**GAP-PKT-ROLE-01**)

## Handoff

- Compact: `handoff/review-compact.md`
- Next: pipeline complete for implement chain · Capture pending sau fix GAP-QA-E2E-LAUNCH-01 · siblings enqueue only
