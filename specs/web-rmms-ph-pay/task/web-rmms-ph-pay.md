# Team lead — Task — web-rmms-ph-pay

> Status: **confirmed** · writtenAt `2026-11-14T10:55:00.000Z` · task `task_980196b5`  
> Pack: `list` · changeScope=`edit_page` · formPattern=`Mobile hub placeholder` · autoApprove=ON · e2eQa=queued QA

| | |
|--|--|
| Feature | `web-rmms-ph-pay` |
| Title | Thanh toán (Mobile hub placeholder) |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** / Web BFF |
| productRoute | hub `/cuc/nghiem-thu` · list `/cuc/nghiem-thu/thanh-toan` **deferred** |
| mfeStdRoute | `/web-rmms-ph-pay` → hub-focus stub |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html` |

## Scope

- **edit_page** Mobile ≤430 · 1 nút hub `/cuc/nghiem-thu` row `pay` / LOOKUP `acceptPay`+`acceptPaySub`+`placeholder`
- **Giữ** `data-placeholder=1` · **giữ** «Chưa có màn hình.» · **cấm** Nav / cấm bỏ placeholder
- Twin `/hoat-dong/nghiem-thu` cùng AcceptHubPage nếu hàng có · **cấm** đụng peer `accept` / bare `/nghiem-thu` từ hub
- List `/cuc/nghiem-thu/thanh-toan` (+ twin) **deferred** — chờ GAP-PH-PAY-API · **cấm** mount list P1
- Live P1: **none** · cite only `GET …/contract/contracts` ≠ pay · **cấm** invent `PhPay*` · **cấm** bind contracts-as-pay · **cấm** POST/PUT/DELETE
- Auth: chưa token → `/dang-nhap?next=/cuc/nghiem-thu` · giữ `/cuc` + `/cuc/duong-day-nong`
- Kind B filterBar / DES-GRID / GPS / map / write: **Out / N/A**
- Labels: `useFormOptions` web-rmms-activity / LOOKUP_STATIC `acceptPay`+`acceptPaySub`+`placeholder` · **cấm** hardcode VN

## route_confirm

| Field | Value |
|-------|-------|
| action | mount_alias_hub_focus |
| mfeStdRoute | `/web-rmms-ph-pay` |
| productRoute | `/cuc/nghiem-thu` (hub-focus stub) |
| list | `/cuc/nghiem-thu/thanh-toan` **deferred** — không mount P1 |
| twin (if row) | `/hoat-dong/nghiem-thu` (cùng hub page) |
| note | GAP-PH-ROUTE-ALIAS CLOSED Design · Dev mount alias → hub · **không** redirect list |

## FormMode ↔ API (carry SA)

| Zone | Mode | API |
|------|------|-----|
| PH-HUB / PH-HUB-TWIN | Placeholder keep | — (no Nav · no Live) |
| PH-LIST / PH-LIST-TWIN | deferred | **none** P1 |
| PH-STD | alias hub-focus | mount `/web-rmms-ph-pay` → hub |
| PH-AUTH | Navigate | session / dang-nhap `next=/cuc/nghiem-thu` |
| PH-PUBLIC | keep | `/cuc` + hotline |
| Create/Edit write | — | **none** |
| Cite only | — | `GET mobile-bff/api/v1/contract/contracts` ≠ pay · **cấm bind** |

## T-* assignment (Dev)

| id | title | deps | DoD / AC | notes |
|----|-------|------|----------|-------|
| T-HUB | Giữ hub nút Thanh toán placeholder | — | G1–G3 · G9 · giữ LOOKUP acceptPay+Sub · giữ «Chưa có màn hình.» · giữ `data-placeholder=1` · **cấm** Nav | PH-HUB · twin PH-HUB-TWIN nếu hàng · G4 |
| T-MOUNT | Mount alias std → hub-focus | T-HUB | `/web-rmms-ph-pay` → `/cuc/nghiem-thu` · **cấm** mount `/thanh-toan` P1 | GAP-PH-ROUTE-ALIAS Dev · PH-STD · G7 |
| T-AUTH | Auth gate next= | T-MOUNT | G5 · chưa token → `/dang-nhap?next=/cuc/nghiem-thu` · giữ public `/cuc`+hotline | PH-AUTH · PH-PUBLIC · G10 |
| T-LABEL | Labels LOOKUP / useFormOptions | T-HUB | G6 · web-rmms-activity · acceptPay+Sub+placeholder · cấm hardcode VN | hub chrome |
| T-NEG | Negative / Leave | T-HUB | no invent PhPay* · no Nav list · no accept peer · no contracts-as-pay · no write · no Kind B · no ERP.*/Web BFF · no alert/mock Live | Leave PO/Design/SA · G8 |
| T-PARITY | Prototype parity hub-focus | T-MOUNT | zones PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · phone ≤430 · reviewUrl parity · list zones N/A deferred | Design DES · G1–G10 hub-placeholder |

## Leave (Dev must NOT)

- invent `PhPay*` entity/API / bind `contract/contracts` as pay
- mount / Nav tới `/cuc/nghiem-thu/thanh-toan` P1 (list deferred)
- bỏ `data-placeholder=1` hoặc «Chưa có màn hình.»
- đụng peer `accept` / bare `/nghiem-thu` từ hub
- POST/PUT/DELETE · ERP.* / Web BFF client
- Kind B LinErpListFilterBar / GPS / map
- `alert()` / mock Live data

## Prior artifacts (abs)

- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-pay-real-data.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/be/solution-discovery.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md` (Contract ownership · Live deferred)

## Handoff next

- nextRole: `dev` · implement `specs/web-rmms-ph-pay/implement/web-rmms-ph-pay.md`
- e2eQa: queued → `/agent-qa*` only · **cấm** e2e ở Dev/TL
- compact: `handoff/team_lead-compact.md`

## Notes

- changeScope=`edit_page` (reject packet new_page+Asset)
- GAP-PH-PAY-API = **open** (non-blocking P1 · BE trước Live)
- GAP-PH-DOMAIN-MAP = RESOLVED SA (Contract) · GAP-PH-ROUTE-ALIAS = CLOSED Design → Dev mount hub-focus
- NOTE-PEER-ACCEPT · NOTE-NEAR-CONTRACT · NOTE-OLD-ROUTE · NOTE-SCOPE = CLOSED Design / Leave
- TZ=n/a · XCO=n/a · SHARE=n/a · API mới=none · migration=skip · Step 4b skip
