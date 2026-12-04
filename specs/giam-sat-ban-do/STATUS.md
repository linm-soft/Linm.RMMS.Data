# STATUS — giam-sat-ban-do

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| phase | `dev` |
| status | `blocked` |
| packKind | `map` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-ban-do.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| updatedAt | `2026-11-18T22:33:24.889Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| dev | feature | task_68737295 | 2026-11-19T05:19:00.000Z |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/giam-sat-ban-do-control-hint.md · giam-sat-ban-do-bff-endpoints.md · giam-sat-ban-do-real-data.md · giam-sat-ban-do-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/giam-sat-ban-do.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md | **blocked** (failed) |
| 5 | qa | qa/scenarios.md · qa/store/giam-sat-ban-do/CAPTURE.md | pending |
| 6 | review | review/findings.md | pending |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_6fbe9f21 | giam-sat-ban-do | data_analy | — | completed | roleOnly · map · SuperviseMapPage |
| task_01653f35 | giam-sat-ban-do | po | data_analy | completed | roleOnly · OSRM-01/PHOTO-01 closed · autoApprove Design |
| task_2f6eec60 | giam-sat-ban-do | design | po | completed | roleOnly · dual prototype · design_confirm=approve · autoApprove SA |
| task_e0c281f8 | giam-sat-ban-do | sa | design | completed | roleOnly · solution_confirm=approve · Step4b N/A · next TL |
| task_61366f9c | giam-sat-ban-do | team_lead | sa | completed | roleOnly · route_a · T-IOS/AND-GIAM-SAT-BAN-DO · T-BE n/a · next Dev |

## Blockers / open questions

- none (OSRM-01 · PHOTO-01 closed · route_confirm=route_a · autoApprove ON · Step4b N/A)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/giam-sat-ban-do/handoff/team_lead-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/ios/index.html#sc-giam-sat-ban-do`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/android/index.html#sc-giam-sat-ban-do`
