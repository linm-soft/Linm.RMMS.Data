# Review — Findings — cuc-tai-san-tra-cuu-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | [Mobile] Chi tiết tài sản · Tra cứu |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`sheet`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_0245ad37` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_6eb72809` · dual + BFF build PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_38299536` · Step 4b **N/A** · solution_confirm approve |
| prior · design | `task_5bcc5388` · demo-parity Must closed (proto) · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-18T23:10:00.000Z` |
| taskId | `task_f477296e` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTaiSanTraCuuDetailView` · `CucTaiSanTraCuuDetailViewModel` · `FetchRoadAssetByIdUseCase` · toast `assetSearch.detail.toast.loadFail` |
| Android | `CucTaiSanTraCuuDetailScreen` · `CucTaiSanTraCuuDetailViewModel` · same use case · toast hub |
| Domain | `AssetDetail` dual · id/code/name/typeLabel/route/kmText/statusLabel/gps/lat/lng/updatedText · hide-null |
| API | `GET asset/road-assets/{id}` · BFF `RoadAssetsMobileController.GetById` · Retry=same · pinMap local · OUT write |
| skillVersion | agent-review-mobile **2026.11.15.2** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11+ abort · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (app-wide Keychain / EncryptedSharedPreferences) | **PASS** cite — feature không UserDefaults JWT |
| Bearer + `X-Company-Id` via session / interceptor | **PASS** cite — GET by id qua `FetchRoadAssetByIdUseCase` + session |
| IDOR `{id}` | **PASS** static — id từ route/list push · GET same path · không client invent org |
| Location / camera Info.plist + Manifest trên slug | **N/A** — sheet RO · GPS display-only · pinMap nav only |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — toast loadFail only · EmptyChrome + retry |
| Plaintext token / fork API / ERP.* | **PASS** — API-01 reuse BFF · **cấm** ERP.* |
| Write / enqueue | **PASS** — GET-only trên detail |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — live `fetchById` dual · ViewModel không demoItems |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · CORE sheet **not reached** (no emulator / abort) |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| `id` · `code` · `name` · `typeLabel` · `route` · `kmText` | `AssetDetail` | same | **OK** |
| `statusLabel` · `gpsText` · `lat` · `lng` · `updatedText` | same | same | **OK** · updated hide when wire omit |
| hide-null · name hide =code · `hasCoords` pin gate | same | same | **OK** |
| **GAP-TYP-01** / **GAP-TAB-01** | DetailField RO · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| NAV · FIELDS · PIN · EMPTY · LOADING | — | — | **BLOCKED** — `qa/screens/` empty |
| `#sc-cuc-tai-san-tra-cuu-detail` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype demo-parity Must | dual HTML closed | dual HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tai-san-tra-cuu-detail/CAPTURE.md` · `manifest.json` `ok:false` · PNG none.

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
| Disposition | block approve · re-run sau emulator boot (QA Pending capture) |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA store / e2e | 3 | **GAP-QA-E2E-MOB-02** · **GAP-QA-STORE-01** · **GAP-QA-STORE-03** |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed |
| P2 Accept | 0 | — |
| STATUS debt | 1 | Pipeline QA was marked confirmed while task FAIL — corrected to **failed** |

## review_confirm

**fix_gaps** — **cấm** `done` / phase=done.

Root: `adb devices` empty · e2e-qa-mobile abort sau A10-BFF → no CORE PNG → vision/store open.

### Scoped next

1. **qa_fail_rollback** · boot Pixel_2/AVD · `adb devices` online.
2. Re-QA từ board **Pending capture** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-18T23:10:00.000Z · taskId=task_f477296e · contentHash=sha256:road-assets-id+mobile-bff-getbyid+dual-ph10-20261119+review-fixgaps
