# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-plan-info
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T00:08:19.122Z

## Decisions
- changeScope: edit_page (bác packet new_page / MFE Asset → Mobile)
- formPattern: Mobile List(+Detail RO opt) · N/A ERP Modal/Slideout
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
- be: D:/AI-QLBD/Linm.RMMS.WebService · Maintenance work-orders · cấm ERP.*
- bff: Mobile.Bff :5202 · mobile-bff/api/v1/maintenance/work-orders (proxy)
- 1 nút: hub planInfo «Thông tin chung» · bỏ placeholder hàng đó · cấm zone siblings
- Live: GET work-orders **không** workType · write Out P1
- open questions: none (GAP DOMAIN-MAP row → SA)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.planInfo | planInfo | Button/Nav | LOOKUP web-rmms-activity → list |
| hub.placeholder | placeholder | — | remove on wired row |
| list.search | search | Text/Search | ?search |
| list.code/title/routeName/workType/status/dueAt/progress | DTO | Text RO / Badge / Date | WorkOrderDto |
| pager | page | Pager | page/pageSize |
| detail.* | DTO | Text RO | GET {id} opt |
| auth.gate | login | Navigate | /dang-nhap?next= |

## Screens / zones (ids only)
- PH-00 phone430 · PH-HUB `/cuc/ke-hoach` · PH-HUB-TWIN `/hoat-dong/ke-hoach`
- PH-LIST `/cuc/ke-hoach/thong-tin` · alias `/web-rmms-ph-plan-info` · PH-LIST-TWIN
- PH-01..05 · PH-10 detail · PH-AUTH · PH-PUBLIC `/cuc`+hotline
- reviewUrl= (Design) · peerStdUrl= http://localhost:9301/web-rmms-ph-plan-info
- filterBar Kind B / DES-GRID: N/A

## API / tasks (ids only)
- FormMode↔API: List RO ↔ GET maintenance/work-orders · detail GET {id}
- real-data §A+§B: PASS
- map: none · progress write: none (ProgressPercent RO only)
- T-*: (TL)

## UNCLEAR
- none
- GAP-PH-DOMAIN-MAP: SA add slug row Maintenance
- NOTE-SIBLING: zone/routine/periodic/emergency Out

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-plan-info.md
- research: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-research.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md
