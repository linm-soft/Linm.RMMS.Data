# STATUS — tuan-duong-lich-su

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tuan-duong-lich-su.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T11:10:36.921Z` |
| contentHash | `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` |
| data_analy | **PASS** · task `task_48f831aa` · compact `handoff/data_analy-compact.md` |
| po | **PASS** · task `task_998be2c5` · `po/requirement.md` · compact `handoff/po-compact.md` · autoApprove=ON |
| design | **PASS** · task `task_7df12a9f` · `ui/design.md` · dual prototype · compact `handoff/design-compact.md` · design_confirm=approve · autoApprove=ON |
| sa | **PASS** · task `task_fd2574b6` · `be/solution-discovery.md` · compact `handoff/sa-compact.md` · solution_confirm=approve · autoApprove=ON |
| team_lead | **PASS** · task `task_1c631a26` · `task/tuan-duong-lich-su.md` · `task/route_confirm.md` · compact `handoff/team_lead-compact.md` · route_confirm=route_a · autoApprove=ON |
| dev | **PASS** · task `task_4fe8e2de` · `implement/ios.md` · `implement/android.md` · compact `handoff/dev-compact.md` · VERIFY iOS+Android+BFF PASS · **cấm** e2e |
| qa | **FAIL** · task `task_0f8e9a54` · ok:false · GAP-QA-E2E-LAUNCH-01 · store_qa=skip · compact `handoff/qa-compact.md` |
| review | **PASS (role)** · task `task_8add0960` · `review_confirm=fix_gaps` · findings + compact · product **không** ship |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| review | feature | `task_8add0960` | `2026-11-20T11:15:00.000Z` · **released** (review_confirm=fix_gaps · DoR PASS · handoff QA re-run) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tuan-duong-lich-su-control-hint.md · tuan-duong-lich-su-bff-endpoints.md · tuan-duong-lich-su-real-data.md · tuan-duong-lich-su-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tuan-duong-lich-su.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tuan-duong-lich-su/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_48f831aa | tuan-duong-lich-su | data_analy | — | **completed** | roleOnly · GAP-PKT-ROLE-01 |
| task_998be2c5 | tuan-duong-lich-su | po | data_analy | **completed** | roleOnly · autoApprove · hash skip |
| task_7df12a9f | tuan-duong-lich-su | design | po | **completed** | roleOnly · autoApprove · design_confirm=approve · hash skip · **cấm** e2e |
| task_fd2574b6 | tuan-duong-lich-su | sa | design | **completed** | roleOnly · autoApprove · solution_confirm=approve · Step 4b N/A · **cấm** e2e |
| task_1c631a26 | tuan-duong-lich-su | team_lead | sa | **completed** | roleOnly · route_a · T-TDLS-IOS/AND-01..04 · T-BE n/a · **cấm** e2e · GAP-PKT-ROLE-01 |
| task_4fe8e2de | tuan-duong-lich-su | dev | team_lead | **completed** | dual cite peer PatrolHistory · zones TDLS · debounce 300 · last-good · VERIFY PASS · **cấm** e2e |
| task_0f8e9a54 | tuan-duong-lich-su | qa | dev | **failed** | e2e ×1 ok:false · GAP-QA-E2E-LAUNCH-01 · store skip · **cấm** re-run · DoR FAIL |
| task_8add0960 | tuan-duong-lich-su | review | qa | **completed** | review_confirm=fix_gaps · GAP-QA-E2E-LAUNCH-01 · GAP-MOB-E2E-VIS-01 · Spec/Dev OK · **cấm** ship |
| — | tuan-duong-detail | — | row tap | pending_confirm | action-tree |

## Blockers / open questions

- GAP-QA-E2E-LAUNCH-01: `simctl launch org.linmsoft.rmms` FBSOpenApplicationServiceErrorDomain code=4 · no Maestro/PNG · **Pending capture** re-run · **block** ship.
- GAP-MOB-E2E-VIS-01: no A3/P6 CORE PNG · visual SKIP · store_qa=skip.
- GAP-MOB-TDLS-MAP-01: URL-MAP `/tuan-duong/lich-su` still cites `GET /patrol/sessions` — live HistoryPage = `GET /patrol/check-ins` (SA locks check-ins · docs align later · **không** block).
- Review: **fix_gaps** · không ship approve đến khi e2e+visual PASS.

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- peer cite: `patrol-history` · **cấm** overwrite
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/ios/index.html#sc-patrol-history`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong-lich-su/ui/prototype/android/index.html#sc-patrol-history`
- findings: `specs/tuan-duong-lich-su/review/findings.md`
- review-compact: `specs/tuan-duong-lich-su/handoff/review-compact.md`
- next: `/agent-qa-mobile` Pending capture re-run · **cấm** ship
