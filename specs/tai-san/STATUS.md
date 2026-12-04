# STATUS — tai-san

| Field | Value |
|-------|-------|
| feature | `tai-san` |
| phase | `done` |
| status | `done` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T13:42:04.979Z` |
| lastRole | `review` · **fix_gaps** · `task_369bba02` · next `qa_fail_rollback` → `/agent-qa-mobile` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | (released · review done · fix_gaps) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tai-san-control-hint.md · tai-san-bff-endpoints.md · tai-san-real-data.md · tai-san-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tai-san.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tai-san/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_75549978 | tai-san | data_analy | — | **done** | hub `/tai-san` · siblings pending_confirm · ban-do cite done |
| task_9fa7e897 | tai-san | po | data_analy | **done** | requirement + po-compact · GAP-F-TS-01/02 chốt · next design |
| task_dbab16ca | tai-san | design | po | **done** | design_confirm=approve · dual prototype · design-compact · next sa |
| task_8c6e3da3 | tai-san | sa | design | **done** | solution_confirm=approve · sa-compact · Step 4b N/A · next tl |
| task_eff643d8 | tai-san | team_lead | sa | **done** | T-IOS/T-AND ready · T-BE n/a · route_confirm approve · team_lead-compact · next dev |
| task_6dccec7a | tai-san | dev | team_lead | **done** | iOS+Android hub · VERIFY PASS · Step 4b N/A · next qa |
| task_160b4df9 | tai-san | qa | dev | **FAIL** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-02 · no CORE PNG · store skip · qa-compact |
| task_369bba02 | tai-san | review | qa | **done** | review_confirm=fix_gaps · findings + review-compact · next qa_fail_rollback |

## Blockers / open questions

- (cleared) GAP-F-TS-01 → PO: walletTitle = first road-routes/search row · empty/fail `—`
- (cleared) GAP-F-TS-02 → PO: walletSub = Live totalCount · **cấm** hardcode «32»
- (cleared) design hash skip · GAP-DES-DEMO-RESCAN-01 · design_confirm approve
- (cleared) SA: TZ=tz_na · XCO=xco_na · SHARE=n/a · no invent asset-hub · offline hub mở
- (cleared) TL: route_confirm=approve · ios/android_repo_confirm=path · T-BE n/a · autoApprove ON
- (cleared) Dev: xcodegen + assembleDebug + BFF build PASS · peer AssetHub not overwritten
- (cleared) Review: artifact chain PASS · review_confirm=fix_gaps · REV-TS-01/02 P0
- **OPEN** QA: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · adb empty @ CLI · Pending capture / `qa_fail_rollback` → re-QA

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/tai-san/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- reviewUrl: `specs/tai-san/ui/prototype/{ios,android}/index.html#sc-tai-san`
- implement: `specs/tai-san/implement/ios.md` · `implement/android.md`
- qa: `specs/tai-san/qa/scenarios.md` · `qa/store/tai-san/`
- review: `specs/tai-san/review/findings.md`
