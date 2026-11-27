# STATUS — web-rmms-ph-plan-z2-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-routine` |
| phase | `qa` |
| status | `await_confirm` |
| packKind | `list` |
| changeScope | `edit_page` |
| demo | **N/A** |
| context | `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z2-routine.md` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-z2-routine` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-routine` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** · Step 4b SKIP P1 |
| contentHash | `sha256:a5a4bf4a29f9f0e2feb670392823bcaf3a660dc0da9a3a28df66dc7089059d8f` |
| sourceFormReady | `no` |
| updatedAt | `2026-11-14T02:09:11.946Z` |
| taskId | `task_19c61d63` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/ui/prototype/index.html` |
| route_confirm | `hub-focus stub` · alias → `/cuc/ke-hoach?focus=planZone2Routine` · **cấm** list mount P1 |
| solution_confirm | **approve** (autoApprove) |
| team_lead_confirm | **approve** (autoApprove) |
| dev_confirm | **approve** (autoApprove) |
| qa_verdict | **FAIL** · S0+S1 wrong page (Tuần đường) · QA-20 `/new` 404 |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/features/web-rmms-ph-plan-z2-routine-control-hint.md · web-rmms-ph-plan-z2-routine-real-data.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md + prototype + reviewUrl · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/web-rmms-ph-plan-z2-routine.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/web-rmms-ph-plan-z2-routine.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · handoff/qa-compact.md | **blocked** |
| 6 | review | review/findings.md | **pending** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_aa0b9672 | web-rmms-ph-plan-z2-routine | data_analy | — | **completed** | edit_page · 1 nút planZone2×planRoutine · giữ placeholder · sourceFormReady=no |
| task_fa47ba62 | web-rmms-ph-plan-z2-routine | po | data_analy | **completed** | packKind=list · Grid/Kind B N/A · Live list none P1 · handoff Design |
| task_f7e395d4 | web-rmms-ph-plan-z2-routine | design | po | **completed** | prototype+reviewUrl · design_confirm=approve · autoApprove · handoff SA |
| task_77366fcb | web-rmms-ph-plan-z2-routine | sa | design | **completed** | solution_confirm=approve · FormMode↔API none P1 · Maintenance provisional · handoff TL |
| task_ceffc4c0 | web-rmms-ph-plan-z2-routine | team_lead | sa | **completed** | route_confirm=hub-focus · T-* ACTIVE hub/auth/qa · Kind B N/A · handoff Dev |
| task_3e04f393 | web-rmms-ph-plan-z2-routine | dev | team_lead | **completed** | hub-focus alias · planZone2×planRoutine placeholder · yarn build PASS · Step 4b SKIP · handoff QA |
| task_19c61d63 | web-rmms-ph-plan-z2-routine | qa | dev | **failed** | e2e visual FAIL · S0+S1=Tuần đường · QA-20 404 · qa_fail_rollback |

## Blockers / open questions

- **QA FAIL** → `qa_fail_rollback` · GAP-QA-E2E-VIS/FEAT/DESIGN/ENDUSER P0 (S0+S1) · GAP-QA-QA20-RO P2
- GAP-PH-WORKTYPE / GAP-PH-ZONE-CODE / GAP-PH-LIST-API → BE when Live (SA P1: no invent / no bind · giữ placeholder hub)
- GAP-PH-DOMAIN-MAP → provisional Maintenance · SA reopen when Live
- GAP-PH-ROUTE-ALIAS → **closed** hub-focus Navigate `?focus=planZone2Routine` · **cấm** mount list P1 · S0/S1 harness land miss hub

## Links

- data-analy → po → ui → be → task → implement → qa → review
- mfeStdUrl: `http://localhost:9301/web-rmms-ph-plan-z2-routine`
- mfeStdRoute: `/web-rmms-ph-plan-z2-routine`
- reviewUrl: `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/ui/prototype/index.html`
- handoff: `specs/web-rmms-ph-plan-z2-routine/handoff/qa-compact.md`
- scenarios: `specs/web-rmms-ph-plan-z2-routine/qa/scenarios.md`
