# Handoff compact — qa

schemaVersion: 1
feature: giam-sat-ban-do-camera
packKind: map
role: qa
status: blocked
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T00:42:00.000Z
taskId: task_40e42114
priorTaskId: task_09629d8b
contentHash: sha256:giam-sat-ban-do-camera-control-hint-20261119
bffContentHash: sha256:cameras-gis-tiles-live-20261119
realDataHash: sha256:giam-sat-ban-do-camera-real-data-20261119
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A (Map + sheet + live · FormMode none)

## Decisions
- verdict: **FAIL**
- method: yarn e2e-qa-mobile ×1 · cases A11,A10,A9,A3,P6,P6-2
- A10-BFF: PASS · A11-LAUNCH: FAIL (simctl `org.linmsoft.rmms` code=4)
- store id: `com.drvn.rmms.store` · CLI tried wrong bundle → GAP-QA-E2E-MOB-01
- PNG: none · visual align: SKIP (no CORE) · **cấm** PASS static
- store: incomplete · store_skip=cấm · worker skip capture → Pending capture
- Docker :5101/:5202 healthy trước CLI
- mfeStdUrl: — (**cấm**)
- open questions: none
- next: queue failed → qa_fail_rollback · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` · **cấm** QA rerun CLI trong task này

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| mapHost | Map | not captured |
| overlayPins | MapPin | not captured |
| baseStd/Sat · locateMe | Chip | not captured |
| searchHint · camRow · btnMore | Search/List/Button | not captured |
| livePane | VideoPlayer | not captured |
| guestMsg · btnLogin | Empty/Button | not captured |
| emptySheet · toastErr | Empty/Toast | not captured |

## Screens / zones (ids only)
- `#sc-giam-sat-ban-do-camera` · GSCAM-00..09
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera`
- PNG paths: — (missing)
- peerStdUrl= — · demo=N/A

## API / tasks (ids only)
- GET cameras · gis/tiles · gis/geojson/cameras · live start/heartbeat/stop
- T-QA-GIAM-SAT-BAN-DO-CAMERA **FAIL**
- T-IOS/AND prior confirmed · runtime launch fail

## UNCLEAR
- none

## Full paths
- scenarios: …/qa/scenarios.md
- CAPTURE: …/qa/store/giam-sat-ban-do-camera/CAPTURE.md
- manifest: …/qa/store/giam-sat-ban-do-camera/manifest.json
- prior: …/handoff/dev-compact.md
- STATUS: …/STATUS.md

## Handoff next
| Role | Do |
|------|----|
| review | after queue · or qa_fail_rollback → Pending capture |
| Dev | fix launch bundle if needed · **cấm** start từ task QA |

## Cấm
- ERP.* · phase=done · taskkill node/yarn rộng · rerun e2e trong task · start:std · mfeStdUrl · start role khác

<!-- compact schemaVersion=1 role=qa feature=giam-sat-ban-do-camera taskId=task_40e42114 -->
