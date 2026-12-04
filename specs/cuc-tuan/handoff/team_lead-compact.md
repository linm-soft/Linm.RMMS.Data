# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-tuan
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T10:25:00.000Z
contentHash: sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa
taskId: task_da92a5dd
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- task MD: PASS · task/cuc-tuan.md
- T-IOS-CTHUB / T-AND-CTHUB: PASS (assigned)
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- UNCLEAR: none

## Decisions
- DoD: dual hub `#sc-cuc-tuan` · DES-MOB-CUC-TUAN · LAY-PAT · PH-HUB · LOOKUP title/subs · đúng 2 live tiles · nav sibling lists · offline OK sau auth
- CTA: tileRoad → `cuc-tuan-tuan-duong` · tileInspect → `cuc-tuan-tuan-kiem`
- twin: `hoat-dong-tuan` = pending_confirm · **cấm** auto start / fork
- BFF/API: none · URL-MAP `/cuc/tuan` api: — · **cấm invent** hub API · **cấm** ERP.* · **cấm** mfeStdUrl
- repos: iOS/Android reuse · kit_skip=yes · scaffold không
- Serial Dev: `/agent-dev-ios` (T-IOS-CTHUB) → `/agent-dev-android` (T-AND-CTHUB)
- TL: **cấm** implement / e2e / build / Step 4b
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | Text/NavTitle | LOOKUP patrolTitle ≥16 |
| navBack | BackButton | → cuc-dbvn / twin |
| tileRoad | HubTile | → cuc-tuan-tuan-duong · pic a |
| tileRoadSub | Text | LOOKUP patrolRoadSub |
| tileInspect | HubTile | → cuc-tuan-tuan-kiem · pic b |
| tileInspectSub | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-CUC-TUAN `#sc-cuc-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · twin pending_confirm

## API / tasks (ids only)
- FormMode↔API: N/A · api: —
- OUT: invent hub API · tile 3+ · CRUD · ERP · mfeStdUrl · gộp list/detail
- T-IOS-CTHUB → `/agent-dev-ios` · pending
- T-AND-CTHUB → `/agent-dev-android` · pending
- T-BE/T-BFF/T-KIT: n/a · T-QA-CTHUB queued `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/task/cuc-tuan.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-CTHUB · implement/ios.md
- Then: /agent-dev-android · T-AND-CTHUB · implement/android.md
- Must: dual · LOOKUP · 2 tiles · nav sibling · offline OK
- Must not: invent API · ERP · mfeStdUrl · tile 3+ · CRUD · twin auto · Step 4b · e2e ở TL
