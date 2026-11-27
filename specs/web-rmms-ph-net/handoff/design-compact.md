# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-net
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T04:17:00.000Z
contentHash: sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e
taskId: task_4c788d83
changeScope: edit_page
autoApprove: ON
design_confirm: approve
real_view_parity: v1
shared_grid_example: N/A
nextRole: sa

## Decisions
- changeScope: edit_page · bác new_page+Asset · 1 nút PH-net only
- formPattern: Mobile List(+Detail RO) ≤430 · N/A Modal/Slideout Kind B · no write P1
- DES-GRID / LinErpListFilterBar / DES-RPT: N/A phone
- hub: InfoHub net/netSub · bỏ wait · → /cuc/mang-luoi
- list: Text/Search + ListRow Code/Name/Kind/Class + pager · Live GET search
- detail: Text RO DTO · GET {id} · back list
- auth: /dang-nhap?next=/cuc/mang-luoi · public /cuc+/duong-day-nong giữ
- /hoat-dong: no PH-net · no-op
- GAP-PH-ROUTE-ALIAS: Design chốt alias /web-rmms-ph-net → product /cuc/mang-luoi
- GAP-PH-DOMAIN-MAP: SA · Integration road-route · cấm invent PhNet*
- mfeStdUrl: http://localhost:9301/web-rmms-ph-net
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- be: RMMS.WebService + Mobile.Bff :5202 · cấm ERP.* · cấm web-bff
- demo N/A · hash skip · cấm re-scan GAP-DES-DEMO-RESCAN-01
- Leave: N/A dirty RO · errors toast/useAlert · cấm native · cấm GPS/map

## Inventory (slim)
| id | controlHint | note |
|----|-------------|------|
| hub.net | Button/Nav | net/netSub · bỏ wait · → mang-luoi |
| list.search | Text/Search | Live GET search |
| list.row | ListRow | Code/Name/Kind/Class RO |
| list.pager | Pager | page/pageSize |
| empty/error | Empty+Button | toast retry · cấm alert |
| detail.* | Text RO | GET {id} |
| auth.gate | Navigate | next=/cuc/mang-luoi |
| public.keep | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg (M2 row1)
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- peerStdUrl= http://localhost:9301/web-rmms-ph-net
- productRoute= /cuc/mang-luoi
- DES-GRID / filterBar Kind B: N/A
- real_view_parity=v1 · formPattern=List(+Detail RO)

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/road-routes/search
- GET …/road-routes · GET …/road-routes/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · write P1 OUT
- T-*: (team_lead)

## UNCLEAR
- GAP-PH-DOMAIN-MAP → SA
- GAP-PH-ROUTE-ALIAS → Design chốt alias→product · Dev mount
- NOTE-HOAT-DONG · NOTE-SCOPE CLOSED

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-net-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/STATUS.md
- next: sa · be/solution-discovery.md
