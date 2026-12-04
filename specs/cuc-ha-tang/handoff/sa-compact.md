# Handoff compact — sa

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:45:00.000Z
taskId: task_bca317f5
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web InfraDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet chart+rows · no submit · toolbar/export none)
- API: reuse GET cuc/zones/{code}/infrastructure/{topic} · qs id? · BFF MobileApiProxy 1:1 · cấm invent · cấm ERP.* · cấm /gis/ha-tang
- chartKit: LinmChartHost dual · chart=donut|bars · cấm type 3
- offline: optional soft last-200 cache key code|topic|id · GPS N/A · no write queue
- Step 4b / migration: N/A (endpoint live)
- overview GET .../infrastructure: owner cuc-khu · không bind
- solution_confirm: approve (autoApprove=ON)
- entry: cuc-khu tile → cucPaths.infra · topics 11 keys
- siblings: cuc-khu / cuc-van-hanh pending_confirm · cấm auto start
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | GET |
| chartHost | Biểu đồ | ChartHost | LinmChartHost donut\|bars |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | RO LinmListRow |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / 404 / null |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | re-GET |
| navBack | back | BackButton | pop cuc-khu |
| busy | loading | Progress | aria-busy |

## Screens / zones (ids only)
- `#sc-cuc-ha-tang` · data-testid=cuc-infra-detail
- zones: NAV · CHART · ROWS · EMPTY · ERROR · LOADING · tabs: none
- reviewUrl: ui/prototype/{ios,android}/index.html#sc-cuc-ha-tang
- peerStdUrl: — · mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: GET cuc/zones/{code}/infrastructure/{topic} · MobileApiProxy → CucBoardController
- App base: {BffBase}/mobile-bff/api/v1 · path không lặp prefix
- real-data §A/B: PASS · §D/E none · Step 4b N/A
- AC: AC-SHT-01..10 · AC-OUT-01
- next: /agent-team-lead-mobile (pending · GAP-PKT-ROLE-01)
- devSlash: /agent-dev-ios + /agent-dev-android
- OUT: invent API · CRUD · ERP · GIS · toolbar/export · overview bind · chart type 3 · mfeStdUrl

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-real-data.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ha-tang.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
