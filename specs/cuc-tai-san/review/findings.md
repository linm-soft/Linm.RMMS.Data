# Review — Findings — cuc-tai-san

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san` |
| title | [Mobile] Quản lý tài sản kết cấu hạ tầng (hub) |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`hub`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_ab6f36b5` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_9073ef7a` · dual hub + gates PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_4ff8cb7c` · Step 4b **N/A** · BFF none · solution_confirm approve |
| prior · design | `task_dd86f308` · dual proto · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** on hub |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-19T02:15:00.000Z` |
| taskId | `task_83932f7e` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTaiSanView` · `CucTaiSanViewModel` · `CucTaiSanLookup` · auth gate · tile toast placeholder · CTA → tra-cuu |
| Android | `CucTaiSanScreen` · `CucTaiSanViewModel` · same LOOKUP · SessionState login · LoginToastHub |
| Domain | LOOKUP static · assetTitle · 6 tiles · pendingCopy · assetSearch · **cấm** API / invent tile routes |
| API | none · BFF none · Step 4b N/A · search → `cuc-tai-san-tra-cuu` (sibling) |
| skillVersion | agent-review-mobile **2026.11.15.2** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11/A9/A3/P6 FAIL · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — hub không JWT/UserDefaults · session gate only |
| Bearer + `X-Company-Id` | **N/A** — no network on hub |
| IDOR / invent org | **PASS** — no `{id}` fetch · LOOKUP local |
| Location / camera Info.plist + Manifest trên slug | **N/A** — hub · GPS/camera n/a (SA) |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — none in CucTaiSan/* · toast info only |
| Plaintext token / fork API / ERP.* | **PASS** — **cấm** ERP.* · no API path |
| Write / enqueue | **PASS** — tiles placeholder toast · no queue |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — LOOKUP SSOT khớp compact real-data §B · không invent tile BY-URL |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · hub CORE **not reached** (adb empty · early-stop) · hub API N/A by design |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| assetTitle · navBack · assetSearch | `CucTaiSanLookup` | same strings | **OK** |
| tile road..other · pendingCopy | same | same | **OK** |
| atgt/other subtitle LOOKUP | same | same | **OK** |
| focus parse · scrollTileId | same | same | **OK** |
| API DTO | none | none | **N/A** |
| **GAP-TYP-01** / **GAP-TAB-01** | HubTile + CTA · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| LAY-ASSET · PH-HUB · tiles · CTA | — | — | **BLOCKED** — `qa/screens/` empty |
| `#sc-cuc-tai-san` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype dual | HTML closed | HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tai-san/CAPTURE.md` · `manifest.json` `ok:false` · PNG none.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · GAP-QA-STORE-01 · GAP-QA-STORE-03 (implicit · store_capture=skip) |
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
| QA store / e2e | 2 | **GAP-QA-E2E-MOB-02** · **GAP-QA-STORE-01/03** |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed (LOOKUP SSOT) |
| P2 Accept | 0 | — |
| STATUS debt | 0 | Tasks QA already **FAIL** · pipeline step 5 was **confirmed** → leave cite; review = fix_gaps |

## review_confirm

**fix_gaps** — **cấm** `done` ship / phase=ship.

Root: `adb devices` empty (**GAP-QA-E2E-MOB-02**) → early-stop A11/A9/A3/P6 → no CORE PNG → vision/store open (**GAP-MOB-E2E-VIS-01**). A10-BFF PASS. Dev dual compile PASS (cite · **cấm** rebuild @ review).

### Scoped next

1. **qa_fail_rollback** · boot Pixel_2/AVD · `adb devices` online · store bundle `com.drvn.rmms.store`.
2. Re-QA từ board **Pending capture** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.
4. Twin `hoat-dong-tai-san` vẫn `pending_confirm` · **cấm** auto start · **cấm** invent 6 tile routes · **cấm** gộp AssetHub*.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-19T02:15:00.000Z · taskId=task_83932f7e · contentHash=sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522+review-fixgaps
