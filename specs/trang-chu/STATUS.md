# STATUS — trang-chu

| Field | Value |
|-------|-------|
| feature | `trang-chu` |
| phase | `qa` |
| status | `await_confirm` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/trang-chu.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-18T12:43:53.326Z` |
| contentHash | `sha256:21991ff31d40cff4f554a05be4edf7b89850d28397d0929277bdeea52570635d` |
| taskId | `task_7b727a51` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/ui/prototype/android/index.html` |
| design_confirm | **approve** (autoApprove=ON) |
| solution_confirm | **approve** (autoApprove=ON) |
| route_confirm | **approve** (autoApprove=ON · tab Trang Chủ · `/trang-chu`) |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| qa | trang-chu | task_7b727a51 | 2026-11-18T12:21:00.000Z |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/trang-chu-control-hint.md · trang-chu-bff-endpoints.md · trang-chu-real-data.md · trang-chu-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · prototype/ios/index.html · prototype/android/index.html | **confirmed** |
| 2.2 | sa | be/solution-discovery.md | **confirmed** |
| 3 | team-lead | task/trang-chu.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/trang-chu/CAPTURE.md | **blocked** |
| 6 | review | review/findings.md | **pending** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_f20fca47 | trang-chu | data_analy | — | done | hub · HomePage SSOT · handoff compact |
| task_4a28611b | trang-chu | po | data_analy | done | requirement + po-compact · autoApprove |
| task_86e7affd | trang-chu | design | po | done | dual prototype · ux-analy · design_confirm approve · hash skip |
| task_2a52ee21 | trang-chu | sa | design | done | solution + sa-compact · solution_confirm approve · Step 4b N/A |
| task_04fd6e78 | trang-chu | team_lead | sa | done | T-IOS-TRANG-CHU · T-AND-TRANG-CHU · T-BE n/a · route_confirm approve · team_lead-compact |
| task_d85871fd | trang-chu | dev | team_lead | done | TrangChu dual · build PASS · handoff dev-compact · e2e queued QA |

## Blockers / open questions

- none · Dev dual PASS · debt: signal 4th kit tier · roleCaps ViewRole heuristic · peer `home` keep

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/trang-chu/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md`
- review: `file://…/ui/prototype/ios/index.html` · `file://…/ui/prototype/android/index.html`
- solution: `specs/trang-chu/be/solution-discovery.md`
- task: `specs/trang-chu/task/trang-chu.md`
