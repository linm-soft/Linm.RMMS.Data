# STATUS — dot-tuan

| Field | Value |
|-------|-------|
| feature | `dot-tuan` |
| phase | `done` |
| status | `done` |
| taskId | `task_b77ed998` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/dot-tuan.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| updatedAt | `2026-11-20T03:24:00.356Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/dot-tuan-control-hint.md · dot-tuan-bff-endpoints.md · dot-tuan-real-data.md · dot-tuan-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/dot-tuan.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/dot-tuan/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| T-DT-IOS-01 | `#sc-dot-tuan` | ios | SA · route_a | **done** | shell · NavTitle · Back→tuan-duong · `/agent-dev-ios` |
| T-DT-IOS-02 | `#sc-dot-tuan` | ios | T-DT-IOS-01 | **done** | GET sessions · filter road · card RO · toast.loadFail |
| T-DT-IOS-03 | `#sc-dot-tuan` | ios | T-DT-IOS-02 | **done** | CTA nav · implement/ios.md · xcodebuild PASS |
| T-DT-AND-01 | `#sc-dot-tuan` | android | SA · route_a | **done** | shell dual · `/agent-dev-android` |
| T-DT-AND-02 | `#sc-dot-tuan` | android | T-DT-AND-01 | **done** | GET + card RO · UiState |
| T-DT-AND-03 | `#sc-dot-tuan` | android | T-DT-AND-02 | **done** | CTA nav · implement/android.md · assembleDebug PASS |
| T-BE-API | — | be | — | n/a | Step 4b SKIP · reuse patrol/sessions |
| T-BE-MIG | — | be | — | n/a | no migration |
| T-DT-QA-01 | `#sc-dot-tuan` | qa | T-DT-IOS-03 · T-DT-AND-03 | **fail** | e2e ×1 · A10 PASS · A11 launch bundle mismatch · visual SKIP |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — CLI launch `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · Android adb empty · no CORE PNG · visual SKIP · **cấm** re-run trong task · Pending capture khi queue xong · worker skip capture → review-code
- changeScope=new_page hub WaveDHubPage · Step 4b N/A · debt: sibling ket-ca/kien-nghi toast-only

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/dot-tuan/handoff/data_analy-compact.md` · `specs/dot-tuan/handoff/po-compact.md` · `specs/dot-tuan/handoff/design-compact.md` · `specs/dot-tuan/handoff/sa-compact.md` · `specs/dot-tuan/handoff/team_lead-compact.md` · `specs/dot-tuan/handoff/dev-compact.md` · `specs/dot-tuan/handoff/qa-compact.md` · `specs/dot-tuan/handoff/review-compact.md`
- reviewUrl: `specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan` · `specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan`
- sibling pending_confirm: tuan-duong-ket-ca · kien-nghi · kien-nghi-moi · kien-nghi-detail · tuan-kiem
