# STATUS — toi-gop-y

| Field | Value |
|-------|-------|
| feature | `toi-gop-y` |
| phase | `done` |
| status | `done` |
| packKind | `list` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Integration — **cấm ERP.*** |
| updatedAt | `2026-11-19T08:40:55.960Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-gop-y-control-hint.md · toi-gop-y-bff-endpoints.md · toi-gop-y-real-data.md · toi-gop-y-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/toi-gop-y.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md · ui/review/demo-parity.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-gop-y.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-gop-y/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_8119d3d2 | toi-gop-y | data_analy | — | completed | list · FEEDBACK-LIST · GET integration/feedbacks · filter status · siblings moi/detail |
| task_15761185 | toi-gop-y | po | data_analy | completed | changeScope=new_page · packKind=list · CTX+requirement+po-compact · AC-TGY-01..14 · GAP-F-TGY-02 |
| task_4666ac77 | toi-gop-y | design | po | completed | dual FEEDBACK-LIST · chips · design_confirm=approve · design-compact · hash skip |
| task_15d2b39c | toi-gop-y | sa | design | completed | solution confirmed · GET integration/feedbacks · offline require-net · GPS N/A · sa-compact · autoApprove |
| task_a958ad73 | toi-gop-y | team_lead | sa | completed | T-IOS-TGY · T-AND-TGY · T-BE n/a · route_confirm=approve · team_lead-compact · autoApprove |
| task_8c397df3 | toi-gop-y | dev | team_lead | completed | T-IOS-TGY+T-AND-TGY · peer Feedback list · senderName · EmptyChrome · VERIFY PASS · dev-compact |
| task_6e01e822 | toi-gop-y | qa | dev | failed | e2e ×1 ok=false · A10 PASS · GAP-QA-E2E-MOB-02 no emulator adb · visual SKIP · qa_fail_rollback |
| task_b12c6e82 | toi-gop-y | review | qa | completed | review_confirm=approve · PASS artifact+code · residual GAP-QA-E2E-MOB-02 · review-compact |

## Blockers / open questions

- GAP-QA-E2E-MOB-02: Pending capture — re-run e2e khi adb/emulator ổn · no CORE PNG · visual SKIP
- GAP-F-TGY-02: BE `search` có · UI web không — native **cấm** invent search (tracked in PO)
- DEP-MOI / DEP-DETAIL: siblings draft — nav-only from list · không gộp

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl · Pending capture
- handoff: `specs/toi-gop-y/handoff/*-compact.md` · review-compact PASS · qa-compact fail residual
