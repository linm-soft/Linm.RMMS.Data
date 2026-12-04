# STATUS — luu-tru

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/luu-tru.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| lastRole | `review` · **fix_gaps** · `task_0e43419f` · ship=NO · next re-QA |
| reviewConfirm | `fix_gaps` (autoApprove ON) |
| updatedAt | `2026-11-19T12:27:58.895Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/luu-tru-control-hint.md · luu-tru-bff-endpoints.md · luu-tru-real-data.md · luu-tru-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/luu-tru.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/luu-tru/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_a94bf7d8 | luu-tru | data_analy | — | **completed** | new_page · OfflineQueue `/luu-tru` · peer patrol-offline |
| task_2cc6cbc7 | luu-tru | po | data_analy | **completed** | changeScope=new_page · list · replay check-ins · autoApprove ON |
| task_5d78d0e0 | luu-tru | design | po | **completed** | dual proto · design_confirm approve · hashSkip · next `/agent-sa-mobile` |
| task_6d6efd0d | luu-tru | sa | design | **completed** | solution_confirm approve · peer API reuse · next `/agent-tl-mobile` |
| task_80db1362 | luu-tru | team_lead | sa | **completed** | T-IOS-LT/T-AND-LT ready · T-BE n/a · route_a approve · next `/agent-dev-ios` |
| task_034ba7fb | luu-tru | dev | team_lead | **completed** | iOS+Android VERIFY PASS · Step 4b N/A · next `/agent-qa*` |
| task_650abeea | luu-tru | qa | dev | **FAIL** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 · no CORE PNG · store skip · qa-compact |
| task_0e43419f | luu-tru | review | qa | **completed** | review_confirm=fix_gaps · ship=NO · product PASS · re-QA queued |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — adb install `emulator-5554 not found` · early-stop · no CORE PNG · **GAP-MOB-E2E-VIS-01** · store_capture=skip · `qa_fail_rollback`
- Next: Pixel_2 adb stable + store bundle → Pending capture → `/agent-qa*` re-QA → re-review when CORE PNG
- none (incident P2: có incidentBody → POST · thiếu = keep — chốt PO/SA)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/luu-tru/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- next: `/agent-qa*` re-QA (`qa_fail_rollback`) · ship=NO · GAP-PKT-ROLE-01
