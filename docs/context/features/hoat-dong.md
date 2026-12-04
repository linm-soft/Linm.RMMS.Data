# Feature context — hoat-dong

> **Slug:** `hoat-dong` · **Wave:** Staff · Hub hoạt động QL/BT  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `ActivityHomePage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/hoat-dong` · `data-zone=LAY-HUB` · `data-feature=web-rmms-layout`  
> **Native:** iOS + Android · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** shell / `trang-chu` / deep-link `/hoat-dong` · auth bắt buộc  
> **Sibling CTA (6 rows):** `hoat-dong-ke-hoach` · `hoat-dong-tuan` · `hoat-dong-nghiem-thu` · `hoat-dong-thien-tai` · `hoat-dong-atgt` · `hoat-dong-bao-cao` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)  
> **OUT root (GAP-LAY-HUB-7):** `hoat-dong-tai-san` — **không** row trên hub root · owner riêng `/hoat-dong/tai-san`

## 1. Mục tiêu

Màn **hub staff** «Hoạt động quản lý, bảo trì đường bộ»: hero ảnh + **6 hàng nav** tới các hub con (kế hoạch, tuần, nghiệm thu, thiên tai, ATGT, báo cáo). Không GET list · không form · không FilterBar/export trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `ActivityHomePage` đã live |
| Cấm | invent `GET/POST …/hoat-dong/home` · typed CRUD · gộp body sibling · ERP.* · mfeStdUrl · watermark |
| Auth | Guest → `/dang-nhap?next=/cuc/dbvn` (web `guestLoginTo`) · **không** mở hub guest |
| Sibling | 6 row = 6 `{feature}` · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-hoat-dong` | hub full · `LAY-HUB` | hero + 6 HubRow |
| heroPhoto | Image | `media/bg-home-hq.jpg` · decorative |
| pageTitle | Shell title | LOOKUP `rootLine1` + `rootLine2` |
| rowPlan | HubRow | → `hoat-dong-ke-hoach` · `data-field=plan` |
| rowPatrol | HubRow | → `hoat-dong-tuan` · `data-field=patrol` |
| rowAccept | HubRow | → `hoat-dong-nghiem-thu` · `data-field=accept` |
| rowStorm | HubRow | → `hoat-dong-thien-tai` · `data-field=storm` |
| rowSafety | HubRow | → `hoat-dong-atgt` · `data-field=safety` |
| rowReport | HubRow | → `hoat-dong-bao-cao` · `data-field=report` |

**tabs:** `tabs: none` (content) · shell tabs = chrome shared_kit.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| titles / subs / icons | LOOKUP_STATIC + ActivityIcon |
| hero | static asset |
| rows | nav sibling slug · **không** API count |

**offline:** sau auth mở được không cần BFF. **map/progress:** none.

## 5. Out of scope

- Body hub con (`ke-hoach` · `tuan` · `nghiem-thu` · …) — owner = sibling slug  
- `hoat-dong-tai-san` / AssetHub — **không** trên root HUB (GAP-LAY-HUB-7)  
- List/sheet sâu · Excel · invent API · twin PH deep từ ô hub (GAP-LAY-INNER-DEEP)

## Cite

- `specs/_data-analy/hoat-dong-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/ActivityHomePage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts`
- URL-MAP `/hoat-dong` · kind hub · api — · SCREEN-HISTORY commit `7c5edb38…`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T05:09:42.421Z` |
