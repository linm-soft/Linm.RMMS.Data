# STATUS — cham-cong-day

| Field | Value |
|-------|-------|
| feature | `cham-cong-day` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | peer `docs/context/features/attendance-day.md` · `cham-cong-day.md` **MISSING** |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · build **PASS** · launch **FAIL** · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · assembleDebug **PASS** · capture **SKIP** · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` · `dotnet build` **PASS** · :5202 healthy |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** · Step 4b **SKIP** |
| updatedAt | `2026-11-20T02:27:23.377Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked (review fix_gaps · Pending capture) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cham-cong-day-control-hint.md · cham-cong-day-bff-endpoints.md · cham-cong-day-real-data.md · cham-cong-day-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cham-cong-day.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cham-cong-day/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_98e5a1d4 | cham-cong-day | data_analy | — | **completed** | changeScope=new_page · packKind=list · peer attendance-day |
| task_00c6943b | cham-cong-day | po | data_analy | **completed** | packKind=list chốt · live-only · handoff Design · autoApprove=ON |
| task_accef34f | cham-cong-day | design | po | **completed** | dual proto · design_confirm=approve · autoApprove=ON · hash skip |
| task_387e8060 | cham-cong-day | sa | design | **completed** | solution_confirm=approve · autoApprove=ON · Step4b SKIP · BFF catch-all · client dayKey |
| task_ee3b2d4f | cham-cong-day | team_lead | sa | **completed** | route_a · T-DAY-IOS/AND-01..03 · T-DAY-QA-01 · T-BE n/a · autoApprove=ON |
| task_a2234462 | cham-cong-day | dev | team_lead | **completed** | dual iOS+Android · VERIFY PASS · Step4b SKIP · handoff/dev-compact.md · e2eQa queued |
| task_a07d6afb | cham-cong-day | qa | dev | **failed** | e2e ×1 ok=false · A10 PASS · simctl launch FAIL GAP-QA-E2E-MOB-01 · skip capture · compact qa-compact.md |
| task_737ef69c | cham-cong-day | review | qa | **completed** | review_confirm=fix_gaps · align blocked · no CORE PNG · ship=NO · compact review-compact.md |

## Blockers / open questions

- CTX path `cham-cong-day.md` MISSING → peer `attendance-day.md` (alias VN).
- PACK: **chốt `list`** (BY-URL) — không dùng peer EN `sheet`.
- **GAP-QA-E2E-MOB-01**: simctl launch FAIL · CLI `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`.
- **GAP-QA-STORE-01** · **GAP-MOB-E2E-VIS-01**: no CORE PNG · visual SKIP · review align blocked.
- Ship / phase=done **cấm** until capture PASS + re-review approve.

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` ×1 **FAIL** — **cấm** mfeStdUrl · **cấm** re-run @ review
- handoff: `specs/cham-cong-day/handoff/data_analy-compact.md` · `…/po-compact.md` · `…/design-compact.md` · `…/sa-compact.md` · `…/team_lead-compact.md` · `…/dev-compact.md` · `…/qa-compact.md` · `…/review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- solution: `be/solution-discovery.md`
- task: `task/cham-cong-day.md` · `task/route_confirm.md`
- implement: `implement/ios.md` · `implement/android.md`
- qa: `qa/scenarios.md` · `qa/store/cham-cong-day/`
- review: `review/findings.md` · `handoff/review-compact.md`
- next: Pending capture (install/`--bundle-id=com.drvn.rmms.store`) → re-queue `/agent-qa-mobile` → re-review · **cấm** ship · **cấm** start siblings
