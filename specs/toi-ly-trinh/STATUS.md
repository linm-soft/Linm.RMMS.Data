# STATUS — toi-ly-trinh

| Field | Value |
|-------|-------|
| feature | `toi-ly-trinh` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-ly-trinh.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T08:10:51.238Z` |
| lastRole | `review` · **fix_gaps** · task `task_bec7e3ac` · ship BLOCKED |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-ly-trinh-control-hint.md · toi-ly-trinh-bff-endpoints.md · toi-ly-trinh-real-data.md · toi-ly-trinh-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-ly-trinh.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-ly-trinh/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_062afa92 | toi-ly-trinh | data_analy | — | **done** | changeScope=new_page · packKind=sheet · GET auth/profile · CTA→xac-nhan-tuyen |
| task_718a426b | toi-ly-trinh | po | data_analy | **done** | changeScope=new_page · sheet RO · AC-TLT-01..12 · handoff Design · autoApprove ON |
| task_d54f7c85 | toi-ly-trinh | design | po | **done** | changeScope=new_page · DES-MOB-CHAINAGE · dual ios/android · design_confirm=approve · compact OK |
| task_c8d03d86 | toi-ly-trinh | sa | design | **done** | changeScope=new_page · sheet RO · API-01 GET auth/profile · solution_confirm=approve · Step4b SKIP · compact OK |
| task_0ada43ec | toi-ly-trinh | team_lead | sa | **done** | changeScope=new_page · route_confirm=approve · T-IOS-TLT · T-AND-TLT · T-BE n/a · compact OK |
| task_e2273830 | toi-ly-trinh | dev | team_lead | **done** | changeScope=new_page · kit LinmCard/Primary/Toast · BY-URL /toi/ly-trinh · VERIFY PASS · Step4b SKIP · compact OK |
| task_f4ea993d | toi-ly-trinh | qa | dev | **fail** | e2e ×1 · A10 PASS · simctl launch FAIL · no CORE PNG · cấm re-run · qa-compact |
| task_bec7e3ac | toi-ly-trinh | review | qa | **done** | review_confirm=fix_gaps · ship BLOCKED · review-compact OK |

## Blockers / open questions

- DEP-XNT: sibling `xac-nhan-tuyen` draft — CTA toast-only (không gộp)
- **GAP-QA-E2E-MOB-02** — simctl launch `org.linmsoft.rmms` FBSOpenApplicationServiceErrorDomain code=4 · no A11+
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual BLOCKED · Pending capture → re-QA → re-review

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `handoff/*-compact.md` · `handoff/review-compact.md`
- qa: `qa/scenarios.md` · `qa/store/toi-ly-trinh/` · board: **qa_fail_rollback** · store_capture=**skip**
- review: `review/findings.md` · `ui/review/demo-parity.md` PASS · reviewUrlIos/Android = `prototype/ios|android/index.html`
- next: Pending capture → re-QA → re-review · **cấm** ship until capture PASS
