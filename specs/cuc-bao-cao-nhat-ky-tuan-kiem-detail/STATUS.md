# STATUS — cuc-bao-cao-nhat-ky-tuan-kiem-detail

| Field | Value |
|-------|-------|
| feature | `cuc-bao-cao-nhat-ky-tuan-kiem-detail` |
| phase | `data_analy` |
| status | `in_progress` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-bao-cao-nhat-ky-tuan-kiem-detail.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T05:35:06.086Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/cuc-bao-cao-nhat-ky-tuan-kiem-detail-control-hint.md · cuc-bao-cao-nhat-ky-tuan-kiem-detail-bff-endpoints.md · cuc-bao-cao-nhat-ky-tuan-kiem-detail-real-data.md · cuc-bao-cao-nhat-ky-tuan-kiem-detail-action-tree.md | **in_progress** |
| 1 | po | po/requirement.md | **pending** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · prototype/ios/index.html · prototype/android/index.html | **pending** |
| 2.2 | sa | be/solution-discovery.md | **pending** |
| 3 | team-lead | task/cuc-bao-cao-nhat-ky-tuan-kiem-detail.md | **pending** |
| 4 | dev | implement/ios.md · implement/android.md | **pending** |
| 5 | qa | qa/scenarios.md · qa/store/cuc-bao-cao-nhat-ky-tuan-kiem-detail/CAPTURE.md | **pending** |
| 6 | review | review/findings.md | **pending** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|

## Blockers / open questions

-

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl