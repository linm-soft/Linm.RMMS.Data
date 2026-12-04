# Feature context — hoat-dong-ke-hoach

> **Slug:** `hoat-dong-ke-hoach` · **Wave:** Staff · Hub kế hoạch bảo trì (twin PH)  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PlanHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/hoat-dong/ke-hoach` · zone `LAY-PLAN` / `PH-HUB`  
> **Twin:** `/cuc/ke-hoach` · cùng page · slug `cuc-ke-hoach` (analy **done**)  
> **Native:** iOS + Android · zone `#sc-hoat-dong-ke-hoach` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent plan-hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `hoat-dong` rowPlan · deep-link `/hoat-dong/ke-hoach` · `?focus=` mở zone/kid  
> **Sibling CTA:** `hoat-dong-ke-hoach-thong-tin` (row planInfo · twin-aware `planInfoListBase`) · twin `cuc-ke-hoach` cite-only · **cấm** auto start sibling (GAP-MOB-ACT-06)  
> **thisAction:** Hub kế hoạch · 1 nav row Thông tin chung + 4 accordion Khu (placeholder kids) · **cấm** gộp list/detail / CRUD / invent zone screens

## 1. Mục tiêu

Màn **hub kế hoạch bảo trì** trên path staff `/hoat-dong/ke-hoach`: title LOOKUP `planTitle`, row `planInfo` → list sibling twin path, 4 zone accordion (`planZone1..4`) mỗi zone 3 kid placeholder (`planRoutine` / `planPeriodic` / `planEmergency`) hiển thị «Chưa có màn hình.» — **không** GET list · **không** form submit trên slug này. Share `PlanHubPage` với twin Cục.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PlanHubPage` live · BY-URL kind **hub** |
| Cấm | invent `GET/POST …/hoat-dong/ke-hoach` · typed CRUD · ERP.* · mfeStdUrl · watermark · gộp `hoat-dong-ke-hoach-thong-tin*` body · invent slug cho 12 kid placeholder |
| Sibling | `hoat-dong-ke-hoach-thong-tin` (nav) · twin hub `cuc-ke-hoach` — **cite only** · **cấm** overwrite twin |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-hoat-dong-ke-hoach` / `LAY-PLAN` / `PH-HUB` | hub full · dual | root |
| pageTitle | Text | LOOKUP `planTitle` = Kế hoạch bảo trì · icon `cal` |
| rowPlanInfo | HubRow / NavLink | → `hoat-dong-ke-hoach-thong-tin` · LOOKUP `planInfo` · `data-field=planInfo` · `planInfoListBase(pathname)` |
| zone1..4 | Accordion | LOOKUP `planZone1..4` · expand/collapse local · `?focus=` |
| kidRoutine/Periodic/Emergency ×4 | PlaceholderRow | LOOKUP titles · pending copy · **không** route |
| navBack | Back | → `hoat-dong` |

**tabs:** none · 1 surface hub · toolbar/export **none**.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / planInfo / zones / kids | `ACTIVITY_LOOKUP_STATIC` |
| planInfo nav | sibling slug · `planInfoListBase` → `/hoat-dong/ke-hoach/thong-tin` |
| zone kids | static placeholder · **không** API |
| focus | query `focus` · open zone + scroll kid |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail work-orders — owner `hoat-dong-ke-hoach-thong-tin*`
- Twin Cục body — share page · slug `cuc-ke-hoach` (done)
- 12 kid screens / invent BY-URL — chưa có native slug · giữ placeholder
- Excel / config / typed CRUD

## Cite

- `specs/_data-analy/hoat-dong-ke-hoach-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Twin cite: `specs/_data-analy/cuc-ke-hoach-*.md`
- Web: `PlanHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` (Activity) · `paths.ts` (planInfo)
- URL-MAP `/hoat-dong/ke-hoach` · kind hub · api —
- BY-URL `hoat-dong-ke-hoach` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T07:06:39.356Z` |
