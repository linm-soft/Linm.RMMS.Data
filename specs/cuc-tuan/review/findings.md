# Review — Findings — cuc-tuan

| Field | Value |
|-------|-------|
| feature | `cuc-tuan` |
| title | [Mobile] Hoạt động Tuần đường và Tuần kiểm đường bộ (hub) |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`hub`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_df652e5d` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_35356a78` · dual hub + gates PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_40ffc571` · Step 4b **N/A** · BFF none · solution_confirm approve |
| prior · design | `task_9b671d64` · dual proto · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** on hub |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-19T03:45:00.000Z` |
| taskId | `task_b3321206` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTuanView` · `CucTuanViewModel` · `CucTuanLookup` · auth gate · 2 HubTile → sibling lists · no API |
| Android | `CucTuanScreen` · `CucTuanViewModel` · same LOOKUP · SessionState login |
| Domain | LOOKUP static · patrolTitle · tileRoad/Inspect + subs · **cấm** invent tile 3+ / hub API |
| API | none · BFF none · Step 4b N/A · tiles → `cuc-tuan-tuan-duong` / `cuc-tuan-tuan-kiem` |
| skillVersion | agent-review-mobile **2026.11.18.1** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11/A9/A3/P6 FAIL · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — hub không JWT/UserDefaults · session gate only |
| Bearer + `X-Company-Id` | **N/A** — no network on hub |
| IDOR / invent org | **PASS** — no `{id}` fetch · LOOKUP local |
| Location / camera Info.plist + Manifest trên slug | **N/A** — hub · GPS/camera n/a (SA) |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — none in CucTuan/* |
| Plaintext token / fork API / ERP.* | **PASS** — **cấm** ERP.* · no API path |
| Write / enqueue | **PASS** — nav sibling only · no queue |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — LOOKUP SSOT khớp compact real-data §B · 2 tiles live BY-URL sibling |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · hub CORE **not reached** (adb empty · early-stop) · hub API N/A by design |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| patrolTitle · navBack | `CucTuanLookup` | same strings | **OK** |
| patrolRoad / Sub · patrolInspect / Sub | same | same | **OK** |
| intents appear/back/tileRoad/tileInspect | same | same | **OK** |
| auth nextPath `/cuc/tuan` (+ sibling paths) | same | same | **OK** |
| API DTO | none | none | **N/A** |
| **GAP-TYP-01** / **GAP-TAB-01** | HubTile×2 · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT | — | — | **BLOCKED** — `qa/screens/` empty |
| `#sc-cuc-tuan` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype dual | HTML closed | HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tuan/CAPTURE.md` · `manifest.json` `ok:false` · PNG none.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · store_capture=skip (implicit GAP-QA-STORE) |
| Landing HTTPS / signup | **N/A** hub · family-1 |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** — crawl not run · no PNG |
| Disposition | block approve · re-run sau Pixel_2 adb + store bundle (QA Pending capture) |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA store / e2e | 1 | **GAP-QA-E2E-MOB-02** (adb empty · early-stop) |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed (LOOKUP SSOT) |
| P2 Accept | 0 | — |
| STATUS debt | 0 | Tasks QA already **FAIL** · review = fix_gaps |

## review_confirm

**fix_gaps** — **cấm** `done` ship / phase=ship.

Root: `adb devices` empty (**GAP-QA-E2E-MOB-02**) → early-stop A11/A9/A3/P6 → no CORE PNG → vision/store open (**GAP-MOB-E2E-VIS-01**). A10-BFF PASS. Dev dual compile PASS (cite · **cấm** rebuild @ review). Pipeline compact chain consistent (inventory · zones · api — · twin pending).

### Scoped next

1. **qa_fail_rollback** · boot Pixel_2/AVD · `adb devices` online · store bundle `com.drvn.rmms.store`.
2. Re-QA từ board **Pending capture** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.
4. Twin `hoat-dong-tuan` vẫn `pending_confirm` · **cấm** auto start · **cấm** invent tile 3+ · **cấm** gộp list/detail · **cấm** ERP.* / mfeStdUrl.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.18.1 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-19T03:45:00.000Z · taskId=task_b3321206 · contentHash=sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa+review-fixgaps
