# Review — Findings — cham-cong

| Field | Value |
|-------|-------|
| feature | `cham-cong` |
| title | [Mobile] cham-cong · Hub Chấm công |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_66ca52a1` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`hub`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-attendance` · Pattern B · **cấm** typed CRUD / ERP.* |
| prior · qa | `handoff/qa-compact.md` · **fail** · e2e×1 · `task_e7eef4e3` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_0223603c` |
| prior · sa | `handoff/sa-compact.md` · **confirmed** · Patrol reuse · Step 4b SKIP |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · bundle target `com.drvn.rmms.store` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · applicationId `com.drvn.rmms.store` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · catch-all `patrol/attendance-logs` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Patrol — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| updatedAt | `2026-11-20T00:25:00.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS / Android | Hub ATT-01 · hero + Pattern B CTA · GpsDeny · 7-day list · T-CC-IOS/AND-01..04 done (dev-compact) |
| BFF / API | GET+POST `patrol/attendance-logs` · GET `{id}` sibling only · Step 4b SKIP |
| QA store | `qa/store/cham-cong/` · manifest `ok:false` · PNG **none** |
| contentHash | `sha256:cham-cong-review-fixgaps-20261120` |
| priorQaHash | `sha256:cham-cong-qa-fail-20261120` |
| priorDevHash | `sha256:cham-cong-dev-impl-20261120` |
| bffContentHash | `sha256:cham-cong-mobile-bff-20261119` |
| skillVersion | agent-review-mobile **2026.11.18.1** |

## Security + permission

| Check | Result |
|-------|--------|
| Bearer + company header via BFF only | **PASS** (artifact) — App→Mobile.Bff · **cấm ERP.*** |
| GPS required on POST · GpsDenyModal · **cấm** fake | **PASS** (dev/sa compact) — DES-MOB-GPS-DENY |
| Toast dual · **cấm** raw alert | **PASS** (dev compact) |
| Mock / demoDays làm nguồn hub | **PASS** — empty live-only · **cấm** demoDays |
| IDOR mutate `{id}` trên hub | **N/A** — hub GET list + POST create · GET `{id}` sibling only |
| Invent `/attendance/report|zones` | **PASS** — OUT scope · siblings pending_confirm |

## DTO parity (iOS = Android)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | Hub → GET+POST `patrol/attendance-logs` dual |
| Hero today / 7-day aggregate | GET live · hero «—» when empty |
| Pattern B check-in | POST + GPS · disabled=saving · GpsDeny no POST |
| Zones ATT-01 / gpsDeny | DES-MOB-ATT · DES-MOB-GPS-DENY · dual kit |
| Type scale / labels | **Accept** design · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs `#sc-attendance` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
| P6-CORE / P6-CORE-2 | **OPEN** — no PNG · Android adb empty @ QA |
| align Must / COLOR / COMP | **OPEN** — blocked missing CORE |
| CAPTURE / manifest | **FAIL** — `ok=false` · store_capture=skip |

**Cấm** `review_confirm=approve` / ship khi CORE vision OPEN · QA FAIL.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — launch FAIL · screensDir empty |
| Family hub · **cấm** A4 listing submit | **PASS** — hub only |
| PrivacyInfo / Play Data safety | **Accept** P2 → later store submit |

## E2E crawl + clickable

| Check | Result |
|-------|--------|
| e2e / start:std / Maestro | **SKIP** — VERIFY GATE roleOnly=review |
| Prior QA | A10-BFF **PASS** · A11-LAUNCH **FAIL** · A9/A3/P6 **FAIL** |
| Bundle | CLI `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · **GAP-QA-E2E-MOB-02** |

## Real data

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoDays | **closed** (dev) — live GET · loadFail toast |
| Device GET/POST attendance-logs | **OPEN** — UI not exercised · launch FAIL · GAP-QA-REAL (implicit) |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | BFF-only · GPS deny · toast · no ERP/fake | **OK** |
| R-02 | API | — | GET+POST patrol/attendance-logs · Step 4b SKIP · T-BE n/a | **OK** |
| R-03 | Scope | — | Hub only · siblings pending_confirm · **cấm** invent | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-attendance` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | simctl launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` · code=4 | **OPEN** · GAP-QA-E2E-MOB-02 |
| R-06 | Store | **P0** | A3/P6/P6-2 missing · store_capture=skip | **OPEN** · GAP-QA-STORE-01 |
| R-07 | Platform | **P0** | Android emulator not attached (adb empty) | **OPEN** |
| R-08 | Real | P1 | Device GET/POST hub chưa chứng runtime | **OPEN** |
| R-09 | Ctx | P2 | `cham-cong.md` MISSING · peer `attendance.md` | **Accept** |
| R-10 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**4** · Must align open=**yes** · security P0=**0** · ship=**NO**

## Task gate

| Task | Result |
|------|--------|
| T-CC-IOS-01..04 | **done** (dev) |
| T-CC-AND-01..04 | **done** (dev) |
| T-BE | **n/a** |
| T-CC-QA-01 | **FAIL** (capture) |
| Review DoR (artifact+STATUS) | **PASS** · verdict **fix_gaps** |
| Ship / phase=done | **cấm** until capture PASS + re-review approve |

## Next

1. Board / queue: `qa_fail_rollback` · Pending capture  
2. Re-QA: `/agent-qa-mobile` với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · attach Android emulator  
3. Harvest CORE PNG → CAPTURE ok → `/agent-review-mobile` lại  
4. **Cấm** ship · **cấm** phase=done · **cấm** start siblings

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/review-compact.md`
- qa compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/qa-compact.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/qa/store/cham-cong/CAPTURE.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md`
