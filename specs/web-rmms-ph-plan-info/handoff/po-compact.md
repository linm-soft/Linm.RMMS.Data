# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55
writtenAt: 2026-11-14T07:13:30.662Z
taskId: task_52ba63bd
autoApprove: true
e2eQa: queued

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO opt) · no ERP Kind B · no write P1
- 1 nút: hub `/cuc/ke-hoach` (+ twin `/hoat-dong/ke-hoach`) planInfo → list · bỏ placeholder hàng đó · cấm siblings
- product `/cuc/ke-hoach/thong-tin` · twin list · alias `/web-rmms-ph-plan-info`
- Auth: no token → `/dang-nhap?next=` · keep open `/cuc` + hotline
- Live P1: GET maintenance/work-orders (+ {id} RO) · **cấm** workType= · cấm invent PlanInfo*
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC
- filterBar: N/A · Grid AC-L1…L6 phone · Leave AC-LV (RO · cấm alert)
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS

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
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-plan-info · product `/cuc/ke-hoach/thong-tin`

## API / tasks (ids only)
- GET mobile-bff/api/v1/maintenance/work-orders (no workType)
- GET …/work-orders/{id} RO
- Auth dang-nhap next=
- Grid AC-L1…L6 PASS · Leave HARD PASS · packKind=list confirm

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → Design/Dev
- NOTE-SIBLING Out

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
