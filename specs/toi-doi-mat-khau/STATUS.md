# STATUS — toi-doi-mat-khau

| Field | Value |
|-------|-------|
| feature | `toi-doi-mat-khau` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-doi-mat-khau.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T09:11:04.442Z` |
| taskId | `task_01371512` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| review | toi-doi-mat-khau | task_01371512 | 2026-11-19T09:09:28.000Z · **released** (review_confirm=fix_gaps · Spec+Dev PASS · QA e2e FAIL) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-doi-mat-khau-control-hint.md · toi-doi-mat-khau-bff-endpoints.md · toi-doi-mat-khau-real-data.md · toi-doi-mat-khau-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/toi-doi-mat-khau.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · ui/review/demo-parity.md · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-doi-mat-khau.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-doi-mat-khau/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_301d897c | toi-doi-mat-khau | data_analy | — | **completed** | sheet · POST auth/change-password · hash skip |
| task_e62f1f55 | toi-doi-mat-khau | po | data_analy | **completed** | sheet · S-TDMK-01 · CTX created · handoff Design |
| task_50bc43ef | toi-doi-mat-khau | design | po | **completed** | sheet · ME-PASSWORD dual · design_confirm=approve · handoff SA |
| task_5b2db114 | toi-doi-mat-khau | sa | design | **completed** | sheet · Auth POST · Step4b skip · solution_confirm=approve · handoff TL |
| task_a8c87d19 | toi-doi-mat-khau | team_lead | sa | **completed** | sheet · T-IOS/AND-TDMK · T-BE n/a · route_confirm=approve · handoff Dev |
| task_da0a8654 | toi-doi-mat-khau | dev | team_lead | **completed** | sheet · T-IOS/AND-TDMK · VERIFY PASS · leave DES · handoff QA |
| task_d988df40 | toi-doi-mat-khau | qa | dev | **failed** | sheet · e2e 1-run · A10 PASS · adb empty · GAP-QA-E2E-MOB-02 · store skip |
| task_01371512 | toi-doi-mat-khau | review | qa | **completed** | sheet · review_confirm=fix_gaps · Spec+Dev PASS · e2e/visual open |

## Blockers / open questions

- GAP-QA-E2E-MOB-02 — Pixel_2 adb drop @ CLI after A10 · Pending capture · re-QA `/agent-qa-mobile`
- GAP-MOB-E2E-VIS-01 — no CORE PNG · align blocked

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/toi-doi-mat-khau/handoff/review-compact.md`
- next: re-QA after Pixel_2 adb stable · qa_fail_rollback Pending capture · **cấm** e2e tại review (done)
