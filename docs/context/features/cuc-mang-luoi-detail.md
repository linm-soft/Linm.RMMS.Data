# Context — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Mobile] [Cục · Mạng lưới] -> Chi tiết tuyến |
| des | `DES-MOB-CUC-MANG-LUOI-DETAIL` · zone `PH-10` |
| demo | **N/A** (STATUS) · web SSOT `NetDetailPage.tsx` `data-testid=cuc-mang-luoi-detail` |
| packKind | **`sheet`** |
| changeScope | `new_page` (native) · web page live RO |
| parent | `cuc-mang-luoi` list row → `netDetail(id)` |
| domain | Integration · `RoadRouteDto` / `RoadRouteEntity` |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Integration — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `GET mobile-bff/api/v1/integration/road-routes/{id}` |
| peers | parent list `cuc-mang-luoi` · auth `dang-nhap` |
| thisAction | **Chi tiết tuyến RO** only · **cấm** write / invent CRUD trên slug |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Chi tiết tuyến**: mã · tên · loại tuyến · cấp đường · (điều kiện) tuyến cha · ghi chú · empty/retry · auth gate |
| Persona | Cục QLĐB · tra cứu mạng lưới hiện trường |
| Entry | List `cuc-mang-luoi` row → push detail + `:id` |
| DoD P1 | Dual `#sc-cuc-mang-luoi-detail` · GET by id · RO fields · empty/retry · **cấm** mfeStdUrl · **cấm** POST/PUT/DELETE |

## 2. Design / UI

| Zone | Pattern | Notes |
|------|---------|-------|
| Screen | Sheet detail full | Title «Chi tiết tuyến» · back → list |
| Fields | DetailField RO | `code` · `name` · `routeKind` · `roadClass` · conditional `parent` · conditional `notes` |
| Empty / retry | EmptyChrome + Button | 404/null/missing id / catch |
| Loading | Progress / HintText | in-flight GET |

**Không** gộp: list search/filter · export · Edit/Save · FAB · map embed.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| GET | `integration/road-routes/{id}` | `RoadRoutesMobileController` → `RoadRoutesController.GetById` | **in** · only write path on slug |

**write field = —** · web comment «cấm write».

## 4. Out of scope

- Parent list UI / search (`cuc-mang-luoi`)
- Login screen implement (`dang-nhap` reuse gate)
- invent Excel export / toolbar Config
- ERP.* · mfeStdUrl · Step 4b new endpoint

## 5. Sources (analy hash skip)

| ID | Path |
|----|------|
| DA-01 | `specs/_data-analy/cuc-mang-luoi-detail-control-hint.md` |
| DA-02 | `specs/_data-analy/cuc-mang-luoi-detail-bff-endpoints.md` |
| DA-03 | `specs/_data-analy/cuc-mang-luoi-detail-action-tree.md` |
| DA-04 | `specs/_data-analy/cuc-mang-luoi-detail-real-data.md` |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCucPublic/NetDetailPage.tsx` |
| URL | `/cuc/mang-luoi/:id` · BY-URL sheet |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:25:00.000Z |
| priorContentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T17:54:23.809Z` |
