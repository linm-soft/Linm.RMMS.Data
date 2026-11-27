# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-mail
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89
writtenAt: 2026-11-14T05:43:00.000Z
taskId: task_c0b93534

## Decisions
- changeScope: edit_page (packet new_page+Asset = sai · Delta+STATUS+HotlinePage = edit_page Mobile)
- formPattern: Mobile List(+Detail RO) · no ERP Kind B · no write ship P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Integration citizen + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/duong-day-nong` mail · giữ label `mail` · không `wait` · → `/cuc/kien-nghi` · **cấm** `/phan-anh`
- `/hoat-dong`: không có nút mail · no-op
- Auth: chưa token → replace `/dang-nhap?next=/cuc/kien-nghi` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET integration/citizen-incidents (+ {id} RO) · cite POST public/incidents + POST citizen-incidents · cấm invent PhMail* · P1 ship RO only
- Labels: useFormOptions web-rmms-cuc-public / LOOKUP_STATIC
- filterBar: N/A
- ≠ patrol `/kien-nghi` (mobile-d petitions)
- open: GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF · GAP-PH-MAIL-ROUTE-ALIAS

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.mail | mail | Button/Nav | → `/cuc/kien-nghi` · cấm `/phan-anh` |
| list.search | search | Text/Search | Live GET |
| list.row | TrackingCode/Type/Status/At/Road | ListRow | RO |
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
- cite POST public/incidents · GET public/incidents/{trackingCode}
- cite POST integration/citizen-incidents · GET integration/asset-types
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS · BFF GAP

## UNCLEAR
- GAP-PH-MAIL-DOMAIN-MAP · GAP-PH-MAIL-BFF · GAP-PH-MAIL-ROUTE-ALIAS · NOTE-HOAT-DONG · NOTE-SCOPE · NOTE-WRITE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-mail-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-mail.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/STATUS.md
