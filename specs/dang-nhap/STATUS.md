# STATUS — dang-nhap

| Field | Value |
|-------|-------|
| feature | `dang-nhap` |
| phase | `done` |
| status | `done` |
| lastRole | `review` · **fix_gaps** · `task_f1db6963` · next `qa_fail_rollback` |
| packKind | `shell` |
| demo | **N/A** · ref `#sc-login` · pack dual `ui/prototype/{ios,android}/index.html` |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/dang-nhap.md` → `login.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/ios/index.html#sc-login` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dang-nhap/ui/prototype/android/index.html#sc-login` |
| prototype.artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| updatedAt | `2026-11-18T18:29:37.544Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/dang-nhap-control-hint.md · dang-nhap-bff-endpoints.md · dang-nhap-real-data.md · dang-nhap-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · ui/review/demo-parity.md · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/dang-nhap.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/dang-nhap/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_1f0c62d6 | dang-nhap | data_analy | — | completed | roleOnly · shell login · BFF auth/* |
| task_4889607d | dang-nhap | po | data_analy | completed | roleOnly · requirement + po-compact · hash skip |
| task_a8c9abd1 | dang-nhap | design | po | completed | roleOnly · dual proto · design_confirm approve · hash skip |
| task_0df6b748 | dang-nhap | sa | design | completed | roleOnly · solution_confirm approve · reuse BFF auth · migration none |
| task_992ae6be | dang-nhap | team_lead | sa | completed | roleOnly · T-IOS-01 · T-AND-01 · T-BE=n/a · route_confirm approve · team_lead-compact |
| task_8e705c1c | dang-nhap | dev | team_lead | completed | roleOnly · T-IOS-01+T-AND-01 · builds PASS · shell gate · no backHome |
| task_b503d164 | dang-nhap | qa | dev | failed | roleOnly · e2e×1 FAIL A11-LAUNCH · GAP-QA-E2E-MOB-01 · qa_fail_rollback · capture=skipped |
| task_f1db6963 | dang-nhap | review | qa | completed | `review_confirm=fix_gaps` · P0=4 · handoff `review-compact.md` · **cấm** phase=done |

### Dev task pack (from team_lead)

| id | role | deps | status | notes |
|----|------|------|--------|-------|
| T-IOS-01 | Dev | — | completed | `/agent-dev-ios` · Login shell · BFF API-01/02/03 · xcodegen+sim PASS |
| T-AND-01 | Dev | — | completed | `/agent-dev-android` · mirror iOS · assembleDebug PASS |
| T-BE-01 | — | — | n/a | SA reuse · BFF dotnet PASS (verify) · no BE Write |
| T-QA-LOGIN-01 | QA | T-IOS-01 · T-AND-01 | blocked | e2e×1 FAIL · wrong bundle `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` · GAP-QA-E2E-MOB-01 |

## Blockers / open questions

- Review **fix_gaps** · P0: `GAP-QA-E2E-MOB-01` / `GAP-QA-E2E-02` (launch `org.linmsoft.rmms` ≠ `com.drvn.rmms.store`) · `GAP-MOB-E2E-VIS-01` · `GAP-QA-STORE-03` · `GAP-QA-REAL-01`
- Next: board `qa_fail_rollback` → re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` → capture CORE → `/agent-review-mobile` lại
- sibling `login-forgot` = pending_confirm · **cấm** start trước Approve (`GAP-MOB-ACT-06`)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- findings: `review/findings.md` · `REVIEW-META.json`
- reviewUrl: `ios/index.html#sc-login` · `android/index.html#sc-login`
- task: `task/dang-nhap.md`
- implement: `implement/ios.md` · `implement/android.md`
