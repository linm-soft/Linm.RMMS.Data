# STATUS — toi-cap-nhat

| Field | Value |
|-------|-------|
| feature | `toi-cap-nhat` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-cap-nhat.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T11:11:28.024Z` |
| lastRole | `review` · **fix_gaps** · task `task_528260e5` · ship BLOCKED |
| reviewConfirm | `fix_gaps` (autoApprove ON) |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-cap-nhat-control-hint.md · toi-cap-nhat-bff-endpoints.md · toi-cap-nhat-real-data.md · toi-cap-nhat-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · prototype/ios/index.html · prototype/android/index.html | **confirmed** |
| 2.2 | sa | be/solution-discovery.md | **confirmed** |
| 3 | team-lead | task/toi-cap-nhat.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-cap-nhat/CAPTURE.md · handoff/qa-compact.md | **done** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_550397d8 | toi-cap-nhat | data_analy | — | **done** | sheet ME-INFO · GET/PUT auth/profile + PUT integration/users/me/profile · changeScope=new_page |
| task_274e9ff6 | toi-cap-nhat | po | data_analy | **done** | requirement + compact · AC dual · handoff Design · changeScope=new_page |
| task_c664b4a9 | toi-cap-nhat | design | po | **done** | dual ME-INFO · leave DES · design_confirm=approve · changeScope=new_page |
| task_2f1dd86c | toi-cap-nhat | sa | design | **done** | solution confirmed · BFF reuse · Step 4b skip · handoff TL · changeScope=new_page |
| task_7e8c6c15 | toi-cap-nhat | team_lead | sa | **done** | T-TCN-IOS/AND-01..03 · T-BE n/a · route_a · handoff Dev · changeScope=new_page |
| task_b2919bd8 | toi-cap-nhat | dev | team_lead | **done** | MeProfile dual · leave DES · VERIFY iOS/Android/BFF PASS · changeScope=new_page |
| task_f81065dc | toi-cap-nhat | qa | dev | **failed** | e2e×1 FAIL · A10 PASS · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip · Pending capture |
| task_528260e5 | toi-cap-nhat | review | qa | **done** | review_confirm=fix_gaps · ship BLOCKED · review-compact OK |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — Pixel_2 adb empty @ CLI after A10 (emu OOM/exit) · Pending capture · re-QA `/agent-qa-mobile`
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · align blocked
- review: **fix_gaps** · ship=NO · next ổn định adb → re-QA → re-review · **cấm** ship until capture PASS

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- review: `review/findings.md` · board: **qa_fail_rollback** · store_capture=**skip**
- next: Pending capture → re-QA → re-review · **cấm** ship until capture PASS
