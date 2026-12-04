# Review — Findings — cuc (mobile hub · Public Cục)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| title | [Mobile] cuc · Public Cục hub |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_e260c7ee` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`hub`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · native hub `/cuc` |
| prior · qa | `handoff/qa-compact.md` · **blocked** · e2e `ok:false` · `task_e760f491` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_1d911d50` |
| prior · sa | `handoff/sa-compact.md` · **done** · BFF none · Step 4b N/A |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| updatedAt | `2026-11-18T15:37:04.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucView` · `CucViewModel` · `CucUiState` · AppRouter `/cuc` |
| Android | `CucScreen` · `CucViewModel` · `CucUiState` · HomeStack `cuc` |
| BFF / API | **none** · Step 4b N/A |
| QA store | `qa/store/cuc/` · manifest `ok:false` · screens **[]** · no PNG |
| contentHash | `sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc` |
| skillVersion | agent-review-mobile **2026.11.15.2** |

## Security + permission

| Check | Result |
|-------|--------|
| Token store iOS Keychain · Android EncryptedSharedPreferences | **PASS** — hub không touch token; session shared_kit |
| Interceptor Bearer + `X-Company-Id` | **N/A** — API none trên slug |
| IDOR `{id}` | **N/A** — no `{id}` route |
| Location/camera Info.plist / Manifest | **N/A** — hub map decorative · map:none · no GPS/camera |
| `alert` / `UIAlert` / `AlertDialog` trên Cuc | **PASS** — toast / `LoginToastHub` only |
| Plaintext token / forked API | **PASS** — none |
| Mock ship (`demoItems` làm nguồn API) | **PASS** — LOOKUP static brand/doors · **không** GAP-MOB-REAL-02 |
| Invent sibling body / `mfeStdUrl` | **PASS** — toast slug · siblings pending_confirm |

## DTO parity (iOS = Android = Web)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | **N/A** — hub no submit |
| Brand LOOKUP copy | **OK** dual · demo-parity Must closed (design) |
| Door auth gate info/work · hot public | **OK** dual `openLogin(nextPath:)` |
| Tab index | **OK** — content tabs none · shell-tabs shared_kit · GAP-TAB-01 closed |
| Type scale brand/door ≥16 · orgEn/workSub 13 | **Accept** — design verified · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs demo `#sc-cuc` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
| P6-CORE / P6-CORE-2 vs demo | **OPEN** — no PNG · **GAP-QA-STORE-03** |
| demo-parity.md Must (design) | closed on dual HTML · **chưa** chứng native |
| align-ux Must / COLOR / COMP / ICON | **OPEN** — blocked by missing CORE |
| CLI PASS without vision | **FAIL** — GAP-MOB-E2E-VIS-01 |

**Cấm** `review_confirm` PASS khi CORE vision / align Must OPEN.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — empty · CAPTURE FAIL |
| PrivacyInfo.xcprivacy / Play Data safety | **Accept** P2 → `/review-app-submit` (family 1 · iPad DEFER) |
| Landing HTTPS / signup delete | **N/A** — hub public · no signup |
| A4-IPAD listing | **DEFER** Phase 1 · family 1 **cấm** A4 claim |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e; prior QA launch FAIL |
| Sibling enqueue | **PASS** — `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` = pending_confirm · **cấm** start (GAP-MOB-ACT-06) |
| GAP-MOB-ACT-03 | **closed** (enqueue prior) |

## Real data (5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoItems | **closed** — static LOOKUP intentional |
| GAP-QA-REAL-01 BFF/DB chứng | **N/A** — BFF none · A10-BFF host PASS prior QA |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | No alert · auth gate dual · no API/token on hub | **OK** |
| R-02 | API | — | BFF none · Step 4b N/A · **cấm ERP.*** | **OK** |
| R-03 | DTO | — | Dual LOOKUP + door routes parity (code/design) | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-cuc` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | e2e launch wrong bundleId `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` | **OPEN** · GAP-QA-E2E-MOB-01 |
| R-06 | Store | **P0** | Android P6 empty · GAP-QA-STORE-03 | **OPEN** |
| R-07 | UX | P2 | Sibling toast-only · post-login next→sibling debt | **Accept** / **Defer** |
| R-08 | Store | P2 | PrivacyInfo / Data safety | **Accept** |
| R-09 | Scope | — | 3 doors pending_confirm | **Defer** · GAP-MOB-ACT-06 |
| R-10 | Android | P3 | `Icons.Filled.AltRoute` AutoMirrored warn | **Accept** |
| R-11 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**3** · Must align open=**yes** · security P0=**0**

## Task gate

| Task | Result |
|------|--------|
| T-IOS-CUC | PASS (prior Dev) |
| T-AND-CUC | PASS (prior Dev) |
| T-BE / T-KIT | **n/a** |
| T-QA-CUC | **FAIL** (`task_e760f491`) |
| T-REVIEW-SEC | PASS |
| T-REVIEW-DTO | PASS (hub N/A + LOOKUP OK) |
| T-REVIEW-ALIGN | **FAIL** — vision blocked |

## VERIFY GATE (`task_e260c7ee` · roleOnly=review)

| Gate | Result |
|------|--------|
| Prior Dev builds (`task_1d911d50`) | **PASS** — cite compact · **cấm** re-build |
| Prior QA e2e (`task_e760f491`) | **FAIL** — cite compact/CAPTURE |
| Visual Must | **OPEN** |
| Step 4b BE align | **N/A** |
| This role | **cấm** yarn build/e2e/start:std — artifact + STATUS only |

## Verdict

Hub dual-native security/DTO OK · **không** approve: prior QA FAIL + CORE vision OPEN. **`review_confirm=fix_gaps`**. Next: re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` (`qa_fail_rollback`) → capture CORE → `/agent-review-mobile` lại. **Cấm** phase=done.

## Handoff

| Field | Value |
|-------|-------|
| write | `specs/cuc/review/findings.md` |
| compact | `specs/cuc/handoff/review-compact.md` |
| review_confirm | **fix_gaps** |
| next | `/agent-qa*` rollback flags · rồi review lại |
| siblings | pending_confirm · **cấm** auto start |
