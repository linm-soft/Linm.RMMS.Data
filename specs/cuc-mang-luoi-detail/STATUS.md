# STATUS — cuc-mang-luoi-detail

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-mang-luoi-detail.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html#sc-cuc-mang-luoi-detail` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html#sc-cuc-mang-luoi-detail` |
| prototype.artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| design_confirm | **approve** (autoApprove=ON · `task_e3e789c1`) |
| solution_confirm | **approve** (autoApprove=ON · `task_cd50b533`) |
| qa_verdict | **FAIL** · e2e 1× · A10 PASS · A11 launch FAIL (`org.linmsoft.rmms` ≠ `com.drvn.rmms.store`) |
| review_confirm | **fix_gaps** (autoApprove=ON · `task_9a1d5bc3` · CORE vision open) |
| updatedAt | `2026-11-18T17:54:23.808Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-mang-luoi-detail-control-hint.md · cuc-mang-luoi-detail-bff-endpoints.md · cuc-mang-luoi-detail-real-data.md · cuc-mang-luoi-detail-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/cuc-mang-luoi-detail.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · ui/review/demo-parity.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-mang-luoi-detail.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-mang-luoi-detail/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| T-IOS-CUC-NET-DETAIL | cuc-mang-luoi-detail | dev-ios | SA · Design · route_a | **done** | iOS Pro Max build PASS |
| T-AND-CUC-NET-DETAIL | cuc-mang-luoi-detail | dev-android | SA · Design · route_a · after iOS | **done** | assembleDebug PASS |
| T-BE-API | — | — | — | n/a | GetById live · Step 4b N/A |
| T-BE-MIG | — | — | — | n/a | migration none |
| T-BFF-01 | — | — | — | reuse | Mobile.Bff live · dotnet build PASS |
| T-QA-CUC-MANG-LUOI-DETAIL | cuc-mang-luoi-detail | qa | T-IOS · T-AND | **FAIL** | e2e 1× · GAP-QA-STORE-01 launch bundle |
| T-QA-TAB-01 | — | qa cite | Dev dual | **FAIL** | tabs:none · not proven live |
| T-REVIEW-CUC-MANG-LUOI-DETAIL | cuc-mang-luoi-detail | review | QA | **fix_gaps** | GAP-MOB-E2E-VIS-01 · cấm approve |

## Blockers / open questions

- GAP-QA-STORE-01 / GAP-QA-STORE-03 / GAP-QA-E2E-02: CLI launch `org.linmsoft.rmms` ≠ sim installed `com.drvn.rmms.store` · PNG empty · capture skip
- GAP-MOB-E2E-VIS-01 / GAP-QA-REAL-01: Review **fix_gaps** · CORE vision open · **cấm** phase=done
- next: `qa_fail_rollback` · bundle-id fix · Pending capture re-run · rồi re-queue `/agent-review-mobile`

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- API: `GET mobile-bff/api/v1/integration/road-routes/{id}` → `RoadRoutesController`
- review: `review/findings.md` · `handoff/review-compact.md`
- next: `qa_fail_rollback` (bundle) → capture → re-review · **cấm** approve until PNG dual
