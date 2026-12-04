# STATUS — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/van-de-moi.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T08:05:22.277Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked (review confirmed · residual E2E Pending capture) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/van-de-moi-control-hint.md · van-de-moi-bff-endpoints.md · van-de-moi-real-data.md · van-de-moi-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/van-de-moi.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/van-de-moi/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_6774490f | van-de-moi | data_analy | — | **done** | sheet · new_page · INC-N · DoR PASS |
| task_4d4039b5 | van-de-moi | po | data_analy | **done** | sheet · requirement + compact · autoApprove · handoff Design |
| task_4eee0edd | van-de-moi | design | po | **done** | dual proto + reviewUrl · DUAL-01 closed · autoApprove · handoff SA |
| task_df33c368 | van-de-moi | sa | design | **done** | solution + compact · GAPs CLOSED client · Step 4b N/A · autoApprove · handoff TL |
| task_09aa5295 | van-de-moi | team_lead | sa | **done** | T-IOS-VDM · T-AND-VDM · route_a · T-BE n/a · compact · handoff Dev |
| task_1bb4b7ed | van-de-moi | dev | team_lead | **done** | dual wire · xcodegen+assembleDebug+BFF PASS · compact · handoff QA |
| task_0f5c9a12 | van-de-moi | qa | dev | **done** | e2e ×1 FAIL · A10 PASS · GAP-QA-E2E-MOB-02 · capture skip · compact |
| task_a1208359 | van-de-moi | review | qa | **done** | findings + compact · approve · Must=0 · residual E2E Risk |

## Blockers / open questions

- GAP-MOB-VDM-SESS-01 · GAP-MOB-VDM-CHK-01 · GAP-MOB-VDM-GIS-01 · GAP-MOB-VDM-CAP-01 · GAP-MOB-VDM-CREATE-01 — **CLOSED** (Dev dual wire)
- GAP-MOB-VDM-DUAL-01 — **closed**
- **GAP-QA-E2E-MOB-02** — residual Risk · simctl launch bundle mismatch · adb empty · re-QA ngoài pipeline
- **GAP-MOB-E2E-VIS-01** — residual Risk · no CORE PNG
- debt: ResolvedOnSite→description · optional image-marks
- Pending capture `cap_task_0f5c9a12` (residual · không block review DoR)

## Links

- data-analy → po → ui → be → task → implement → qa → review **confirmed**
- native: e2eQa residual → Pending capture / re-QA — **cấm** mfeStdUrl
- compact: `specs/van-de-moi/handoff/review-compact.md`
- findings: `specs/van-de-moi/review/findings.md`
- prior qa compact: `specs/van-de-moi/handoff/qa-compact.md`
- reviewUrl iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/ios/index.html`
- reviewUrl Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/ui/prototype/android/index.html`
