# Review — Findings — hoat-dong-ke-hoach

| Field | Value |
|-------|-------|
| feature | `hoat-dong-ke-hoach` |
| title | [Mobile] Kế hoạch bảo trì (hub · hoạt động) |
| this role | `review` · `/agent-review-mobile` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** (autoApprove=ON · **cấm** ship khi CORE vision / e2e open) |
| packKind | **`hub`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở role này |
| prior · qa | `task_0b9a2746` · verdict **FAIL** · compact `handoff/qa-compact.md` |
| prior · dev | `task_65a43ab0` · dual hub + build PASS · compact `handoff/dev-compact.md` |
| prior · sa | `task_309fbf8c` · Step 4b **N/A** · BFF none · solution_confirm approve |
| prior · design | `task_65f8e5f1` · dual proto · design_confirm approve |
| prior · team_lead | `task_17f2e0a6` · T-IOS/T-AND · route_a |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** on hub |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** · prior QA FAIL · Review **không** re-run Maestro / crawl (VERIFY GATE) |
| updatedAt | `2026-11-20T07:05:00.000Z` |
| taskId | `task_720638db` |
| contentHash | `sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `HoatDongKeHoachView` · `ViewModel` · `UiState` · auth gate · kids no-op · parent rowPlan push |
| Android | `HoatDongKeHoachScreen` · `ViewModel` · `UiState` · same LOOKUP · Session login |
| Domain | LOOKUP static · planTitle · zone1..4 · 3 kids ×4 · pendingCopy · **cấm** API |
| API | none · BFF none · Step 4b N/A · planInfo → toast sibling `hoat-dong-ke-hoach-thong-tin` |
| skillVersion | agent-review-mobile **2026.11.15.2** |
| prior QA | CAPTURE skip · PNG none · A10-BFF PASS · A11+ early-stop · GAP-QA-E2E-MOB-02 |

## Security + permission

| Check | Result |
|-------|--------|
| Token store (Keychain / EncryptedSharedPreferences) | **PASS** cite — hub không JWT/UserDefaults · session gate only |
| Bearer + `X-Company-Id` | **N/A** — no network on hub |
| IDOR / invent org | **PASS** — no `{id}` fetch · LOOKUP local |
| Location / camera Info.plist + Manifest trên slug | **N/A** — hub · GPS/camera n/a (SA) |
| `alert` / `UIAlert` / `AlertDialog` trên feature | **PASS** — none in HoatDongKeHoach/* |
| Plaintext token / fork API / ERP.* | **PASS** — **cấm** ERP.* · no API path |
| Write / enqueue | **PASS** — kids placeholder no-op · no queue |

## Real data

| Check | Result |
|-------|--------|
| **GAP-MOB-REAL-02** demoItems / hardcode nguồn màn | **PASS** — LOOKUP SSOT khớp prior · không invent kid BY-URL |
| **GAP-QA-REAL-01** QA chứng BFF/DB trên màn | **OPEN** — A10-BFF PASS · hub CORE **not reached** (adb FAIL) · hub API N/A by design |

## DTO parity (iOS = Android)

| Field | iOS | Android | Disposition |
|-------|-----|---------|-------------|
| planTitle · navBack · planInfo | `HoatDongKeHoachLookup` | same strings | **OK** |
| planZone1..4 · routine/periodic/emergency | same | same | **OK** |
| pendingCopy · focus parse · openZones default 1 | same | same | **OK** |
| API DTO | none | none | **N/A** |
| **GAP-TYP-01** / **GAP-TAB-01** | HubRow/Accordion/Placeholder · tabs:none | same | **OK** (design cite · live unproven) |

## UI align (QA shots 2 OS)

| Zone | iOS | Android | Result |
|------|-----|---------|--------|
| LAY-PLAN · PH-HUB · planInfo · zones · kids | — | — | **BLOCKED** — `qa/screens/` empty |
| `#sc-hoat-dong-ke-hoach` CORE | A3 not reached | P6 not reached | **FAIL** cite QA |
| Prototype dual | HTML closed | HTML closed | Design **closed** · runtime **unproven** |
| Must align mở (runtime) | — | — | **OPEN** · **GAP-MOB-E2E-VIS-01** |

Evidence: `qa/store/hoat-dong-ke-hoach/CAPTURE.md` · PNG none · A10 PASS only.

## Store gate (Review note)

| Check | Result |
|-------|--------|
| PrivacyInfo / Play Data safety delta | **N/A** — no new permission claim (SA) |
| Capture slots A3/P6 | **FAIL** · store capture skipped |
| Landing HTTPS / signup | **N/A** hub · family-1 |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e |
| `CLICKABLES.md` / GAP-MOB-ACT-03 | **N/A** — crawl not run · no PNG |
| Disposition | block approve · re-run sau adb ổn định (QA Pending capture) |

## Spec / Dev consistency

| Check | Result |
|-------|--------|
| Hash chain data_analy→…→qa | **PASS** · `6cc24e16…` aligned |
| changeScope new_page · BFF none · Step 4b N/A | **PASS** |
| Twin `cuc-ke-hoach` share PlanHub · **cấm** overwrite | **PASS** cite Dev |
| Parent `hoat-dong` rowPlan toast→push | **PASS** cite Dev |
| Sibling `hoat-dong-ke-hoach-thong-tin` pending_confirm | **debt** · toast only · **cấm** invent route |
| Implement dual + build PASS | **PASS** cite `implement/ios.md` · `android.md` |

## Findings summary

| Severity | Count | Ids |
|----------|------:|-----|
| P0 security | 0 | — |
| Must align / vision | 1 | **GAP-MOB-E2E-VIS-01** (no CORE shots) |
| QA store / e2e | 1 | **GAP-QA-E2E-MOB-02** (adbSerial null · Pixel_2) |
| Real-data QA | 1 | **GAP-QA-REAL-01** OPEN |
| Real-data impl | 0 | GAP-MOB-REAL-02 Closed |
| P2 Accept | 0 | — |
| Product code gap | 0 | — |

## review_confirm

**fix_gaps** — **cấm** `done` / phase=ship.

Root: `adbSerial()` null tại Android gate (**GAP-QA-E2E-MOB-02**) → early-stop → no CORE PNG → **GAP-MOB-E2E-VIS-01** open. A10-BFF PASS. Dev dual hub static OK (static review).

### Scoped next

1. **qa_fail_rollback** · ổn định Pixel_2 / AVD · `adb devices` online · store bundle `com.drvn.rmms.store`.
2. Re-QA từ board **Pending capture** · `yarn e2e-qa-mobile` · **cấm** CLI lần 2 trong QA task đã FAIL · **cấm** e2e @ Review.
3. Sau PNG dual CORE: re-queue `/agent-review-mobile` (align) · Dev scoped **chỉ** nếu align Must mở sau shots.
4. Sibling `hoat-dong-ke-hoach-thong-tin` vẫn `pending_confirm` · **cấm** auto start.

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.15.2 · rulesVersion=2026.11.15.2 · generatedAt=2026-11-20T07:05:00.000Z · taskId=task_720638db · contentHash=sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9+review-fixgaps
