# Handoff compact — qa

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T10:31:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_5bb7e025
autoApprove: ON
e2eQa: ON (1× FAIL)
changeScope: new_page
lane: mobile

## Decisions
- verdict: **FAIL** · T-QA-HDTUHUB
- method: e2e runtime · yarn e2e-qa-mobile · ios-phase=phase1_iphone · **1 run HARD**
- A10-BFF PASS · A11/A9 PNG harvest PASS · MAESTRO-IOS/AND FAIL (`sc-home`) · A3/P6/P6-2 FAIL
- GAP: GAP-QA-STORE-01 · GAP-QA-STORE-03 · GAP-MOB-E2E-VIS-01
- Align UX: **blocked** (no CORE PNG)
- store_capture: **skip** · Pending capture khi queue xong
- queue: **failed** · board **qa_fail_rollback** · **cấm** completed · **cấm** re-run CLI
- mfeStdUrl: — · ERP.*: cấm · twin share cuc-tuan · sibling pending_confirm

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | Text | CORE not captured |
| tileRoad | HubTile | CORE not captured |
| tileInspect | HubTile | CORE not captured |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- PNG: `qa/screens/A11-LAUNCH.png` · `qa/screens/A9-LOGIN.png` · **missing** A3-CORE · P6-CORE · P6-CORE-2
- reviewUrlIos/Android = design compact · peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · api: — · BFF none
- T-QA-HDTUHUB: **FAIL**
- A10 PASS · Maestro fail login→home

## UNCLEAR
- none (root cause = login không vào sc-home → không tới hub)

## Full paths
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/qa/store/hoat-dong-tuan/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/qa/store/hoat-dong-tuan/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md

## Handoff → review / rollback
- Next: board `qa_fail_rollback` · **không** chain review PASS
- Must: fix login→`sc-home` rồi Pending capture re-QA
- Must not: re-run e2e trong task này · mfeStdUrl · invent API
