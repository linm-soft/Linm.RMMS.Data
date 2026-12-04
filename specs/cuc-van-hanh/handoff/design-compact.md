# Handoff compact — design

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:25:00.000Z
taskId: task_68ccb4f7
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
analyHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea
hashSkip: yes

## Decisions
- changeScope: new_page (native) · web CucOpsPage live · cấm typed CRUD
- formPattern: N/A (hub KPI + date filter · no submit · toolbar/export none)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1 · peerStdUrl=— · cấm mfeStdUrl
- mfe / be: GET cuc/zones/{code}/dashboard?from&to · cấm ERP.*
- entry: cuc-khu OpsCriterion → cucPaths.ops(zone)
- cards: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings: giam-sat / cuc-phien / van-de / cong-viec pending_confirm · cấm auto start

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.name / Vận hành | NavTitle | LinmTopBar · GET name |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply |
| cardPatrol/Inspect/Incident | Tuần đường/kiểm · Sự cố | HubTile | counts + nav |
| secWork + work×4 | Công việc | SectionLabel / HubTile | status qs |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| navBack | back | BackButton | pop cuc-khu |

## Screens / zones (ids only)
- DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` · data-testid=cuc-ops
- zones: NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh
- peerStdUrl=— · board: ios/index.html · android/index.html
- states: default · loading · empty · error · filter sheet

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: GET cuc/zones/{code}/dashboard · MobileApiProxy → CucBoardController
- AC: AC-CVH-01..12 · AC-OUT-01
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · re-scan demo

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
