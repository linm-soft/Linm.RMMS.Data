# STATUS — chup-hien-truong

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| phase | `done` |
| status | `done` |
| packKind | `sheet` |
| demo | **N/A** · dual proto PASS · GAP-MOB-CHT-DUAL-01 closed |
| context | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/chup-hien-truong.md` |
| mfe | — (native · **cấm** mfeStdUrl) |
| mfeStdRoute | — |
| mfeStdUrl | — |
| ios | `Linm.RMMS.Mobile.iOS` · e2e-qa-mobile sim 6.9" |
| android | `Linm.RMMS.Mobile.Android` · e2e-qa-mobile emulator |
| bff | `Linm.RMMS.Mobile.Bff` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| updatedAt | `2026-11-20T02:57:39.151Z` |
| data_analy | **PASS** · task `task_97dad7e8` · handoff `handoff/data_analy-compact.md` |
| po | **PASS** · task `task_b2f1d668` · handoff `handoff/po-compact.md` · requirement confirmed |
| design | **PASS** · task `task_46222f60` · handoff `handoff/design-compact.md` · dual reviewUrl · autoApprove ON |
| sa | **PASS** · task `task_ae73f69c` · handoff `handoff/sa-compact.md` · solution confirmed · autoApprove ON |
| team_lead | **PASS** · task `task_5f1f68d1` · handoff `handoff/team_lead-compact.md` · route_a · T-IOS-CHT / T-AND-CHT · autoApprove ON |
| dev | **PASS** · task `task_f3cb703b` · handoff `handoff/dev-compact.md` · T-IOS-CHT/T-AND-CHT · build dual+BFF PASS · Step 4b SKIP · autoApprove ON |
| qa | **FAIL** · task `task_cb8a0a1a` · handoff `handoff/qa-compact.md` · e2e 1× · GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip · `qa_fail_rollback` |
| review | **fix_gaps** · task `task_e309997c` · handoff `handoff/review-compact.md` · static dual PASS · visual BLOCKED · autoApprove ON |

## Lock

| agent | scope | id | at |
|-------|-------|-----|-----|
| — | — | — | — |

## Pipeline

| Step | Agent | Artifact | Status |
|------|-------|----------|--------|
| 0 | data-analy | _data-analy/chup-hien-truong-control-hint.md · chup-hien-truong-bff-endpoints.md · chup-hien-truong-real-data.md · chup-hien-truong-action-tree.md | **confirmed** |
| 1 | po | po/requirement.md | **confirmed** |
| 2.1 | design | ui/design.md · ui/ux-analy.md · ui/html-to-native-map.md · prototype/ios/index.html · prototype/android/index.html | **confirmed** |
| 2.2 | sa | be/solution-discovery.md | **confirmed** |
| 3 | team-lead | task/chup-hien-truong.md | **confirmed** |
| 4 | dev | implement/ios.md · implement/android.md · handoff/dev-compact.md | **confirmed** |
| 5 | qa | qa/scenarios.md · qa/store/chup-hien-truong/CAPTURE.md · handoff/qa-compact.md | **confirmed** |
| 6 | review | review/findings.md · handoff/review-compact.md | **done** |
## Tasks

| id | page | role | deps | status | notes |
|----|------|------|------|--------|-------|
| task_97dad7e8 | chup-hien-truong | data_analy | — | **completed** | sheet · VisCapture wire · compact PASS |
| task_b2f1d668 | chup-hien-truong | po | data_analy | **completed** | requirement + po-compact · autoApprove ON · dual=Design |
| task_46222f60 | chup-hien-truong | design | po | **completed** | dual proto + design-compact · GAP-MOB-CHT-DUAL-01 · autoApprove ON |
| task_ae73f69c | chup-hien-truong | sa | design | **completed** | solution + sa-compact · BFF AiVision/Incident/Patrol · Step 4b SKIP · autoApprove ON |
| task_5f1f68d1 | chup-hien-truong | team_lead | sa | **completed** | task + team_lead-compact · route_a · T-IOS-CHT/T-AND-CHT · Step 4b SKIP · autoApprove ON |
| task_f3cb703b | chup-hien-truong | dev | team_lead | **completed** | T-IOS-CHT+T-AND-CHT · BY-URL owner · dual build PASS · Step 4b SKIP · autoApprove ON · compact PASS |
| task_cb8a0a1a | chup-hien-truong | qa | dev | **failed** | e2e 1× FAIL · A10 PASS · A11 launch FAIL · store_capture=skip · qa_fail_rollback |
| task_e309997c | chup-hien-truong | review | qa | **failed** | fix_gaps · static PASS · visual BLOCKED · F-CHT-01…03 · re-QA then re-review |

## Blockers / open questions

- **F-CHT-01 / GAP-QA-E2E-MOB-02** — `simctl launch` FAIL · bundle `org.linmsoft.rmms` not installed (sim has `com.drvn.rmms.store`)
- **F-CHT-02 / GAP-QA-E2E-MOB-02** — Android adb empty @ CLI · no Pixel
- **F-CHT-03 / GAP-MOB-E2E-VIS-01** — no CORE PNG · store_capture=skip · **cấm** visual PASS
- Next: install correct iOS bundle + Pixel adb → `/agent-qa-mobile` → re-queue `/agent-review-mobile`
- Step 4b SKIP · T-BE-CHT-DETECT optional · static dual zones PASS (no Dev rework required for F-CHT-01…03)

## Links

- data-analy → po → ui → be → task → implement → qa → review
- native: e2eQa ON → `yarn e2e-qa-mobile` (sim + emulator + Maestro) — **cấm** mfeStdUrl
- compact: `specs/chup-hien-truong/handoff/data_analy-compact.md` · `handoff/po-compact.md` · `handoff/design-compact.md` · `handoff/sa-compact.md` · `handoff/team_lead-compact.md` · `handoff/dev-compact.md` · `handoff/qa-compact.md` · `handoff/review-compact.md`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- findings: `review/findings.md`
- scenarios: `qa/scenarios.md` · CAPTURE: `qa/store/chup-hien-truong/CAPTURE.md`
