# STATUS — cuc-van-hanh

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-van-hanh.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` |
| contentHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| lastRole | `review` · **fix_gaps** · task `task_fdcd58e7` · ship=NO |
| updatedAt | `2026-11-19T09:51:06.382Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-van-hanh-control-hint.md · cuc-van-hanh-bff-endpoints.md · cuc-van-hanh-real-data.md · cuc-van-hanh-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-van-hanh.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-van-hanh/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_e1c49667 | cuc-van-hanh | data_analy | — | **completed** | changeScope=new_page · hub · GET dashboard · GAP-PKT-ROLE-01 |
| task_dce2bca9 | cuc-van-hanh | po | data_analy | **completed** | changeScope=new_page · hub · AC-CVH-* · autoApprove · GAP-PKT-ROLE-01 |
| task_68ccb4f7 | cuc-van-hanh | design | po | **completed** | changeScope=new_page · hub · design_confirm=approve · hashSkip · GAP-PKT-ROLE-01 |
| task_cae36b90 | cuc-van-hanh | sa | design | **completed** | changeScope=new_page · hub · solution_confirm=approve · reuse GET dashboard · GAP-PKT-ROLE-01 |
| task_d95d6cdb | cuc-van-hanh | team_lead | sa | **completed** | changeScope=new_page · hub · T-IOS-CVH/T-AND-CVH ready · T-BE n/a · route_confirm=approve · GAP-PKT-ROLE-01 |
| task_fcd8f700 | cuc-van-hanh | dev | team_lead | **completed** | changeScope=new_page · hub · T-IOS+T-AND done · VERIFY PASS · Step 4b N/A · GAP-PKT-ROLE-01 |
| task_bbb5a91e | cuc-van-hanh | qa | dev | **failed** | e2e ×1 · A10 PASS · GAP-QA-E2E-MOB-02 emulator adb · store_capture=skip · qa_fail_rollback |
| task_fdcd58e7 | cuc-van-hanh | review | qa | **completed** | review_confirm=fix_gaps · ship=NO · product PASS · re-QA queued |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — Pixel_2 cold-boot OK rồi adb drop lúc CLI · early-stop · no CORE PNG
- **GAP-MOB-E2E-VIS-01** — align blocked · Pending capture: giữ Pixel_2 adb stable rồi re-QA (giữ `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`)
- siblings giam-sat / cuc-phien / van-de / cong-viec = pending_confirm · **cấm** list bind · **cấm** mfeStdUrl / ERP.*
- review: **fix_gaps** · next `/agent-qa*` sau adb stable · **cấm** ship · store_capture=**skip**

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- CTX: `docs/context/features/cuc-van-hanh.md`
- compact: `specs/cuc-van-hanh/handoff/review-compact.md`
- findings: `review/findings.md`
- scenarios: `qa/scenarios.md` · CAPTURE: `qa/store/cuc-van-hanh/CAPTURE.md`
- board: **qa_fail_rollback** · store_capture=**skip** · review=**fix_gaps**
- reviewUrl: `ui/prototype/ios/index.html#sc-cuc-van-hanh` · `ui/prototype/android/index.html#sc-cuc-van-hanh`
