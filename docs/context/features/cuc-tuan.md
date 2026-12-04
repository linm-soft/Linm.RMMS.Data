# Feature context — cuc-tuan

> **Slug:** `cuc-tuan` · **Wave:** Cục · Hub tuần đường / tuần kiểm  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PatrolActivityPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/tuan` · twin `/hoat-dong/tuan` · zones `LAY-PAT` · `PH-HUB`  
> **Native:** iOS + Android · zone `#sc-cuc-tuan` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub/summary API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `cuc-dbvn` rowPatrol · deep-link `/cuc/tuan` · guest → login `next=`  
> **thisAction:** Hub 2 ShotList tiles (live `to`) · **cấm** gộp list/detail / typed CRUD / invent tile routes

## 1. Mục tiêu

Màn **hub Hoạt động Tuần đường và Tuần kiểm đường bộ**: auth gate, title LOOKUP, 2 ô NavLink → `cuc-tuan-tuan-duong` · `cuc-tuan-tuan-kiem`. Không GET list · không form submit trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PatrolActivityPage` live |
| Cấm | invent `GET …/cuc/tuan` · invent tile ngoài 2 `to` web · ERP.* · mfeStdUrl · watermark · typed CRUD · gộp list/detail body |
| Sibling | `cuc-tuan-tuan-duong` · `cuc-tuan-tuan-kiem` (done cite) · twin `hoat-dong-tuan` — enqueue `pending_confirm` / cite done · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-tuan` / `LAY-PAT` | hub full · dual | root · `data-zone-hub=PH-HUB` |
| pageTitle | Text | LOOKUP `patrolTitle` = Hoạt động Tuần đường và Tuần kiểm đường bộ |
| tileRoad | HubTile / NavLink | LOOKUP `patrolRoad` + `patrolRoadSub` · `to` → `cuc-tuan-tuan-duong` · pic `a` · feature `web-rmms-ph-patrol-road` |
| tileInspect | HubTile / NavLink | LOOKUP `patrolInspect` + `patrolInspectSub` · `to` → `cuc-tuan-tuan-kiem` · pic `b` · feature `web-rmms-ph-patrol-inspect` |
| navBack | Back | `useActivityBase` → `cuc-dbvn` (path `/cuc/tuan`) · twin base `/hoat-dong` |

**tabs:** none · 1 surface hub.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / tile labels / subs | LOOKUP_STATIC |
| 2 tiles | static ShotList · **không** API · live `to` via `patrolRoadListBase` / `patrolInspectListBase` |
| auth | `hasAccessToken()` · guest → `/dang-nhap?next=` |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail tuần đường / tuần kiểm — owner `cuc-tuan-tuan-duong` · `cuc-tuan-tuan-kiem` (+ detail)
- Field hubs `/tuan-duong` · `/tuan-kiem` — **≠** slug này
- Twin body — share page · slug `hoat-dong-tuan`

## Cite

- `specs/_data-analy/cuc-tuan-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `PatrolActivityPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · PhPatrol* `paths.ts`
- URL-MAP `/cuc/tuan` · kind hub · api —

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T03:41:43.655Z` |
