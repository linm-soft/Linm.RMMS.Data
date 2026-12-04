# STATUS — giam-sat-ban-do-camera

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do-camera` |
| phase | `done` |
| status | `done` |
| packKind | `map` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/giam-sat-ban-do-camera.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" · bundle `com.drvn.rmms.store` |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator · applicationId `com.drvn.rmms.store` |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Camera+Gis — **cấm ERP.*** |
| updatedAt | `2026-11-19T00:44:34.756Z` |
| taskId | `task_ef1da5a8` |
| review_confirm | `fix_gaps` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — · **released** (review role done · fix_gaps) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/giam-sat-ban-do-camera-control-hint.md · giam-sat-ban-do-camera-bff-endpoints.md · giam-sat-ban-do-camera-real-data.md · giam-sat-ban-do-camera-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/giam-sat-ban-do-camera.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/giam-sat-ban-do-camera/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_f525b5d4 | giam-sat-ban-do-camera | data_analy | — | **done** | changeScope=new_page · packKind=map · handoff → PO |
| task_ab3138fa | giam-sat-ban-do-camera | po | task_f525b5d4 | **done** | requirement + po-compact · handoff → Design · autoApprove ON |
| task_9e77d03f | giam-sat-ban-do-camera | design | task_ab3138fa | **done** | design + dual proto + design-compact · design_confirm=approve · handoff → SA |
| task_a41c0cb8 | giam-sat-ban-do-camera | sa | task_9e77d03f | **done** | solution + sa-compact · solution_confirm=approve · handoff → TL · Step4b N/A |
| task_c6282a52 | giam-sat-ban-do-camera | team_lead | task_a41c0cb8 | **done** | task T-IOS/AND · route_a · team_lead-compact · handoff → Dev · LIVE-01/COORD-01 → Dev |
| task_09629d8b | giam-sat-ban-do-camera | dev | task_c6282a52 | **done** | dual native MapLibre+HLS · LIVE-01 · COORD-01 · verify PASS · handoff → QA |
| task_40e42114 | giam-sat-ban-do-camera | qa | task_09629d8b | **failed** | e2e×1 FAIL A11-LAUNCH · GAP-QA-E2E-MOB-01 · qa_fail_rollback · capture=skipped |
| task_ef1da5a8 | giam-sat-ban-do-camera | review | task_40e42114 | **done** | findings + review-compact · review_confirm=fix_gaps · autoApprove ON · **cấm** phase=done |

## Blockers / open questions

- Review **fix_gaps** · residual `GAP-QA-E2E-MOB-01` + `GAP-QA-CAPTURE-01`
- Next: board `qa_fail_rollback` → re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` → Pending capture → re-review visual
- **cấm** phase=done · **cấm** rerun e2e trong task review này

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
