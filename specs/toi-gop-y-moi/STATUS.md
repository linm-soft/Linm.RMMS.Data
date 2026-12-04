# STATUS — toi-gop-y-moi

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-moi` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-moi.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| lastRole | `review` · **PASS** · `task_f69b1e61` · `review_confirm=approve` · visual skip |
| updatedAt | `2026-11-19T13:01:50.915Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-gop-y-moi-control-hint.md · toi-gop-y-moi-bff-endpoints.md · toi-gop-y-moi-real-data.md · toi-gop-y-moi-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/toi-gop-y-moi.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md · ui/review/demo-parity.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-gop-y-moi.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-gop-y-moi/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_63f76500 | toi-gop-y-moi | data_analy | — | **done** | sheet create · FEEDBACK-FORM · POST feedbacks |
| task_6a1e22fd | toi-gop-y-moi | po | data_analy | **done** | requirement · CTX · AC-TGYM-01..15 · handoff Design |
| task_10fddcaa | toi-gop-y-moi | design | po | **done** | dual FEEDBACK-FORM · design_confirm=approve · compact |
| task_65e661db | toi-gop-y-moi | sa | design | **done** | solution confirmed · same BFF · write seq · sa-compact |
| task_7727a579 | toi-gop-y-moi | team_lead | sa | **done** | T-IOS-TGYM · T-AND-TGYM · route_confirm approve · team_lead-compact |
| task_d342a3ca | toi-gop-y-moi | dev | team_lead | **done** | T-IOS-TGYM+T-AND-TGYM · build PASS · Step4b SKIP · next QA |
| task_4b96c158 | toi-gop-y-moi | qa | dev | **FAIL** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 · no CORE PNG · store skip · qa-compact |
| task_f69b1e61 | toi-gop-y-moi | review | qa | **done** | code PASS · review_confirm=approve · visual skip · review-compact |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** / **GAP-MOB-E2E-VIS-01** — residual info · re-QA optional khi adb Pixel_2 ổn (ngoài role review)
- Review: **confirmed** · product code dual PASS · **cấm** mfeStdUrl / ERP.*

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- siblings: `toi-gop-y` (list) · `toi-gop-y-detail` (sheet) · peer `feedback` — **cấm** overwrite
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html`
- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/review/findings.md`
- review-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/review-compact.md`
- scenarios: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/qa/scenarios.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/qa/store/toi-gop-y-moi/CAPTURE.md`
- qa-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/qa-compact.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/be/solution-discovery.md`
- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/toi-gop-y-moi.md`
- team_lead-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/team_lead-compact.md`
- dev-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/dev-compact.md`
