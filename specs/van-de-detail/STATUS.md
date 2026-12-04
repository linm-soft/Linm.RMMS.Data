# STATUS — van-de-detail

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| phase | `dev` |
| status | `in_progress` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-detail.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T11:29:51.000Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| autocode-dev | van-de-detail · roleOnly=dev | task_f4955527 | 2026-11-20T11:29:51.000Z |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/van-de-detail-control-hint.md · van-de-detail-bff-endpoints.md · van-de-detail-real-data.md · van-de-detail-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/van-de-detail.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md | **in_progress** |
| 5 | qa | qa/scenarios.md · qa/store/van-de-detail/CAPTURE.md | pending |
| 6 | review | review/findings.md | pending |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_6ce155ad | van-de-detail | data_analy | — | **done** | sheet INC-D · GET+close · peer CTAs · CTX created |
| task_15461d83 | van-de-detail | po | data_analy | **done** | requirement + po-compact · AC-01…10 · handoff Design · changeScope=new_page |
| task_31b5fa63 | van-de-detail | design | po | **done** | dual proto + reviewUrl · design_confirm approve · GAP-MOB-VDD-DUAL-01 closed · design-compact |
| task_3b88c331 | van-de-detail | sa | design | **done** | solution + sa-compact · solution_confirm approve · Step 4b N/A · next TL |
| task_f3de96e2 | van-de-detail | team_lead | sa | **done** | task + TL-compact · route_a · T-IOS/T-AND-VDD · T-BE n/a · next Dev |

## Blockers / open questions

- GAP-MOB-VDD-DUAL-01 **closed** (Design dual + reviewUrl)
- GAP-MOB-VDD-ROLE-01 close/assign roleCaps (Dev)
- GAP-MOB-VDD-GPS-01 no fake coords (Dev)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/van-de-detail/handoff/data_analy-compact.md` · `specs/van-de-detail/handoff/po-compact.md` · `specs/van-de-detail/handoff/design-compact.md` · `specs/van-de-detail/handoff/sa-compact.md` · `specs/van-de-detail/handoff/team_lead-compact.md`
- reviewUrl iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/ios/index.html`
- reviewUrl Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-detail/ui/prototype/android/index.html`
