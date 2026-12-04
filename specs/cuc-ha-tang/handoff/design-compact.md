# Handoff compact — design

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:35:00.000Z
taskId: task_9fcde297
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
analyHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
hashSkip: yes

## Decisions
- changeScope: new_page (native) · web InfraDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet chart+rows · no submit · toolbar/export none)
- chartKit: LinmChartHost dual · chart=donut→Donut(+center Σ km) · chart=bars→BarList · cấm type 3
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1 · peerStdUrl=— · cấm mfeStdUrl
- mfe / be: GET cuc/zones/{code}/infrastructure/{topic} · qs id? · cấm ERP.* · cấm /gis/ha-tang
- entry: cuc-khu tile → cucPaths.infra · overview owner cuc-khu (không bind)
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- siblings: cuc-khu / cuc-van-hanh pending_confirm · cấm auto start

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | LinmTopBar · GET |
| navBack | back | BackButton | pop cuc-khu |
| chartHost | Biểu đồ | ChartHost | LinmChartHost donut\|bars |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | LinmListRow · meta hide |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / 404 / null |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | re-GET |
| busy | loading | Progress | aria-busy |

## Screens / zones (ids only)
- DES-MOB-CUC-HA-TANG `#sc-cuc-ha-tang` · data-testid=cuc-infra-detail
- zones: NAV · CHART · ROWS · EMPTY · ERROR · LOADING · tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/ios/index.html#sc-cuc-ha-tang
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/android/index.html#sc-cuc-ha-tang
- peerStdUrl=— · board: ios/index.html · android/index.html
- states: donut · bars · loading · empty · error

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: GET cuc/zones/{code}/infrastructure/{topic} · MobileApiProxy → CucBoardController
- AC: AC-SHT-01..10 · AC-OUT-01
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · mfeStdUrl · GIS · toolbar/export · overview bind · chart type 3

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/html-to-native-map.md
- proto ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/ios/index.html
- proto android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
