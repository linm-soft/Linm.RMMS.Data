# Handoff compact — po

schemaVersion: 1
feature: cuc-khu
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:20:00.000Z
taskId: task_365f36c8
contentHash: sha256:po-cuc-khu-20261119-compact-v1
priorAnalyHash: sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102

## Decisions
- changeScope: new_page · hub RO · formPattern N/A · cấm typed CRUD / export / ERP.* / mfeStdUrl
- DoD: `#sc-cuc-khu` · 2 face · GET zone + infra · dual empty/error/retry · sibling CTA
- faces: work InfraDashboard · area `?mat=khu` · LOOKUP tab.* + web fallback
- parent board loadCucBoard slug: owner parent cuc/cuc-dbvn · entry = cucPaths.khu · không bind board GET trên owner
- siblings: cuc-ha-tang · cuc-van-hanh → pending_confirm · cấm auto start
- hash skip analy: cấm re-scan demo (GAP-PO-DEMO-RESCAN-01)
- autoApprove: ON → Design · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| title | zone name | NavTitle | GET zone |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | qs mat local |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | GET infra → ha-tang |
| opsTile + 4 metric | Vận hành | HubTile wide | GET zone → van-hanh |
| route* | Đoạn tuyến | Section / Text | area · routes[] |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | no fake success |
| navBack | back | BackButton | pop parent |

## Screens / zones (ids only)
- `#sc-cuc-khu` · `data-testid=cuc-khu`
- tabs: content segment 2 face (not shell)
- entry: deep-link / board → cucPaths.khu
- toolbar/export: none (hub)
- Device AC: CKH-AC-01…10 (requirement §5)

## API / tasks (ids only)
- FormMode↔API: RO GET zone + infra overview
- BFF: proxy → CucBoardController · cấm invent · cấm ERP.*
- Action tree: cuc-khu owner · chrome same-slug · siblings pending_confirm
- real-data §A/B: PASS cite analy

## UNCLEAR
- none blocking · parent board slug wire = parent feature

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-khu-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/data_analy-compact.md
