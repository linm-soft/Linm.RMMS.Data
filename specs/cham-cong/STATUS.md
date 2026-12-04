# STATUS — cham-cong

| Field | Value |
|-------|-------|
| feature | `cham-cong` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | peer `docs/context/features/attendance.md` (+ `web-rmms-attendance.md`) · `cham-cong.md` MISSING |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| updatedAt | `2026-11-19T17:23:10.353Z` |
| lastRole | `review` · **fix_gaps** · `task_66ca52a1` · next `qa_fail_rollback` · ship=NO |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cham-cong-control-hint.md · cham-cong-bff-endpoints.md · cham-cong-real-data.md · cham-cong-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cham-cong.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cham-cong/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_aeaa739b | cham-cong | data_analy | — | **completed** | hub · new_page · BY-URL `/cham-cong` · BFF patrol/attendance-logs |
| task_ec53b6ab | cham-cong | po | data_analy | **completed** | requirement + po-compact · DoD live GET+POST · Pattern B · empty live-only |
| task_3ad96f2b | cham-cong | design | po | **completed** | dual prototype · Pattern B · GpsDenyModal · design_confirm=approve · autoApprove |
| task_1fad6f07 | cham-cong | sa | design | **completed** | solution + sa-compact · Patrol reuse · Step 4b SKIP · solution_confirm=approve · autoApprove |
| task_184ccf43 | cham-cong | team_lead | sa | **completed** | task pack · route_a · T-CC-IOS/AND-01..04 · T-BE n/a · team_lead-compact · autoApprove |
| task_0223603c | cham-cong | dev | team_lead | **completed** | dual hub · GET loadFail toast · POST+GPS · GpsDeny · build PASS · Step 4b SKIP · dev-compact |
| task_e7eef4e3 | cham-cong | qa | dev | **fail** | e2e ×1 · A10 PASS · simctl launch FAIL org.linmsoft.rmms · installed=com.drvn.rmms.store · no CORE PNG · cấm re-run · qa-compact |
| task_66ca52a1 | cham-cong | review | qa | **completed** | `review_confirm=fix_gaps` · P0=4 · handoff review-compact · ship=NO · **cấm** phase=done |

## Blockers / open questions

- CTX path `docs/context/features/cham-cong.md` MISSING — cited peer `attendance.md` (alias VN). Non-blocking.
- Review **fix_gaps** · P0: **GAP-QA-E2E-MOB-02** (CLI `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`) · **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01** · Android adb empty
- Next: `qa_fail_rollback` → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` + attach emulator → CORE PNG → `/agent-review-mobile` lại
- **cấm** ship / phase=done until capture PASS + review approve
- siblings cham-cong-report/day/log = pending_confirm · **cấm** start

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/cham-cong/handoff/*-compact.md` · `handoff/review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- qa: `qa/scenarios.md` · `qa/store/cham-cong/` · board: **qa_fail_rollback** / Pending capture · store_capture=**skip**
- review: `review/findings.md` · `review_confirm=fix_gaps` · ship=NO
- next: Pending capture → re-QA → re-review · **cấm** ship until capture PASS
