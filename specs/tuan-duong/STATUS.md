# STATUS — tuan-duong

| Field | Value |
|-------|-------|
| feature | `tuan-duong` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tuan-duong.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T21:07:56.821Z` |
| lastRole | `review` · **fix_gaps** · `task_ebed7eab` · next `qa_fail_rollback` · ship=NO |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | unlocked (review fix_gaps · Pending capture) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tuan-duong-control-hint.md · tuan-duong-bff-endpoints.md · tuan-duong-real-data.md · tuan-duong-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tuan-duong.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tuan-duong/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_c10bacd4 | tuan-duong | data_analy | — | **done** | hub `/tuan-duong` · PatrolHubPage · peer patrol-home cite |
| task_204f1345 | tuan-duong | po | data_analy | **done** | Screens+AC+action-tree · changeScope=new_page · handoff Design |
| task_ac1dc6bf | tuan-duong | design | po | **done** | dual prototype · design_confirm=approve · handoff SA · hashSkip |
| task_568c4ead | tuan-duong | sa | design | **done** | solution_confirm=approve · BFF patrol proxy · Step 4b SKIP · handoff TL |
| task_890e01d0 | tuan-duong | team_lead | sa | **done** | route_a · T-TD-IOS/AND-01..04 · T-BE n/a · handoff Dev · e2eQa queued QA |
| task_e8fe13f2 | tuan-duong | dev | team_lead | **done** | dual hub `#sc-tuan-duong` · GET×3+POST · build PASS · handoff QA |
| task_19ab5d2c | tuan-duong | qa | dev | **fail** | e2e ×1 · A10 PASS · simctl launch FAIL · no CORE PNG · qa-compact |
| task_ebed7eab | tuan-duong | review | qa | **fix_gaps** | review_confirm=fix_gaps · P0=0 · Must OPEN×4 · **cấm** queue completed · handoff/review-compact.md |

## Blockers / open questions

- **GAP-MOB-E2E-VIS-01** · **GAP-QA-E2E-MOB-02** · **GAP-QA-STORE-01** · **GAP-QA-REAL-01** — block review `done`
- CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · A11+ blocked
- Android adb empty @ CLI
- Next: `qa_fail_rollback` → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` + attach emulator → CORE PNG → `/agent-review-mobile`
- ship=**NO**

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/tuan-duong/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- qa: `qa/scenarios.md` · `qa/store/tuan-duong/` · board: **qa_fail_rollback** / Pending capture · store_capture=**skip**
- review: `review/findings.md` · `review_confirm=fix_gaps`
- reviewUrl: `ui/prototype/ios/index.html#sc-tuan-duong` · `ui/prototype/android/index.html#sc-tuan-duong`
- implement: `specs/tuan-duong/implement/ios.md` · `android.md`
