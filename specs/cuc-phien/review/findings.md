# Review — Findings — cuc-phien

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| title | [Mobile] cuc-phien · Tuần kiểm list |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_dd12f3ca` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`list`** · `mobile_list_readonly` |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-cuc-phien` |
| prior · qa | `handoff/qa-compact.md` · **blocked** · e2e FAIL · `task_d63f365c` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_80c64d35` |
| prior · sa | `handoff/sa-compact.md` · **done** · API-01 GET patrol/sessions · Step 4b N/A |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · proxy `patrol/sessions` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| updatedAt | `2026-11-18T16:21:30.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | `CucPhienView` · `CucPhienViewModel` · `FetchCucInspectSessionsUseCase` · deep link `/cuc/phien` |
| Android | `CucPhienScreen` · `CucPhienViewModel` · `FetchCucInspectSessionsUseCase` · route `cuc-phien` |
| BFF / API | GET `patrol/sessions` · patrolType=Tuần kiểm · zoneOrgCode · fromDate · toDate · pageSize 500 |
| QA store | `qa/store/cuc-phien/` · manifest `ok:false` · screens **[]** · no PNG |
| contentHash | `sha256:6f13c8deafc11123c01447d6044691a047ff80f43017214035f81344fb284bfb` |
| skillVersion | agent-review-mobile **2026.11.15.2** |

## Security + permission

| Check | Result |
|-------|--------|
| Token store iOS Keychain · Android EncryptedSharedPreferences | **PASS** — feature không touch token; session shared_kit |
| Interceptor Bearer + `X-Company-Id` | **PASS** — live GET qua BFF proxy (shared client) · no forked path |
| IDOR `{id}` | **N/A** — list read-only · no `{id}` mutate trên slug |
| Location/camera Info.plist / Manifest | **N/A** — GPS/camera OUT P1 |
| `alert` / `UIAlert` / `AlertDialog` trên CucPhien | **PASS** — EmptyChrome + retry Button only |
| Plaintext token / forked API | **PASS** — none · path `patrol/sessions` dual |
| Mock ship (`demoItems` làm nguồn API) | **PASS** — UseCase live-only · **GAP-MOB-REAL-02 closed** |
| Invent sibling body / `mfeStdUrl` / ERP.* | **PASS** — **cấm** |

## DTO parity (iOS = Android = Web)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | list → GET `patrol/sessions` dual · Step 4b N/A |
| Query RO zone/from/to | **OK** dual `CucPhienQuery` · strip Text |
| Row title `code\|\|route` ≥16 · meta route·plannedDate 13 | **Accept** — code/design · vision deferred |
| Empty / error / retry | **OK** dual phases · LOOKUP |
| Status chip / coveragePercent | **OUT** P1 · dual |
| Tab index | **OK** — tabs none · GAP-TAB-01 closed |
| Type scale | **Accept** — design verified · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs demo `#sc-cuc-phien` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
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
| Landing HTTPS / signup delete | **N/A** — list authenticated · no signup |
| A4-IPAD listing | **DEFER** Phase 1 · family 1 **cấm** A4 claim |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e; prior QA launch FAIL |
| Sibling enqueue | **PASS** — none required (GAP-MOB-ACT-06/07 closed prior) |
| GAP-MOB-ACT-03 | **closed** (no clickable gap pending) |

## Real data (5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoItems | **closed** — live UseCase dual |
| GAP-QA-REAL-01 BFF/DB chứng | **OPEN** — A10-BFF host PASS · launch fail → **không** chứng list từ BFF/DB trên device |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | No alert · live GET · no plaintext/fork | **OK** |
| R-02 | API | — | GET patrol/sessions dual · Step 4b N/A · **cấm ERP.*** | **OK** |
| R-03 | DTO | — | Query + row fields parity iOS/Android/Web (code) | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-cuc-phien` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | e2e launch wrong bundleId `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` | **OPEN** · GAP-QA-E2E-02 |
| R-06 | Store | **P0** | A3/P6 empty · GAP-QA-STORE-03 | **OPEN** |
| R-07 | Real | **P0** | Device list chưa chứng BFF/DB · GAP-QA-REAL-01 | **OPEN** |
| R-08 | Scope | P2 | cuc-van-hanh hub tile push chưa wire | **Accept** / **Defer** (Dev debt) |
| R-09 | Store | P2 | PrivacyInfo / Data safety | **Accept** |
| R-10 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**4** · Must align open=**yes** · security P0=**0**

## Task gate

| Task | Result |
|------|--------|
| T-IOS-CUC-PHIEN | PASS (prior Dev) |
| T-AND-CUC-PHIEN | PASS (prior Dev) |
| T-BE / T-KIT | **n/a** |
| T-QA-CUC-PHIEN | **FAIL** (`task_d63f365c`) |
| T-REVIEW-SEC | PASS |
| T-REVIEW-DTO | PASS |
| T-REVIEW-ALIGN | **FAIL** — vision blocked |

## VERIFY GATE (`task_dd12f3ca` · roleOnly=review)

| Gate | Result |
|------|--------|
| Prior Dev builds (`task_80c64d35`) | **PASS** — cite compact · **cấm** re-build |
| Prior QA e2e (`task_d63f365c`) | **FAIL** — cite compact/CAPTURE |
| Visual Must | **OPEN** |
| Step 4b BE align | **N/A** |
| This role | **cấm** yarn build/e2e/start:std — artifact + STATUS only |

## Verdict

List dual-native security/DTO/real-source code OK · **không** approve: prior QA FAIL + CORE vision OPEN + GAP-QA-REAL-01. **`review_confirm=fix_gaps`**. Next: board `qa_fail_rollback` → re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` → capture CORE → `/agent-review-mobile` lại. **Cấm** phase=done.

## Handoff

| Field | Value |
|-------|-------|
| write | `specs/cuc-phien/review/findings.md` |
| compact | `specs/cuc-phien/handoff/review-compact.md` |
| review_confirm | **fix_gaps** |
| next | `/agent-qa*` rollback flags · rồi review lại |
| siblings | none |
