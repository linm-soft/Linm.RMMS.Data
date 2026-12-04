# Feature context — cuc-khu

> **Slug:** `cuc-khu` · **Wave:** Cục · Hub một khu quản lý  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `CucKhuPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/:khuKey` · `data-testid=cuc-khu` · qs `?mat=khu` (face area)  
> **Native:** iOS + Android · zone `#sc-cuc-khu` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /cuc/zones/{code}` · `GET /cuc/zones/{code}/infrastructure` · Mobile.Bff proxy · `CucBoardController` · **cấm ERP.*** · **cấm** invent path  
> **Lookup:** `CUC_LOOKUP_STATIC` · keys `tab.work` `tab.area` `route.*` `infra.*` `metric.*` `loadError` `retry`  
> **Entry:** deep-link `/cuc/:khuKey` · board zone card → `cucPaths.khu(code)` (+ `state.name`) · parent `cuc` / `cuc-dbvn`  
> **Sibling CTA:** `cuc-ha-tang` (infra topic/+id) · `cuc-van-hanh` (OpsCriterion) · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **hub một khu**: segment 2 face — **Công việc / Dashboard** (`face=work`, default) hiển thị InfraDashboard (KPI hạ tầng + OpsCriterion) từ GET zone + GET infrastructure; **Khu quản lý** (`face=area`, qs `mat=khu`) liệt kê đoạn tuyến tuần kiểm từ `routes[]`. Auth bắt buộc. Không form CRUD · không export trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `CucKhuPage` live · BY-URL hub |
| Cấm | invent `GET/POST …/cuc-khu` · typed CRUD · ERP.* · mfeStdUrl · ship hardcode KPI khi BFF OK · gộp ops dashboard / infra detail body vào owner |
| Sibling | infra tiles → `cuc-ha-tang` · ops tile → `cuc-van-hanh` · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-khu` | hub full · dual | segment + face body · dual iOS/Android |
| pageTitle | NavTitle | `displayZoneName(detail.name, carriedName, zone)` |
| segWork | SegmentTab | LOOKUP `tab.work` · face work · clear `mat` |
| segArea | SegmentTab | LOOKUP `tab.area` · face area · set `mat=khu` |
| asOf | Text muted | LOOKUP `infra.asOf` + `detail.asOf` (work face) |
| kpiTiles | HubTile ×8 | topics tuyen·cau·ham·nut-giao·tdn·tmc·van-phong·don-vi → `cuc-ha-tang` |
| opsTile | HubTile wide | OpsCriterion 4 metric → `cuc-van-hanh` |
| donutRoutes | Donut + legend | `routes[]` slice → `cuc-ha-tang` topic `tuyen` + id |
| officeBars | StackBar rows | → topic `van-phong` + id |
| summaryQL / CT / matCat | SummaryRow | → `quoc-lo` · `cao-toc` · `mat-cat` |
| routeTitle | SectionLabel | LOOKUP `route.title` (area face) |
| routeGroup / segmentKm | List / Text | `routes[].routeName` · km stamps |
| routeEmpty | EmptyChrome | LOOKUP `route.empty` |
| errLoad / btnRetry | ErrorBand | LOOKUP `loadError` / `retry` |
| skel | Skeleton | ROW_SKELETON / kpi loading |
| navBack | BackButton | pop parent (board / `cuc-dbvn`) |

**tabs:** content segment 2 face (`segWork`/`segArea`) · **không** shell tab đổi slug. Shell title = zone name.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / name | GET `CucZoneDetailDto.name` · location.state.name · fallback code |
| ops metrics | GET zone `patrolCount` `peopleCount` `incidentCount` `workCount` |
| area routes | GET zone `routes[]` {routeCode,routeName,segments{kmFrom,kmTo}} |
| infra KPI / charts | GET `CucInfraOverviewDto` · `available` false → `—` / empty |
| auth | `hasAccessToken()` · no token → empty (không GET) |
| offline / error | catch → band + Retry · **cấm** fake success |

**offline:** sau auth mở được; fail GET → error UI. **map/progress:** none (Donut = chart, không MapLibre).

## 5. Out of scope

- Ops dashboard 7-count `GET .../dashboard` — owner `cuc-van-hanh`
- Infra detail chart+rows — owner `cuc-ha-tang`
- Board list `GET /cuc/board` — parent board · **không** bind trên slug này
- POST/PUT/DELETE · invent write · Grid Excel / export toolbar
- GIS `/gis/ha-tang` · mfeStdUrl

## Cite

- `specs/_data-analy/cuc-khu-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucKhuPage.tsx` · `InfraDashboard.tsx` · `endpoint.ts` · `lookupStatic.ts` · `paths.ts` · `zoneTitle.ts`
- BE: `CucBoardController.GetZone` · `GetInfrastructure` · `CucZoneDetailDto` · `CucInfraOverviewDto`
- URL-MAP `/cuc/:khuKey` · kind hub · `GET /cuc/zones/{code}` · `GET /cuc/zones/{code}/infrastructure`
- BY-URL `cuc-khu` → hub · SCREEN-HISTORY commit `aeb925f656c806a46ec5321503a7d927befff50f`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T11:50:14.910Z` |
