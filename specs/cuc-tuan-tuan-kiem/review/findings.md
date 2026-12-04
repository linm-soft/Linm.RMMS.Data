# Review — Findings — cuc-tuan-tuan-kiem

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] Cục — Tuần kiểm (list RO) |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`list`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_3a06f891` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_b5bd95de` · dual list + session gate PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_d6559b25` · Step 4b **N/A** · GET patrol/* · solution_confirm approve |
| prior · design | `task_8e3dd5cf` · dual proto · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · proxy `mobile-bff/api/v1` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-19T02:45:00.000Z` |
| taskId | `task_755a0852` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | dual list `#sc-cuc-tuan-tuan-kiem` · PH-00..05 · session gate · pageSize 20 · live GET |
| Android | same zones · twin shared_action · journal static · detail nav-only stub |
| Domain | GET `patrol/sessions?patrolType=Tuần kiểm` + `findings?sessionId=` + `reviewed-journal-lines` · **cấm** mock |
| API | BFF proxy only · Step 4b N/A · **cấm** invent path / findings-without-session |
| skillVersion | agent-review-mobile **2026.11.18.1** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11+ early-stop · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — list dùng SessionController / login gate · không plaintext JWT trong feature |
| Bearer + `X-Company-Id` | **PASS** — BFF client shared · **cấm** invent path |
| IDOR / invent org | **PASS** — list RO · không embed GET `{id}` trong pack |
| Location / camera Info.plist + Manifest trên slug | **N/A** — SA GPS/Camera n/a |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — empty/error + toast · không modal invent |
| Plaintext token / fork API / ERP.* | **PASS** — **cấm** ERP.* · path patrol/* only |
| Write / enqueue | **PASS** — RO list · no POST/PUT/DELETE |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — Dev compact live GET §B · fail→empty/error+retry · **cấm** mock rows |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · CORE `#sc-cuc-tuan-tuan-kiem` **not reached** (adb early-stop) |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| session picker | GET sessions `Tuần kiểm` | same | **OK** (Dev cite) |
| finding row · code·hangMuc·kind·status·km·due | §B findings | same | **OK** |
| journal · kind·narrative·review·at·km | static lines | same | **OK** |
| pageSize | 20 | 20 | **OK** |
| session gate | HARD · no findings w/o sessionId | same | **OK** |
| **GAP-TYP-01** / **GAP-TAB-01** | List/Chip/Empty/Pager · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| PH-00..05 · `#sc-cuc-tuan-tuan-kiem` | — | — | **BLOCKED** — `qa/screens/` empty |
| A3-CORE / P6-CORE | not reached | adb empty | **FAIL** cite QA |
| Prototype dual | HTML closed | HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tuan-tuan-kiem/CAPTURE.md` · `manifest.json` `ok:false` · PNG none.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · GAP-QA-STORE-01 · GAP-QA-STORE-03 |
| Landing HTTPS / signup | **N/A** · family-1 list RO |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** — crawl not run · no PNG |
| Disposition | block approve · re-run sau store bundle + adb (QA Pending capture) |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA store / e2e | 2 | **GAP-QA-E2E-MOB-02** · **GAP-QA-STORE-01/03** |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed (live use case) |
| P2 Accept | 0 | — |
| STATUS debt | 0 | QA task **failed** · pipeline cite compact exists |
| Dev debt (Accept) | 2 | detail sibling stub · TrangChu tile toast-only (hub HARD) |

## review_confirm

**fix_gaps** — **cấm** `done` ship / phase=ship green.

Root: `adb devices` empty · Pixel_2 AVD died (**GAP-QA-E2E-MOB-02**) → early-stop → no CORE PNG → vision/store open (**GAP-MOB-E2E-VIS-01**).

Impl static review: dual list + session gate + GET §B + pageSize 20 + empty/retry + twin deep link + journal static + **cấm** ERP/mfe — **PASS** on Dev compact cite; runtime unproven.

### Scoped next

1. **qa_fail_rollback** · boot Pixel_2/AVD · `adb devices` online · đủ RAM · keep store bundle `com.drvn.rmms.store`.
2. Re-QA từ board **Pending capture** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.
4. Debt Accept: detail sibling + hub tile — **không** block re-QA.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.18.1 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-19T02:45:00.000Z · taskId=task_755a0852 · contentHash=sha256:cttk-review-fixgaps-20261119-024500
