# Review — Findings — cuc-tuan-tuan-duong

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] Cục — Tuần đường (list RO) |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** approve khi CORE vision / store open) |
| packKind | **`list`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_fe40e2eb` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_85a62abe` · dual list + gates PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_0b0ff9a4` · Step 4b **N/A** · GET patrol/sessions · solution_confirm approve |
| prior · design | `task_e5d7a856` · dual proto · design_confirm approve |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · proxy `mobile-bff/api/v1` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE roleOnly) |
| updatedAt | `2026-11-19T00:07:49.000Z` |
| taskId | `task_d61f493c` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucTuanTuanDuongView` · `CucTuanTuanDuongViewModel` · `FetchPatrolRoadSessionsUseCase` · pageSize 20 · live-only |
| Android | `CucTuanTuanDuongScreen` · `CucTuanTuanDuongViewModel` · same use case · `PatrolDtoMapper.roadRow` |
| Domain | GET `patrol/sessions?patrolType=Tuần đường` · search · page · pageSize 20 · **cấm** demoItems |
| API | BFF proxy only · Step 4b N/A · detail toast stub → sibling |
| skillVersion | agent-review-mobile **2026.11.15.2** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11+ early-stop · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — list dùng SessionController / login gate · không plaintext JWT trong feature |
| Bearer + `X-Company-Id` | **PASS** — BFF client shared · **cấm** invent path |
| IDOR / invent org | **PASS** — list RO · không embed GET `{id}` trong pack |
| Location / camera Info.plist + Manifest trên slug | **N/A** — SA GPS/Camera n/a |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — empty/error + toast · không modal invent |
| Plaintext token / fork API / ERP.* | **PASS** — **cấm** ERP.* · path `patrol/sessions` only |
| Write / enqueue | **PASS** — RO list · no POST/PUT/DELETE |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — `FetchPatrolRoadSessionsUseCase` live-only · fail→empty/error+retry · **cấm** mock rows |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · CORE `#sc-cuc-tuan-tuan-duong` **not reached** (adb early-stop) |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| id · code · route · status | `CucTuanTuanDuongRow` | same | **OK** |
| dateLabel · userLabel · kmLabel | same · mapper fromKm/toKm/assigneeCode | same | **OK** |
| pageSize | 20 | `PAGE_SIZE=20` | **OK** |
| patrolType | `"Tuần đường"` | same | **OK** |
| **GAP-TYP-01** / **GAP-TAB-01** | List/Chip/Empty/Pager · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| PH-01..05 · `#sc-cuc-tuan-tuan-duong` | — | — | **BLOCKED** — `qa/screens/` empty |
| A3-CORE / P6-CORE | not reached | adb empty | **FAIL** cite QA |
| Prototype dual | HTML closed | HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/cuc-tuan-tuan-duong/CAPTURE.md` · `manifest.json` `ok:false` · PNG none.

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
| STATUS debt | 1 | Pipeline QA was **confirmed** while task FAIL — corrected to **failed** |
| Dev debt (Accept) | 2 | detail sibling toast stub · cuc-tuan hub tile deferred |

## review_confirm

**fix_gaps** — **cấm** `done` / phase=ship.

Root: `adb devices` empty · Pixel_2 AVD died (**GAP-QA-E2E-MOB-02**) → early-stop → no CORE PNG → vision/store open (**GAP-MOB-E2E-VIS-01**).

Impl static review: dual list + GET §B + pageSize 20 + empty/retry + twin deep link + **cấm** ERP/mfe — **PASS** on code cite; runtime unproven.

### Scoped next

1. **qa_fail_rollback** · boot Pixel_2/AVD · `adb devices` online · đủ RAM · keep store bundle `com.drvn.rmms.store`.
2. Re-QA từ board **Pending capture** · `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** CLI lần 2 trong QA task đã FAIL.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align + optional crawl) · Dev scoped **chỉ** nếu align Must mở sau shots.
4. Debt Accept: detail sibling + cuc-tuan hub tile — **không** block re-QA.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-19T00:07:49.000Z · taskId=task_d61f493c · contentHash=sha256:cttd-review-fixgaps-20261119-000749
