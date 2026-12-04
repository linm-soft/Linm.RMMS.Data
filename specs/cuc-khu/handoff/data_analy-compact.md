# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:15:00.000Z
taskId: task_b283a3bb
contentHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102

## Decisions
- changeScope: new_page (native) · web CucKhuPage live RO hub · cấm typed CRUD
- formPattern: N/A (hub 2-face · no submit · toolbar/export none)
- mfe / be: web `/cuc/:khuKey` · BFF/BE `GET cuc/zones/{code}` + `GET cuc/zones/{code}/infrastructure` · cấm ERP.* · cấm invent
- CTX: written `docs/context/features/cuc-khu.md` (was MISSING)
- faces: work (InfraDashboard) · area (`?mat=khu` routes)
- siblings: cuc-ha-tang · cuc-van-hanh → pending_confirm (cấm auto start)
- open questions: parent board wire `loadCucBoard` slug (PO) · tab.work LOOKUP vs fallback

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | GET zone · state · code |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | qs mat local |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | GET infra |
| opsTile + 4 metric | Vận hành | HubTile wide | GET zone counts → cuc-van-hanh |
| route* | Đoạn tuyến | Section / Text | area face · routes[] |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | no fake success |
| navBack | back | BackButton | pop parent |

## Screens / zones (ids only)
- `#sc-cuc-khu` · `data-testid=cuc-khu`
- tabs: content segment 2 face (not shell)
- entry: deep-link / board → `cucPaths.khu`
- peerStdUrl: —
- toolbar/export: none (hub)

## API / tasks (ids only)
- FormMode↔API: read-only GET zone + infra overview
- BFF: proxy catch-all → CucBoardController
- real-data §A/B: PASS · §D map none · §E none
- sibling: cuc-ha-tang / cuc-van-hanh pending_confirm · dashboard/detail NOT owner

## UNCLEAR
- parent board feature slug wiring loadCucBoard — PO only · không block DoR

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-khu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
