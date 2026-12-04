# STATUS — ban-do

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| phase | `done` |
| status | `done` |
| packKind | `map` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/ban-do.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Gis — **cấm ERP.*** |
| updatedAt | `2026-11-18T17:16:04.711Z` |
| lastRole | `review` · **fix_gaps** · `task_95eae5a7` · next `qa_fail_rollback` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/ban-do-control-hint.md · ban-do-bff-endpoints.md · ban-do-real-data.md · ban-do-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · ui/review/demo-parity.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/ban-do.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/ban-do/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_b71109b8 | ban-do | data_analy | — | **completed** | map · BY-URL `/ban-do` · peer gis-map |
| task_2bbead93 | ban-do | po | data_analy | **completed** | changeScope=new_page · dual SEARCH/LAYER/CORRIDOR chốt |
| task_47b74d1d | ban-do | design | po | **completed** | dual `#sc-ban-do` · BD-00..08 · design_confirm approve · compact written |
| task_5ab44015 | ban-do | sa | design | **completed** | solution_confirm approve · FormMode↔API map GET · TZ/XCO/SHARE na/na/tenant · Step 4b N/A · compact written |
| task_8c5b07aa | ban-do | team_lead | sa | **completed** | T-IOS-BAN-DO · T-AND-BAN-DO · T-BE n/a · route_a · reuse GisMap · compact written |
| task_1c2dd1a1 | ban-do | dev | team_lead | **completed** | reuse GisMap · sc-ban-do · /ban-do deep link · dual chrome · build PASS · compact written |
| task_ae19cda6 | ban-do | qa | dev | **failed** | e2e 1× · A10 PASS · launch bundleId mismatch · GAP-QA-STORE-01/03 · capture skip · qa_fail_rollback |
| task_95eae5a7 | ban-do | review | qa | **blocked** | review_confirm=fix_gaps · P0 store · VIS/REAL · **cấm** done · compact written |

## Blockers / open questions

- Review **fix_gaps**: GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · GAP-QA-REAL-01
- Root: CLI launch `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · PNG none · **cấm** CLI/Maestro lần 2 trong QA task đã FAIL
- next=`qa_fail_rollback` → fix harness → `/agent-qa-mobile` → re-review
- **cấm** mfeStdUrl · **cấm** e2e ở Review

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl · **cấm** e2e ở Dev/Review
- compact: `specs/ban-do/handoff/review-compact.md` · prior `qa-compact.md` · `dev-compact.md` · …
- findings: `specs/ban-do/review/findings.md` · `REVIEW-META.json`
- qa: `specs/ban-do/qa/scenarios.md` · `qa/store/ban-do/CAPTURE.md` · `manifest.json`
- reviewUrl: `…/prototype/ios/index.html#sc-ban-do` · `…/prototype/android/index.html#sc-ban-do`
- implement: `specs/ban-do/implement/ios.md` · `implement/android.md`
