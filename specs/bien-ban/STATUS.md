# STATUS — bien-ban

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `docs/context/features/bien-ban.md` · peer `web-rmms-bien-ban.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| updatedAt | `2026-11-19T19:58:55.673Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — · review `task_9b30fc86` **released** (fix_gaps · GAP-QA-E2E-MOB-01) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/bien-ban-control-hint.md · bien-ban-bff-endpoints.md · bien-ban-real-data.md · bien-ban-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/bien-ban.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/bien-ban.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/bien-ban/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_9c1c605a | bien-ban | data_analy | — | **completed** | list BB-01 · GET patrol/petitions kind=hanh-lang · children enqueue |
| task_e4e094a0 | bien-ban | po | data_analy | **completed** | changeScope=new_page · CTX created · Device AC dual · compact po |
| task_0e84aa3f | bien-ban | design | po | **completed** | dual BB-01/BB-07 · reviewUrl · design_confirm=approve · hash skip · compact design |
| task_3701c35d | bien-ban | sa | design | **completed** | solution_confirm=approve · be_repo=rmms · API-01 GET petitions · Step4b SKIP · compact sa |
| task_09fbd5e5 | bien-ban | team_lead | sa | **completed** | route_a Field→BB-01 · T-BB-IOS/AND-01..02 · T-BE n/a · compact tl |
| task_9703644b | bien-ban | dev | team_lead | **completed** | dual list + PatrolHome `bien-ban` · VERIFY PASS · compact dev |
| task_39ffefd1 | bien-ban | qa | dev | **failed** | e2e×1 FAIL A11-LAUNCH · GAP-QA-E2E-MOB-01 · capture=skipped · compact qa |
| task_9b30fc86 | bien-ban | review | qa | **completed** | review_confirm=fix_gaps · product PASS · tooling GAP · compact review |

## Blockers / open questions

- GAP-F-BB-01: **closed** — CTX `docs/context/features/bien-ban.md` created
- Child sheets `bien-ban-td-new` / `bien-ban-tk-new` / `bien-ban-detail` — STATUS draft · enqueue riêng · CTA/row toast pending
- GAP-F-BB-02: export / filter chips P1 OUT · **cấm invent**
- GAP-DES-DEMO-RESCAN-01: **PASS** — hash skip · không re-scan demo
- SA: Step 4b **SKIP** · offline toast/retry · GPS OUT list · **cấm** invent api/v1/bien-ban · ERP.*
- Dev VERIFY: iOS xcodegen+iPhone17Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- **GAP-QA-E2E-MOB-01:** e2e×1 FAIL · CLI default bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · simctl code=4 · **cấm** QA CLI ×2 · Pending capture: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- GAP-MOB-E2E-VIS-01: no CORE PNG · visual SKIP
- Review: product/SSOT **PASS** · **không** Dev rollback · next = QA Pending capture only

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/bien-ban/handoff/review-compact.md` · prior `qa-compact.md` · `dev-compact.md` · `team_lead-compact.md` · `sa-compact.md` · `design-compact.md` · `po-compact.md` · `data_analy-compact.md`
- review: `specs/bien-ban/review/findings.md` · contentHash `sha256:bien-ban-review-fixgaps-20261120a`
- implement: `specs/bien-ban/implement/ios.md` · `android.md` · contentHash `sha256:bien-ban-dev-impl-20261120a`
- qa: `specs/bien-ban/qa/scenarios.md` · `qa/store/bien-ban/CAPTURE.md` · contentHash `sha256:bien-ban-qa-fail-20261119a`
- task: `specs/bien-ban/task/bien-ban.md` · contentHash `sha256:bien-ban-tl-task-20261120a`
- solution: `specs/bien-ban/be/solution-discovery.md` · contentHash `sha256:bien-ban-sa-sol-20261120a`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01`
