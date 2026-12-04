# STATUS — hoat-dong

| Field | Value |
|-------|-------|
| feature | `hoat-dong` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · **api none** trên slug |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T05:09:42.419Z` |
| dataAnalyHash | `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` |
| lastRole | `review` · **fix_gaps** · task `task_7549bfee` · handoff `handoff/review-compact.md` · F-HD-01/02 P0 |

## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| — | — | — | released |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/hoat-dong-control-hint.md · hoat-dong-bff-endpoints.md · hoat-dong-real-data.md · hoat-dong-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/hoat-dong.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/hoat-dong/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_b7ee0c01 | hoat-dong | data_analy | — | **completed** | hub · api none · 6 sibling pending_confirm · changeScope=new_page |
| task_40200d26 | hoat-dong | po | data_analy | **completed** | hub · hashSkip · Screens `#sc-hoat-dong` · Device AC · handoff Design |
| task_e8b6f419 | hoat-dong | design | po | **completed** | hub · hashSkip · dual proto · design_confirm=approve · handoff SA |
| task_873ab65f | hoat-dong | sa | design | **completed** | hub · BFF none · solution_confirm=approve · handoff TL · T-HD-* |
| task_a4ef9962 | hoat-dong | team_lead | sa | **completed** | hub · route_a · T-HD-IOS/AND-HUB · T-HD-NAV/AUTH · T-BE n/a · handoff Dev |
| task_3617ebb5 | hoat-dong | dev | team_lead | **completed** | hub · dual native static · xcodegen+assembleDebug+BFF PASS · handoff QA |
| task_b94b9e70 | hoat-dong | qa | dev | **failed** | e2e 1× FAIL · A10 PASS · adb empty GAP-QA-E2E-MOB-02 · store_capture=skip · qa_fail_rollback |
| task_7549bfee | hoat-dong | review | qa | **completed** | review_confirm=fix_gaps · F-HD-01/02 P0 · next re-QA · handoff/review-compact.md |

## Blockers / open questions

- GAP-QA-E2E-MOB-02 — adb empty at CLI gate (Pixel_2 detach) · Pending capture · **F-HD-01**
- GAP-MOB-E2E-VIS-01 — no CORE PNG · visual align blocked · **F-HD-02**
- sibling hubs = pending_confirm · **cấm** auto start · GAP-LAY-HUB-7 no asset row root · hero asset debt (gradient OK) · F-HD-03 P2

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/hoat-dong/handoff/data_analy-compact.md` · `specs/hoat-dong/handoff/po-compact.md` · `specs/hoat-dong/handoff/design-compact.md` · `specs/hoat-dong/handoff/sa-compact.md` · `specs/hoat-dong/handoff/team_lead-compact.md` · `specs/hoat-dong/handoff/dev-compact.md` · `specs/hoat-dong/handoff/qa-compact.md` · `specs/hoat-dong/handoff/review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html#sc-hoat-dong` · `ui/prototype/android/index.html#sc-hoat-dong`
- route_confirm: `task/route_confirm.md` · route_a · `/hoat-dong`
- findings: `review/findings.md`
