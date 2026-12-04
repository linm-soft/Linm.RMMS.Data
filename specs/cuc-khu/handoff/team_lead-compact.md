# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T18:25:00.000+07:00
contentHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
analyHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
taskId: task_95d2bebe
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub 2-face · no submit)
- route_confirm: approve · `/cuc/:khuKey` · native `cuc-khu`
- mfe / be: GET cuc/zones/{code} + GET …/infrastructure · BFF MobileApiProxy 1:1 · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- faces: work InfraDashboard · area ?mat=khu local · không API face-switch
- T-IOS-CKH + T-AND-CKH = ready · T-BE-API/MIG = n/a
- entry: deep-link / board → cucPaths.khu · parent board wire = parent feature
- siblings pending_confirm: cuc-ha-tang / cuc-van-hanh (cấm auto start · cấm gộp)
- offline: optional soft last-200 · GPS N/A · no write queue
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | LinmTopBar · GET zone |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | LinmSegment · qs mat |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | GET infra → ha-tang |
| opsTile + 4 metric | Vận hành | HubTile wide | GET zone → van-hanh |
| route* | Đoạn tuyến | Section / Text | area · routes[] |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | no fake success |
| navBack | back | BackButton | pop parent |

## Screens / zones (ids only)
- DES-MOB-CUC-KHU `#sc-cuc-khu` · data-testid=cuc-khu
- zones: NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING · tabs: content segment 2 face
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu
- states: work · area · loading · empty · emptyInfra · error

## API / tasks (ids only)
- FormMode↔API: RO GET zone + infra overview
- BFF: GET cuc/zones/{code} · GET cuc/zones/{code}/infrastructure · MobileApiProxy → CucBoardController
- Tasks: T-IOS-CKH ready · T-AND-CKH ready · T-BE n/a · T-QA-E2E pending
- AC: CKH-AC-01..10 · AC-OUT-01
- OUT: invent API · CRUD · ERP · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl · e2e@TL · auto-start siblings

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/task/cuc-khu.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
