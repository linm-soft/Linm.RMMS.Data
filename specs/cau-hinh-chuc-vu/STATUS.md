# STATUS — cau-hinh-chuc-vu

| Field | Value |
|-------|-------|
| feature | `cau-hinh-chuc-vu` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `docs/context/features/cau-hinh-chuc-vu.md` · peer `job-title.md` · `toi.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Integration `job-titles` — **cấm ERP.*** |
| updatedAt | `2026-11-19T18:52:30.769Z` |
| lastRole | `review` · **fix_gaps** · task `task_60c1458e` · ship BLOCKED |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cau-hinh-chuc-vu-control-hint.md · cau-hinh-chuc-vu-bff-endpoints.md · cau-hinh-chuc-vu-real-data.md · cau-hinh-chuc-vu-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/cau-hinh-chuc-vu.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cau-hinh-chuc-vu.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cau-hinh-chuc-vu/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_1dc26712 | cau-hinh-chuc-vu | data_analy | — | completed | sheet · RG-02 · job-titles BFF · GAP-F-CV-01 → PO |
| task_5810191f | cau-hinh-chuc-vu | po | data_analy | completed | AC-CV-01..17 · CTX created · handoff Design |
| task_084c2d54 | cau-hinh-chuc-vu | design | po | completed | dual pack · design_confirm=approve · handoff SA |
| task_b5eb0014 | cau-hinh-chuc-vu | sa | design | completed | solution_confirm=approve · be_repo=rmms · Step4b SKIP · handoff TL |
| task_9f1d2986 | cau-hinh-chuc-vu | team_lead | sa | completed | T-IOS-CV · T-AND-CV · T-BE n/a · route_confirm=approve · handoff Dev |
| task_ccbc5da7 | cau-hinh-chuc-vu | dev | team_lead | completed | T-IOS-CV · T-AND-CV · xcodegen+assembleDebug+BFF PASS · handoff QA |
| task_66270184 | cau-hinh-chuc-vu | qa | dev | **failed** | e2e 1x FAIL · GAP-QA-E2E-MOB-02 · capture skipped · Pending capture |
| task_60c1458e | cau-hinh-chuc-vu | review | qa | **completed** | review_confirm=fix_gaps · ship BLOCKED · review-compact OK · `task_3fddb773` superseded |
| task_3fddb773 | cau-hinh-chuc-vu | review | qa | cancelled | superseded by queue `task_60c1458e` |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — `adb devices` empty tại CLI · Pixel_2 rớt trước e2e · A10-BFF PASS · no PNG · GAP-MOB-E2E-VIS-01
- Pending capture `cap_task_66270184` (skipped) — ổn định Pixel_2 adb rồi re-QA (`--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`) · flow `qa/e2e/*.yaml`
- Review **fix_gaps** · ship=NO · **cấm** re-run Maestro/xcodebuild/assemble trong task QA đã fail · **cấm** e2e@review

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/cau-hinh-chuc-vu/handoff/*-compact.md` · `handoff/review-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/ios/index.html`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/ui/prototype/android/index.html`
- review: `review/findings.md` · review_confirm=**fix_gaps** · ship=NO
- next: Pending capture → re-QA → re-review · **cấm** ship until capture PASS
