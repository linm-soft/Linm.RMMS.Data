# STATUS — xac-nhan-tuyen

| Field | Value |
|-------|-------|
| feature | `xac-nhan-tuyen` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/xac-nhan-tuyen.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Integration — **cấm ERP.*** |
| updatedAt | `2026-11-19T16:57:55.585Z` |
| lastRole | `review` · **fix_gaps** · task `task_8c09b8ec` · ship BLOCKED |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/xac-nhan-tuyen-control-hint.md · xac-nhan-tuyen-bff-endpoints.md · xac-nhan-tuyen-real-data.md · xac-nhan-tuyen-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md · ui/review/demo-parity.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/xac-nhan-tuyen.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/xac-nhan-tuyen/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_2831f496 | xac-nhan-tuyen | data_analy | — | **done** | changeScope=new_page · packKind=sheet · POST route-confirm · GET profile hydrate · road-routes/search |
| task_3ba38842 | xac-nhan-tuyen | po | data_analy | **done** | requirement + po-compact · AC-XNT-01..12 · handoff Design |
| task_f146a06b | xac-nhan-tuyen | design | po | **done** | dual ROUTE-CONFIRM · design_confirm=approve · reviewUrl ios+android · design-compact |
| task_f529b81d | xac-nhan-tuyen | sa | design | **done** | solution_confirm=approve · reuse BFF ConfirmRoute+profile+search · Step 4b SKIP · sa-compact · next TL |
| task_827009f6 | xac-nhan-tuyen | team_lead | sa | **done** | T-IOS-XNT · T-AND-XNT · T-BE n/a · route_confirm=approve · team_lead-compact · next Dev |
| task_401adf38 | xac-nhan-tuyen | dev | team_lead | **done** | T-IOS-XNT · T-AND-XNT · VERIFY GATE PASS · Step 4b SKIP · DEP-XNT closed · next QA |
| task_7fe2ec93 | xac-nhan-tuyen | qa | dev | **fail** | e2e ×1 · A10 PASS · simctl launch FAIL org.linmsoft.rmms · installed=com.drvn.rmms.store · no CORE PNG · cấm re-run · qa-compact |
| task_8c09b8ec | xac-nhan-tuyen | review | qa | **done** | review_confirm=fix_gaps · ship BLOCKED · review-compact OK |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — simctl launch `org.linmsoft.rmms` FBSOpenApplicationServiceErrorDomain code=4 · installed bundle `com.drvn.rmms.store` · no A11+
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual BLOCKED · Pending capture → re-QA → re-review
- Android emulator not attached at e2e run (Pixel_2 AVD exists)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- sibling: `toi-ly-trinh` RO · DEP-XNT **closed** (CTA navigates `/xac-nhan-tuyen?cap-nhat=1`)
- compact: `handoff/*-compact.md` · `handoff/review-compact.md`
- qa: `qa/scenarios.md` · `qa/store/xac-nhan-tuyen/` · board: **qa_fail_rollback** / Pending capture · store_capture=**skip**
- review: `review/findings.md` · review_confirm=**fix_gaps** · reviewUrlIos/Android = `prototype/ios|android/index.html`
- next: Pending capture → re-QA → re-review · **cấm** ship until capture PASS
