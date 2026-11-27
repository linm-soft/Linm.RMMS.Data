# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-mail
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89
writtenAt: 2026-11-14T05:49:22.715Z
taskId: task_4174023a
autoApprove: true
e2eQa: queued

## Decisions
- changeScope: edit_page (reject new_page+Asset)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write ship P1
- 1 nút: hub `/cuc/duong-day-nong` mail → `/cuc/kien-nghi` · keep label `mail` · no `wait` · **cấm** `/phan-anh`
- `/hoat-dong`: no-op · cấm thêm mail
- Auth: no token → `/dang-nhap?next=/cuc/kien-nghi` · keep open `/cuc` + hotline
- Live P1: GET citizen-incidents (+ {id} RO) · cite POST only · cấm invent PhMail*
- Labels: useFormOptions web-rmms-cuc-public / LOOKUP_STATIC
- filterBar: N/A · AC-L1…L6 phone list
- ≠ FieldReflect `/phan-anh` · ≠ patrol `/kien-nghi`
- open: GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF · GAP-PH-MAIL-ROUTE-ALIAS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.mail | mail | Button/Nav | → `/cuc/kien-nghi` · cấm `/phan-anh` · no wait |
| list.search | search | Text/Search | GET search |
| list.row | TrackingCode/Type/Status/At/Road | ListRow | RO Live |
| pager | page/pageSize | Pager | |
| detail | DTO RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next=/cuc/kien-nghi |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-mail · product `/cuc/kien-nghi`

## API / tasks (ids only)
- GET mobile-bff/api/v1/integration/citizen-incidents
- GET …/citizen-incidents/{id} RO
- cite POST public/incidents · POST citizen-incidents · GET track · asset-types
- Auth dang-nhap next=
- Grid AC-L1…L6 PASS · Leave HARD PASS

## UNCLEAR
- GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF · GAP-PH-MAIL-ROUTE-ALIAS (SA/Dev)
- NOTE-WRITE: create UI = Design zone / P2

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-real-data.md
- prior: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/handoff/data_analy-compact.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/STATUS.md
