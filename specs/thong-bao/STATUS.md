# STATUS — thong-bao

| Field | Value |
|-------|-------|
| feature | `thong-bao` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| changeScope | `new_page` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/thong-bao.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | `/thong-bao` |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · `notification/inbox` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Notification — **cấm ERP.*** |
| dataAnaly | `specs/_data-analy/thong-bao-control-hint.md` · `thong-bao-bff-endpoints.md` · `thong-bao-real-data.md` · `thong-bao-action-tree.md` |
| handoff | `specs/thong-bao/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md` |
| taskId | `task_1f7e0e5e` |
| lastRole | `review` · **fix_gaps** · `task_1f7e0e5e` · ship=NO · next re-QA |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| versionGate | `ok` |
| contentHash | `sha256:thong-bao-analy-20261119` |
| poContentHash | `sha256:thong-bao-po-req-20261119a` |
| designConfirm | `approve` (autoApprove ON) |
| solutionConfirm | `approve` (autoApprove ON) |
| solutionContentHash | `sha256:thong-bao-sa-sol-20261119a` |
| routeConfirm | `route_a` (autoApprove ON) |
| tlContentHash | `sha256:thong-bao-tl-task-20261119a` |
| devContentHash | `sha256:thong-bao-dev-impl-20261119a` |
| qaContentHash | `sha256:thong-bao-qa-e2e-20261119a` |
| reviewConfirm | `fix_gaps` (autoApprove ON) |
| updatedAt | `2026-11-19T10:40:08.867Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/thong-bao-control-hint.md · thong-bao-bff-endpoints.md · thong-bao-real-data.md · thong-bao-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/thong-bao.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/thong-bao.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/thong-bao/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_bc71b6e4 | thong-bao | data_analy | — | **done** | list · OP-02 · GET inbox + mark-read · peer ops no-overwrite |
| task_e7c1831a | thong-bao | po | data_analy | **done** | requirement · CTX · AC-TB-01..15 · GAP-F-TB-01/02 OUT · handoff Design |
| task_f3249e7d | thong-bao | design | po | **done** | dual kit OP-02/03/04/06 · design_confirm=approve · handoff SA |
| task_1a3fe78b | thong-bao | sa | design | **done** | solution_confirm=approve · Notification live · Step4b SKIP · handoff TL |
| task_583b85f7 | thong-bao | team_lead | sa | **done** | route_a · T-IOS/AND-LIST+MARK · T-BFF/BE n/a · handoff Dev |
| task_98ba53a3 | thong-bao | dev | team_lead | **done** | T-IOS/AND-LIST+MARK · VERIFY PASS · handoff QA |
| task_9ff85d5c | thong-bao | qa | dev | **failed** | e2e×1 FAIL · GAP-QA-STORE-01/03 · GAP-MOB-E2E-VIS-01 · qa_fail_rollback · capture=skip |
| task_1f7e0e5e | thong-bao | review | qa | **done** | review_confirm=fix_gaps · ship=NO · product PASS · re-QA queued |

## Blockers / open questions

- **GAP-QA-STORE-01** — iOS Maestro: login stuck · assert `sc-home` FAIL · no A3-CORE
- **GAP-QA-STORE-03** — Android Maestro: System UI ANR · no P6-CORE
- **GAP-MOB-E2E-VIS-01** — thiếu CORE PNG → cấm PASS visual align
- GAP-F-TB-01/02 OUT (unchanged)
- review: **fix_gaps** · ship=NO · next `/agent-qa*` sau fix login→home + Android ANR · store_capture=**skip**
- board: **qa_fail_rollback** · Pending capture → re-QA

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- peer: `ops` (done · same Notification API · **cấm** overwrite)
- compact: `specs/thong-bao/handoff/review-compact.md`
- findings: `review/findings.md`
- board: **qa_fail_rollback** · store_capture=**skip** · review=**fix_gaps**
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html`
