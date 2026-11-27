# Data-analy — controlHint — web-rmms-ph-accept

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-accept` |
| title | Nghiệm thu |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| analyzedAt | `2026-11-14T09:48:53.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-accept-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Patrol** (`patrol/nghiem-thu`) · cite Auth · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · catch-all `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| mfeStdRoute | `/web-rmms-ph-accept` |
| productRoute | `/cuc/nghiem-thu/danh-sach` |
| hubRoute | `/cuc/nghiem-thu` |
| taskId | `task_4957fb6a` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO opt) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác (chỉ `accept` / `acceptList`) · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-accept.md` | this run · `feff5fd7…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-accept · Nghiệm thu |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/nghiem-thu` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | accept → `GET patrol/nghiem-thu` |
| Peer | `web-rmms-nghiem-thu` · control/real-data | Live list shape · Status/ResultCode |
| MFE | `WebRmmsActivity/AcceptHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · `paths.ts` · `ActivityHomePage` | hub `/cuc/nghiem-thu` + twin `/hoat-dong/nghiem-thu` |
| DOMAIN-MAP | Patrol `patrol` · `nghiem-thu` · `web-rmms-nghiem-thu` | **GAP** slug `web-rmms-ph-accept` |
| BFF | Mobile.Bff `mobile-bff/api/v1/patrol/nghiem-thu/**` | **cấm** Web BFF client |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · `acceptList`/`acceptListSub` | giữ nhãn + dòng phụ tờ |
| RAG | `docs/context/_rag/parts.json` · `feature:web-rmms-ph-accept` | index-only · rawPath null |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/nghiem-thu` | `AcceptHubPage` · hàng `accept` · copy `acceptList`+`acceptListSub` · Nav → list · **bỏ** `placeholder` / `Chưa có màn hình.` |
| PH-TWIN | `/hoat-dong/nghiem-thu` · list `/hoat-dong/nghiem-thu/danh-sach` | cùng nút nếu hàng có (cùng page) |
| PH-01 | `/cuc/nghiem-thu/danh-sach` top | back → `/cuc/nghiem-thu` · title = copy `acceptList` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows code/route/status/result (+ inspectedAt) · Live `GET patrol/nghiem-thu` |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail optional RO |
| PH-10 | `/cuc/nghiem-thu/danh-sach/:id` | RO detail · back → list · **không** form write P1 |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** nút `acceptPay` / `pay` / placeholder anh em · invent PhAccept* · write POST/PUT/DELETE P1 · ERP filter bar · native · bare `/nghiem-thu` `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nhat-ky` từ hub placeholder.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.accept | PH-HUB | Button/Nav | LOOKUP `acceptList`/`acceptListSub` · → `/cuc/nghiem-thu/danh-sach` · **cấm** giữ pending |
| hub.pay | PH-HUB | — | **OUT** · task khác · **cấm** wire |
| hub.twin | PH-TWIN | Button/Nav | cùng wire nếu `/hoat-dong/nghiem-thu` có hàng |
| navBack | PH-01 | Button/Nav | → `/cuc/nghiem-thu` |
| pageTitle | PH-01 | Text RO | copy `acceptList` |
| search | PH-02 | Text/Search | server `search` |
| listRow | PH-03 | ListRow | code · route/routeName · status · resultCode · inspectedAt |
| pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog |
| errorRetry | PH-04 | Button | reload GET · toast |
| rowTap | PH-05 | Button/Nav | → `/:id` RO opt |
| detail.* | PH-10 | Text RO | NghiemThuDto RO fields · **cấm** save CTA P1 |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box · **cấm** multi-field ERP filter bar |
| Hub filterBar | **N/A** trên PH-HUB |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Peer NT create/detail | cite only · **không** implement write/GPS trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-accept` | SA thêm · Patrol `nghiem-thu` · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/nghiem-thu/danh-sach` vs alias `/web-rmms-ph-accept` | Design/Dev: alias std → product · hoặc mount song song |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX = `edit_page` · Mobile |
| NOTE-PEER-PAY | hàng `acceptPay` cùng hub | **out** · task khác · **cấm** wire trong slug này |
| NOTE-OLD-ROUTE | bare `/nghiem-thu` = peer field | **cấm** mở từ hub placeholder · product path = `/cuc/nghiem-thu/danh-sach` |
| NOTE-PEER-WRITE | peer `web-rmms-nghiem-thu` có POST/PUT | **out** P1 slug này · chỉ GET list(+detail RO) |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Nghiệm thu · DoD list RO Live · giữ acceptList/Sub · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Patrol · Mobile.Bff nghiem-thu · **cấm** invent PhAccept* · P1 RO only |
| TL/Dev | wire AcceptHubPage `to` · new list(+detail RO) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T09:48:53.000Z` · `changeScope=edit_page`
