# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T00:20:00.000Z
taskId: task_9dde4dde
autoApprove: true
e2eQa: queued
design_confirm: approve

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · N/A ERP Modal/Slideout · N/A Kind B
- real_view_parity: v1
- 1 nút: hub `/cuc/ke-hoach` (+ twin) planInfo → list · bỏ placeholder hàng đó · siblings Out
- product `/cuc/ke-hoach/thong-tin` · twin list · alias `/web-rmms-ph-plan-info` → product (GAP-PH-ROUTE-ALIAS chốt)
- Live P1: GET work-orders (+ {id} RO) · cấm workType= · cấm invent PlanInfo* · write Out
- DES-GRID / LinErpListFilterBar / filter-bar-layout-hard: N/A (phone AC-L1…L6)
- Leave: RO · toast/Modal · cấm alert
- open: GAP-PH-DOMAIN-MAP → SA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | → list · remove placeholder |
| list.search | search | Text/Search | ?search |
| list.row | Code/Title/Route/WorkType/Status/Due/Progress | ListRow | RO Live |
| pager | page/pageSize | Pager | |
| detail | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= list path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html
- peerStdUrl: http://localhost:9301/web-rmms-ph-plan-info
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info

## API / tasks (ids only)
- GET mobile-bff/api/v1/maintenance/work-orders (no workType)
- GET …/work-orders/{id} RO
- Auth dang-nhap next=
- Grid AC-L1…L6 PASS · Leave AC-LV PASS · design_confirm approve

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → Dev mount (Design chốt alias→product)

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/handoff/po-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
