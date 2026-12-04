# Review — Findings — cuc-mang-luoi-detail

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Mobile] Chi tiết tuyến · Mạng lưới |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`sheet`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_13698443` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_e4cbed69` · dual build PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_cd50b533` · Step 4b **N/A** · solution_confirm approve |
| prior · design | `task_e3e789c1` · demo-parity Must closed (proto) · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-18T17:52:43.000Z` |
| taskId | `task_9a1d5bc3` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucMangLuoiDetailView` · `CucMangLuoiDetailViewModel` · `FetchRoadRouteByIdUseCase` · toast loadFail |
| Android | `CucMangLuoiDetailScreen` · `CucMangLuoiDetailViewModel` · same use case · `LoginToastHub` |
| Domain | `RoadRouteDetail` dual · fields id/code/name/routeKind/roadClass/parent*/notes |
| API | `GET integration/road-routes/{id}` · Retry=same · OUT write |
| skillVersion | agent-review-mobile **2026.11.15.2** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11 launch FAIL |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (app-wide Keychain / EncryptedSharedPreferences) | **PASS** cite — feature không UserDefaults JWT |
| Bearer + `X-Company-Id` via session / interceptor | **PASS** cite — GET by id qua use case + session |
| IDOR `{id}` | **PASS** static — id từ route param · GET same path · không client invent org |
| Location / camera Info.plist + Manifest trên slug | **N/A** — sheet RO · SA offline GPS/camera n/a |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — toast `cuc.mangLuoi.detail.toast.loadFail` only |
| Plaintext token / fork API / ERP.* | **PASS** — API-01 reuse · **cấm** ERP.* |
| Write / enqueue | **PASS** — GET-only |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — live `fetchById` dual · **không** demoItems |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · CORE sheet **not reached** (launch FAIL) |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| `id` · `code` · `name` · `routeKind` · `roadClass` | `RoadRouteDetail` | same | **OK** |
| `parentCode` · `parentName` · `notes` | same | same | **OK** |
| `parentDisplay` / `notesDisplay` conditional hide | same | same | **OK** |
| **GAP-TYP-01** / **GAP-TAB-01** | label 13 / value ≥16 · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| NAV · FIELDS · EMPTY · LOADING | — | — | **BLOCKED** — PNG empty |
| `#sc-cuc-mang-luoi-detail` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype demo-parity Must | dual HTML closed | dual HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-mang-luoi-detail/CAPTURE.md` · `manifest.json` `ok:false` · `qa/screens/` empty.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · GAP-QA-STORE-01 · GAP-QA-STORE-03 |
| Landing HTTPS / signup | **N/A** sheet detail |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** — crawl not run · no PNG |
| Disposition | block approve · re-run sau bundle fix (QA Pending capture) |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA store / e2e | 3 | **GAP-QA-STORE-01** · **GAP-QA-STORE-03** · **GAP-QA-E2E-02** |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed |
| P2 Accept | 0 | — |

## review_confirm

**fix_gaps** — **cấm** `done` / phase=done.

Root: CLI launch bundle `org.linmsoft.rmms` ≠ sim installed `com.drvn.rmms.store` → capture skip → CORE vision open.

### Scoped next

1. **qa_fail_rollback** · fix launch bundle-id (e2e-qa-mobile / worker default → `com.drvn.rmms.store` hoặc match installed).
2. Re-run capture từ board **Pending capture** · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-18T17:52:43.000Z · taskId=task_9a1d5bc3 · contentHash=sha256:cuc-mang-luoi-detail-review-fixgaps-20261118
