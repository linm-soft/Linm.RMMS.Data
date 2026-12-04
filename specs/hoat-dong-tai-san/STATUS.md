# STATUS — hoat-dong-tai-san

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tai-san` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/hoat-dong-tai-san.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T08:39:05.412Z` |
| contentHash | `sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|----|
| review | feature | `task_445a1ecd` | `2026-11-20T15:40:00.000Z` · **released** (review_confirm=fix_gaps · DoR PASS · handoff QA re-run) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/hoat-dong-tai-san-control-hint.md · hoat-dong-tai-san-bff-endpoints.md · hoat-dong-tai-san-real-data.md · hoat-dong-tai-san-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/hoat-dong-tai-san.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/hoat-dong-tai-san/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_419bf0c9 | hoat-dong-tai-san | data_analy | — | **completed** | hub · api none · twin cuc-tai-san · enqueue tra-cuu pending_confirm |
| task_66ceb13d | hoat-dong-tai-san | po | data_analy | **completed** | changeScope=new_page · DoD auth+6 tiles+CTA · AC dual · handoff Design |
| task_54d2ed11 | hoat-dong-tai-san | design | po | **completed** | dual proto · design_confirm=approve · hashSkip · handoff SA |
| task_6dc831d5 | hoat-dong-tai-san | sa | design | **completed** | hub BFF none · tz/xco/share_na · solution_confirm=approve · handoff TL |
| task_be7e6f55 | hoat-dong-tai-san | team_lead | sa | **completed** | route_a · T-IOS/T-AND · T-BE n/a · live gap MISSING · handoff Dev |
| task_f3b0a225 | hoat-dong-tai-san | dev | team_lead | **completed** | dual hub · deep link `/hoat-dong/tai-san` · CTA twin wire · gates PASS · handoff QA |
| task_3372905d | hoat-dong-tai-san | qa | dev | **failed** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 adb empty · store_capture=skip · qa_fail_rollback |
| task_445a1ecd | hoat-dong-tai-san | review | qa | **completed** | review_confirm=fix_gaps · F-HDTS-01/02 P0 · Spec/Dev OK · next re-QA |

## Blockers / open questions

- **GAP-QA-E2E-MOB-02** · Pixel_2 adb empty (emulator OOM/die) · CORE PNG missing · **GAP-MOB-E2E-VIS-01**
- Pending capture / `qa_fail_rollback` — re-QA khi Pixel_2 adb online (đủ RAM) · **cấm** e2e ở Review
- sibling `hoat-dong-tai-san-tra-cuu` = pending_confirm (cấm auto start)
- Review: **fix_gaps** · không ship approve đến khi e2e+visual PASS

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- peer cite: `cuc-tai-san` done · GAP-LAY-HUB-7 · URL-MAP `/hoat-dong/tai-san` api —
- reviewUrlIos: `specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san`
- reviewUrlAndroid: `specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san`
- findings: `specs/hoat-dong-tai-san/review/findings.md`
- review-compact: `specs/hoat-dong-tai-san/handoff/review-compact.md`
