# STATUS — web-rmms-ph-plan-z4-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-routine` |
| phase | `qa` |
| status | `await_confirm` |
| packKind | `list` |
| changeScope | `edit_page` |
| demo | **N/A** |
| context | `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-z4-routine.md` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-z4-routine` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-routine` |
| backend | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| contentHash | `sha256:c3084afe902a4b86f77c5b2cae2f72c06584b3d6cbaf79379778f68a305a94d5` |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/ui/prototype/index.html` |
| updatedAt | `2026-11-14T04:16:39.470Z` |
| qaVerdict | **FAIL** · visual gate · CLI ok ≠ Aligned |
| boardHint | `qa_fail_rollback` |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| qa | feature | task_0ce9e4ce | 2026-11-14T04:16:00.000Z · **released** (DoR FAIL · e2e visual · queue failed) |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/features/web-rmms-ph-plan-z4-routine-control-hint.md · web-rmms-ph-plan-z4-routine-real-data.md · handoff/data_analy-compact.md | **confirmed** |
| 1 | po | po/requirement.md · handoff/po-compact.md | **confirmed** |
| 2.1 | design | ui/design.md + prototype + reviewUrl · handoff/design-compact.md | **confirmed** |
| 2.2 | sa | be/solution-discovery.md · handoff/sa-compact.md | **confirmed** |
| 3 | team-lead | task/web-rmms-ph-plan-z4-routine.md · handoff/team_lead-compact.md | **confirmed** |
| 4 | dev | implement/web-rmms-ph-plan-z4-routine.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · handoff/qa-compact.md | **blocked** |
| 6 | review | review/findings.md | **pending** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_66fa3da4 | planZone4×planRoutine | data_analy | — | **completed** | edit_page · giữ placeholder · sourceFormReady=no |
| task_59cbe097 | planZone4×planRoutine | po | data_analy | **completed** | edit_page · 1 nút · placeholder DoD · list deferred · Grid N/A |
| task_9630f11d | planZone4×planRoutine | design | po | **completed** | hub placeholder · reviewUrl · design_confirm=approve · no fake list |
| task_3c3b76b9 | planZone4×planRoutine | sa | design | **completed** | hub P1 no Live · cite WO/org · GAPs→BE · solution_confirm=approve |
| task_71dc93e7 | planZone4×planRoutine | team_lead | sa | **completed** | hub-focus stub · T-* ACTIVE + Kind B N/A · team_lead_confirm=approve |
| task_0b2ac7fe | planZone4×planRoutine | dev | team_lead | **completed** | hub-focus alias · placeholder keep · yarn build PASS · Step 4b SKIP |
| task_0ce9e4ce | planZone4×planRoutine | qa | dev | **failed** | e2e S0/S1=Tuần đường · QA-20=404 · visual FAIL · qa_fail_rollback |

## Blockers / open questions

- GAP-QA-E2E-VIS-01 / FEAT-01 / DESIGN-01 / ENDUSER-01 → **P0** visual FAIL (S0/S1 land patrol)
- GAP-QA-QA20-RO → P2 harness `/new` on RO hub stub
- GAP-PH-ROUTE-ALIAS → **closed** (code) nhưng E2E land ≠ hub — Dev recheck after rollback
- GAP-PH-WORKTYPE · GAP-PH-ZONE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP → BE when Live

## Links

- data-analy → po → ui → be → task → implement → qa → review
- mfeStdUrl: `http://localhost:9301/web-rmms-ph-plan-z4-routine`
- mfeStdRoute: `/web-rmms-ph-plan-z4-routine`
- reviewUrl: `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-routine/ui/prototype/index.html`
- handoff: `specs/web-rmms-ph-plan-z4-routine/handoff/qa-compact.md`
