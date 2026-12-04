# STATUS — cuc-ha-tang

| Field | Value |
|-------|-------|
| feature | `cuc-ha-tang` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ha-tang.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| lastRole | `review` · **fix_gaps** · `task_17ae8329` · next `qa_fail_rollback` |
| updatedAt | `2026-11-19T06:43:11.084Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | unlocked (review fix_gaps · qa_fail_rollback) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-ha-tang-control-hint.md · cuc-ha-tang-bff-endpoints.md · cuc-ha-tang-real-data.md · cuc-ha-tang-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-ha-tang.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-ha-tang/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_9fd062a5 | cuc-ha-tang | data_analy | — | **done** | sheet · GET infra/{topic} · CTX written |
| task_0b089956 | cuc-ha-tang | po | data_analy | **done** | requirement + po-compact · AC-SHT-* · autoApprove ON |
| task_9fcde297 | cuc-ha-tang | design | po | **done** | ChartHost donut\|bars · dual proto · design_confirm=approve |
| task_bca317f5 | cuc-ha-tang | sa | design | **done** | solution reuse GET · BFF proxy · solution_confirm=approve · sa-compact |
| task_4ce8159a | cuc-ha-tang | team_lead | sa | **done** | T-IOS-SHT/T-AND-SHT ready · T-BE n/a · route_confirm=approve · team_lead-compact |
| task_8310c942 | cuc-ha-tang | dev | team_lead | **done** | dual sheet · ChartHost · VERIFY xcodegen+assembleDebug+BFF PASS · Step 4b N/A · e2e queued QA |
| task_de8c589c | cuc-ha-tang | qa | dev | **failed** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 · no CORE PNG · store skip · qa-compact |
| task_17ae8329 | cuc-ha-tang | review | qa | **done** | findings + review-compact · review_confirm **fix_gaps** · **cấm** ship · GAP-PKT-ROLE-01 |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — adb empty · early-stop · no CORE PNG · **GAP-MOB-E2E-VIS-01** · GAP-QA-STORE-01/03 · GAP-QA-REAL-01 · store_capture=skip · `qa_fail_rollback`
- Next: board `qa_fail_rollback` → Pixel_2 adb stable → Pending capture → re-QA / re-review align
- Dev static PASS (ChartHost dual · GET infra) · **cấm** rebuild @ review · Step 4b N/A · **cấm** ERP.* / mfeStdUrl
- siblings cuc-khu / cuc-van-hanh pending_confirm · **cấm** auto start

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl · **chỉ** `/agent-qa*`
- handoff: `specs/cuc-ha-tang/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html#sc-cuc-ha-tang` · `ui/prototype/android/index.html#sc-cuc-ha-tang`
