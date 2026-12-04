# STATUS — cong-viec

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec.md` (**created** · GAP-F-CV-01 closed) |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Maintenance — **cấm ERP.*** |
| updatedAt | `2026-11-19T22:04:57.560Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cong-viec-control-hint.md · cong-viec-bff-endpoints.md · cong-viec-real-data.md · cong-viec-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/cong-viec.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cong-viec.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cong-viec/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_fb2905fb | cong-viec | data_analy | — | **completed** | roleOnly PASS · handoff → po |
| task_d402cb21 | cong-viec | po | data_analy | **completed** | roleOnly PASS · handoff → design · CTX created |
| task_05bc0753 | cong-viec | design | po | **completed** | roleOnly PASS · dual prototype · design_confirm approve · handoff → sa |
| task_a74ee244 | cong-viec | sa | design | **completed** | roleOnly PASS · solution_confirm approve · handoff → tl · compact sa-compact.md |
| task_c6f65e40 | cong-viec | team_lead | sa | **completed** | roleOnly PASS · T-CV-IOS/AND · route_a · handoff → dev · compact team_lead-compact.md |
| task_09c81ea7 | cong-viec | dev | team_lead | **completed** | dual native GV-W · VERIFY PASS · handoff → qa · compact dev-compact.md |
| task_6fd3c195 | cong-viec | qa | dev | **failed** | e2e ×1 ok=false · A10 PASS · adb empty GAP-QA-E2E-MOB-02 · skip capture · compact qa-compact.md |
| task_d346d4a6 | cong-viec | review | qa | **completed** | review-code · review_confirm=fix_gaps · visual SKIP · compact review-compact.md |
| — | cong-viec-detail | — | cong-viec | pending_confirm | action-tree enqueue |
| — | cong-viec-tien-do | — | cong-viec | pending_confirm | action-tree enqueue |
| — | cong-viec-nhat-ky | — | cong-viec | pending_confirm | action-tree enqueue |
| — | cong-viec-trao-doi | — | cong-viec | pending_confirm | action-tree enqueue |
| — | uoc-luong | — | cong-viec | pending_confirm | action-tree enqueue |
| — | van-de | — | cong-viec | pending_confirm | action-tree enqueue |

## Blockers / open questions

- GAP-F-CV-01: **closed** — CTX `cong-viec.md` created
- GAP-F-CV-02: **closed** — AssignForm `?mode=assign` in-slug · không primary list DoD
- GAP-F-CV-03: **closed** — export OUT
- GAP-F-CV-04: siblings enqueue pending_confirm · không gộp
- GAP-DES-DEMO-RESCAN-01: **PASS** — hash skip · không re-scan demo
- Dev VERIFY: iOS xcodegen+xcodebuild · Android assembleDebug · BFF dotnet build — **PASS** · Step 4b SKIP
- QA E2E: **FAIL** · `Không có emulator adb · GAP-QA-E2E-MOB-02` · A10-BFF PASS · no CORE PNG · **cấm** re-run trong review
- Review: **fix_gaps** · code/contract PASS · visual SKIP · Pending capture → re-queue `/agent-qa-mobile`

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` ×1 **FAIL** (cấm mfeStdUrl · cấm re-run @ review)
- compact: `specs/cong-viec/handoff/review-compact.md` · prior `qa-compact.md` · `dev-compact.md` · …
- reviewUrl: prototype/ios/index.html#GV-W · prototype/android/index.html#GV-W
- next: Pending capture (attach emulator adb) → `/agent-qa-mobile` → review visual · **cấm** start siblings
