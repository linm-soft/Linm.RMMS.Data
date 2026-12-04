# STATUS — toi-thiet-bi

| Field | Value |
|-------|-------|
| feature | `toi-thiet-bi` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-thiet-bi.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** · Auth sessions via Mobile.Bff |
| updatedAt | `2026-11-19T07:41:34.436Z` |
| analyHash | `sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a` |
| lastRole | `review` · **fix_gaps** · task `task_380d5672` · ship=NO |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-thiet-bi-control-hint.md · toi-thiet-bi-bff-endpoints.md · toi-thiet-bi-real-data.md · toi-thiet-bi-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-thiet-bi.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-thiet-bi/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_337b2388 | toi-thiet-bi | data_analy | — | **completed** | roleOnly · list · ME-DEVICES · GET/POST auth/sessions* |
| task_76e468b5 | toi-thiet-bi | po | data_analy | **completed** | roleOnly · requirement + po-compact · autoApprove · e2eQa queued |
| task_24371b0f | toi-thiet-bi | design | po | **completed** | roleOnly · dual proto · design_confirm=approve · autoApprove · e2eQa queued |
| task_f1352c71 | toi-thiet-bi | sa | design | **completed** | roleOnly · solution_confirm=approve · AuthSessions · Step4b SKIP · sa-compact |
| task_96ad8129 | toi-thiet-bi | team_lead | sa | **completed** | roleOnly · T-IOS-TTB · T-AND-TTB · T-BE n/a · route_a · team_lead-compact |
| task_0d8e95f0 | toi-thiet-bi | dev | team_lead | **completed** | dual MeDevices · VERIFY GATE PASS · e2e ids DoD · Step4b SKIP · dev-compact |
| task_f788b346 | toi-thiet-bi | qa | dev | **fail** | e2e ×1 · A10 PASS · simctl launch FAIL · no CORE PNG · cấm re-run · qa-compact |
| task_380d5672 | toi-thiet-bi | review | qa | **completed** | review_confirm=fix_gaps · ship=NO · product PASS · Pending capture |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — simctl launch `org.linmsoft.rmms` FBSOpenApplicationServiceErrorDomain code=4 · no A11+
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual BLOCKED · Pending capture → re-QA → re-review
- review: **fix_gaps** · product/code dual **PASS** · **cấm** ship

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/toi-thiet-bi/handoff/*-compact.md` · `handoff/review-compact.md`
- qa: `specs/toi-thiet-bi/qa/scenarios.md` · `qa/store/toi-thiet-bi/`
- implement: `specs/toi-thiet-bi/implement/ios.md` · `specs/toi-thiet-bi/implement/android.md`
- task: `specs/toi-thiet-bi/task/toi-thiet-bi.md`
- review: `specs/toi-thiet-bi/review/findings.md`
- board: **qa_fail_rollback** · store_capture=**skip** · review=**fix_gaps**
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/ui/prototype/android/index.html`
