# STATUS — cuc-thong-tin

| Field | Value |
|-------|-------|
| feature | `cuc-thong-tin` |
| phase | `team_lead` |
| status | `blocked` |
| packKind | `hub` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-thong-tin.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` · **none** trên slug (URL-MAP api —) |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| contentHash | `sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-18T18:46:20.045Z` |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin` |
| prototype.artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| design_confirm | **approve** (autoApprove=ON · `task_565ef830`) |
| solution_confirm | **approve** (autoApprove=ON · `task_666bfe92`) |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | unlocked after sa PASS |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-thong-tin-control-hint.md · cuc-thong-tin-bff-endpoints.md · cuc-thong-tin-real-data.md · cuc-thong-tin-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · ui/review/demo-parity.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/cuc-thong-tin.md | **blocked** (failed) |
| 4 | dev | implement/ios.md · implement/android.md | pending |
| 5 | qa | qa/scenarios.md · qa/store/cuc-thong-tin/CAPTURE.md | pending |
| 6 | review | review/findings.md | pending |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_67966f65 | cuc-thong-tin | data_analy | cuc | **done** | Info hub · api none · 3 siblings pending_confirm |
| task_f01b3830 | cuc-thong-tin | po | data_analy | **done** | hub AC · Screens S-HUB · Device AC · compact PASS |
| task_565ef830 | cuc-thong-tin | design | po | **done** | dual proto · ux-analy §1–9 · demo-parity Must · compact PASS · design_confirm approve |
| task_666bfe92 | cuc-thong-tin | sa | design | **done** | BFF none · FormMode↔API N/A · tz/xco/share_na · solution_confirm approve · compact PASS |

## Blockers / open questions

- none (sa)

## Sibling enqueue (GAP-MOB-ACT-06 · cấm auto start)

| feature | status | note |
|---------|--------|------|
| `cuc-mang-luoi` | pending_confirm | rowNet |
| `cuc-tai-san` | pending_confirm | rowWorks |
| `cuc-ban-do-so` | pending_confirm | rowMap |

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- parent: `cuc` · web: `InfoHubPage.tsx` `/cuc/thong-tin`
- po compact: `handoff/po-compact.md`
- design compact: `handoff/design-compact.md`
- sa compact: `handoff/sa-compact.md`
- reviewUrlIos / reviewUrlAndroid: see table above
