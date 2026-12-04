# Feature context — hoat-dong-tai-san

> **Slug:** `hoat-dong-tai-san` · **Wave:** Staff · Hub tài sản Activity twin  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `AssetHubPage.tsx` (lazy `ActivityAssetPage`) · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/hoat-dong/tai-san` · twin product `/cuc/tai-san` · zones `LAY-ASSET` · `PH-HUB`  
> **Native:** iOS + Android · zone `#sc-hoat-dong-tai-san` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub/summary API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** deep-link `/hoat-dong/tai-san` · **không** row trên `hoat-dong` root (GAP-LAY-HUB-7) · `?focus=` scroll tile · guest → login `next=`  
> **Peer cite:** `cuc-tai-san` **done** · **cấm** overwrite peer pack  
> **thisAction:** Hub tiles (6 placeholder) + search CTA → `hoat-dong-tai-san-tra-cuu` · **cấm** gộp list/detail / typed CRUD / invent tile routes

## 1. Mục tiêu

Màn **hub Quản lý tài sản kết cấu hạ tầng** (twin Activity dưới `/hoat-dong`): auth gate, title LOOKUP, lưới 6 ô loại TS (placeholder «Chưa có màn hình.» — **không** `to`), CTA «Tra cứu, thống kê tài sản» → `hoat-dong-tai-san-tra-cuu`. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `AssetHubPage` / `ActivityAssetPage` live |
| Cấm | invent `GET …/hoat-dong/tai-san` · invent route cho 6 tile chưa có `to` · ERP.* · mfeStdUrl · watermark · typed CRUD · gộp tra-cuu/list body · gộp `/tai-san` WebRmmsAssetHub |
| Sibling | `hoat-dong-tai-san-tra-cuu` (CTA) · peer `cuc-tai-san` cite done · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-hoat-dong-tai-san` / `LAY-ASSET` | hub full · dual | root · `data-zone-hub=PH-HUB` |
| pageTitle | Text | LOOKUP `assetTitle` = Quản lý tài sản kết cấu hạ tầng |
| tileRoad..Other | HubTile ×6 | LOOKUP titles/subs · `data-placeholder=1` · pending copy · **không** nav |
| focus `?focus=` | scroll | resolveFocusTitleKey → scrollIntoView tile |
| btnSearch | Hub CTA / NavLink | `data-field=assetSearch` → `hoat-dong-tai-san-tra-cuu` (`assetSearchListBase` twin) |
| navBack | Back | `useActivityBase` → `/hoat-dong` |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / tile labels / pending | LOOKUP_STATIC |
| 6 tiles | static HubItem · **không** API |
| assetSearch CTA | nav sibling slug · `assetSearchListBase('/hoat-dong…')` → twin list |
| focus | query `focus` · local scroll |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail road-assets — `hoat-dong-tai-san-tra-cuu` / `-detail`  
- Invent PH asset-road/bridge/… product screens từ tile id  
- Staff `/tai-san` AssetHub (WebRmmsAssetHub) — **≠** slug này  
- Peer body — share page · slug `cuc-tai-san` (**không** overwrite)  
- Row trên `hoat-dong` root HUB — GAP-LAY-HUB-7

## Cite

- `specs/_data-analy/hoat-dong-tai-san-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `AssetHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · `WebRmmsPhAssetSearch/paths.ts`
- URL-MAP `/hoat-dong/tai-san` · kind hub · api — · SCREEN-HISTORY commit `42ad9f632b3884143505b2b32e1c5cfa824715ab`
- Peer: `docs/context/features/cuc-tai-san.md` · `specs/_data-analy/cuc-tai-san-*`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T08:39:05.414Z` |
