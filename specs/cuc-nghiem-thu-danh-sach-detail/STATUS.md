# STATUS — cuc-nghiem-thu-danh-sach-detail

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-nghiem-thu-danh-sach-detail.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T04:57:32.212Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-nghiem-thu-danh-sach-detail-control-hint.md · cuc-nghiem-thu-danh-sach-detail-bff-endpoints.md · cuc-nghiem-thu-danh-sach-detail-real-data.md · cuc-nghiem-thu-danh-sach-detail-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · ui/review/demo-parity.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-nghiem-thu-danh-sach-detail.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-nghiem-thu-danh-sach-detail/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL | `#sc-cuc-nghiem-thu-danh-sach-detail` | dev-ios | SA+Design · route_a | **done** | GET `patrol/nghiem-thu/{id}` · hide-null 14 · twin reuse · changeScope=new_page · build PASS |
| T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL | `#sc-cuc-nghiem-thu-danh-sach-detail` | dev-android | T-IOS preferred | **done** | dual parity · assembleDebug PASS |
| T-SHARED-CUC-NGHIEM-THU-DANH-SACH-DETAIL | shared cite | dev | T-IOS·T-AND | **done** | DTO/bind map reuse · **cấm** invent |
| T-BE / T-BFF / T-KIT | — | — | — | n/a | Step 4b N/A · kit_skip |
| T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL | dual | qa | T-IOS·T-AND PASS | **fail** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 · store_capture=skip · qa_fail_rollback |
| task_9581b653 | dual | review | qa | **completed** | review_confirm=fix_gaps · product/spec PASS · re-QA adb rồi align |

## Blockers / open questions

- GAP-QA-E2E-MOB-02 — `adb devices` empty tại `yarn e2e-qa-mobile` start · abort sau A10-BFF · no CORE PNG · **cấm** CLI lần 2 trong QA task · Pending: Pixel_2 AVD adb stable → re-QA → align.
- GAP-MOB-E2E-VIS-01 · GAP-QA-STORE-01/03 — block visual PASS đến khi có A3/P6 CORE PNG.

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff review: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/handoff/review-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail`
