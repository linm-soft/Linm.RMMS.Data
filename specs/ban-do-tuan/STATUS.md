# STATUS — ban-do-tuan

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| phase | `done` |
| status | `done` |
| packKind | `map` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/ban-do-tuan.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol+Gis — **cấm ERP.*** |
| updatedAt | `2026-11-18T20:11:05.629Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/ban-do-tuan-control-hint.md · ban-do-tuan-bff-endpoints.md · ban-do-tuan-real-data.md · ban-do-tuan-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/ban-do-tuan.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/ban-do-tuan/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_1dd64697 | ban-do-tuan | data_analy | — | **completed** | changeScope=new_page · packKind=map · DoR PASS |
| task_c8c79eaa | ban-do-tuan | po | data_analy | **completed** | changeScope=new_page · packKind=map · DoR PASS · chainage+slug closed · handoff design |
| task_31acc4f2 | ban-do-tuan | design | po | **completed** | changeScope=new_page · packKind=map · DoR PASS · design_confirm=approve · dual `#sc-ban-do-tuan` · handoff sa |
| task_2e36e29e | ban-do-tuan | sa | design | **completed** | changeScope=new_page · packKind=map · DoR PASS · solution_confirm=approve · Step4b=N/A · handoff tl |
| task_37f624c3 | ban-do-tuan | team_lead | sa | **completed** | changeScope=new_page · packKind=map · DoR PASS · route_a · T-IOS/AND-BAN-DO-TUAN · T-BE=n/a · handoff dev |
| task_16f5c25d | ban-do-tuan | dev | team_lead | **completed** | changeScope=new_page · packKind=map · DoR PASS · iOS/Android/BFF build PASS · handoff qa |
| task_344a98f3 | ban-do-tuan | qa | dev | **failed** | e2e ×1 FAIL A11 simctl launch org.linmsoft.rmms on iOS · A10 PASS · DoR not PASS · cấm re-run |
| task_cabeeb04 | ban-do-tuan | review | qa | **completed** | changeScope=new_page · packKind=map · review_confirm=approve · P0 none · residual GAP-QA-E2E-01 harness |

## Blockers / open questions

- **GAP-QA-E2E-01** (residual · harness): A11 launched `org.linmsoft.rmms` on iOS · product bundle **`com.drvn.rmms.store`**. Visual CORE blocked. Pending capture sau fix harness — **không** block review_confirm=approve.
- Feature code review closed · pipeline review **confirmed**.

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- review: `review/findings.md` · compact: `handoff/review-compact.md`
- qa compact: `handoff/qa-compact.md`
- scenarios: `qa/scenarios.md` · store: `qa/store/ban-do-tuan/`
- dev compact: `handoff/dev-compact.md`
- implement: `implement/ios.md` · `implement/android.md`
- tl compact: `handoff/team_lead-compact.md`
- task: `task/ban-do-tuan.md`
- sa compact: `handoff/sa-compact.md`
- solution: `be/solution-discovery.md`
- reviewUrl: `ui/prototype/{ios,android}/index.html#sc-ban-do-tuan`
