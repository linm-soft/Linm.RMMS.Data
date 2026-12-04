# STATUS — tai-san-thu-thap

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-thu-thap.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T20:30:57.696Z` |
| lastRole | `review` · **fix_gaps** · `task_9ee58a7d` · next `qa_fail_rollback` · ship=NO |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — (released · review fix_gaps · artifacts written) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tai-san-thu-thap-control-hint.md · tai-san-thu-thap-bff-endpoints.md · tai-san-thu-thap-real-data.md · tai-san-thu-thap-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tai-san-thu-thap.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tai-san-thu-thap/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_0f3a9d7f | tai-san-thu-thap | data_analy | — | **done** | sheet · Pattern B · POST create · media GAP |
| task_b3f27fac | tai-san-thu-thap | po | data_analy | **done** | requirement + po-compact · autoApprove · hash skip |
| task_25073dec | tai-san-thu-thap | design | po | **done** | dual prototype AC-* · design_confirm=approve · handoff SA |
| task_62588555 | tai-san-thu-thap | sa | design | **done** | solution_confirm=approve · Pattern B · media GAP chốt · sa-compact |
| task_1af6bced | tai-san-thu-thap | team_lead | sa | **done** | route_a · T-IOS/T-AND · T-BE n/a · team_lead-compact |
| task_130c2646 | tai-san-thu-thap | dev | team_lead | **done** | Pattern B dual · Source=manual · hub wire · VERIFY PASS · dev-compact |
| task_6289a14e | tai-san-thu-thap | qa | dev | **failed** | e2e ×1 · A10 PASS · A11 FAIL bundle org.linmsoft.rmms ≠ com.drvn.rmms.store · visual SKIP · qa-compact |
| task_9ee58a7d | tai-san-thu-thap | review | qa | **fix_gaps** | paper PASS · ship=NO · cite QA gaps · **cấm** e2e@review · next=`qa_fail_rollback` |

## Blockers / open questions

- **GAP-QA-E2E-MOB-01** — simctl launch default `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` (FBSOpenApplicationServiceErrorDomain code=4) · blocks CORE capture
- **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual align SKIP
- **GAP-MOB-ASSET-COLLECT-MEDIA-01** — photo local P1 · media POST MISSING (không block create · optional Step 4b later)
- Rollback: re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** re-run e2e @review
- Review: no feature-code P0/P1 · **cấm** Dev dual fix_gaps for infra

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff compact: `specs/tai-san-thu-thap/handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap`
- next: `qa_fail_rollback` / Pending capture (`--bundle-id=com.drvn.rmms.store`) · **cấm** QA CLI ×2 @review · ship=NO
