# STATUS — anh-vi-tri

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/anh-vi-tri.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T04:36:18.058Z` |
| lastRole | `review` · **PASS** · task `task_a7552f70` · handoff `handoff/review-compact.md` · `review_confirm=approve` · residual E2E GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/anh-vi-tri-control-hint.md · anh-vi-tri-bff-endpoints.md · anh-vi-tri-real-data.md · anh-vi-tri-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/anh-vi-tri.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/anh-vi-tri/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_ad656dda | anh-vi-tri | data_analy | — | **completed** | sheet · PhotoGeo · files/* · HITL · peer photo-geo-capture keep |
| task_13d3c69f | anh-vi-tri | po | data_analy | **completed** | requirement + po-compact · Device AC · handoff Design · autoApprove ON |
| task_4a28c2c9 | anh-vi-tri | design | po | **completed** | dual proto + reviewUrl · design-compact · hash skip · autoApprove ON · GAP-MOB-AVT-DUAL-01 closed |
| task_4d299def | anh-vi-tri | sa | design | **completed** | solution + sa-compact · GAP-PGC-BE-01/DETECT-01 CLOSED P1 · Step 4b N/A · autoApprove ON |
| task_c7d5bbd4 | anh-vi-tri | team_lead | sa | **completed** | task T-IOS-AVT/T-AND-AVT · route_a · T-BE/T-BFF n/a · team_lead-compact · autoApprove ON |
| task_efd6cb67 | anh-vi-tri | dev | team_lead | **completed** | T-IOS-AVT+T-AND-AVT · BY-URL `/anh-vi-tri` · peer reuse · xcodegen+assembleDebug+BFF PASS · Step 4b N/A |
| task_27aad66b | anh-vi-tri | qa | dev | **failed** | e2e 1× FAIL · A10 PASS · A11 launch FAIL · store_capture=skip · qa_fail_rollback |
| task_a7552f70 | anh-vi-tri | review | qa | **completed** | findings+review-compact · approve · Must=0 · residual E2E infra · autoApprove ON |

## Blockers / open questions

- GAP-QA-E2E-MOB-02 — CLI `org.linmsoft.rmms` not on sim (installed=`com.drvn.rmms.store`) · residual (Review PASS · follow-up re-QA)
- GAP-MOB-E2E-VIS-01 — no CORE PNG · visual align blocked until capture
- debt (dev): offline file upload queue = fail toast
- Could: `#validation-banner`→`banner` · `#meta-card` wrapper id optional

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/anh-vi-tri/handoff/review-compact.md`
- findings: `review/findings.md`
- reviewUrl iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/ios/index.html`
- reviewUrl Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/anh-vi-tri/ui/prototype/android/index.html`
