# PO — Requirement — web-rmms-ph-asset-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-road` |
| title | Tuyến đường |
| role | `po` |
| status | `done` |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| demo | **N/A** |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master write · master = no demo |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-asset-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-road` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/tuyen` **deferred P1** |
| twinHub | `/hoat-dong/tai-san` · list twin **deferred** |
| phoneFrame | `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Asset `road-assets` · Integration `asset-types` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · `:5202` · **cấm** Web BFF client |
| sourceFormReady | `no` |
| analyHash | `sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| taskId | `task_24624a10` |
| priorAnalyTask | `task_1a833e87` |
| writtenAt | `2026-11-14T12:05:00.000Z` |
| autoApprove | ON |

> Analy reuse HARD: hash skip · **cấm** re-scan demo · inventory + controlHint + real-data §A+§B từ `_data-analy`.  
> Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> **≠** `web-rmms-ph-net` (`integration/road-routes`) · **≠** peer Live `web-rmms-asset-list` wire copy.

## 1. Goal

Giữ **1 nút** hub tài sản `road` / LOOKUP `assetRoad` «Tuyến đường» ở trạng thái placeholder vì nguồn chưa đủ mã `asset-types`.

| In | Out |
|----|-----|
| Giữ tile `road` · nhãn LOOKUP `assetRoad` · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» · `data-placeholder="1"` trên hub `/cuc/tai-san` + twin `/hoat-dong/tai-san` | Nav → `/cuc/tai-san/tuyen` · mount list · gán mã loại · wire Live GET |
| Alias review `/web-rmms-ph-asset-road` = hub-focus stub (Design prototype) | Fake list rows · mock SSOT · invent PhAssetRoad* |
| Auth: surface cần token → `/dang-nhap?next=` · **giữ mở** `/cuc` + `/cuc/duong-day-nong` | Đụng sibling tiles · ERP Kind B · Web BFF · native · phone vào MFE desktop |
| Cite nearest APIs as GAP evidence only | POST/PUT/DELETE · bind `road-routes` (ph-net) |

## 2. changeScope confirm

`changeScope=edit_page` — packet queue `new_page` + MFE Asset = **sai** (NOTE-SCOPE).  
Delta P1: **giữ nguyên** placeholder card trên `AssetHubPage` (Activity) · **không** mở list. Master form = no demo · `sourceFormReady=no`.

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | ≤430px · **cấm** native · **cấm** nhét phone vào MFE desktop |
| PH-HUB | `/cuc/tai-san` | Tile `road` / `assetRoad` · **giữ** `data-placeholder="1"` · **giữ** dòng `placeholder` · **cấm** InAppLink/Nav P1 |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | Cùng `AssetHubPage` · cùng 1 nút · cùng rule placeholder |
| PH-LIST | `/cuc/tai-san/tuyen` | **deferred** — **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/tai-san/tuyen` | **deferred** |
| PH-STD | `/web-rmms-ph-asset-road` | Alias review · hub-focus / Design prototype only |
| PH-AUTH | login gate | replace `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** — không đổi gate (hub `/cuc/tai-san` public cite) |

**Out zones:** bridge · tunnel · culvert · atgt · other · search · invent list UI · ERP filter bar · map engine · GPS bắt · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

Sheet ref (ids only): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`.

## 4. Grid / List AC (packKind=list)

| AC | Rule |
|----|------|
| AC-L1 | Phone hub · **không** LinErpListFilterBar / DES-GRID-* / Kind B |
| AC-L2 | Live list bind = **none P1** · PH-LIST deferred · `sourceFormReady=no` |
| AC-L3 | **Cấm** fake/mock list rows trên alias std hoặc hub |
| AC-L4 | Khi (P2+) có mã `asset-types` khớp «Tuyến đường» → SA chốt DOMAIN-MAP + Dev mount list · nearest cite `GET …/asset/road-assets?type=` — **không** ship P1 |
| AC-L5 | filterBar Kind B = **N/A** (confirm) · `{feature}-filter-bar.md` **skip** |
| AC-L6 | packKind=`list` confirmed · P1 behavior = placeholder hub (list AC deferred) |

## 5. Auth / Public AC

| AC | Rule |
|----|------|
| AC-A1 | Surface cần session → replace login `next=` · **cấm** silent fail |
| AC-A2 | `/cuc` + `/cuc/duong-day-nong` **giữ mở** |
| AC-A3 | Hub `/cuc/tai-san` public cite — không siết gate trái CTX |

## 6. Data / API (cite only — **không** bind Live P1)

| Method | Path | P1 |
|--------|------|-----|
| GET | `mobile-bff/api/v1/integration/asset-types` | **cite** — chưa mã khớp tờ · **cấm** gán |
| GET | `mobile-bff/api/v1/asset/road-assets` | **cite** peer · **cấm** bind trên slug này P1 |
| GET | `…/integration/road-routes` | **≠** scope — ph-net only · **cấm** bind |

**Cấm:** invent PhAssetRoad*Controller · ERP.* · Web BFF base client · mock SSOT · write APIs · `type=<invented>`.

Catalog labels: LOOKUP_STATIC `web-rmms-activity` keys `assetRoad` · `placeholder`.

## 7. Leave (HARD)

- **Cấm** re-scan demo / crawl CTX (hash skip · GAP-PO-DEMO-RESCAN-01).
- **Cấm** mở PH-LIST / Nav từ tile trước khi SA chốt mã loại.
- **Cấm** gán mã `asset-types` · invent controller · copy Live wire từ `web-rmms-asset-list`.
- **Cấm** đụng sibling placeholders (1 nút / task · NOTE-SIBLING).
- **Cấm** nhầm `integration/road-routes` (NOTE-≠-PH-NET).
- **Cấm** hardcode VN · ERP Kind B · GPS fake · browser MapService · native.
- Open → SA/Design/Dev: GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API · GAP-PH-DOMAIN-MAP.

## 8. DoD (PO → Design)

1. `changeScope=edit_page` · `packKind=list` confirmed.
2. 1 nút only · zones PH-* đủ · Grid AC-L1…L6 (list deferred documented).
3. Placeholder DoD · no Live list · auth next · public keep.
4. Analy inventory copied · hash match · no demo rescan · `sourceFormReady=no`.
5. Handoff Design: phone 430 · prototype + reviewUrl hub card · **cấm** fake list · control-map từ controlHint.
6. Compact `handoff/po-compact.md` ≤5KB written.

## 9. Handoff Design

| Need | Detail |
|------|--------|
| Surfaces | PH-HUB (+ TWIN) placeholder card · PH-STD alias · PH-00 frame |
| Control map | `hub.assetRoad` Placeholder · `hub.placeholder` Text RO · list.* N/A |
| reviewUrl | Design owns · hub-focus prototype |
| Cấm | Fake list data · Nav affordance gợi ý đã mở màn · Kind B chrome |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T12:05:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `autoApprove=ON`
