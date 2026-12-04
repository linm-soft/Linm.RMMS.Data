# Handoff compact — team_lead

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: team_lead
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T17:15:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_b95b6c9b
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- task MD: PASS · task/hoat-dong-tuan.md
- T-IOS-HDTUHUB / T-AND-HDTUHUB: PASS (assigned)
- T-BE / T-BFF / T-KIT / Step 4b: n/a
- route_confirm: route_a · không URL HTTP mới
- twin_share: reuse PatrolActivityPage · cấm overwrite cuc-tuan
- UNCLEAR: none

## Decisions
- DoD: dual hub `#sc-hoat-dong-tuan` · DES-MOB-HDTU · LAY-PAT · PH-HUB · LOOKUP title/subs · đúng 2 live tiles · nav sibling · offline OK sau auth
- CTA: tileRoad → `hoat-dong-tuan-tuan-duong` · tileInspect → `hoat-dong-tuan-tuan-kiem` (pending_confirm · cấm auto start)
- twinCite: `cuc-tuan` done · share PatrolActivityPage · cấm overwrite
- BFF/API: none · URL-MAP `/hoat-dong/tuan` api: — · cấm invent hub API · cấm ERP.* · cấm mfeStdUrl
- repos: iOS/Android reuse · kit_skip=yes · scaffold không
- Serial Dev: `/agent-dev-ios` (T-IOS-HDTUHUB) → `/agent-dev-android` (T-AND-HDTUHUB)
- TL: cấm implement / e2e / build / Step 4b
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | Text/NavTitle | LOOKUP patrolTitle ≥16 |
| navBack | BackButton | → hoat-dong |
| tileRoad | HubTile | → hoat-dong-tuan-tuan-duong · pic a |
| tileRoadSub | Text | LOOKUP patrolRoadSub |
| tileInspect | HubTile | → hoat-dong-tuan-tuan-kiem · pic b |
| tileInspectSub | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- reviewUrlIos/Android = design compact · peerStdUrl=—
- tabs: none · sibling pending_confirm

## API / tasks (ids only)
- FormMode↔API: N/A · api: —
- OUT: invent hub API · tile 3+ · CRUD · ERP · mfeStdUrl · gộp list/detail · overwrite twin
- T-IOS-HDTUHUB → `/agent-dev-ios` · pending
- T-AND-HDTUHUB → `/agent-dev-android` · pending
- T-BE/T-BFF/T-KIT: n/a · T-QA-HDTUHUB queued `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/task/hoat-dong-tuan.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md

## Handoff → Dev
- Next: /agent-dev-ios · T-IOS-HDTUHUB · implement/ios.md
- Then: /agent-dev-android · T-AND-HDTUHUB · implement/android.md
- Must: dual · LOOKUP · 2 tiles · nav sibling · share PatrolActivityPage · offline OK
- Must not: invent API · ERP · mfeStdUrl · tile 3+ · CRUD · overwrite twin · sibling auto · Step 4b · e2e ở TL
