# STATUS — tai-san-danh-sach

| Field | Value |
|-------|-------|
| feature | `tai-san-danh-sach` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-danh-sach.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Asset — **cấm ERP.*** |
| updatedAt | `2026-11-19T14:18:53.998Z` |
| lastRole | `review` · **fix_gaps** · `task_fcc57246` · next `qa_fail_rollback` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | (released · review fix_gaps) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/tai-san-danh-sach-control-hint.md · tai-san-danh-sach-bff-endpoints.md · tai-san-danh-sach-real-data.md · tai-san-danh-sach-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/tai-san-danh-sach.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/tai-san-danh-sach/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_cd6e49e5 | tai-san-danh-sach | data_analy | — | **PASS** | list RO · pageSize 50 · detail same-slug · pin ban-do |
| task_e60266a9 | tai-san-danh-sach | po | data_analy | **PASS** | list+detail RO · AC search/pager50/pin · cấm CRUD/demoItems |
| task_61479428 | tai-san-danh-sach | design | po | **PASS** | dual proto · AL-03…AL-13 · design_confirm approve · hashSkip |
| task_0cb3f222 | tai-san-danh-sach | sa | design | **PASS** | solution_confirm approve · GET road-assets+/{id} · Step4b N/A · tz_na/xco_get_only |
| task_ff37b6a8 | tai-san-danh-sach | team_lead | sa | **PASS** | route_a · T-IOS/T-AND pending · T-BE n/a · align AssetList PARTIAL · hub tileList wire |
| task_4c3021d9 | tai-san-danh-sach | dev | team_lead | **PASS** | iOS+Android align · VERIFY xcodegen/assembleDebug/BFF PASS · hub wire · pager50 · ?id= · guest/retry |
| task_5a03726f | tai-san-danh-sach | qa | dev | **FAIL** | e2e 1× · A10 PASS · GAP-QA-E2E-MOB-01 simctl launch · no CORE PNG · store skip · qa-compact |
| task_fcc57246 | tai-san-danh-sach | review | qa | **fix_gaps** | paper OK · ship NO · GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · review-compact |

## Blockers / open questions

- **OPEN** QA: GAP-QA-E2E-MOB-01 · GAP-MOB-E2E-VIS-01 · simctl launch `org.linmsoft.rmms` · Pending capture / `qa_fail_rollback` → re-QA với `com.drvn.rmms.store`
- **OPEN** Review: `review_confirm=fix_gaps` · **cấm** ship đến khi QA CORE PNG + visual align PASS

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/tai-san-danh-sach/handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/ios/index.html#sc-tai-san-danh-sach`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-danh-sach/ui/prototype/android/index.html#sc-tai-san-danh-sach`
- next: board `qa_fail_rollback` · Pending capture · re-QA store bundle · **cấm** ship
