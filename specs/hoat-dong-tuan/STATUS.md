# STATUS — hoat-dong-tuan

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tuan` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-tuan.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T10:34:44.896Z` |
| contentHash | `sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| review | feature | `task_fa6236d0` | `2026-11-20T17:35:00.000Z` · **released** (review_confirm=fix_gaps · DoR PASS · handoff QA re-run) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/hoat-dong-tuan-control-hint.md · hoat-dong-tuan-bff-endpoints.md · hoat-dong-tuan-real-data.md · hoat-dong-tuan-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/hoat-dong-tuan.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/hoat-dong-tuan/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_83f4328a | hoat-dong-tuan | data_analy | — | **done** | hub · api — · twin cuc-tuan cite · siblings pending_confirm |
| task_7590680a | hoat-dong-tuan | po | data_analy | **done** | hub · Screens SC-01 · AC-HUB-01…07 · autoApprove ON |
| task_d31c1140 | hoat-dong-tuan | design | po | **done** | hub · dual proto · design_confirm approve · hashSkip · autoApprove ON |
| task_803bafd8 | hoat-dong-tuan | sa | design | **done** | hub · BFF none · Step 4b N/A · solution_confirm approve · twin share · autoApprove ON |
| task_b95b6c9b | hoat-dong-tuan | team_lead | sa | **done** | hub · T-IOS-HDTUHUB · T-AND-HDTUHUB · route_a · twin share PatrolActivityPage · T-BE n/a · autoApprove ON |
| task_b7e30d59 | hoat-dong-tuan | dev | team_lead | **done** | dual hub · LOOKUP · 2 tiles · twin share · VERIFY PASS · autoApprove ON |
| task_5bb7e025 | hoat-dong-tuan | qa | dev | **failed** | e2e 1× FAIL · GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · store_capture=skip |
| task_fa6236d0 | hoat-dong-tuan | review | qa | **completed** | review_confirm=fix_gaps · F-HDTU-01/02 P0 · Spec/Dev OK · next re-QA |

## Blockers / open questions

- sibling list `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` = pending_confirm (STATUS draft) · **cấm** auto start
- **GAP-QA-STORE-01/03** · login→`sc-home` FAIL · CORE PNG missing · **GAP-MOB-E2E-VIS-01**
- Pending capture / `qa_fail_rollback` — re-QA khi login→home PASS · **cấm** e2e ở Review
- Review: **fix_gaps** · không ship approve đến khi e2e+visual PASS

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- twin cite: `cuc-tuan` (done · share PatrolActivityPage)
- next: `/agent-qa-mobile` re-run · **cấm** ship
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan`
- findings: `specs/hoat-dong-tuan/review/findings.md`
- review-compact: `specs/hoat-dong-tuan/handoff/review-compact.md`
