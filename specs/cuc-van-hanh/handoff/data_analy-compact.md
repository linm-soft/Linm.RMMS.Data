# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-van-hanh
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T09:12:49.000Z
taskId: task_e1c49667
contentHash: sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea

## Decisions
- changeScope: new_page (native) · web CucOpsPage live · cấm typed CRUD
- formPattern: N/A (hub KPI + date filter · no submit · toolbar/export none)
- mfe / be: web `/cuc/:khuKey/van-hanh` · BFF/BE `GET cuc/zones/{code}/dashboard?from&to` · cấm ERP.*
- CTX: written `docs/context/features/cuc-van-hanh.md`
- entry: `cuc-khu` OpsCriterion → `cucPaths.ops(zone)`
- cards: patrol→giam-sat · inspect→cuc-phien · incident→van-de · work×4→cong-viec
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | detail.name / Vận hành | NavTitle | GET name |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply |
| cardPatrol/Inspect/Incident | Tuần đường/kiểm · Sự cố | HubTile | counts + nav |
| secWork + work×4 | Công việc | SectionLabel / HubTile | status qs |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| navBack | back | BackButton | pop cuc-khu |

## Screens / zones (ids only)
- `#sc-cuc-van-hanh` · `data-testid=cuc-ops`
- tabs: none
- entry: cuc-khu OpsCriterion
- peerStdUrl: —
- toolbar/export: none (hub)

## API / tasks (ids only)
- FormMode↔API: read-only GET by zone+from+to
- BFF: `GET cuc/zones/{code}/dashboard` · MobileApiProxy → CucBoardController
- real-data §A/B: PASS · §D map none · §E none
- sibling: giam-sat / cuc-phien / van-de / cong-viec pending_confirm · infra = cuc-khu/cuc-ha-tang

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-van-hanh-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-van-hanh.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/STATUS.md
