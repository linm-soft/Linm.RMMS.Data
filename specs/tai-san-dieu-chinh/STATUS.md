# STATUS — tai-san-dieu-chinh

| Field | Value |
|-------|-------|
| feature | `tai-san-dieu-chinh` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-dieu-chinh.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset — **cấm ERP.*** |
| updatedAt | `2026-11-19T16:15:31.610Z` |
| lastRole | `review` · **fix_gaps** · `task_6a34401b` · next `qa_fail_rollback` · ship=NO |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — (released · review fix_gaps · artifacts written) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tai-san-dieu-chinh-control-hint.md · tai-san-dieu-chinh-bff-endpoints.md · tai-san-dieu-chinh-real-data.md · tai-san-dieu-chinh-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tai-san-dieu-chinh.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tai-san-dieu-chinh/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_d77828c2 | tai-san-dieu-chinh | data_analy | — | **PASS** | list · GET+DELETE soft · Sửa→tai-san-danh-sach · pageSize 50 · AA-03…08 |
| task_78408d6a | tai-san-dieu-chinh | po | data_analy | **PASS** | list · DoD AA-03…08 · soft DELETE · Sửa peer · Device AC · autoApprove ON |
| task_dfe05c96 | tai-san-dieu-chinh | design | po | **PASS** | dual prototype · AA-03…08 · design_confirm approve · hash skip · autoApprove ON |
| task_5aee7129 | tai-san-dieu-chinh | sa | design | **PASS** | solution confirm · GET+DELETE soft · XCO get_delete · Step 4b N/A · autoApprove ON |
| task_3d3c6759 | tai-san-dieu-chinh | team_lead | sa | **PASS** | T-IOS/T-AND · T-BE n/a · route_a · AssetAdjust PARTIAL align · autoApprove ON |
| task_564cecd5 | tai-san-dieu-chinh | dev | team_lead | **PASS** | align AssetAdjust · pager/guest/retry/320 · Sửa peer · hub wire · deep link · VERIFY PASS |
| task_6a7e2747 | tai-san-dieu-chinh | qa | dev | **FAIL** | e2e 1× · A10 PASS · simctl launch FAIL · GAP-QA-E2E-MOB-01 · store skip · next=`qa_fail_rollback` |
| task_6a34401b | tai-san-dieu-chinh | review | qa | **fix_gaps** | paper PASS · ship=NO · cite QA gaps · **cấm** e2e@review · next=`qa_fail_rollback` |

## Blockers / open questions

- **GAP-QA-E2E-MOB-01** · launch `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` (code=4) — Pending capture
- **GAP-QA-STORE-01** · `qa/screens/` empty (no A3/P6 PNG)
- **GAP-MOB-E2E-VIS-01** · visual align N/A — thiếu CORE PNG
- Rollback: re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** re-run e2e @review
- Review: no feature-code P0/P1 · **cấm** Dev dual fix_gaps for infra

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/be/solution-discovery.md`
- task: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/task/tai-san-dieu-chinh.md`
- team_lead-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/team_lead-compact.md`
- dev-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/dev-compact.md`
- qa-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/qa-compact.md`
- review-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/review-compact.md`
- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/review/findings.md`
