# Feature context — hoat-dong-tuan

> **Slug:** `hoat-dong-tuan` · **Wave:** Staff · Hub tuần đường / tuần kiểm (Hoạt động)  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `PatrolActivityPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/hoat-dong/tuan` · zones `LAY-PAT` · `PH-HUB`  
> **Twin:** `/cuc/tuan` · cùng page · slug `cuc-tuan` (analy **done**)  
> **Native:** iOS + Android · zone `#sc-hoat-dong-tuan` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP **api: —** · Mobile.Bff **none** trên slug · **cấm ERP.*** · **cấm** invent hub/summary API  
> **Lookup:** `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')`  
> **Entry:** `hoat-dong` rowPatrol · deep-link `/hoat-dong/tuan` · guest → login `next=`  
> **Sibling CTA:** `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)  
> **thisAction:** Hub 2 ShotList tiles (live `to`) · **cấm** gộp list/detail / typed CRUD / invent tile routes

## 1. Mục tiêu

Màn **hub Hoạt động Tuần đường và Tuần kiểm đường bộ** trên path staff `/hoat-dong/tuan`: auth gate, title LOOKUP `patrolTitle`, 2 ô NavLink → `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem`. Không GET list · không form submit trên slug này. Share `PatrolActivityPage` với twin Cục.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `PatrolActivityPage` live · BY-URL kind **hub** |
| Cấm | invent `GET/POST …/hoat-dong/tuan` · invent tile ngoài 2 `to` web · typed CRUD · ERP.* · mfeStdUrl · watermark · gộp list/detail body · overwrite twin `cuc-tuan` |
| Sibling | `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` — enqueue `pending_confirm` · twin `cuc-tuan` cite-only · **cấm** auto start |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-hoat-dong-tuan` / `LAY-PAT` / `PH-HUB` | hub full · dual | root |
| pageTitle | Text | LOOKUP `patrolTitle` · icon `tools` |
| tileRoad | HubTile / NavLink | LOOKUP `patrolRoad` + `patrolRoadSub` · `to` → `hoat-dong-tuan-tuan-duong` · pic `a` · feature `web-rmms-ph-patrol-road` |
| tileInspect | HubTile / NavLink | LOOKUP `patrolInspect` + `patrolInspectSub` · `to` → `hoat-dong-tuan-tuan-kiem` · pic `b` · feature `web-rmms-ph-patrol-inspect` |
| navBack | Back | → `hoat-dong` |

**tabs:** none · 1 surface hub · toolbar/export **none**.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / tile labels / subs | LOOKUP_STATIC |
| 2 tiles | static ShotList · **không** API · live `to` via `patrolRoadListBase` / `patrolInspectListBase` (pathname `/hoat-dong` → twin list) |
| auth | `hasAccessToken()` · guest → `/dang-nhap?next=/hoat-dong/tuan` |

**offline:** mở được sau auth · không BFF. **map/progress:** none.

## 5. Out of scope

- List/detail tuần đường / tuần kiểm — owner `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` (+ detail)
- Field hubs `/tuan-duong` · `/tuan-kiem` — **≠** slug này
- Twin body — share page · slug `cuc-tuan` (done · cite only)

## Cite

- `specs/_data-analy/hoat-dong-tuan-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Twin cite: `specs/_data-analy/cuc-tuan-*.md`
- Web: `PatrolActivityPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhPatrol* `paths.ts`
- URL-MAP `/hoat-dong/tuan` · kind hub · api —
- BY-URL `hoat-dong-tuan` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T10:34:44.898Z` |
