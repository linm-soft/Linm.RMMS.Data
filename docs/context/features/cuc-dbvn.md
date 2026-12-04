# Feature context — cuc-dbvn

> **Slug:** `cuc-dbvn` · **Wave:** Staff Cục · Hub hoạt động QL/BT  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `CucHomePage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/dbvn` · `data-testid=cuc-home` · `LAY-HUB`  
> **Native:** iOS + Android · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · keys `rootLine1` `rootLine2` `rootPlan*` `rootPatrol*` `rootAccept*` `rootStorm*` `rootSafety*` `rootReport*`  
> **Entry:** parent `cuc` doorWork (auth) · deep-link `/cuc/dbvn` · guest → `publicCucPaths.login`  
> **Sibling CTA:** `cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **hub hoạt động** sau cửa «Hoạt động quản lý, bảo trì đường bộ»: hero ảnh + **6 hàng** điều hướng — kế hoạch, tuần đường/tuần kiểm, nghiệm thu, PCTT, ATGT, báo cáo. **Auth bắt buộc**. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web CucHome đã live |
| Cấm | invent `GET/POST …/cuc/dbvn` · gộp child hub body vào slug · ERP.* · watermark · mfeStdUrl · invent row `rootAsset` (không có trên HOME) |
| Sibling | 6 row = 6 `{feature}` · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-dbvn` | hub full · stack header | hero + 6 rows · dual iOS/Android |
| pageTitle | Text (2 line) | LOOKUP `rootLine1` + `rootLine2` · shell title |
| heroPhoto | Image | `media/bg-home-hq.jpg` · decorative |
| rowPlan | HubRow / NavLink | → `cuc-ke-hoach` · icon `cal` |
| rowPatrol | HubRow / NavLink | → `cuc-tuan` · icon `tools` |
| rowAccept | HubRow / NavLink | → `cuc-nghiem-thu` · icon `tasks` |
| rowStorm | HubRow / NavLink | → `cuc-thien-tai` · icon `cloud` |
| rowSafety | HubRow / NavLink | → `cuc-atgt` · icon `shield` |
| rowReport | HubRow / NavLink | → `cuc-bao-cao` · icon `chart` |
| viewChip | Chip / NavLink (optional) | `canPickRole` → `web-rmms-role-gate` · label `CUC_VIEW_LABEL` |
| navBack | BackButton | → parent `cuc` |

**tabs:** `tabs: none` (1 surface list). Shell header = stack chrome `shared_kit`.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| rootLine* / rootPlan* / … | `ACTIVITY_LOOKUP_STATIC` |
| rows | nav sibling slug · HOME[] fixed 6 |
| heroPhoto | static asset `bg-home-hq.jpg` |
| auth | `hasAccessToken()` → else `publicCucPaths.login` (`next=/cuc/dbvn`) |
| viewChip | `useRoleGateProfile().canPickRole` |

**offline:** mở được không cần BFF (sau auth). **map/progress:** none (hero = decorative).

## 5. Out of scope

- Child hubs body (`cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao` …) — owner sibling
- Asset hub `cuc-tai-san` / LOOKUP `rootAsset` — **không** trên HOME CucHomePage
- Public home 3 doors — owner `cuc`
- Role-gate form — owner `web-rmms-role-gate`
- Grid/Report Excel · invent API

## Cite

- `specs/_data-analy/cuc-dbvn-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucHomePage.tsx` · `WebRmmsActivity/HubCards.tsx` · `lookupStatic.ts` · `dashboardLinks.ts` · `publicCucPaths`
- URL-MAP `/cuc/dbvn` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `review` | `pending` | `2026-11-18T21:21:34.822Z` |
