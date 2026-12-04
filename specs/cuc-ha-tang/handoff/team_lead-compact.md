# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T13:25:00.000+07:00
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
analyHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
taskId: task_4ce8159a
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (sheet chart+rows · no submit)
- route_confirm: approve · `/cuc/:khuKey/ha-tang/:topic` · native `cuc-ha-tang` · qs id?
- mfe / be: GET cuc/zones/{code}/infrastructure/{topic} · BFF MobileApiProxy 1:1 · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl · cấm /gis/ha-tang
- chartKit: LinmChartHost dual · chart=donut|bars · cấm type 3
- T-IOS-SHT + T-AND-SHT = ready · T-BE-API/MIG = n/a
- entry: cuc-khu tile → cucPaths.infra · topics 11 · overview owner cuc-khu (không bind)
- siblings pending_confirm: cuc-khu / cuc-van-hanh (cấm auto start · cấm gộp)
- offline: optional soft last-200 · GPS N/A · no write queue
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa*`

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
- states: donut · bars · loading · empty · error

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: GET cuc/zones/{code}/infrastructure/{topic} · MobileApiProxy → CucBoardController
- Tasks: T-IOS-SHT ready · T-AND-SHT ready · T-BE n/a · T-QA-E2E pending
- AC: AC-SHT-01..10 · AC-OUT-01
- OUT: invent API · CRUD · chart type 3 · ERP · GIS · toolbar/export · overview bind · mfeStdUrl · e2e@TL · auto-start siblings

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/task/cuc-ha-tang.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
