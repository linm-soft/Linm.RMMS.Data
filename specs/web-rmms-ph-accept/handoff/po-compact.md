# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-accept
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5
writtenAt: 2026-11-14T16:52:00.000Z
taskId: task_3f80d869

## Decisions
- changeScope: edit_page (packet new_page = sai)
- packKind: list · Grid AC G1–G10 · filterBar Kind B = N/A
- formPattern: Mobile List(+Detail RO opt) · no ERP Kind B · no write P1
- mfe: Linm.Web.RMMS.Mobile · phone max-width 430
- be: Linm.RMMS.WebService Patrol nghiem-thu · Mobile.Bff :5202 · cấm ERP.* / Web BFF
- 1 nút: hub `/cuc/nghiem-thu` accept → `/cuc/nghiem-thu/danh-sach` · giữ acceptList+Sub · bỏ placeholder
- Twin: `/hoat-dong/nghiem-thu` + list nếu hàng có · cấm acceptPay
- Live: GET patrol/nghiem-thu?search&page&pageSize (+ detail RO) · cấm invent PhAccept* · cấm POST/PUT/DELETE P1
- Auth: chưa token → `/dang-nhap?next=` · giữ `/cuc` + `/cuc/duong-day-nong`
- Labels: useFormOptions web-rmms-activity · LOOKUP acceptList+Sub · cấm hardcode VN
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
- Grid AC: G1 load · G2 search · G3 empty · G4 error toast · G5 row→detail · G6 pager · G7 hub wire · G8 twin · G9 auth · G10 labels
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-accept · product `/cuc/nghiem-thu/danh-sach`

## API / tasks (ids only)
- GET mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize
- GET …/patrol/nghiem-thu/{id} RO
- Auth session / dang-nhap next=
- Status draft/in_progress/done/cancelled · ResultCode pass/fail/deduct (peer)
- Leave: DOMAIN-MAP row → SA · alias std → Design/Dev · acceptPay/write → peer/out

## UNCLEAR
- GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-PAY · NOTE-OLD-ROUTE · NOTE-PEER-WRITE

## Full paths (Read only if needed)
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-accept.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/STATUS.md
