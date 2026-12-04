# Review — Findings — dot-tuan

| Field | Value |
|-------|-------|
| feature | `dot-tuan` |
| title | [Mobile] WaveD Kết ca (hub) |
| role | `review` · `/agent-review-mobile` |
| packKind | `hub` |
| taskId | `task_b77ed998` |
| autoApprove | ON |
| review_confirm | **approve** |
| changeScope | `new_page` |
| route_confirm | `route_a` · `/dot-tuan` → `#sc-dot-tuan` |
| analyHash | `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` |
| designHash | `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` |
| bffHash | `sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-20T03:23:00.000Z` |

## Verdict

- **Code DoR PASS** (dual hub) · design/SA/TL/Dev inventory aligned · WaveDHubPage RO · **≠** Activity.
- **QA e2e FAIL** cited (A11) — root = launch bundle mismatch + Android adb empty · **not** product hub logic.
- Path = **review-code** (visual SKIP · no CORE PNG) · `review_confirm=approve` (autoApprove=ON).
- Must dưới đây → Capture / e2e harness — **cấm** re-e2e trong role này.

## Scope check

| Gate | Result |
|------|--------|
| changeScope=new_page hub only | PASS · no typed CRUD / FilterBar / PUT/POST on hub |
| API-01 GET patrol/sessions | PASS · `self` · `pageSize=50` · `patrolType=Tuần đường` · first `isActive` → card RO |
| Zones `#sc-dot-tuan` | PASS · loading / empty / error+retry / session-card · btn-close/petitions/inspect |
| Kit dual | PASS · LinmTopBar · EmptyChrome · Primary/Secondary · Badge · Toast |
| CTA | PASS · close/petitions → sibling toast · inspect → tuan-kiem · Back→tuan-duong |
| OUT locked | PASS · no invent DotTuanController · no ERP.* · no mfeStdUrl · no fake session · Step 4b SKIP |
| Peer | PASS · cite tuan-duong / NhatKy · **≠** Activity · **cấm** overwrite |
| Hash chain | PASS · analy/design/bff match priors · hashSkip=yes |
| Dev builds | PASS (cited) · iOS xcodegen+xcodebuild · Android assembleDebug · BFF |
| QA e2e ×1 | **FAIL** A11 · A10 PASS · A9/A3/P6 SKIP · visual SKIP |

## Code spot-check

| Platform | Path | Notes |
|----------|------|-------|
| iOS | `Presentation/Features/DotTuan/DotTuan{View,ViewModel,UiState}.swift` | a11y `sc-dot-tuan` / `session-card` / `card-*` / `btn-close|petitions|inspect` · live GET only · toast.loadFail |
| Android | `…/feature/dottuan/DotTuan{Screen,ViewModel,UiState}.kt` | `testTag` parity · same resolve/empty/error · CTA toast sibling |
| Deep link | iOS `FeatureDeepLink.isDotTuan` · Android `AppDeepLinkTarget.DotTuan` | `/dot-tuan` · field stack |
| Bundle | installed `com.drvn.rmms.store` | e2e CLI wrongly launches `org.linmsoft.rmms` |

## Findings

| ID | Sev | Area | Finding | Owner next |
|----|-----|------|---------|------------|
| GAP-QA-E2E-MOB-02 | **Must** | e2e harness | CLI/simctl launches `org.linmsoft.rmms` · installed `com.drvn.rmms.store` · Android adb empty → A11 FAIL · CORE PNG missing | Capture / e2e config — set appId=`com.drvn.rmms.store` · attach emulator · **cấm** đổi product bundle |
| GAP-MOB-E2E-VIS-01 | **Should** | visual | Align UX BLOCKED (no A3/P6 CORE PNG) | Pending capture sau fix A11 |
| DEBT-DT-SIBLING-01 | Nice | sibling | btnClose/btnPetitions toast-only until ket-ca / kien-nghi land | sibling packs · pending_confirm |

## Align UX

| Pair | Verdict | Notes |
|------|---------|-------|
| Code ↔ design zones | **PASS** (static) | zone ids + kit match design-compact DES-MOB-DT-HUB |
| A3-CORE ↔ prototype iOS | **BLOCKED** | no PNG · cite QA |
| P6-CORE ↔ prototype Android | **BLOCKED** | no PNG · cite QA |

## Cấm

- re-e2e / Maestro / xcodebuild / assemble / start:std trong review
- mfeStdUrl · ERP.* · invent ctrl · fake session · gộp sibling screen
- start role khác trong task (**GAP-PKT-ROLE-01**)

## Handoff

- Compact: `handoff/review-compact.md`
- Next: pipeline implement chain complete · Capture pending sau fix GAP-QA-E2E-MOB-02 · siblings enqueue only
