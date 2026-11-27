# PO requirement — web-rmms-ph-asset-search

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-search` |
| title | Tra cứu, thống kê tài sản |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| contentHash | `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| writtenAt | `2026-11-14T07:50:00.000Z` |
| taskId | `task_1eb5d824` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO) · phone `max-width: 430px` · **không** ERP Modal/Slideout Kind B · **không** write P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-asset-search` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| productRoute | `/cuc/tai-san/tra-cuu` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · domain **Asset** (`road-assets`) · cite Auth · **cấm ERP.*** |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B PASS · hash skip · **cấm** re-scan demo |

> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC `assetSearch` — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** nút placeholder anh em · **cấm** demo-json / mock SSOT.  
> Packet `new_page` + MFE Asset = **sai** → **`edit_page`** · Mobile (NOTE-SCOPE).

## 1. Goal

Staff trên Mobile MFE: từ hub `/cuc/tai-san` tap **một** nút `assetSearch` (giữ nhãn tờ · bỏ `placeholder`/«Chưa có màn hình.» trên hàng đã wire) → list Live tại `/cuc/tai-san/tra-cuu` (alias review `mfeStdRoute`). Search/pager Live GET `asset/road-assets`. Optional row → detail RO. Twin `/hoat-dong/tai-san` cùng nút nếu hàng có. **Không** chart/stat API P1 (NOTE-STAT). **Không** CRUD write.

## 2. Screens / zones

| id | route / surface | AC tóm tắt |
|----|-----------------|------------|
| PH-00 | phone frame ≤430 | center review desktop · **cấm** native |
| PH-HUB | `/cuc/tai-san` | hàng `assetSearch` · LOOKUP · bỏ placeholder · Nav → list |
| PH-TWIN | `/hoat-dong/tai-san` | cùng key nếu hàng có · list twin `/hoat-dong/tai-san/tra-cuu` |
| PH-01 | `/cuc/tai-san/tra-cuu` top | back → hub · title = copy `assetSearch` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list + pager | rows Code / Type / Route · `page`/`pageSize` |
| PH-04 | empty / error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail `/:id` optional |
| PH-10 | `/cuc/tai-san/tra-cuu/:id` | RO detail · back → list |
| PH-AUTH | login gate | chưa token → replace `/dang-nhap?next=/cuc/tai-san/tra-cuu` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** · không đổi gate |

**Out:** nút placeholder anh em (road/bridge/…) · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · invent AssetSearch* · POST/PUT/DELETE P1 · ERP filter bar · chart/stat · map embed · Web BFF client · MFE desktop Asset.

## 3. List AC (packKind=list)

| AC-id | Given | When | Then |
|-------|-------|------|------|
| AC-L01 | Staff authenticated | mở `mfeStdUrl` / product list | PH-00…03 · GET `mobile-bff/api/v1/asset/road-assets?page&pageSize` Live |
| AC-L02 | List loaded | gõ search | GET `?search=` · refresh · empty → PH-04 |
| AC-L03 | Nhiều trang | next/scroll page | giữ `search` · `page`/`pageSize` |
| AC-L04 | Có rows | tap row | PH-05 → PH-10 · GET `…/road-assets/{id}` |
| AC-L05 | API error | load fail | toast + retry · **cấm** alert |
| AC-L06 | Empty | search/page không data | empty state LOOKUP/feature key |
| AC-L07 | Labels | mọi text UI | `useFormOptions('web-rmms-activity')` / LOOKUP · **cấm** hardcode VN |
| AC-L08 | Filter bar desktop | — | **N/A** · **cấm** LinErpListFilterBar / DES-GRID Kind B |
| AC-L09 | Hub wire | mở `/cuc/tai-san` | 1 nút `assetSearch` → `/cuc/tai-san/tra-cuu` · **bỏ** `placeholder` trên hàng đã wire · **cấm** wire nút anh em |
| AC-L10 | Twin | hub `/hoat-dong/tai-san` có hàng search | cùng nhãn · → twin list · không đổi nếu hàng không có |
| AC-L11 | Guest | chưa token vào list | replace `/dang-nhap?next=/cuc/tai-san/tra-cuu` · không lộ data |
| AC-L12 | Public | `/cuc` · hotline | vẫn mở · không bắt login mới |
| AC-L13 | Chart/stat | nhãn tờ có «thống kê» | P1 = list+search only · **không** chart/stat API |

## 4. Detail AC

| AC-id | Given | When | Then |
|-------|-------|------|------|
| AC-D01 | Row id hợp lệ | mở detail | PH-10 bind RO từ GET `/{id}` |
| AC-D02 | Field null | Km*/Lat/Lng null | ẩn · không hiện `"null"` |
| AC-D03 | Lat/Lng có | hiển thị | Text RO only · **cấm** `navigator.geolocation` |
| AC-D04 | Map | — | cite peer `/gis?focus=` only · **không** embed map task này |
| AC-D05 | 404 / error | id sai / fail | toast retry · back list OK |
| AC-D06 | Write | mọi thao tác | **không** POST/PUT/PATCH/DELETE trên slug |

## 5. Leave / nav

| From | Action | To |
|------|--------|-----|
| PH-HUB | tap `assetSearch` | `/cuc/tai-san/tra-cuu` |
| PH-TWIN | tap (nếu có) | `/hoat-dong/tai-san/tra-cuu` |
| PH-01 | back | `/cuc/tai-san` |
| PH-05 | row tap | `/cuc/tai-san/tra-cuu/:id` (Design chốt nested vs zone) |
| PH-10 | back | list (giữ search/page nếu khả thi) |
| PH-AUTH | no token | `/dang-nhap?next=<path>` |
| Map cite | optional | peer `/gis?focus={id}` · không implement map |

**Route alias (GAP-PH-ROUTE-ALIAS):** product `/cuc/tai-san/tra-cuu` · review alias `/web-rmms-ph-asset-search` — Design/Dev mount alias → product hoặc song song; STATUS `mfeStdUrl` giữ cho review.

## 6. API / bind (cite real-data §B)

| uiField | GET / action | write |
|---------|--------------|-------|
| hub.assetSearch | Nav → `/cuc/tai-san/tra-cuu` | remove `placeholder` on wired row |
| hub.twin | Nav twin list nếu có | — |
| list.search + pager | `GET mobile-bff/api/v1/asset/road-assets?search&page&pageSize` | query only |
| list.code/type/route | list item RO | — |
| detail.* | `GET …/asset/road-assets/{id}` | **none** |
| auth.gate | session | replace login `next=` |

- BFF: **Mobile.Bff** `http://localhost:5202` · **cấm** Web BFF client base.
- Domain: **Asset** `road-assets` · **cấm** invent AssetSearch* · **cấm ERP.***
- Labels: LOOKUP_STATIC `web-rmms-activity` · key `assetSearch` (+ bỏ `placeholder` khi wire).
- GPS: display stored Lat/Lng RO only.
- Demo: **N/A** · **cấm** mock list khi BFF GET đã có.

## 7. PO decisions (UNCLEAR chốt)

| id | Decision | Owner tiếp |
|----|----------|------------|
| NOTE-SCOPE | **confirm** `changeScope=edit_page` · Mobile · bác packet `new_page`/MFE Asset | Design/Dev |
| NOTE-STAT | P1 = Live list+search RO · chart/stat **out** (peer report) | Design/SA/Dev |
| NOTE-SUB | Giữ nhãn LOOKUP `assetSearch` · **cấm** hardcode sub dòng phụ mới | Design/Dev |
| GAP-PH-DOMAIN-MAP | Cần row DOMAIN-MAP slug · Asset `road-assets` · Mobile MFE · **cấm** invent controller | **SA** |
| GAP-PH-ROUTE-ALIAS | Alias std → product · Design chốt mount | Design/Dev |

autoApprove=ON → Design/SA/Review gates auto-confirm khi DoR PASS (không chờ board).

## 8. DoD (role handoff)

- [x] packKind=`list` · changeScope=`edit_page`
- [x] Screens PH-* + Leave + List AC + Detail AC
- [x] Inventory + controlHint + real-data §A+§B reused (hash skip · **cấm** re-scan demo)
- [x] 1 nút hub · Live road-assets · no write · no ERP filter · phone 430
- [x] Labels LOOKUP · auth next · public keep
- [x] compact `handoff/po-compact.md`
- [ ] Design: prototype + reviewUrl · zones PH-* · alias mount
- [ ] SA: DOMAIN-MAP row · Mobile.Bff confirm · **cấm** invent AssetSearch*

## 9. Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design` · `ui/design.md` + prototype + reviewUrl |
| must | Phone 430 · PH-HUB→list · PH-01…05 · PH-10 optional · LOOKUP `assetSearch` · empty/toast |
| cite | control-hint · real-data · this requirement · sheets `home-support.jpg` · `layout-10-11.jpg` |
| cấm | re-scan demo · ERP Kind B filter · chart P1 · hardcode VN · nút anh em |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-14T07:50:00.000Z` · `changeScope=edit_page` · `packKind=list`
