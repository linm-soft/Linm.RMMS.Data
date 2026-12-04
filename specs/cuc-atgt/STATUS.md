# STATUS — cuc-atgt

| Field | Value |
|-------|-------|
| feature | `cuc-atgt` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-atgt.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T07:12:23.737Z` |
| contentHash | `sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1` |
| lastRole | `review` · **fix_gaps** · task `task_d82879a6` · ship=NO |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-atgt-control-hint.md · cuc-atgt-bff-endpoints.md · cuc-atgt-real-data.md · cuc-atgt-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-atgt.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-atgt/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_5181928d | cuc-atgt | data_analy | — | **completed** | hub ATGT · api none · twin hoat-dong-atgt pending_confirm |
| task_274ff69e | cuc-atgt | po | data_analy | **completed** | Screens + Device AC · formPattern N/A · handoff Design |
| task_e1eaf23f | cuc-atgt | design | po | **completed** | dual proto · LAY-ATGT/PH-HUB · design_confirm=approve · hashSkip |
| task_9fb159ee | cuc-atgt | sa | design | **completed** | hub static · BFF none · tz/xco/share_na · solution_confirm=approve |
| task_60058dfe | cuc-atgt | team_lead | sa | **completed** | T-IOS-HUB+T-AND-HUB ready · T-BE n/a · route_confirm=approve · `/cuc/atgt` |
| task_cecead0a | cuc-atgt | dev | team_lead | **completed** | hub dual · VERIFY PASS · BFF/API none · handoff QA |
| task_9415a466 | cuc-atgt | qa | dev | **failed** | e2e ×1 · A10 PASS · GAP-QA-E2E-MOB-02 no emulator adb · store_capture=skip · qa_fail_rollback |
| task_d82879a6 | cuc-atgt | review | qa | **completed** | review_confirm=fix_gaps · ship=NO · product PASS · re-QA queued |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** — không có emulator adb · CLI abort sau A10 · no CORE PNG
- **GAP-MOB-E2E-VIS-01** — align blocked · Pending capture: boot Android emulator rồi re-QA (giữ `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`)
- debt: twin `hoat-dong-atgt` pending_confirm · listDeferred do-not-mount · 2 rows no `to` · Step 4b N/A · T-BE skip
- review: **fix_gaps** · next `/agent-qa*` sau emulator · **cấm** ship

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/cuc-atgt/handoff/data_analy-compact.md` · `specs/cuc-atgt/handoff/po-compact.md` · `specs/cuc-atgt/handoff/design-compact.md` · `specs/cuc-atgt/handoff/sa-compact.md` · `specs/cuc-atgt/handoff/team_lead-compact.md` · `specs/cuc-atgt/handoff/dev-compact.md` · `specs/cuc-atgt/handoff/qa-compact.md` · `specs/cuc-atgt/handoff/review-compact.md`
- bugs: `specs/cuc-atgt/qa/bugs/cuc-atgt.md`
- board: **qa_fail_rollback** · store_capture=**skip** · review=**fix_gaps**
- reviewUrl: `ui/prototype/ios/index.html#sc-cuc-atgt` · `ui/prototype/android/index.html#sc-cuc-atgt`
