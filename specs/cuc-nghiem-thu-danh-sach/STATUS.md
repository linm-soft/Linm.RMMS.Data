# STATUS — cuc-nghiem-thu-danh-sach

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| changeScope | `new_page` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-nghiem-thu-danh-sach.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP Patrol — **cấm ERP.*** |
| updatedAt | `2026-11-19T04:29:09.429Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-nghiem-thu-danh-sach-control-hint.md · cuc-nghiem-thu-danh-sach-bff-endpoints.md · cuc-nghiem-thu-danh-sach-real-data.md · cuc-nghiem-thu-danh-sach-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-nghiem-thu-danh-sach.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-nghiem-thu-danh-sach/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_25e4ad79 | cuc-nghiem-thu-danh-sach | data_analy | — | **completed** | DoR PASS · handoff PO |
| task_55b3d3ce | cuc-nghiem-thu-danh-sach | po | data_analy | **completed** | DoR PASS · handoff Design · AC-01..10 |
| task_ea4e7af0 | cuc-nghiem-thu-danh-sach | design | po | **completed** | DoR PASS · dual proto · design_confirm=approve · handoff SA |
| task_887d50e1 | cuc-nghiem-thu-danh-sach | sa | design | **completed** | DoR PASS · solution_confirm=approve · handoff TL · GET patrol/nghiem-thu · Step4b N/A |
| task_2813dcd9 | cuc-nghiem-thu-danh-sach | team_lead | sa | **completed** | DoR PASS · T-IOS/AND-CUC-NGHIEM-THU-DANH-SACH · route_a · handoff Dev |
| task_4a911d10 | cuc-nghiem-thu-danh-sach | dev | team_lead | **completed** | DoR PASS · dual AcceptList · VERIFY xcodegen+assembleDebug+BFF PASS · handoff QA |
| task_23a2360f | cuc-nghiem-thu-danh-sach | qa | dev | **failed** | e2e ×1 · A10 PASS · A11 GAP-QA-E2E-MOB-01 · store_capture=skip · qa_fail_rollback |
| task_46c0efb6 | cuc-nghiem-thu-danh-sach | review | qa | **completed** | review_confirm=fix_gaps · product/spec PASS · re-QA bundle rồi align |

## Blockers / open questions

- **GAP-QA-E2E-MOB-01** — CLI launch `org.linmsoft.rmms` vs installed `com.drvn.rmms.store` · early-stop · no CORE PNG
- **GAP-MOB-E2E-VIS-01** — align blocked · Pending capture: re-QA với `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- debt: hub `cuc-nghiem-thu` + detail sibling pending_confirm (toast)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/cuc-nghiem-thu-danh-sach/handoff/review-compact.md`
- findings: `specs/cuc-nghiem-thu-danh-sach/review/findings.md`
- bugs: `specs/cuc-nghiem-thu-danh-sach/qa/bugs/cuc-nghiem-thu-danh-sach.md`
- board: **review_confirm=fix_gaps** · product PASS · visual/E2E block · store_capture=**skip**
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach`
