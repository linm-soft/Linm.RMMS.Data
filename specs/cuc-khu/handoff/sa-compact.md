# Handoff compact — sa

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T18:45:00.000Z
taskId: task_b3879d07
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
analyHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
bffHash: sha256:00075a99e2120ca99395565b282951b396f3e58ae9a5ecc10ce3aca8f35f7c66
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web CucKhuPage live RO hub · cấm typed CRUD
- formPattern: N/A (hub 2-face · no submit · toolbar/export none)
- API: reuse GET cuc/zones/{code} + GET cuc/zones/{code}/infrastructure · BFF MobileApiProxy 1:1 · cấm invent · cấm ERP.*
- faces: work InfraDashboard · area ?mat=khu local · không API face-switch
- offline: optional soft last-200 cache key code · GPS N/A · no write queue
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na · Step 4b/migration N/A
- solution_confirm: approve (autoApprove=ON)
- entry: deep-link / board → cucPaths.khu · parent board wire = parent feature
- siblings: cuc-ha-tang · cuc-van-hanh pending_confirm · cấm auto start
- OUT: invent API · CRUD · ERP · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | GET zone |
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
- peerStdUrl: — · mfeStdUrl: —
- states: work · area · loading · empty · emptyInfra · error

## API / tasks (ids only)
- FormMode↔API: RO GET zone + infra overview
- BFF: GET cuc/zones/{code} · GET cuc/zones/{code}/infrastructure · MobileApiProxy → CucBoardController
- App base: {BffBase}/mobile-bff/api/v1 · path không lặp prefix
- real-data §A/B: PASS · Step 4b N/A · T-BE-API/MIG n/a
- AC: CKH-AC-01..10
- next: /agent-team-lead-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-real-data.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-khu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
