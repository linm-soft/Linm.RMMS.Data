# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
writtenAt: 2026-11-14T09:48:53.000Z
taskId: task_4957fb6a

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile List(+Detail RO opt) · no ERP Kind B · no write P1 · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService Patrol nghiem-thu + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/nghiem-thu` accept · giữ acceptList+acceptListSub · bỏ «Chưa có màn hình.» · → `/cuc/nghiem-thu/danh-sach`
- Twin: `/hoat-dong/nghiem-thu` + list `/hoat-dong/nghiem-thu/danh-sach` nếu hàng có · cấm nút anh em (acceptPay out)
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: GET patrol/nghiem-thu?search&page&pageSize (+ detail RO) · cấm invent PhAccept* · cấm POST/PUT/DELETE P1
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC acceptList+acceptListSub
- filterBar: N/A · GPS out · bare `/nghiem-thu` out từ hub
- open: GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-PAY · NOTE-OLD-ROUTE · NOTE-PEER-WRITE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.accept | acceptList/Sub | Button/Nav | → `/cuc/nghiem-thu/danh-sach` |
| hub.pay | acceptPay | — | OUT |
| list.search | search | Text/Search | Live GET |
| list.row | code/route/status/result | ListRow | RO |
| detail | NghiemThuDto RO | Text RO | GET {id} |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-accept · product `/cuc/nghiem-thu/danh-sach`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize
- GET …/patrol/nghiem-thu/{id} RO
- Auth session / dang-nhap next=
- real-data §A+§B PASS · §D map out · §E chrome PASS

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-PAY · NOTE-OLD-ROUTE · NOTE-PEER-WRITE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-accept.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
