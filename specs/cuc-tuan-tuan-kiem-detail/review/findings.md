# Review — Findings — cuc-tuan-tuan-kiem-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Mobile] Chi tiết phát hiện · Tuần kiểm · Cục |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / launch open) |
| packKind | **`sheet`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_0244e1a9` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_7c763bce` · dual PH-10 + builds PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_b0d2b6f3` · Step 4b **N/A** · solution_confirm approve |
| prior · design | `task_8b7188a3` · dual proto · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Patrol · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-19T03:15:00.000Z` |
| taskId | `task_6e390225` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTuanTuanKiemDetailView` · `CucTuanTuanKiemDetailViewModel` · `FetchPatrolFindingByIdUseCase` · `PatrolDtoMapper.findingDetail` · AppRouter push |
| Android | `CucTuanTuanKiemDetailScreen` · `CucTuanTuanKiemDetailViewModel` · same use case · route detail |
| Domain | `CucTuanTuanKiemDetail` dual · id/code/findingKind/status/hangMuc/kmLabel/side/scope/source/sessionRoute/dueAtLabel/description · hide-null |
| API | `GET patrol/findings/{id}` · BFF catch-all reuse · Retry=same · OUT write/recheck/pinMap |
| skillVersion | agent-review-mobile **2026.11.18.1** |
| prior QA | CAPTURE skip · CORE PNG none · A10-BFF PASS · A11 simctl launch FAIL · GAP-QA-LAUNCH-01 / STORE-03 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — feature không UserDefaults JWT |
| Bearer + `X-Company-Id` via session / interceptor | **PASS** cite — GET by id qua `FetchPatrolFindingByIdUseCase` + session |
| IDOR `{id}` | **PASS** static — id từ list push / deep link · GET same path · không client invent org |
| Location / camera Info.plist + Manifest trên slug | **N/A** — sheet RO · no GPS write / camera |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — EmptyChrome + retry / toast loadError · PH-10 |
| Plaintext token / fork API / ERP.* | **PASS** — API-01 reuse Patrol · **cấm** ERP.* |
| Write / enqueue | **PASS** — GET-only trên detail · **cấm** write / recheck / pinMap |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — live `fetchFindingById` dual · không demoItems/mock |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · CORE sheet **not reached** (simctl launch die) |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| `id` · `code` · `findingKind` · `status` · `hangMuc` | `CucTuanTuanKiemDetail` | same | **OK** |
| `kmLabel` · `side` · `scope` · `source` · `sessionRoute` | same | same | **OK** · km derived |
| `dueAtLabel` · `description` | same | same | **OK** · ICT · hide-null |
| **GAP-TYP-01** / **GAP-TAB-01** | DetailField RO · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| NAV · FIELDS · EMPTY · LOADING | — | — | **BLOCKED** — CORE `qa/screens/` none |
| `#sc-cuc-tuan-tuan-kiem-detail` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype dual Must | dual HTML closed | dual HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tuan-tuan-kiem-detail/CAPTURE.md` · A10 only PASS · PNG CORE none · simctl launch FAIL.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · GAP-QA-LAUNCH-01 · GAP-QA-STORE-03 |
| Landing HTTPS / signup | **N/A** sheet detail |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** — crawl not run · no CORE PNG |
| Disposition | block approve · re-run sau store bundle + launch OK (QA Pending capture) |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA launch / store | 2 | **GAP-QA-LAUNCH-01** · **GAP-QA-STORE-03** |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed |
| P2 Accept | 0 | — |
| Twin | note | `hoat-dong-tuan-tuan-kiem-detail` pending_confirm · **cấm** auto-start |

## review_confirm

**fix_gaps** — **cấm** `done` ship / phase ship green.

Root: `simctl launch` FAIL `org.linmsoft.rmms` · FBSOpenApplicationServiceErrorDomain code=4 → no CORE PNG → vision/store open.

### Scoped next

1. **qa_fail_rollback** · store bundle `com.drvn.rmms.store` + `--skip-start/--skip-build` · ensure sim/app install trước launch.
2. Re-QA từ board **Pending capture** · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.18.1 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-19T03:15:00.000Z · taskId=task_6e390225 · contentHash=sha256:cttkd-detail-review-fixgaps-20261119
