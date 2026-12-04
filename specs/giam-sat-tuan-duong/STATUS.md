# STATUS — giam-sat-tuan-duong

| Field | Value |
|-------|-------|
| feature | `giam-sat-tuan-duong` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-tuan-duong.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T05:59:51.293Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/giam-sat-tuan-duong-control-hint.md · giam-sat-tuan-duong-bff-endpoints.md · giam-sat-tuan-duong-real-data.md · giam-sat-tuan-duong-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/giam-sat-tuan-duong.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/giam-sat-tuan-duong/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_0c064757 | giam-sat-tuan-duong | data_analy | — | **done** | DoR PASS · compact written · next po |
| task_aa2ac322 | giam-sat-tuan-duong | po | data_analy | **done** | DoR PASS · requirement + po-compact · next design |
| task_eab2c4bd | giam-sat-tuan-duong | design | po | **done** | DoR PASS · dual proto + compact · design_confirm=approve · next sa |
| task_5d026882 | giam-sat-tuan-duong | sa | design | **done** | DoR PASS · solution + sa-compact · solution_confirm=approve · next tl |
| task_32ee60b2 | giam-sat-tuan-duong | team_lead | sa | **done** | DoR PASS · task + team_lead-compact · route_a · T-GSTD-* · next dev |
| task_ed15d029 | giam-sat-tuan-duong | dev | team_lead | **done** | DoR PASS · dual native + type lock · builds PASS · next qa |
| task_eafe240e | giam-sat-tuan-duong | qa | dev | **fail** | e2e ×1 FAIL · A10 PASS · adb empty GAP-QA-E2E-MOB-02 · store_capture=skip |
| task_9456bf02 | giam-sat-tuan-duong | review | qa | **done** | review_confirm=fix_gaps · findings+compact · next re-QA |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — adb empty at CLI gate · attach Pixel_2 trước Pending capture re-QA
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual SKIP
- Review **fix_gaps** — product không PASS đến khi QA CORE + visual
- **cấm** re-run CLI/Maestro/xcodebuild/assemble trong Review · worker skip capture

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- BY-URL: `/giam-sat/tuan-duong` · `SuperviseRoadPage` · `GET patrol/check-ins?patrolType=Tuần đường`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/ios/index.html#sc-giam-sat-tuan-duong`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-tuan-duong/ui/prototype/android/index.html#sc-giam-sat-tuan-duong`
- route_confirm: **route_a** · tasks: T-GSTD-IOS-LIST · T-GSTD-AND-LIST · T-GSTD-FILTER · T-GSTD-NAV **done** · T-GSTD-QA **fail**
- review_confirm: **fix_gaps** · handoff/review-compact.md
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS** (prior Dev · **cấm** re-build Review)
