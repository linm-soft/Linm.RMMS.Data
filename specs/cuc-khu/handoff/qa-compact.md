# Handoff compact — qa

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T18:50:00.000+07:00
taskId: task_fa9a7019
autoApprove: ON
e2eQa: ON
contentHashPrior: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102

## Decisions
- changeScope: new_page
- formPattern: N/A (hub 2-face RO · no submit)
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-2
- A10-BFF: PASS · A11/A9/A3/P6/P6-2: FAIL early-stop
- root: simctl launch FAIL `org.linmsoft.rmms` (FBSOpenApplicationServiceErrorDomain/4) · adb empty
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_capture=skip · worker skip capture → Pending capture
- GAP: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback · bundle `com.drvn.rmms.store` + Pixel_2 adb · **cấm** QA rerun CLI in this task

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | not captured |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | not captured |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | not captured |
| opsTile + 4 metric | Vận hành | HubTile wide | not captured |
| route* | Đoạn tuyến | Section / Text | not captured |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | not captured |
| navBack | back | BackButton | not captured |

## Screens / zones (ids only)
- DES-MOB-CUC-KHU `#sc-cuc-khu` · data-testid=cuc-khu
- zones: NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu
- PNG paths: — (missing)

## API / tasks (ids only)
- FormMode↔API: RO GET zone + infra overview
- BFF: GET cuc/zones/{code} · GET cuc/zones/{code}/infrastructure · A10 PASS
- T-QA-E2E **FAIL** · T-IOS-CKH/T-AND-CKH prior confirmed
- AC: CKH-AC-01..10 · AC-OUT-01 — runtime not verified

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/qa/store/cuc-khu/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/qa/store/cuc-khu/manifest.json
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
