# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-ha-tang
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:15:00.000Z
taskId: task_9fd062a5
contentHash: sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d

## Decisions
- changeScope: new_page (native) · web InfraDetailPage live RO · cấm typed CRUD
- formPattern: N/A (sheet chart+rows · no submit · toolbar/export none)
- mfe / be: web `/cuc/:khuKey/ha-tang/:topic` · BFF/BE `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` · cấm ERP.* · cấm `/gis/ha-tang`
- CTX: written `docs/context/features/cuc-ha-tang.md`
- entry: `cuc-khu` InfraDashboard → `cucPaths.infra`
- topics: tuyen·van-phong·cau·ham·nut-giao·tdn·tmc·don-vi·quoc-lo·cao-toc·mat-cat
- open questions: none (chart kit dual = PO/Design)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.title / Hạ tầng | NavTitle | GET |
| chartHost | Biểu đồ | ChartHost | donut\|bars · series[] |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | RO list |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / missing |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| navBack | back | BackButton | pop cuc-khu |

## Screens / zones (ids only)
- `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail`
- tabs: none
- entry: cuc-khu tile topic (+ opt id)
- peerStdUrl: —
- toolbar/export: none (sheet)

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+topic(+id)
- BFF: `GET cuc/zones/{code}/infrastructure/{topic}` · MobileApiProxy → CucBoardController
- real-data §A/B: PASS · §D map none · §E none
- sibling: cuc-khu / cuc-van-hanh pending_confirm · overview GET = cuc-khu owner

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-ha-tang-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-ha-tang.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/STATUS.md
