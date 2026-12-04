# Review — Findings — cuc-ke-hoach-thong-tin-detail

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | [Mobile] Chi tiết kế hoạch / Thông tin chung (PlanInfo detail) |
| this role | `review` · `/agent-review-mobile` |
| status | **blocked** |
| review_confirm | **fix_gaps** (autopilot · `task_9daddbd4` · autoApprove=ON) |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| packKind | **`sheet`** |
| lane | `mobile` · **cấm** mfeStdUrl / yarn start:std / e2e ở review |
| changeScope | `new_page` · dual native `#sc-cuc-ke-hoach-thong-tin-detail` |
| prior · qa | `handoff/qa-compact.md` · **blocked** · e2e FAIL · `task_74539383` |
| prior · dev | `handoff/dev-compact.md` · **done** · builds PASS · `task_def98f30` |
| prior · sa | `handoff/sa-compact.md` · **done** · API-01 GET by id · Step 4b N/A |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · bundle `com.drvn.rmms.store` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · applicationId `com.drvn.rmms.store` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · proxy `maintenance/work-orders/{id}` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Maintenance — **cấm ERP.*** |
| autoApprove | **ON** |
| e2eQa | **ON** (prior QA FAIL · **cấm** re-run e2e ở role này) |
| contentHash | `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-19T03:50:00.000Z` |

## REVIEW-META

| Hash input | Notes |
|------------|-------|
| iOS | PlanInfo detail sheet · list wire row→push+Id · `fetchWorkOrder(id)` · WorkOrderDetail widen |
| Android | PlanInfo detail · list rowTap → detail · MaintenanceRepository GET by id |
| BFF / API | GET `maintenance/work-orders/{id}` · Retry=same · **cấm** PATCH progress / write / mfeStdUrl |
| QA store | `qa/store/cuc-ke-hoach-thong-tin-detail/` · manifest ok:false · PNG CORE **none** |
| contentHash | `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` |
| skillVersion | agent-review-mobile · feature SSOT **2026.11.15.2** |

## Security + permission

| Check | Result |
|-------|--------|
| Auth Bearer + tenant via Mobile.Bff | **PASS** — cite SA/Dev compact · DOMAIN Maintenance · **cấm ERP.*** |
| IDOR `{id}` mutate | **PASS** — sheet RO · GET by id only · **cấm** write/PATCH |
| progressPercent | **PASS** — display-only `{n}%` · **cấm** PATCH trên slug |
| GPS / Camera | **N/A** |
| `alert` / blocking dialogs | **PASS** — empty/error/retry chrome (Dev) |
| Mock ship / invent / `mfeStdUrl` | **PASS** — live GET · **cấm** mfeStdUrl · **cấm** invent |

## DTO parity (iOS = Android = Web PlanInfoDetail)

| Field | Disposition |
|-------|-------------|
| FormMode↔API | View RO → GET `maintenance/work-orders/{id}` dual |
| Fields code/title/route/workType/status/dueAt/progress/team/assignee/note | **OK** · inventory compact align PO→Dev · note\|\|description |
| emptyMiss / btnRetry / toast / loading | **OK** · 404/null/catch |
| Tabs | **none** |
| Type scale 13/≥16 | **Accept** — design verified · vision deferred (no PNG) |

## UI align (vision · store PNG + QA Must)

| Zone | Result |
|------|--------|
| A3-CORE vs demo `#sc-cuc-ke-hoach-thong-tin-detail` | **OPEN** — no PNG · **GAP-MOB-E2E-VIS-01** |
| P6-CORE / P6-CORE-2 vs demo | **OPEN** — GAP-QA-STORE-03 · no PNG |
| demo-parity Must (design) | closed on dual HTML · **chưa** chứng native runtime |
| align-ux Must / COLOR / COMP / ICON | **OPEN** — blocked by missing CORE |
| CLI PASS without vision | **FAIL** — GAP-MOB-E2E-VIS-01 |

**Cấm** `review_confirm` PASS khi CORE vision / align Must OPEN.

## Store gate

| Check | Result |
|-------|--------|
| Store PNG A11/A9/A3/P6/P6-2 | **FAIL** — CAPTURE incomplete · cold start = Đăng nhập (không `#sc-home`) |
| Family sheet RO · **cấm** A4 submit | **PASS** — no write images required |
| PrivacyInfo / Play Data safety | **Accept** P2 → `/review-app-submit` |

## E2E crawl + clickable (5d)

| Check | Result |
|-------|--------|
| `/run-mobile-e2e --crawl` | **SKIP** — VERIFY GATE roleOnly=review · **cấm** e2e; prior QA A11/A9/A3/P6 FAIL |
| List row → detail | **Accept** — Dev wire done · runtime chưa chứng (QA blocked) |
| Deep-link `…/thong-tin/{id}` | **Accept** debt — opens list only · hub planInfo pending |
| Twin `hoat-dong-ke-hoach-thong-tin-detail` | **Accept** — share pending_confirm · **cấm** auto start |

## Real data (5e)

| Check | Result |
|-------|--------|
| GAP-MOB-REAL-02 demoItems | **closed** (Dev) — live GET by id dual |
| GAP-QA-REAL-01 BFF/DB chứng | **OPEN** — A10-BFF host PASS · launch/login FAIL → **không** chứng GET `{id}` trên device |

AskQuestion (autoApprove=ON): `review_confirm=fix_gaps` · `align_confirm=blocked` · `post_review=re_qa`.

## Findings

| ID | Area | Sev | Finding | Disposition |
|----|------|-----|---------|-------------|
| R-01 | Security | — | BFF Bearer · DOMAIN Maintenance · progress display-only · no ERP/mfeStdUrl | **OK** |
| R-02 | API | — | API-01 GET by id dual · Step 4b N/A · Retry=same · **cấm** PATCH | **OK** |
| R-03 | DTO | — | PlanInfoDetail inventory parity iOS/Android (compact) | **OK** |
| R-04 | Align | **P0** | No CORE PNG · cannot vision vs `#sc-cuc-ke-hoach-thong-tin-detail` | **OPEN** · GAP-MOB-E2E-VIS-01 |
| R-05 | QA | **P0** | Cold start → Đăng nhập · Maestro `sc-home` FAIL (iOS+Android) | **OPEN** · GAP-QA-E2E-FLOW-01 · GAP-QA-STORE-01 |
| R-06 | Store | **P0** | A3/P6/P6-2 missing · capture skip | **OPEN** · GAP-QA-STORE-03 |
| R-07 | Real | **P0** | Device detail chưa chứng BFF/DB · GAP-QA-REAL-01 | **OPEN** |
| R-08 | Scope | P2 | deep-link list-only · Android `/cuc` pathPrefix · twin pending_confirm | **Accept** / **Defer** |
| R-09 | Crawl | — | e2e crawl skipped (role gate) | **Defer** → re-QA |

**Counts:** P0 open=**4** · Must align open=**yes** · security P0=**0**

## Task gate

| Task | Result |
|------|--------|
| T-IOS-PLAN-INFO-LIST-WIRE | PASS (prior Dev) |
| T-IOS-PLAN-INFO-DETAIL | PASS (prior Dev) |
| T-AND-PLAN-INFO-LIST-WIRE | PASS (prior Dev) |
| T-AND-PLAN-INFO-DETAIL | PASS (prior Dev) |
| T-BE / T-BFF | **n/a** / reuse |
| T-QA-PLAN-INFO-DETAIL | **FAIL** (`task_74539383`) |
| T-REVIEW-SEC | PASS |
| T-REVIEW-DTO | PASS |
| T-REVIEW-ALIGN | **FAIL** — vision blocked |

## VERIFY GATE (`task_9daddbd4` · roleOnly=review)

| Gate | Result |
|------|--------|
| Prior Dev builds (`task_def98f30`) | **PASS** — cite compact · **cấm** re-build |
| Prior QA e2e (`task_74539383`) | **FAIL** — cite compact/CAPTURE · manifest ok:false |
| Visual Must | **OPEN** |
| Step 4b BE align | **N/A** |
| This role | **cấm** yarn build/e2e/start:std — artifact + STATUS only |

## Verdict

Sheet RO dual-native security/DTO/API compact OK · **không** approve: prior QA FAIL (GAP-QA-STORE-01/03 · GAP-QA-E2E-FLOW-01) + CORE vision OPEN + GAP-QA-REAL-01. **`review_confirm=fix_gaps`**. Next: Pending capture / `qa_fail_rollback` → sửa wait login/`f-user` → deep link list→row→detail → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store --skip-start` → harvest CORE → `/agent-review-mobile` lại. **Cấm** phase=done / `review_confirm` PASS.

## Handoff

| Field | Value |
|-------|-------|
| write | `specs/cuc-ke-hoach-thong-tin-detail/review/findings.md` |
| compact | `specs/cuc-ke-hoach-thong-tin-detail/handoff/review-compact.md` |
| review_confirm | **fix_gaps** |
| next | `/agent-qa*` rollback · rồi review lại |
| siblings | `hoat-dong-ke-hoach-thong-tin-detail` = pending_confirm |
