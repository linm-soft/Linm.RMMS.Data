# STATUS — cuc

| Field | Value |
|-------|-------|
| feature | `cuc` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · **none** trên slug |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc` |
| prototype.artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| updatedAt | `2026-11-18T15:40:08.388Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — (unlocked · review `fix_gaps` · await re-QA) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-control-hint.md · cuc-bff-endpoints.md · cuc-real-data.md · cuc-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · ui/review/demo-parity.md · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_45f9bd09 | cuc | data_analy | — | **completed** | hub `/cuc` · api — · 3 doors pending_confirm |
| task_13795c83 | cuc | po | data_analy | **completed** | requirement + po-compact · hash skip · autoApprove ON |
| task_39fa3e60 | cuc | design | po | **completed** | dual proto · ux-analy · demo-parity · design-compact · autoApprove ON |
| task_1f3a60c3 | cuc | sa | design | **completed** | solution + sa-compact · BFF none · tz/xco/share_na · autoApprove ON |
| task_c1a4a014 | cuc | team_lead | sa | **completed** | T-IOS-CUC · T-AND-CUC · T-BE/KIT n/a · route `/cuc` · team_lead-compact · autoApprove ON |
| task_1d911d50 | cuc | dev | team_lead | **completed** | iOS+Android hub · build PASS · dev-compact · Step 4b N/A |
| task_e760f491 | cuc | qa | dev | **failed** | e2e FAIL · GAP-QA-E2E-MOB-01 · `qa_fail_rollback` |
| task_e260c7ee | cuc | review | qa | **completed** | findings + review-compact · `review_confirm=fix_gaps` · align blocked · **cấm** phase=done |
| — | cuc | qa | review | pending | re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |
| — | cuc | review | qa | pending | after QA PASS · vision CORE |
| — | cuc-thong-tin | — | cuc | pending_confirm | door info · GAP-MOB-ACT-06 |
| — | cuc-dbvn | — | cuc | pending_confirm | door work · GAP-MOB-ACT-06 |
| — | cuc-duong-day-nong | — | cuc | pending_confirm | door hot · analy sibling done |

## Blockers / open questions

- **GAP-QA-E2E-MOB-01** — `yarn e2e-qa-mobile` default launch `org.linmsoft.rmms` · sim installed `com.drvn.rmms.store` → A11+ FAIL · no CORE PNG
- **GAP-MOB-E2E-VIS-01** · **GAP-QA-STORE-03** — review align OPEN · **cấm** `review_confirm` PASS
- Rollback: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · board **`qa_fail_rollback`** → re-QA → review lại
- Review R-01..R-03 security/DTO OK · queue sync may set phase=done — **override** keep `blocked` / `fix_gaps` until CORE PASS

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl · **cấm** e2e ở Dev/Review
- handoff: `specs/cuc/handoff/data_analy-compact.md` · `…/po-compact.md` · `…/design-compact.md` · `…/sa-compact.md` · `…/team_lead-compact.md` · `…/dev-compact.md` · `…/qa-compact.md` · `…/review-compact.md`
- review: ios `#sc-cuc` · android `#sc-cuc` · findings `review/findings.md`
- tasks: T-IOS-CUC · T-AND-CUC · T-BE n/a · T-KIT n/a · T-QA-CUC fail · T-REVIEW fix_gaps
