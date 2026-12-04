# Review — Findings — van-de

| Field | Value |
|-------|-------|
| feature | `van-de` |
| packKind | `list` |
| role | `review` · `/agent-review-mobile` |
| taskId | `task_d6e841b0` |
| status | **fix_gaps** |
| review_confirm | **fix_gaps** |
| autoApprove | ON |
| e2eQa | ON (queued QA · **cấm** re-run e2e ở role này) |
| store_qa | **skip_capture** |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| contentHash | `sha256:van-de-review-fixgaps-20261120` |
| contentHashPrior | `sha256:van-de-qa-fail-20261120` |
| writtenAt | `2026-11-20T01:15:00.000Z` |

## Verdict

**fix_gaps** — chuỗi spec/dev **aligned**; QA e2e **ok:false** (iOS app missing) → **cấm** DoR PASS / `review_confirm=done` đến khi Pending capture + e2e `ok:true`.

## Scope checked

| Layer | Source | Result |
|-------|--------|--------|
| data_analy | handoff compact · INC-L · GET `incident/incidents` | **PASS** align |
| po | AC-VD-01..16 · filter sheet+chips+orgBand · no CRUD/export | **PASS** align |
| design | DES-MOB-VD-LIST · dual prototype `#INC-L` · design_confirm approve | **PASS** align |
| sa | DOMAIN Incident · BFF catch-all · Step 4b SKIP · solution_confirm approve | **PASS** align |
| team_lead | T-VD-IOS/AND-01..04 · route_a · T-BE n/a | **PASS** align |
| dev | reuse IncidentList/* · VERIFY iOS/Android/BFF PASS | **PASS** (compile/build) |
| qa | scenarios · CAPTURE · manifest · e2e 1× | **FAIL** |

## Spec / implementation alignment

- **IN:** list INC-L `#sc-van-de` · filter sheet+chips+orgBand · cards · FAB/banner/checklist write-nav · map=peer `ban-do` · live GET only · **cấm** mock / invent `api/v1/van-de` / ERP.* / export / typed CRUD on slug.
- **API:** API-01 GET `incident/incidents` (+ filter) · API-02 GET `integration/road-routes/search` · optional patrol — matches sa/tl/dev.
- **Route:** Home «Vấn đề» / shell Incident → `/van-de` · **cấm** mfeStdUrl.
- **Siblings:** GAP-F-VD-04 pending_confirm (moi/detail/checklist/trao-doi) — **không** block list DoR; enqueue only.
- **Dev VERIFY (prior):** iOS xcodegen + iPhone 17 Pro + iPad Pro 13" M5 PASS · Android assembleDebug PASS · BFF dotnet build PASS.

## QA / store evidence

| Gate | Result | Notes |
|------|--------|-------|
| A10-BFF | **PASS** | API :5101 + BFF :5202 healthy · `--skip-start` |
| A11-LAUNCH | **FAIL** | `simctl launch` code=4 · `org.linmsoft.rmms` **not installed** |
| A9 / A3 / P6 / P6-2 | **FAIL** | not reached |
| Device AC QA-01..07 (AC-VD-01..16) | **BLOCKED** | no launch |
| PNG CORE | **none** | store skip_capture · align visual **blocked** |
| e2e CLI | **ok:false** | 1 run only · **cấm** 2nd trong QA task |

## Gaps (blocking DoR)

| ID | Severity | Owner | Action |
|----|----------|-------|--------|
| GAP-MOB-E2E-LAUNCH-01 | **block** | DevOps / Pending capture | Install+launch `org.linmsoft.rmms` trên iOS sim → re-run `/agent-qa-mobile` |
| GAP-MOB-E2E-CAPTURE-01 | **block** | QA | Produce A3/P6 CORE PNG · store_qa ≠ skip_capture |
| GAP-MOB-E2E-VIS-01 | **block** | Review align | `/review-align-ux-ios-android` khi có CORE PNG vs prototype |

## Non-blocking / closed

| ID | Status |
|----|--------|
| GAP-F-VD-01..03 | **closed** |
| GAP-F-VD-04 siblings enqueue | **open** · pending_confirm · không block list |

## review_confirm

**fix_gaps** (autoApprove=ON **không** override e2e gate).

- **done** khi: e2e `ok:true` · store có CORE · align visual PASS (hoặc waive có lý do SSOT).
- **Next:** Pending capture (install iOS app) → re-queue `/agent-qa-mobile` → re-`/agent-review-mobile`.
- **Cấm** ở role này: implement · e2e · start:std · Step 4b · yarn build.

## Links

- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/STATUS.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/handoff/review-compact.md`
- qa: `qa/scenarios.md` · `qa/store/van-de/CAPTURE.md` · `manifest.json`
- prior: `handoff/qa-compact.md` · `handoff/dev-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L`
