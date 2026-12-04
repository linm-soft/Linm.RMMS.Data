# Feature context — cuc-ke-hoach

> **Slug:** `cuc-ke-hoach` · **Wave:** Cục · Kế hoạch bảo trì  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PlanHubPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/ke-hoach` · zone `LAY-PLAN` / `PH-HUB`  
> **Twin:** `/hoat-dong/ke-hoach` · cùng page · slug `hoat-dong-ke-hoach`  
> **Native:** iOS + Android · zone `#sc-cuc-ke-hoach` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent plan-hub API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-dbvn` rowPlan · deep-link `/cuc/ke-hoach` · `?focus=` mở zone/kid  
> **Sibling CTA:** `cuc-ke-hoach-thong-tin` (row planInfo) · twin `hoat-dong-ke-hoach` · pending_confirm twin · **cấm** auto start twin (GAP-MOB-ACT-06)  
> **thisAction:** Hub kế hoạch · 1 nav row Thông tin chung + 4 accordion Khu (placeholder kids) · **cấm** gộp list/detail / CRUD / invent zone screens

## 1. Mục tiêu

Màn **hub kế hoạch bảo trì**: title LOOKUP `planTitle`, row `planInfo` → list sibling, 4 zone accordion (`planZone1..4`) mỗi zone 3 kid placeholder (`planRoutine` / `planPeriodic` / `planEmergency`) hiển thị «Chưa có màn hình.» — **không** GET list · **không** form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PlanHubPage` live · BY-URL kind **hub** |
| Cấm | invent `GET/POST …/cuc/ke-hoach` · typed CRUD · ERP.* · mfeStdUrl · watermark · gộp `cuc-ke-hoach-thong-tin*` body · invent slug cho 12 kid placeholder |
| Sibling | `cuc-ke-hoach-thong-tin` (nav) · twin hub `hoat-dong-ke-hoach` — **cấm** auto start twin |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-ke-hoach` / `LAY-PLAN` / `PH-HUB` | hub full · dual | root |
| pageTitle | Text | LOOKUP `planTitle` = Kế hoạch bảo trì · icon `cal` |
| rowPlanInfo | HubRow / NavLink | → `cuc-ke-hoach-thong-tin` · LOOKUP `planInfo` · `data-field=planInfo` |
| zone1..4 | Accordion | LOOKUP `planZone1..4` · expand/collapse local · `?focus=` |
| kidRoutine/Periodic/Emergency ×4 | PlaceholderRow | LOOKUP titles · pending copy · **không** route |
| navBack | Back | → `cuc-dbvn` |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / planInfo / zones / kids | `ACTIVITY_LOOKUP_STATIC` |
| planInfo nav | sibling slug · `planInfoListBase(pathname)` |
| zone kids | static placeholder · **không** API |
| focus | query `focus` · open zone + scroll kid |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail work-orders — owner `cuc-ke-hoach-thong-tin*`
- Twin route body — share page · slug `hoat-dong-ke-hoach`
- 12 kid screens / invent BY-URL — chưa có slug · giữ placeholder
- Excel / config / typed CRUD

## Cite

- `specs/_data-analy/cuc-ke-hoach-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `PlanHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` (Activity) · `paths.ts` (planInfo)
- URL-MAP `/cuc/ke-hoach` · kind hub · api —
- BY-URL `cuc-ke-hoach` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T23:28:52.790Z` |
