# STATUS — toi

| Field | Value |
|-------|-------|
| feature | `toi` |
| phase | `done` |
| status | `done` |
| packKind | `shell` |
| demo | **N/A** (web `MeTabPage` zone `DES-MOB-ME`) |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-18T11:41:50.180Z` |
| review_confirm | `approve` (autoApprove ON) |
| analyHash | `sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b` |
| skillVersion | `2026.11.15.2` |
| prototype.reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/ios/index.html` |
| prototype.reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/android/index.html` |
| design_confirm | `approve` (autoApprove ON) |
| solution_confirm | `approve` (autoApprove ON) |
| route_confirm | `approve` (autoApprove ON · route_toi `/toi`) |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-control-hint.md · toi-bff-endpoints.md · toi-real-data.md · toi-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md · qa/e2e/CLICKABLES.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_d844c1dc | toi | data_analy | — | completed | changeScope=new_page · packKind=shell · GET auth/profile |
| task_06b06582 | toi | po | data_analy | completed | shell AC · S-TOI-01 · autoApprove · compact written |
| task_a2bac372 | toi | design | po | completed | dual proto · ux-analy · demo-parity PASS · design_confirm=approve · compact written |
| task_32e7ec4f | toi | sa | design | completed | solution confirmed · API-01 GET auth/profile · Step4b SKIP · sa-compact written |
| task_798ac6d5 | toi | team_lead | sa | completed | T-IOS-TOI · T-AND-TOI · T-BE=n/a · route_toi · team_lead-compact written |
| task_b65b9008 | toi | T-IOS-TOI+T-AND-TOI | team_lead | completed | Me-align S-TOI-01 · guest CTA · build PASS dual · BFF PASS · dev-compact |
| task_ba128c67 | toi | T-QA-TOI-01 | T-IOS-TOI,T-AND-TOI | completed | e2e PASS · visual Aligned · qa-compact · `/agent-qa-mobile` |
| task_1d0a542d | toi | review | T-QA-TOI-01 | completed | review_confirm=approve · P0=0 · CLICKABLES · review-compact |

## Blockers / open questions

- none (UNCLEAR none) · peer P1 `me` kept separate · siblings enqueue pending_confirm only
- debt: kit signal thiếu grade Mất mạng (document only)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl — **chỉ** QA
- compact: `specs/toi/handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md` · `team_lead-compact.md` · `dev-compact.md` · `qa-compact.md` · `review-compact.md`
- review: `ios/index.html` · `android/index.html` · `ui/review/demo-parity.md`
- task: `specs/toi/task/toi.md`
- implement: `specs/toi/implement/ios.md` · `android.md`
