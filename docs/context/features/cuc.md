# Feature context — cuc

> **Slug:** `cuc` · **Wave:** Public Cục · Trang chủ công khai  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PublicHomePage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc` · `data-testid=cuc-public-home` · `LAY-M1`  
> **Native:** iOS + Android · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent home API  
> **Lookup:** `PUBLIC_LOOKUP_STATIC` · keys `org` `orgEn` `mark` `info` `work` `workSub` `hot` `logo`  
> **Entry:** shell / deep-link `/cuc` · SkyLayout brand + 3 doors  
> **Sibling CTA:** `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **hub công khai** Cục Đường bộ: brand (logo + org + map stage + mark AI-RMMS) và **3 cửa** điều hướng — Thông tin hệ thống đường bộ, Hoạt động QL/BT (auth), Đường dây nóng. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web PublicHome đã live |
| Cấm | invent `GET/POST …/cuc/home` · gộp InfoHub / hotline / dbvn vào slug · ERP.* · watermark process · mfeStdUrl |
| Sibling | 3 door = 3 `{feature}` · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc` | hub full · SkyLayout | brand + doors · dual iOS/Android |
| brandOrg | Text | LOOKUP `org` / `orgEn` |
| brandMark | Text / H1 | LOOKUP `mark` = AI-RMMS |
| homeMap | Image | `map-bg.svg` · decorative |
| doorInfo | HubDoor / NavLink | → `cuc-thong-tin` (hoặc login `next=/cuc/thong-tin`) |
| doorWork | HubDoor / NavLink | → `cuc-dbvn` (hoặc login `next=/cuc/dbvn`) · sub lock |
| doorHot | HubDoor / NavLink | → `cuc-duong-day-nong` |
| shellTabs | chrome | `ShellTabBar` khi `showSkyMenu` |

**tabs:** shell-tabs (chrome) · **không** segment trên hub body · `tabs: none` cho content surface.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| org / orgEn / mark | LOOKUP_STATIC |
| door labels | LOOKUP `info` `work` `workSub` `hot` |
| doors | nav sibling slug · auth gate trên info/work |
| homeMap / logo | static asset |

**offline:** mở được không cần BFF. **map/progress:** none (map bg = decorative).

## 5. Out of scope

- InfoHub rows (`cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so`) — owner = `cuc-thong-tin`
- Hotline sheet / tel / `phan-anh` — owner = `cuc-duong-day-nong`
- Staff work hubs dưới `/cuc/dbvn` — owner = `cuc-dbvn`
- Grid/Report · Excel · invent API

## Cite

- `specs/_data-analy/cuc-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/PublicHomePage.tsx` · `SkyLayout.tsx` · `lookupStatic.ts` · `paths.ts`
- URL-MAP `/cuc` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T15:40:08.390Z` |
