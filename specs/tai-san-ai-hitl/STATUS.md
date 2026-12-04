# STATUS — tai-san-ai-hitl

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| phase | `done` |
| status | `done` |
| taskId | `task_ff642fe6` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-ai-hitl.md` · **created** (GAP-MOB-TSAIH-CTX-01 closed) |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP AiVision — **cấm ERP.*** |
| updatedAt | `2026-11-20T00:52:14.407Z` |
| lastRole | `review` · **confirmed** (`review_confirm=fix_gaps`) · `task_ff642fe6` · ship **BLOCKED** |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked (Review done · fix_gaps · handoff QA re-run) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tai-san-ai-hitl-control-hint.md · tai-san-ai-hitl-bff-endpoints.md · tai-san-ai-hitl-real-data.md · tai-san-ai-hitl-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/tai-san-ai-hitl.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tai-san-ai-hitl.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tai-san-ai-hitl/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_bb90ba95 | tai-san-ai-hitl | data_analy | — | **completed** | sheet · new_page · DoR PASS · handoff PO · AA-10…14 |
| task_f10b90a6 | tai-san-ai-hitl | po | data_analy | **completed** | sheet · HITL · DoR PASS · CTX created · handoff Design · AA-10…14 |
| task_51c9a476 | tai-san-ai-hitl | design | po | **completed** | sheet · dual proto · SCORE SHOW pill · MapKit/GMaps · design_confirm=approve · handoff SA |
| task_532ca7a1 | tai-san-ai-hitl | sa | design | **completed** | sheet · HITL BFF live · Step4b N/A · solution_confirm=approve · handoff TL · AA-10…14 |
| task_79faa766 | tai-san-ai-hitl | team_lead | sa | **completed** | sheet · route_a · T-IOS/T-AND HITL · T-BE=n/a · client DELTA get/confirm/dismiss · handoff Dev |
| task_bb5d7f3e | tai-san-ai-hitl | dev | team_lead | **completed** | sheet · dual HITL · VERIFY xcodegen+assembleDebug+BFF PASS · handoff QA |
| task_92f321db | tai-san-ai-hitl | qa | dev | **failed** | e2e×1 · A10 PASS · A11 FAIL org.linmsoft.rmms · no CORE · visual SKIP · qa-compact · store skip · qa_fail_rollback |
| task_ff642fe6 | tai-san-ai-hitl | review | qa | **completed** | sheet · review_confirm=fix_gaps · DoR PASS · ship BLOCKED · handoff QA re-run |

## Blockers / open questions

- **OPEN** QA: GAP-QA-E2E-MOB-01 (simctl `org.linmsoft.rmms` code=4) · GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01 · Pending capture / `qa_fail_rollback`
- debt: MapLibre peer PGC (design MapKit/GMaps wording · **cấm** invent map API)
- Pending capture: `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`
- Review: **fix_gaps** · feature ship **NO** until QA PASS + CORE PNG

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- parent: `tai-san-ai` · BY-URL `/tai-san/ai/hitl/:id`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl`
- review compact: `specs/tai-san-ai-hitl/handoff/review-compact.md`
- next: `/agent-qa-mobile` · `qa_fail_rollback` / Pending capture
