# STATUS — cong-viec-nhat-ky

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec-nhat-ky.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T00:19:58.557Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked after review confirm |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cong-viec-nhat-ky-control-hint.md · cong-viec-nhat-ky-bff-endpoints.md · cong-viec-nhat-ky-real-data.md · cong-viec-nhat-ky-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cong-viec-nhat-ky.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cong-viec-nhat-ky/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_7e536c2e | cong-viec-nhat-ky | data_analy | — | **completed** | changeScope=new_page · packKind=list · filter=none · export=none |
| task_4cfdb2c9 | cong-viec-nhat-ky | po | data_analy | **completed** | changeScope=new_page · packKind=list · filter=none · export=none · autoApprove=ON |
| task_39c55563 | cong-viec-nhat-ky | design | po | **completed** | changeScope=new_page · packKind=list · dual proto · design_confirm=approve · autoApprove=ON · hash skip |
| task_4b82f57d | cong-viec-nhat-ky | sa | design | **completed** | changeScope=new_page · packKind=list · solution_confirm=approve · autoApprove=ON · Step4b=N/A · T-IOS-CVNK · T-AND-CVNK · HIST DEFER |
| task_90b1845b | cong-viec-nhat-ky | team_lead | sa | **completed** | changeScope=new_page · packKind=list · route_a · T-IOS-CVNK-01..04 · T-AND-CVNK-01..04 · T-BE n/a · HIST defer · autoApprove=ON |
| task_0a5431ba | cong-viec-nhat-ky | dev | team_lead | **completed** | T-IOS/AND-CVNK-01..04 · xcodegen+assembleDebug+BFF PASS · Step4b N/A · e2e queued QA |
| task_93baa4be | cong-viec-nhat-ky | qa | dev | **failed** | e2eQa ×1 · A10 PASS · GAP-QA-E2E-MOB-02 · no CORE · store_capture=skip · **cấm** re-run |
| task_bfa72564 | cong-viec-nhat-ky | review | qa | **completed** | review-code · review_confirm=approve · autoApprove=ON · residual GAP-QA-E2E-MOB-02 · **cấm** e2e |

## Blockers / open questions

- GAP-MOB-CVNK-HIST-01: **CLOSED P1** (client derive) · history API DEFER (`T-BE-CVNK-HIST`)
- GAP-MOB-CVNK-URLMAP-01: **CLOSED** · live = GetById (list path drift ignored)
- GAP-MOB-CVNK-PACK-01: BY-URL list vs peer mnt-log sheet — **PO chốt list** (closed)
- GAP-MOB-CVNK-ENTRY-01: entry chỉ status=done (parent act.log) · **verified** `showsLogAction`
- GAP-MOB-CVNK-CMT-01: comments = cong-viec-trao-doi
- **GAP-QA-E2E-MOB-02**: no emulator adb at CLI · Pending capture (P2 residual · không block review approve)
- **GAP-MOB-E2E-VIS-01**: no CORE PNG · visual SKIP

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- next: optional Pending capture (attach adb → `/agent-qa*`) · pipeline review **confirmed**
