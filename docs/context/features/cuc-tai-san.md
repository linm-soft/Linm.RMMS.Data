# Feature context — cuc-tai-san

> **Slug:** `cuc-tai-san` · **Wave:** Cục · Tài sản hub  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AssetHubPage.tsx` (lazy `ActivityAssetPage`) · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/tai-san` · twin `/hoat-dong/tai-san` · zones `LAY-ASSET` · `PH-HUB`  
> **Native:** iOS + Android · zone `#sc-cuc-tai-san` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub/summary API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-thong-tin` rowWorks · deep-link `/cuc/tai-san` · `?focus=` scroll tile · guest → login `next=`  
> **thisAction:** Hub tiles (6 placeholder) + search CTA → tra-cuu · **cấm** gộp list/detail / typed CRUD / invent tile routes

## 1. Mục tiêu

Màn **hub Quản lý tài sản kết cấu hạ tầng**: auth gate, title LOOKUP, lưới 6 ô loại TS (placeholder «Chưa có màn hình.» — **không** `to`), CTA «Tra cứu, thống kê tài sản» → `cuc-tai-san-tra-cuu`. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AssetHubPage` / `ActivityAssetPage` live |
| Cấm | invent `GET …/cuc/tai-san` · invent route cho 6 tile chưa có `to` · ERP.* · mfeStdUrl · watermark · typed CRUD · gộp tra-cuu/list body |
| Sibling | `cuc-tai-san-tra-cuu` (CTA) · twin `hoat-dong-tai-san` — enqueue `pending_confirm` / cite done · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-tai-san` / `LAY-ASSET` | hub full · dual | root · `data-zone-hub=PH-HUB` |
| pageTitle | Text | LOOKUP `assetTitle` = Quản lý tài sản kết cấu hạ tầng |
| tileRoad..Other | HubTile ×6 | LOOKUP titles/subs · `data-placeholder=1` · pending copy · **không** nav |
| focus `?focus=` | scroll | resolveFocusTitleKey → scrollIntoView tile |
| btnSearch | Hub CTA / NavLink | `data-field=assetSearch` → `cuc-tai-san-tra-cuu` |
| navBack | Back | `useActivityBase` → `cuc-dbvn` (path `/cuc/tai-san`) · twin base `/hoat-dong` |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / tile labels / pending | LOOKUP_STATIC |
| 6 tiles | static HubItem · **không** API |
| assetSearch CTA | nav sibling slug · `assetSearchListBase(pathname)` |
| focus | query `focus` · local scroll |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail road-assets — `cuc-tai-san-tra-cuu` / `-detail`
- Invent PH asset-road/bridge/… product screens từ tile id
- Staff `/tai-san` AssetHub (WebRmmsAssetHub) — **≠** slug này
- Twin body — share page · slug `hoat-dong-tai-san`

## Cite

- `specs/_data-analy/cuc-tai-san-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AssetHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · `WebRmmsPhAssetSearch/paths.ts`
- URL-MAP `/cuc/tai-san` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T02:04:52.755Z` |
