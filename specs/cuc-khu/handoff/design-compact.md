# Handoff compact — design

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T18:30:00.000Z
taskId: task_19e6ffe3
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
analyHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102
hashSkip: yes

## Decisions
- changeScope: new_page (native) · web CucKhuPage live RO · cấm typed CRUD
- formPattern: N/A (hub 2-face · no submit · toolbar/export none)
- faces: work InfraDashboard · area ?mat=khu · LinmSegment local
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1 · peerStdUrl=— · cấm mfeStdUrl
- mfe / be: GET cuc/zones/{code} + GET …/infrastructure · cấm ERP.* · cấm invent · cấm bind dashboard/detail trên owner
- entry: deep-link / board → cucPaths.khu · parent board wire = parent feature
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings: cuc-ha-tang · cuc-van-hanh pending_confirm · cấm auto start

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
- peerStdUrl=— · board: ios/index.html · android/index.html
- states: work · area · loading · empty · emptyInfra · error

## API / tasks (ids only)
- FormMode↔API: read-only GET zone + infra overview
- BFF: proxy → CucBoardController · cấm invent · cấm ERP.*
- AC: CKH-AC-01..10
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · mfeStdUrl · GIS · toolbar/export · dashboard/detail bind · re-scan demo

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
