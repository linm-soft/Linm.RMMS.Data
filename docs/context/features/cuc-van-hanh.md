# Feature context — cuc-van-hanh

> **Slug:** `cuc-van-hanh` · **Wave:** Cục · Hub vận hành theo khu  
> **Status:** data_analy · **packKind:** `hub` · **changeScope:** `new_page` (native)  
> **Demo:** **N/A** · web SSOT `CucOpsPage.tsx` · **cấm** re-scan DemoRoot  
> **Web peer:** `Linm.Web.RMMS.Mobile` · route `/cuc/:khuKey/van-hanh` · `data-testid=cuc-ops`  
> **Native:** iOS + Android · zone `#sc-cuc-van-hanh` · **cấm** mfeStdUrl  
> **BE / BFF:** URL-MAP `GET /cuc/zones/{code}/dashboard?from&to` · Mobile.Bff proxy · `CucBoardController` · **cấm ERP.*** · **cấm** invent path  
> **Lookup:** `CUC_LOOKUP_STATIC` · keys `infra.ops` `dash.*` `loadError` `retry`  
> **Entry:** parent `cuc-khu` OpsCriterion / `onOpenOps` → `cucPaths.ops(zone)` · deep-link `/cuc/:khuKey/van-hanh`  
> **Sibling CTA:** `giam-sat` · `cuc-phien` · `van-de` · `cong-viec` (×4 status) · pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)

## 1. Mục tiêu

Màn **hub vận hành** theo khu: lọc kỳ `from`/`to` (default ICT today), GET dashboard 7 count, hiển thị 3 thẻ lead (Tuần đường · Tuần kiểm · Sự cố) + section «Công việc» (Tạo mới · Đang thực hiện · Hoàn thành · Trễ hạn). Tap thẻ → sibling list với query `group`/`zone`/`from`/`to` (+ status). **Auth bắt buộc**. Không form CRUD · không export trên slug này.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `new_page` native · web `CucOpsPage` live · BY-URL hub |
| Cấm | invent `GET/POST …/cuc-van-hanh` · typed CRUD · ERP.* · mfeStdUrl · ship hardcode counts khi BFF OK · gộp list body sibling vào owner |
| Sibling | 7 cards = nav tới `{feature}` đã URL-MAP · **không** AC Lưu/submit trên owner |

## 3. Màn / zone

| Id | Surface | Việc |
|----|---------|------|
| `#sc-cuc-van-hanh` | hub full · dual | filter + 7 KPI cards · dual iOS/Android |
| pageTitle | Text | `detail.name` / LOOKUP `infra.ops` = Vận hành |
| filterBtn | FilterRow | LOOKUP `dash.filter` · meta `from – to` · mở sheet |
| filterSheet | BottomSheet | `from`/`to` date · Hôm nay · Áp dụng |
| cardPatrol | HubTile / DashCard | count `patrolCount` → `giam-sat` |
| cardInspect | HubTile / DashCard | count `inspectCount` → `cuc-phien` |
| cardIncident | HubTile / DashCard | count `incidentCount` → `van-de` |
| secWork | SectionLabel | LOOKUP `dash.work` |
| cardWorkNew | HubTile | → `cong-viec` `status=new` |
| cardWorkProg | HubTile | → `cong-viec` `status=in_progress` |
| cardWorkDone | HubTile | → `cong-viec` `status=done` |
| cardWorkOver | HubTile | → `cong-viec` `overdue=1` |
| errLoad / btnRetry | ErrorBand | LOOKUP `loadError` / `retry` |
| navBack | BackButton | pop → `cuc-khu` |
| skel | Skeleton | loading 4 cards khi chưa data |

**tabs:** `tabs: none` (1 surface hub). Shell title = stack chrome.

## 4. Real-data bind (cite analy)

| uiField | Source |
|---------|--------|
| title / name | GET `CucZoneDashboardDto.name` · fallback LOOKUP `infra.ops` |
| from / to | local state · qs GET · default `ictToday()` Asia/Ho_Chi_Minh |
| 7 counts | GET dashboard DTO fields |
| card href | `cucDashboardLinks(groupKey, from, to)` · **không** invent path |
| auth | `hasAccessToken()` · no token → empty (không GET) |
| offline / error | catch → band + Retry · **cấm** fake success |

**offline:** sau auth mở được; fail GET → error UI. **map/progress:** none.

## 5. Out of scope

- List body `/giam-sat` · `/cuc/phien` · `/van-de` · `/cong-viec` — owner sibling
- Overview KPI / infra trên `cuc-khu` — owner `cuc-khu`
- Infra detail `cuc-ha-tang` — sibling sheet
- POST/PUT/DELETE dashboard · invent write
- Grid Excel / export toolbar

## Cite

- `specs/_data-analy/cuc-van-hanh-{control-hint,real-data,bff-endpoints,action-tree}.md`
- Web: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucOpsPage.tsx` · `dashboardLinks.ts` · `endpoint.ts` · `lookupStatic.ts` · `paths.ts`
- BE: `CucBoardController.GetDashboard` · `CucZoneDashboardDto`
- URL-MAP `/cuc/:khuKey/van-hanh` · kind hub · `GET /cuc/zones/{code}/dashboard`
- BY-URL `cuc-van-hanh` → hub

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T09:51:06.383Z` |
