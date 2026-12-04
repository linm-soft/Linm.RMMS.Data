# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
writtenAt: 2026-11-14T10:18:21.000Z
taskId: task_01c58f87
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService cite Contract contracts (≠ pay) + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/nghiem-thu` row `pay` · giữ acceptPay+acceptPaySub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/nghiem-thu` cùng AcceptHubPage nếu hàng có · cấm nút anh em (accept out)
- List `/cuc/nghiem-thu/thanh-toan` (+ twin) **deferred** — chờ API thanh toán
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm bind GET contract/contracts as pay · cấm invent PhPay* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC acceptPay+acceptPaySub+placeholder
- filterBar: N/A · GPS out · bare `/nghiem-thu` out từ hub
- open: GAP-PH-PAY-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-ACCEPT · NOTE-NEAR-CONTRACT · NOTE-OLD-ROUTE

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.pay | acceptPay/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.accept | acceptList | — | OUT peer |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-pay · product hub `/cuc/nghiem-thu`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/contract/contracts · mobile-bff proxy · web-bff cite
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-PAY-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-ACCEPT · NOTE-NEAR-CONTRACT · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-pay.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
