# Handoff compact — sa

schemaVersion: 1
feature: cuc-mang-luoi-detail
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T17:29:49.000Z
taskId: task_cd50b533

## Decisions
- changeScope: new_page (native dual) · web NetDetailPage live RO
- formPattern: N/A (sheet detail RO · no submit)
- mfe / be: BFF `GET integration/road-routes/{id}` · `RoadRoutesMobileController` → `RoadRoutesController` · Step 4b **N/A** · migration **none** · **cấm** ERP.* / invent path / write
- solution_confirm: approve (autoApprove=ON)
- TZ=n/a · XCO=get_only · SHARE=inherit (RoadRouteEntity)
- offline: RO empty+retry · GPS/camera n/a · store: no new permission claim
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code/name/routeKind/roadClass | Mã/Tên/Loại/Cấp | Text (RO) | GET DTO scalars · empty→— |
| parent / notes | Tuyến cha / Ghi chú | Text (RO) | conditional · parentCode/Name |
| emptyMiss / btnRetry / toast / loading | miss / retry / err / load | EmptyChrome / Button / Toast / Progress | 404/null/catch |

## Screens / zones (ids only)
- `#sc-cuc-mang-luoi-detail` · `DES-MOB-CUC-NET-DETAIL` · `PH-10`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos/Android: dual proto `#sc-cuc-mang-luoi-detail`
- peerStdUrl= — · formPattern=N/A · real_view_parity=v1

## API / tasks (ids only)
- FormMode↔API: View RO ↔ **API-01** GET by id · Retry=same · OUT write/list/export
- API-01: `GET integration/road-routes/{id}`
- entity/migration: RoadRouteEntity · **none**
- TZ/XCO/SHARE: n/a · get_only · inherit
- T-*: (TL next) · next=/agent-team-lead · devSlash=/agent-dev-ios+/agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-mang-luoi-detail-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/STATUS.md
