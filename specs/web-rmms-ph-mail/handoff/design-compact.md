# Handoff compact — design

schemaVersion: 1
feature: web-rmms-ph-mail
packKind: list
role: design
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T05:55:00.000Z
contentHash: sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89
taskId: task_70ee6b09
changeScope: edit_page
autoApprove: ON
design_confirm: approve
real_view_parity: v1
shared_grid_example: N/A
nextRole: sa

## Decisions
- changeScope: edit_page · bác new_page+Asset · 1 nút mail only
- formPattern: Mobile List(+Detail RO) ≤430 · N/A Modal/Slideout Kind B · no write P1
- DES-GRID / LinErpListFilterBar / DES-RPT: N/A phone
- hub: Hotline mail · bỏ wait · → /cuc/kien-nghi · **cấm** /phan-anh
- list: Text/Search + ListRow TrackingCode/Type/Status/At/Road + pager · Live GET
- detail: Text RO DTO · GET {id} · back list · PII mask SA
- auth: /dang-nhap?next=/cuc/kien-nghi · public /cuc+/duong-day-nong giữ
- /hoat-dong: no mail · no-op
- GAP-PH-MAIL-ROUTE-ALIAS: Design chốt alias /web-rmms-ph-mail → product /cuc/kien-nghi · ≠ patrol
- GAP-PH-MAIL-DOMAIN-MAP / BFF: SA · Integration citizen · cấm invent PhMail*
- NOTE-WRITE: create UI OUT P1 (P2) · cite POST only
- mfeStdUrl: http://localhost:9301/web-rmms-ph-mail
- reviewUrl: file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html
- be: RMMS.WebService + Mobile.Bff :5202 · cấm ERP.* · cấm web-bff
- demo N/A · hash skip · cấm re-scan GAP-DES-DEMO-RESCAN-01
- Leave: N/A dirty RO · errors toast/useAlert · cấm native · cấm GPS P1

## Inventory (slim)
| id | controlHint | note |
|----|-------------|------|
| hub.mail | Button/Nav | mail · bỏ wait · → kien-nghi · cấm /phan-anh |
| list.search | Text/Search | Live GET search |
| list.row | ListRow | TrackingCode/Type/Status/At/Road RO |
| list.pager | Pager | page/pageSize |
| empty/error | Empty+Button | toast retry · cấm alert |
| detail.* | Text RO | GET {id} |
| auth.gate | Navigate | next=/cuc/kien-nghi |
| public.keep | — | /cuc + hotline |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl= file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html
- peerStdUrl= http://localhost:9301/web-rmms-ph-mail
- productRoute= /cuc/kien-nghi
- DES-GRID / filterBar Kind B: N/A
- real_view_parity=v1 · formPattern=List(+Detail RO)

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/citizen-incidents
- GET …/citizen-incidents/{id} RO
- cite POST public/incidents · POST citizen-incidents · GET track · asset-types
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · write P1 OUT
- T-*: (team_lead)

## UNCLEAR
- GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF → SA
- GAP-PH-MAIL-ROUTE-ALIAS → Design chốt alias→product · Dev mount
- NOTE-HOAT-DONG · NOTE-SCOPE · NOTE-WRITE CLOSED

## Full paths
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/design.md
- prototype: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/STATUS.md
- next: sa · be/solution-discovery.md
