# STATUS — van-de

| Field | Value |
|-------|-------|
| feature | `van-de` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| changeScope | `new_page` |
| demo | **N/A** |
| context | `docs/context/features/van-de.md` · peer `incident-list.md` + `web-rmms-incident.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | `/van-de` |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · `incident/incidents` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Incident — **cấm ERP.*** |
| dataAnaly | `specs/_data-analy/van-de-control-hint.md` · `van-de-bff-endpoints.md` · `van-de-real-data.md` · `van-de-action-tree.md` |
| handoff | `specs/van-de/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md` |
| taskId | `task_d6e841b0` |
| lastRole | `review` · **fix_gaps** · `task_d6e841b0` · e2e `ok:false` · store_qa=skip_capture |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| versionGate | `ok` |
| contentHash | `sha256:van-de-review-fixgaps-20261120` |
| contentHashPrior | `sha256:van-de-qa-fail-20261120` |
| solution_confirm | **approve** (autoApprove=ON) |
| be_repo_confirm | `rmms` |
| design_confirm | **approve** (autoApprove=ON) |
| route_confirm | **route_a** (autoApprove=ON) |
| ios_repo_confirm | **path** |
| android_repo_confirm | **path** |
| review_confirm | **fix_gaps** |
| store_qa | **skip_capture** |
| updatedAt | `2026-11-19T18:13:57.388Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/van-de-control-hint.md · van-de-bff-endpoints.md · van-de-real-data.md · van-de-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/van-de.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/van-de.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/van-de/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_ad71cb31 | van-de | data_analy | — | **done** | changeScope=new_page · packKind=list · BY-URL `/van-de` · GET incident/incidents · hash skip |
| task_23829505 | van-de | po | data_analy | **done** | requirement · CTX · AC-VD-01..16 · siblings pending_confirm · GAP-F-VD-01 closed |
| task_db4ca65d | van-de | design | po | **done** | dual INC-L · filter sheet+chips+orgBand · design_confirm approve · next sa |
| task_b0043a3c | van-de | sa | design | **done** | solution Incident GET+filter · BFF catch-all · Step 4b SKIP · solution_confirm approve · next tl |
| task_d505a2f3 | van-de | team_lead | sa | **done** | task pack T-VD-IOS/AND-01..04 · route_a · T-BE n/a · next `/agent-dev-ios` |
| task_dad481ae | van-de | dev | team_lead | **done** | T-VD-IOS/AND-01..04 · filter sheet+chips+orgBand · VERIFY PASS · next `/agent-qa-mobile` |
| task_af8b82f8 | van-de | qa | dev | **fail** | e2e 1× ok:false · A10 PASS · simctl launch app missing · skip_capture · Pending capture |
| task_d6e841b0 | van-de | review | qa | **fix_gaps** | spec/dev align PASS · e2e block · review_confirm fix_gaps · **cấm** DoR PASS |

## Blockers / open questions

- GAP-F-VD-01: **closed** — CTX `van-de.md` created
- GAP-F-VD-02: **closed** — map embed peer `ban-do`
- GAP-F-VD-03: **closed** — export OUT
- GAP-F-VD-04: siblings enqueue (van-de-moi/detail/checklist/trao-doi) — pending_confirm
- GAP-MOB-E2E-LAUNCH-01: **open** — iOS sim missing `org.linmsoft.rmms` · simctl launch code=4
- GAP-MOB-E2E-CAPTURE-01: **open** — no CORE PNG · store_qa=skip_capture · Pending capture
- GAP-MOB-E2E-VIS-01: **open** — align blocked until A3/P6 exist

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/ios/index.html#INC-L`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de/ui/prototype/android/index.html#INC-L`
- next: Pending capture (install+launch iOS app) → `/agent-qa-mobile` → re-`/agent-review-mobile` · **cấm** DoR PASS until e2e ok:true
