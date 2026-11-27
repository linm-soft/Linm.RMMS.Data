# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-pay
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35
writtenAt: 2026-11-14T10:25:00.000Z
taskId: task_f1904dbf
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai)
- packKind: list · Grid AC G1–G10 hub-placeholder · list Live deferred · filterBar Kind B = N/A
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · no list mount P1
- mfe: Linm.Web.RMMS.Mobile · phone max-width 430
- be: Linm.RMMS.WebService cite Contract contracts (≠ pay) · Mobile.Bff :5202 · cấm ERP.* / Web BFF
- 1 nút: hub `/cuc/nghiem-thu` row `pay` · giữ acceptPay+acceptPaySub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/nghiem-thu` cùng AcceptHubPage nếu hàng có · cấm đụng accept
- List `/cuc/nghiem-thu/thanh-toan` (+ twin) deferred — chờ API thanh toán
- Live: none P1 · cấm bind GET contract/contracts as pay · cấm invent PhPay* · cấm POST/PUT/DELETE
- Auth: chưa token → `/dang-nhap?next=` · giữ `/cuc` + `/cuc/duong-day-nong`
- Labels: useFormOptions web-rmms-activity · LOOKUP acceptPay+acceptPaySub+placeholder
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
- Grid AC: G1 labels · G2 placeholder keep · G3 no Nav · G4 twin · G5 auth · G6 LOOKUP · G7 no list mount · G8 no contracts bind · G9 accept out · G10 public keep
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-pay · product hub `/cuc/nghiem-thu`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/contract/contracts · mobile-bff proxy · web-bff cite
- Auth session / dang-nhap next=
- Leave: PAY-API+DOMAIN-MAP → SA · ROUTE-ALIAS → Design/Dev · accept/write/mock → out

## UNCLEAR
- GAP-PH-PAY-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-ACCEPT · NOTE-NEAR-CONTRACT · NOTE-OLD-ROUTE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-pay.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/STATUS.md
