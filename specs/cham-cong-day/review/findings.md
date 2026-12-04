# Review — Findings — cham-cong-day

| Field | Value |
|-------|-------|
| feature | `cham-cong-day` |
| title | [Mobile] Chi tiết ngày công |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_737ef69c` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`list`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-attendance-day` · RO summary+logs · **cấm** typed CRUD / ERP.* |
| prior · qa | `handoff/qa-compact.md` · **fail** · e2e×1 · `task_a07d6afb` |
| prior · dev | `handoff/dev-compact.md` · **confirmed** · builds PASS · `task_a2234462` |
| prior · sa | `handoff/sa-compact.md` · **confirmed** · Patrol reuse · Step 4b SKIP |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · bundle `com.drvn.rmms.store` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · applicationId `com.drvn.rmms.store` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · catch-all `patrol/attendance-logs` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Patrol — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| updatedAt | `2026-11-20T02:26:11.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS / Android | Day detail DES-MOB-ATT-DAY · TopBar+hero+badge+3 rows+logs/empty · T-DAY-IOS/AND-01..03 done |
| BFF / API | GET `patrol/attendance-logs` · client `dayKey` · GetById sibling only · Step 4b SKIP |
| QA store | `qa/store/cham-cong-day/` · manifest `ok:false` · PNG **none** |
| contentHash | `sha256:cham-cong-day-review-fixgaps-20261120` |
| priorQaHash | `sha256:cham-cong-day-qa-fail-simctl-20261120` |
| priorDevHash | `sha256:cham-cong-day-dev-20261120` |
| bffContentHash | `sha256:patrol-attendance-logs-list-day-filter` |
| skillVersion | agent-review-mobile **2026.11.18.1** |

## Security + permission

| Check | Result |
|-------|--------|
| Bearer + company header via BFF only | **PASS** (artifact+code) — App→Mobile.Bff · **cấm ERP.*** |
| Toast dual · **cấm** raw alert | **PASS** (dev compact · fail empty+toast) |
| Mock / demoDays làm nguồn day | **PASS** — live-only Nghỉ · **cấm** demoDays |
| IDOR mutate `{id}` trên day | **N/A** — RO GET list + client filter · GetById sibling only |
| Invent `/attendance-day` path / typed CRUD | **PASS** — OUT scope · siblings pending |
| GPS on this screen | **N/A** — day RO · Lat/Lng không bind P1 |

## DTO parity (iOS = Android)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | Day → GET `patrol/attendance-logs` + client `dayKey` dual |
| Hero / badge / range / route / count | Mapper dual · empty → Nghỉ · hide sectionLogs |
| logRows → sibling | live Guid only · **cấm** fake UUID · toast empty id |
| Zones DES-MOB-ATT-DAY | `#sc-attendance-day` · kit TopBar·Badge·ListRow·SectionLabel·EmptyChrome |
| Type scale / labels | **Accept** design · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs `#sc-attendance-day` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
| P6-CORE / P6-CORE-2 | **OPEN** — no PNG · capture SKIP |
| align Must / COLOR / COMP | **OPEN** — blocked missing CORE |
| CAPTURE / manifest | **FAIL** — `ok=false` · store_capture=skip |

**Cấm** `review_confirm=approve` / ship khi CORE vision OPEN · QA FAIL.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — launch FAIL · screensDir empty |
| Family list · **cấm** A4 listing submit | **PASS** — day RO list only |
| PrivacyInfo / Play Data safety | **Accept** P2 → later store submit |

## E2E crawl + clickable

| Check | Result |
|-------|--------|
| e2e / start:std / Maestro | **SKIP** — VERIFY GATE roleOnly=review |
| Prior QA | A10-BFF **PASS** · A11-LAUNCH **FAIL** · A9/A3/P6 **FAIL** |
| Bundle | CLI `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · **GAP-QA-E2E-MOB-01** (+ peer GAP-QA-E2E-MOB-02 pattern) |

## Real data

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoDays | **closed** (dev) — live GET · loadFail toast |
| Device GET day logs | **OPEN** — UI not exercised · launch FAIL |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Code spot-check (review-code path)

| Check | Result |
|-------|--------|
| iOS `AttendanceDayView` zones + E2E ids | **PASS** — hero 28 · badge · 3 ListRow · empty/logs · `sc-attendance-day` |
| Android `AttendanceDayScreen` dual kit | **PASS** — TopBar icon · hero 24 · same tags |
| Mapper dual `dayKey` filter | **PASS** — iOS+Android `AttendanceDayDtoMapper` |
| Nav route_a hub→day→log | **PASS** (artifact+wiring) · sibling packs **cấm** start |
| Build VERIFY (prior Dev) | **PASS** — xcodegen+iPhone17Pro · assembleDebug · BFF |

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | BFF-only · toast · no ERP/demoDays/fake UUID | **OK** |
| R-02 | API | — | GET patrol/attendance-logs · client dayKey · Step 4b SKIP · T-BE n/a | **OK** |
| R-03 | Scope | — | list day only · siblings pending · **cấm** invent | **OK** |
| R-04 | Code | — | Dual kit + E2E ids + mapper parity | **OK** |
| R-05 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-attendance-day` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-06 | QA | **P0** | simctl launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` · code=4 | **OPEN** · GAP-QA-E2E-MOB-01 |
| R-07 | Store | **P0** | A3/P6/P6-2 missing · store_capture=skip | **OPEN** · GAP-QA-STORE-01 |
| R-08 | Real | P1 | Device GET day chưa chứng runtime | **OPEN** |
| R-09 | Ctx | P2 | `cham-cong-day.md` MISSING · peer `attendance-day.md` | **Accept** |
| R-10 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**3** · Must align open=**yes** · security P0=**0** · ship=**NO**

## Task gate

| Task | Result |
|------|--------|
| T-DAY-IOS-01..03 | **done** (dev) |
| T-DAY-AND-01..03 | **done** (dev) |
| T-BE | **n/a** |
| T-DAY-QA-01 | **FAIL** (capture) |
| Review DoR (artifact+STATUS) | **PASS** · verdict **fix_gaps** |
| Ship / phase=done | **cấm** until capture PASS + re-review approve |

## Next

1. Board / queue: Pending capture · **cấm** phase=done  
2. Re-QA: `/agent-qa-mobile` với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · app installed on Booted sim  
3. Harvest CORE PNG → CAPTURE ok → `/agent-review-mobile` lại  
4. **Cấm** ship · **cấm** start siblings cham-cong-log / cham-cong-report

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/review-compact.md`
- qa compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/qa-compact.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/qa/store/cham-cong-day/CAPTURE.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md`

<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=rechecked contentHash=sha256:cham-cong-day-review-fixgaps-20261120 taskId=task_737ef69c -->
