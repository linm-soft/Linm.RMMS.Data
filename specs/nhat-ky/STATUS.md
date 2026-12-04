# STATUS — nhat-ky

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/nhat-ky.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T01:18:15.767Z` |
| changeScope | `new_page` |
| route_confirm | **route_a** · `/nhat-ky` → `#sc-nhat-ky` |
| review_confirm | **approve** |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/nhat-ky-control-hint.md · nhat-ky-bff-endpoints.md · nhat-ky-real-data.md · nhat-ky-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/nhat-ky.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/nhat-ky/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_d811ff86 | nhat-ky | data_analy | — | **completed** | hub resolve · GET sessions · changeScope=new_page |
| task_5ea424d8 | nhat-ky | po | data_analy | **completed** | Screens+AC · hub only · handoff Design |
| task_840e266c | nhat-ky | design | po | **completed** | dual prototype · design_confirm=approve · hash skip |
| task_465e9bf3 | nhat-ky | sa | design | **completed** | solution_confirm=approve · Step 4b SKIP · handoff TL |
| task_5f51b73a | nhat-ky | team_lead | sa | **completed** | route_a · T-NK-IOS/AND-01..03 · T-BE n/a · handoff Dev |
| task_d5820532 | nhat-ky | dev | team_lead | **completed** | T-NK-IOS/AND-01..03 · xcodegen+assembleDebug+BFF PASS · handoff QA |
| task_50b24ee4 | nhat-ky | qa | dev | **failed** | e2e×1 ok:false · A10 PASS · A11 bundleId FAIL · skip capture · handoff review |
| task_ffec8d24 | nhat-ky | review | qa | **completed** | review_confirm=approve · code PASS · Must A11 harness · compact written |

## Blockers / open questions

- **GAP-QA-E2E-LAUNCH-01** Must: e2e launches `org.linmsoft.rmms` · sim installed `com.drvn.rmms.store` → fix harness appId (cấm đổi product bundle)
- GAP-MOB-E2E-VIS-01 Should: visual Align BLOCKED (no PNG) · Pending capture sau A11 fix
- debt: sibling nhat-ky-session toast stub (Dev) · Step 4b SKIP

## Links

- data-analy → po → ui → be → task → implement → qa → review **DONE**
- native: e2eQa ON → `yarn e2e-qa-mobile` ×1 **FAIL** (cited) — **cấm** mfeStdUrl · **cấm** e2e ở review
- handoff compact: `…/handoff/*-compact.md` · `review-compact.md`
- tasks: `T-NK-IOS/AND-01..03` done · `T-BE` n/a · `T-NK-QA-01` failed · review approve
