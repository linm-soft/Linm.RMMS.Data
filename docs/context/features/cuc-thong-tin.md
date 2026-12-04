# Feature context — cuc-thong-tin

> **Slug:** `cuc-thong-tin` · **Wave:** Public Cục · Info hub  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `InfoHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/thong-tin` · `data-testid=cuc-info` · `LAY-M2`  
> **Native:** iOS + Android · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub API  
> **Lookup:** `PUBLIC_LOOKUP_STATIC` · keys `infoTitle` `net` `netSub` `works` `worksSub` `map` `mapSub`  
> **Entry:** parent `cuc` doorInfo (auth) · deep-link `/cuc/thong-tin`  
> **Sibling CTA:** `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **hub thông tin** (InfoHub) sau cửa «Thông tin về hệ thống đường bộ»: band ảnh đường + **3 hàng** điều hướng — mạng lưới đường bộ, công trình đường bộ, bản đồ số. **Auth bắt buộc** (guest → login `next=/cuc/thong-tin`). Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web InfoHub đã live |
| Cấm | invent `GET/POST …/cuc/thong-tin` · gộp NetList / Asset hub / GIS vào slug · ERP.* · watermark · mfeStdUrl |
| Sibling | 3 row = 3 `{feature}` · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-thong-tin` | hub full · stack header | band + 3 rows · dual iOS/Android |
| bandPhoto | Image | `bg-info-road.jpg` · decorative |
| rowNet | HubRow / NavLink | → `cuc-mang-luoi` · LOOKUP `net`/`netSub` · icon RoadMark |
| rowWorks | HubRow / NavLink | → `cuc-tai-san` · LOOKUP `works`/`worksSub` · icon BridgeMark |
| rowMap | HubRow / NavLink | → `cuc-ban-do-so` · LOOKUP `map`/`mapSub` · icon Pin |
| pageTitle | Text | LOOKUP `infoTitle` · shell title |
| chevron | Chrome | › · không route riêng |

**tabs:** `tabs: none` (1 surface list). Shell header = stack chrome `shared_kit`.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| infoTitle / net* / works* / map* | LOOKUP_STATIC |
| rows | nav sibling slug |
| bandPhoto | static asset `media/bg-info-road.jpg` |
| auth | `hasAccessToken()` → else `infoLogin` |

**offline:** mở được không cần BFF (sau khi đã auth). **map/progress:** none (band = decorative).

## 5. Out of scope

- Net list/detail (`cuc-mang-luoi` · `cuc-mang-luoi-detail`) — owner sibling
- Công trình / tài sản (`cuc-tai-san` …) — owner sibling
- Bản đồ số GIS (`cuc-ban-do-so`) — owner sibling
- Public home doors — owner `cuc`
- Grid/Report · Excel · invent API

## Cite

- `specs/_data-analy/cuc-thong-tin-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts`
- URL-MAP `/cuc/thong-tin` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `team_lead` | `pending` | `2026-11-18T18:42:35.696Z` |
