# STATUS — toi-gop-y-detail

| Field | Value |
|-------|-------|
| feature | `toi-gop-y-detail` |
| phase | `done` |
| status | `done` |
| qaTask | `task_cf7402d3` |
| packKind | `sheet` |
| demo | **N/A** |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-detail.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-19T14:59:25.958Z` |
## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| review | `toi-gop-y-detail` | `task_230a8481` | `2026-11-19T15:05:00.000Z` → **released** (review_confirm=approve · code PASS · visual SKIP) |
| qa | `toi-gop-y-detail` | `task_cf7402d3` | `2026-11-19T14:52:00.000Z` → **released** (e2e ×1 FAIL · GAP-QA-E2E-MOB-02 · store_capture=skip) |
| dev | `toi-gop-y-detail` | `task_e4035d62` | `2026-11-19T14:40:56.000Z` → **released** (DoR PASS · dual native · VERIFY GATE PASS) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/toi-gop-y-detail-control-hint.md · toi-gop-y-detail-bff-endpoints.md · toi-gop-y-detail-real-data.md · toi-gop-y-detail-action-tree.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md · docs/context/features/toi-gop-y-detail.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/toi-gop-y-detail.md · task/route_confirm.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/toi-gop-y-detail/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_c032ddbd | toi-gop-y-detail | data_analy | — | **done** | sheet detail · GET+status · CTX MISSING→PO |
| task_76f98530 | toi-gop-y-detail | po | data_analy | **done** | requirement + CTX + compact · changeScope=new_page · hash skip |
| task_5f18daf9 | toi-gop-y-detail | design | po | **done** | dual proto FEEDBACK-DETAIL · design_confirm=approve · hash skip |
| task_27ae32a4 | toi-gop-y-detail | sa | design | **done** | solution_confirm=approve · same BFF · offline require-net · GPS N/A · compact |
| task_09e13e9e | toi-gop-y-detail | team_lead | sa | **done** | T-IOS-TGYD · T-AND-TGYD · T-BE=n/a · route_confirm=approve · compact |
| task_e4035d62 | toi-gop-y-detail | dev | team_lead | **done** | dual ToiGopYDetail · VERIFY xcodegen+assembleDebug+BFF PASS · compact |
| task_cf7402d3 | toi-gop-y-detail | qa | dev | **fail** | e2e-qa-mobile ×1 · A10 PASS · GAP-QA-E2E-MOB-02 · capture skip · compact |
| task_230a8481 | toi-gop-y-detail | review | qa | **done** | review_confirm=approve · code PASS · visual SKIP · compact |

## Blockers / open questions

- GAP-QA-E2E-MOB-02 / GAP-MOB-E2E-VIS-01 — residual re-QA (adb Pixel_2) · **không** block review DoR
- nextTicketId soft (fallback code) · URL-MAP soft doc GAP (live CLOSED)

## Links

- data-analy → po → ui → be → task → implement → qa → review ✅
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- handoff: `specs/toi-gop-y-detail/handoff/review-compact.md`
- findings: `specs/toi-gop-y-detail/review/findings.md`
- reviewUrl iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html`
- reviewUrl Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html`
