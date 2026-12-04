# Team lead — Task — web-rmms-ph-accept

> Status: **confirmed** · writtenAt `2026-11-14T10:10:00.000Z` · task `task_a2b2c8ac`  
> Pack: `list` · changeScope=`edit_page` · formPattern=`Mobile List(+Detail RO)` · autoApprove=ON · e2eQa=queued QA

| | |
|--|--|
| Feature | `web-rmms-ph-accept` |
| Title | Nghiệm thu (Mobile) |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** / Web BFF |
| productRoute | `/cuc/nghiem-thu/danh-sach` · detail `/:id` |
| mfeStdRoute | `/web-rmms-ph-accept` → product (alias) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html` |

## Scope

- **edit_page** Mobile ≤430 · 1 nút hub `/cuc/nghiem-thu` `acceptList`+`acceptListSub` · bỏ placeholder «Chưa có màn hình.» · Nav → `/cuc/nghiem-thu/danh-sach`
- Twin `/hoat-dong/nghiem-thu` + list nếu hàng có · **cấm** nút anh em `acceptPay` / bare old `/nghiem-thu` từ hub
- Live RO: `GET patrol/nghiem-thu?search&page&pageSize` + detail `{id}` · **cấm** invent `PhAccept*` · **cấm** POST/PUT/DELETE P1
- Auth: chưa token → `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` · giữ `/cuc` + `/cuc/duong-day-nong`
- Kind B filterBar / DES-GRID / GPS / map / write: **Out / N/A**
- Labels: `useFormOptions` web-rmms-activity / LOOKUP_STATIC `acceptList`+`acceptListSub` · **cấm** hardcode VN

## route_confirm

| Field | Value |
|-------|-------|
| action | mount_alias |
| mfeStdRoute | `/web-rmms-ph-accept` |
| productRoute | `/cuc/nghiem-thu/danh-sach` |
| detail | `/cuc/nghiem-thu/danh-sach/:id` |
| twin (if row) | `/hoat-dong/nghiem-thu` → `/hoat-dong/nghiem-thu/danh-sach` |
| note | GAP-PH-ROUTE-ALIAS RESOLVED Design · Dev mount alias → product |

## FormMode ↔ API (carry SA)

| Zone | Mode | API |
|------|------|-----|
| PH-HUB / PH-TWIN | Nav | — (hub wire) |
| PH-01 list | List RO + search + pager | `GET mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize` |
| PH-02 detail | Text RO | `GET …/patrol/nghiem-thu/{id}` |
| PH-AUTH | Navigate | session / dang-nhap `next=` |
| Create/Edit write | — | **none** |

## T-* assignment (Dev)

| id | title | deps | DoD / AC | notes |
|----|-------|------|----------|-------|
| T-HUB | Wire hub nút Nghiệm thu | — | AC-G07 · giữ LOOKUP Sub · bỏ pending text · → `/cuc/nghiem-thu/danh-sach` | PH-HUB · twin PH-TWIN nếu hàng · AC-G08 |
| T-MOUNT | Mount alias std → product | T-HUB | `/web-rmms-ph-accept` → `/cuc/nghiem-thu/danh-sach` · detail `/:id` | GAP-PH-ROUTE-ALIAS Dev · PH-STD |
| T-LIST | Nghiệm thu list Live RO | T-MOUNT | AC-G01..G04 · G06 · GET nghiem-thu?search&page&pageSize · row code/route/status/result · empty+retry toast · **cấm** alert/mock | PH-01 · search Live |
| T-DETAIL | Detail RO | T-LIST | AC-G05 · GET nghiem-thu/{id} · fields NghiemThuDto RO | PH-02 · no write |
| T-AUTH | Auth gate next= | T-MOUNT | AC-G09 · chưa token → `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` · giữ public `/cuc`+hotline | PH-AUTH · PH-PUBLIC |
| T-LABEL | Labels LOOKUP / useFormOptions | T-HUB | AC-G10 · web-rmms-activity · acceptList+Sub · cấm hardcode VN | hub + chrome |
| T-NEG | Negative / Leave | T-LIST | no invent PhAccept* · no write · no acceptPay · no Kind B · no bare old route · no ERP.*/Web BFF | Leave PO/Design |
| T-PARITY | Prototype parity | T-DETAIL | zones PH-00..PH-10 · phone ≤430 · reviewUrl parity | Design DES A–D · G1–G10 |

## Leave (Dev must NOT)

- invent `PhAccept*` entity/API
- POST/PUT/DELETE nghiem-thu P1
- ERP.* / Web BFF client
- peer `acceptPay` nút / bare `/nghiem-thu` from hub
- Kind B LinErpListFilterBar / GPS / map
- `alert()` / mock data when Live available

## Prior artifacts (abs)

- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-accept-real-data.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/be/solution-discovery.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md` (Patrol nghiem-thu row)

## Handoff next

- nextRole: `dev` · implement `specs/web-rmms-ph-accept/implement/web-rmms-ph-accept.md`
- e2eQa: queued → `/agent-qa*` only · **cấm** e2e ở Dev/TL
- compact: `handoff/team_lead-compact.md`

## Notes

- changeScope=`edit_page` (reject packet new_page+Asset)
- GAP-PH-DOMAIN-MAP / ROUTE-ALIAS = RESOLVED (carry Dev mount)
- NOTE-PEER-PAY · NOTE-OLD-ROUTE · NOTE-PEER-WRITE · NOTE-SCOPE = CLOSED / Leave
- TZ=n/a · XCO=n/a · SHARE=tenant_keep · API mới=none · migration=skip
