# STATUS — cuc-khu

| Field | Value |
|-------|-------|
| feature | `cuc-khu` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-khu.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| lastRole | `review` · **fix_gaps** · `task_266e15f9` · next `qa_fail_rollback` |
| updatedAt | `2026-11-19T11:50:14.908Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | unlocked (review fix_gaps · qa_fail_rollback) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-khu-control-hint.md · cuc-khu-bff-endpoints.md · cuc-khu-real-data.md · cuc-khu-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-khu.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-khu/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_b283a3bb | cuc-khu | data_analy | — | **completed** | changeScope=new_page · hub · CTX written |
| task_365f36c8 | cuc-khu | po | data_analy | **completed** | changeScope=new_page · hub · DoD 2-face · AC CKH-01…10 · compact written |
| task_19e6ffe3 | cuc-khu | design | po | **completed** | design_confirm=approve · dual proto · hashSkip · compact written |
| task_b3879d07 | cuc-khu | sa | design | **completed** | solution_confirm=approve · reuse GET zone+infra · Step 4b N/A · compact written |
| task_95d2bebe | cuc-khu | team_lead | sa | **completed** | route_confirm=approve · T-IOS-CKH/T-AND-CKH ready · T-BE n/a · compact written |
| task_3276debc | cuc-khu | dev | team_lead | **completed** | T-IOS+T-AND done · VERIFY xcodegen/assembleDebug/BFF PASS · compact written · e2e queued QA |
| task_fa9a7019 | cuc-khu | qa | dev | **failed** | e2e ×1 · A10 PASS · simctl launch FAIL · adb empty · GAP-QA-E2E-MOB-02 · store_capture=skip · qa_fail_rollback |
| task_266e15f9 | cuc-khu | review | qa | **completed** | findings + review-compact · review_confirm **fix_gaps** · **cấm** ship · GAP-PKT-ROLE-01 |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — `simctl launch` FAIL wrong bundle · adb empty · early-stop · no CORE PNG · **GAP-MOB-E2E-VIS-01** · GAP-QA-STORE-01/03 · GAP-QA-REAL-01 · store_capture=skip · `qa_fail_rollback`
- Next: board `qa_fail_rollback` → Pixel_2 adb stable → Pending capture store `com.drvn.rmms.store` → re-QA / re-review align
- Dev static PASS (hub 2-face · GET zone+infra · sibling CTA) · **cấm** rebuild @ review · Step 4b N/A · **cấm** ERP.* / mfeStdUrl
- soft debt: Android KPI bg primary vs iOS card · parent board `loadCucBoard` → `cucPaths.khu`
- siblings cuc-ha-tang / cuc-van-hanh pending_confirm · **cấm** auto start

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl · **chỉ** `/agent-qa*`
- handoff: `specs/cuc-khu/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html#sc-cuc-khu` · `ui/prototype/android/index.html#sc-cuc-khu`
