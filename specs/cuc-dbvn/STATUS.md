# STATUS — cuc-dbvn

| Field | Value |
|-------|-------|
| feature | `cuc-dbvn` |
| phase | `review` |
| status | `pending` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-dbvn.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-18T21:22:38.041Z` |
| contentHash | `sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54` |
| qaTask | `task_c222f20a` |
| qaVerdict | **FAIL** · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-03 |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| agent-qa-mobile | released | task_c222f20a | 2026-11-18T21:18:00.000Z |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-dbvn-control-hint.md · cuc-dbvn-bff-endpoints.md · cuc-dbvn-real-data.md · cuc-dbvn-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-dbvn.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-dbvn/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md | **blocked** (failed) |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_cc8422d3 | cuc-dbvn | data_analy | — | **done** | hub `/cuc/dbvn` · api — · 6 siblings pending_confirm |
| task_3d3b887e | cuc-dbvn | po | data_analy | **done** | requirement + po-compact · autoApprove ON · hash skip |
| task_71edd013 | cuc-dbvn | design | po | **done** | dual proto · design_confirm approve · hash skip · autoApprove ON |
| task_32913f61 | cuc-dbvn | sa | design | **done** | solution + sa-compact · solution_confirm approve · BFF none · Step 4b N/A · autoApprove ON |
| task_e2ef42c1 | cuc-dbvn | team_lead | sa | **done** | task + team_lead-compact · route_a · T-IOS/T-AND · T-BE n/a · autoApprove ON |
| task_a682b56b | cuc-dbvn | dev | team_lead | **done** | dual native · xcodegen+xcodebuild+assembleDebug+BFF PASS · autoApprove ON |
| task_c222f20a | cuc-dbvn | qa | dev | **failed** | e2e 1× FAIL · bundleId CLI `org.linmsoft.rmms` ≠ `com.drvn.rmms.store` · store skip · qa_fail_rollback |

## Blockers / open questions

- **GAP-QA-E2E-MOB-01** — `yarn e2e-qa-mobile` launch `org.linmsoft.rmms` · sim installed `com.drvn.rmms.store` · FBSOpenApplicationServiceErrorDomain code=4
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · align blocked
- **GAP-QA-STORE-03** — no Play/Android shots
- Rollback: board `qa_fail_rollback` · Pending capture with `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** re-run trong task này

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/cuc-dbvn/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md`
- reviewUrl: `specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn` · `specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn`
- next: board **`qa_fail_rollback`** · **cấm** `/agent-review*` until capture PASS
