# STATUS — camera-tuan

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| phase | `team_lead` |
| status | `blocked` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/camera-tuan.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T01:36:52.116Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| team_lead | camera-tuan | task_35c565c8 | 2026-11-20T01:33:00.000Z · **released** (DoR PASS · autoApprove · route_a) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/camera-tuan-control-hint.md · camera-tuan-bff-endpoints.md · camera-tuan-real-data.md · camera-tuan-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/camera-tuan.md · task/route_confirm.md · handoff/team_lead-compact.md | **blocked** (failed) |
| 4 | dev | implement/ios.md · implement/android.md | pending |
| 5 | qa | qa/scenarios.md · qa/store/camera-tuan/CAPTURE.md | pending |
| 6 | review | review/findings.md | pending |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_e84b2caf | camera-tuan | data_analy | — | **completed** | changeScope=new_page · packKind=sheet · BY-URL CamPatrolPage |
| task_a7e8bdbb | camera-tuan | po | data_analy | **completed** | changeScope=new_page · sheet · Device AC Camera+GPS · handoff Design |
| task_97fd34cb | camera-tuan | design | po | **completed** | sheet · dual prototype · design_confirm approve · handoff SA |
| task_d7773d74 | camera-tuan | sa | design | **completed** | BFF proxy · T-CT-01..06 · solution_confirm approve · handoff TL |
| task_35c565c8 | camera-tuan | team_lead | sa | **completed** | route_a · T-CT-IOS/AND-01..06 · T-BE n/a · handoff Dev |

## Blockers / open questions

- none (team_lead DoR PASS · autoApprove ON → dev next · e2eQa queued QA)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/camera-tuan/handoff/data_analy-compact.md` · `specs/camera-tuan/handoff/po-compact.md` · `specs/camera-tuan/handoff/design-compact.md` · `specs/camera-tuan/handoff/sa-compact.md` · `specs/camera-tuan/handoff/team_lead-compact.md`
- reviewUrl: `specs/camera-tuan/ui/prototype/ios/index.html` · `specs/camera-tuan/ui/prototype/android/index.html`
- task: `specs/camera-tuan/task/camera-tuan.md` · `specs/camera-tuan/task/route_confirm.md`
