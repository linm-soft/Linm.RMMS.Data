# Bản đồ đoạn tuyến `/cuc/ban-do-so` — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The phone map `/cuc/ban-do-so` must show these features, all from real imported data:
- route segments, each route in its own fixed colour and snapped to the centreline;
- a full segment detail sheet when the user taps a segment;
- a per-km straight-line plan (bình đồ duỗi thẳng, Mẫu 10);
- grouped search suggestions.

**Architecture:**
- **Backend:** new read-only endpoints under `api/v1/gis/*` in `Linm.RMMS.WebService`. They reach the phone unchanged through the generic `MobileApiProxyController` (`mobile-bff/api/v1/{**path}`), so no BFF edit is needed.
- **Pure logic:** geometry, km calibration, the plan sheet, query parsing and incident range matching all live in static classes with xunit tests. Services only query and assemble.
- **Frontend:** the phone page `GisMapPage.tsx` reuses the existing MapLibre `OVERLAY_CORRIDOR` source and the bottom sheet. New UI goes in new files inside `WebRmmsGis/`. The client only displays (UI-DISPLAY-BE-01).

**Tech Stack:**
- Backend: .NET 8, EF Core (Npgsql/PostGIS image), xunit.
- Frontend: React + TS, MapLibre / Leaflet in the Mobile MFE, `node --experimental-strip-types --test` for unit tests.

**Spec:** `d:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/design/2026-11-24-ban-do-doan-tuyen-design.md` (approved 24/11/2026, includes §7b decisions).

**Repos:**
- BE = `d:/AI-QLBD/Linm.RMMS.WebService`
- FE = `d:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile`

Commit in each repo separately. **Ask the user before each commit** (project rule).

## Global Constraints

- **No new data:**
  - No import, seed, `HasData` or demo rows (GOV-IMP-01/03).
  - Counts are DB counts.
  - A source that has no data shows `—` or 0 with a note. Never show an invented number.
- **API:**
  - Route prefix is `api/v1/gis`.
  - Response type is `ApiResponse<T>` from `LINM.RMMS.Gis.Models.DTOs`.
  - Never name anything `PhMap*`.
- **Migration:**
  - Entity change → `dotnet ef migrations add Schema_RoadAssetKmNum`. This produces a `.cs` + `.Designer.cs` pair in `api/shared/RMMS.Service.Migrations/Migrations` (Top 14 #6, MIG-P0-02).
- **Tenant and auth:**
  - Same as the existing `gis/*` endpoints: tenant query filter on `CompanyCode`, no cross-tenant reads.
  - Incidents always pass through `IPatrolDataScope.ResolveAsync(ct)` → `access.WhereVisibleIncidents(q)`.
- **Chainage source of truth:**
  - Use gov `KM_POST` points projected onto the baked centreline (`rmms_gis_route_geoms`, `Status == "Ok"`).
  - Segment `FromLat/Lng/ToLat/Lng` are **never** used to draw. They are shown only in the sheet, labelled "tọa độ theo hồ sơ đoạn".
- **Route codes:**
  - Join codes through `GisRouteCanon.Canon(...)`. Segment `RouteCanon` values in the DB are `QL1`, `CTBACNAMPHIADONG`, `QLHCM`, `QL48B` and `DUONGNHANH`.
- **Fixed colours:**
  - `CTBACNAMPHIADONG` = `#B71C1C`, `QL1` = `#EF6C00`, `QLHCM` = `#1565C0`.
  - Every other route takes a colour by stable hash from the palette (Task 8).
  - Colour lives only in `src/shared/map/routeColorSsot.ts`.
- **UI text:**
  - Labels come from `GIS_MAP_LOOKUP_STATIC` (`WebRmmsGis/lookupStatic.ts`) via the existing `labelOf(...)`.
  - No Vietnamese literal in JSX (Top 14 #9).
- **Read-only:** the phone map has no write actions.
- **Search:**
  - Debounce stays 320 ms (`SEARCH_DEBOUNCE_MS`).
  - The backend filters; the UI never re-filters results (NOTE-PH-MAP-24C).
  - Enter still produces result pins as today.
- **Overlapping segments:** when one km or one tap falls in more than one segment, show a chooser. Never pick one silently.
- **Plan sheet sides:** never invent left/right. Today every symbol goes on one row above the road, with the note `chưa có dữ liệu phía`.

## Review Focus

Most likely problems first:

1. **Route with no baked centreline** (e.g. `QL48B`, `DUONGNHANH`). The segment must still draw from KM_POST, or from endpoints as a last resort, with `coordSource` set. If nothing can be drawn, it is left off the map but stays searchable and openable. → Task 3 tests `Build_falls_back_to_post_chain_then_endpoints_then_none`.
2. **Km entered beyond the segment or route end** (search `QL1 Km999`, plan `?km=` outside the segment). Search returns no Lý trình row. The plan endpoint returns 400 with a message, not an empty 200. → Task 6 test `Sheet_rejects_km_outside_segment`; Task 7 test `Parse_km_beyond_known_range_yields_no_chainage_hit`.
3. **Asset `KmFrom` strings that do not parse** (`"Km 0 + 000 - Km 1 + 800"`, `""`, `"abc"`). They must become `null` in `KmFromNum` and be left out of range counts, not counted as 0. → Task 2 test `Derive_handles_unparseable_km`.
4. **Incident `RouteCode` that is a route name instead of a code** (`"Quốc lộ 1"`). It must still match `QL1`. A code that does not canon to anything is skipped and logged. → Task 5 test `Incident_route_matches_by_canon_of_name_or_code`.
5. **Search text with no diacritics or mixed case** (`quang tri`, `QUẢNG TRỊ`, `ben thuy`). It must find the same segment and incident rows as the accented text. → Task 7 test `Fold_matches_unaccented_and_case_insensitive`.

---

## File structure

**Backend** (`api/src/RMMS.Service.Api/Domains/Gis/`):

| File | Responsibility |
|---|---|
| `Services/GisLineMath.cs` (new) | Haversine, point→polyline projection, along-distance, slice by along range. Extracted from `RouteDesignLookupService` private helpers. |
| `Services/GisKmCalibration.cs` (new) | Builds a km↔along table for one route from baked line + KM_POST posts; `KmAt(along)`, `AlongAt(km)`. |
| `Services/GisSegmentGeometry.cs` (new) | Segment km range → `LngLat[]` + `coordSource` using calibration, post chain, or endpoints. |
| `Services/RoadAssetKm.cs` (new) | Derive `KmFromNum`, `KmToNum`, `RouteCanon` for a road-asset row. |
| `Services/RoadAssetKmBackfill.cs` (new) | Batch backfill of the new columns at startup. Idempotent: only rows where `RouteCanon IS NULL`. |
| `Services/GisIncidentRange.cs` (new) | Incident ↔ route canon + km-overlap predicate, stats aggregation. |
| `Services/StraightPlanSheet.cs` (new) | Builds one Mẫu 10 sheet DTO from segment + assets + incidents + posts for [km, km+1). |
| `Services/GisSuggestQuery.cs` (new) | Parses free text → `{RouteCanon?, Km?, Text, Folded}`. |
| `Services/RouteSegmentService.cs` + `IRouteSegmentService.cs` (new) | DB queries + caching for the 4 endpoints. |
| `Controllers/GisRouteSegmentController.cs` (new) | `api/v1/gis/route-segments*` and `api/v1/gis/search-suggest`. |
| `Services/RouteDesignLookupService.cs` (modify) | Use `GisLineMath` instead of its private copies. |
| `api/domains/gis/LINM.RMMS.Gis.Models/DTOs/GisRouteSegmentDtos.cs` (new) | Request/response DTOs. |
| `api/shared/RMMS.Service.Persistence/Entities/RoadAssetEntity.cs` + `AppDbContext.cs` (modify) | New columns + index. |
| Gov-vn road_assets import handler (modify) | Set the 3 new columns on insert via `RoadAssetKm.Derive`. Locate with `grep -rn "new RoadAssetEntity" api/src/RMMS.Service.Api/Domains/Asset/Import`. |
| `Program.cs` / Gis DI registration (modify) | Register the service and the backfill. |

**Backend tests:** `api/tests/RMMS.Service.Api.Tests/` — one `*Tests.cs` per static class above.

**Frontend** (`src/`):

| File | Responsibility |
|---|---|
| `services/gis/types.ts` + `services/gis/endpoint.ts` (modify) | DTO types + 4 endpoint calls. |
| `shared/map/routeColorSsot.ts` (+ `.test.ts`) (new) | `routeColor(canon)`, palette. |
| `pages/WebRmmsGis/segmentFormat.ts` (+ `.test.ts`) (new) | `fmtChainage`, sheet tab rows from DTO (pure). |
| `pages/WebRmmsGis/RouteSegmentSheet.tsx` (new) | 4-tab segment sheet + overlap chooser. |
| `pages/WebRmmsGis/straightPlanModel.ts` (+ `.test.ts`) (new) | DTO → SVG draw model (pure). |
| `pages/WebRmmsGis/StraightPlanView.tsx` (new) | Full-screen SVG sheet, prev/next/jump. |
| `pages/WebRmmsGis/SearchSuggestList.tsx` (new) | Grouped suggestion dropdown. |
| `pages/WebRmmsGis/lookupStatic.ts` (modify) | New `segment.*`, `plan.*`, `suggest.*` labels. |
| `pages/WebRmmsGis/GisMapPage.tsx` (modify) | Wire layer / sheet / plan / suggest; remove phone use of `route-design` card. |

---

## Task 1: `GisLineMath` — shared line geometry

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Gis/Services/GisLineMath.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Gis/Services/RouteDesignLookupService.cs`. Delete private `ProjectOnto`, `ProjectSegment`, `HaversineM` and `Interp`; call `GisLineMath`.
- Test: `api/tests/RMMS.Service.Api.Tests/GisLineMathTests.cs`

**Interfaces — Produces:**

```csharp
public static class GisLineMath {
  public readonly record struct Hit(double AlongM, double DistM);
  public static double HaversineM(double lat1, double lng1, double lat2, double lng2);
  public static double LengthM(double[][] lngLat);
  public static Hit? Project(double[][] lngLat, double lat, double lng);   // null if < 2 pts
  public static double[][] Slice(double[][] lngLat, double fromAlongM, double toAlongM); // clamps, interpolates ends
  public static double? Interp(IReadOnlyList<(double X, double Y)> samples, double x);  // linear, extrapolates using end pairs; null if < 2
}
```

- [ ] **Step 1: Write failing tests.**
  - `HaversineM_one_degree_lat_is_about_111km`: `Assert.InRange(HaversineM(0,0,1,0), 111_000, 111_400)`.
  - `Project_point_on_middle_of_straight_line`: line `[[0,0],[0,0.01]]` (lng,lat), point `(0.005, 0)` → `AlongM ≈ LengthM/2` (±1 m), `DistM < 1`.
  - `Slice_returns_interpolated_ends`: slice `[0.25L, 0.75L]` of the 2-point line → 2 points, first lat ≈ 0.0025, last ≈ 0.0075.
  - `Slice_clamps_out_of_range`: `Slice(line, -50, L+50)` returns the whole line.
  - `Interp_extrapolates_beyond_ends`: samples `(0,10),(100,20)`, x=150 → 25.
- [ ] **Step 2: Run** `dotnet test api/tests/RMMS.Service.Api.Tests --filter GisLineMathTests`. Expected: FAIL (type missing).
- [ ] **Step 3: Implement** `GisLineMath`. Move the existing math from `RouteDesignLookupService` (lines ~257–347) and adapt `RouteDesignLookupService` call sites.
- [ ] **Step 4: Run** `dotnet test api/tests/RMMS.Service.Api.Tests`. Expected: all pass, including existing Gis tests.
- [ ] **Step 5: Commit (ask first).** `refactor: share GIS line math between route-design and segments`

## Task 2: Numeric km + route canon on road assets

**Files:**
- Modify: `api/shared/RMMS.Service.Persistence/Entities/RoadAssetEntity.cs`. Add `public decimal? KmFromNum { get; set; }`, `public decimal? KmToNum { get; set; }`, `public string? RouteCanon { get; set; }` (max 64).
- Modify: `api/shared/RMMS.Service.Persistence/AppDbContext.cs:253-271`. Add an index `(CompanyCode, IsActive, RouteCanon, Type, KmFromNum)` with filter `"IsActive" = TRUE`, named `IX_rmms_road_assets_RouteKm`. Set precision `(10,3)` on both decimals.
- Create: `Services/RoadAssetKm.cs` and `Services/RoadAssetKmBackfill.cs`.
- Modify: the gov-vn road_assets import handler (see File structure) to set the 3 fields.
- Migration: `cd api && dotnet ef migrations add Schema_RoadAssetKmNum --project shared/RMMS.Service.Migrations --startup-project src/RMMS.Service.Api`.
- Test: `api/tests/RMMS.Service.Api.Tests/RoadAssetKmTests.cs`

**Interfaces — Produces:**

```csharp
public static class RoadAssetKm {
  public readonly record struct Derived(decimal? KmFrom, decimal? KmTo, string RouteCanon);
  public static Derived Derive(string? kmFrom, string? kmTo, string? route); // uses GisInventoryMapper.ParseKm + GisRouteCanon.Canon; round 3
}
public sealed class RoadAssetKmBackfill(AppDbContext db, ILogger<RoadAssetKmBackfill> log) {
  public Task<int> RunAsync(int batchSize, CancellationToken ct); // rows where RouteCanon == null, ordered by Id, loops until none
}
```

- [ ] **Step 1: Write failing tests.**
  - `Derive_parses_plain_and_plus_km`: `("641.5", null, "QL.1")` → `(641.500m, null, "QL1")`. `("641+500","642+000","QL.1")` → `(641.500m, 642.000m, "QL1")`.
  - `Derive_handles_unparseable_km`: each of `""`, `"abc"`, `null` gives `KmFrom == null`.
  - `Derive_canon_matches_segment_codes`: `"QL.Hồ Chí Minh"` → the same string as `GisRouteCanon.Canon("QLHCM")`. `"CT. Bắc - Nam phía Đông"` → `"CTBACNAMPHIADONG"`.
  - Before asserting, confirm with the DB: `select distinct "RouteCanon" from rmms_route_design_segments`. If `Canon` of a gov route string does not give the segment code, fix the expected values from real `Canon` output and log the gap in the task report. Do not change `GisRouteCanon`.
- [ ] **Step 2: Run** `dotnet test … --filter RoadAssetKmTests`. Expected: FAIL.
- [ ] **Step 3: Implement** `RoadAssetKm.Derive`, the entity fields, index, migration and import mapping.
  - Register `RoadAssetKmBackfill` and call `RunAsync(5000, ct)` once after migrations at startup. Use the same place that applies `ApplyMigrationsOnStartup`. Log the row count.
  - It updates through EF with `ExecuteUpdate`, or by loading `Id`/`KmFrom`/`KmTo`/`Route` in batches and `SaveChanges`.
- [ ] **Step 4: Verify.**
  - `dotnet test` passes.
  - `dotnet build Linm.RMMS.WebService.sln` gives 0 errors.
  - Run the API locally against `linm-rmms-postgres` (port 5440).
  - Check `docker exec linm-rmms-postgres psql -U linm_rmms -d linm_rmms -Atc "select count(*) filter (where \"RouteCanon\" is null), count(*) filter (where \"KmFromNum\" is not null) from rmms_road_assets"`. Expected: first number `0`, second number > 600000.
  - Check that migration `.cs` and `.Designer.cs` both exist.
- [ ] **Step 5: Commit (ask first).** `feat: store numeric km and route canon on road assets`

## Task 3: Km calibration + segment geometry

**Files:**
- Create: `Services/GisKmCalibration.cs`, `Services/GisSegmentGeometry.cs`
- Test: `GisKmCalibrationTests.cs`, `GisSegmentGeometryTests.cs`

**Interfaces — Consumes:** `GisLineMath` (Task 1).

**Interfaces — Produces:**

```csharp
public sealed class GisKmCalibration {
  public readonly record struct Post(double Lat, double Lng, double Km);
  // baked parts are concatenated in SegmentIndex order; posts farther than maxSnapM from the line are dropped;
  // keeps posts whose km increases monotonically with along (drops outliers); needs >= 2 kept posts else null.
  public static GisKmCalibration? Build(double[][] lngLat, IReadOnlyList<Post> posts, double maxSnapM = 300);
  public double[][] Line { get; }
  public double? AlongAt(double km);
  public double? KmAt(double alongM);
  public int PostsUsed { get; }
}
public static class GisSegmentGeometry {
  public sealed record Result(double[][] LngLat, string CoordSource); // "centerline" | "km-chain" | "endpoints"
  public static Result? Build(double kmFrom, double kmTo, GisKmCalibration? cal,
      IReadOnlyList<GisKmCalibration.Post> posts, (double Lat, double Lng)? from, (double Lat, double Lng)? to);
}
```

**Fallback order:**
1. `cal` → `Slice(AlongAt(kmFrom), AlongAt(kmTo))`, giving `centerline`.
2. Otherwise, posts with km in `[kmFrom, kmTo]`, sorted, at least 2 → `km-chain`.
3. Otherwise, both endpoints present → `endpoints`.
4. Otherwise → `null`.

- [ ] **Step 1: Write failing tests.**
  - `Calibration_maps_km_to_along_between_posts`: straight north line of 2 km. Posts at along 0 (Km 100) and along 2000 m (Km 102). `AlongAt(101)` ≈ 1000 (±5). `KmAt(500)` ≈ 100.5.
  - `Calibration_drops_far_and_non_monotonic_posts`: add a post 1 km off the line and a post with km 99 at along 1500. `PostsUsed == 2`.
  - `Calibration_null_with_fewer_than_two_posts`.
  - `Build_uses_centerline_when_calibrated`: `CoordSource == "centerline"`, the first point is at along≈500 for kmFrom 100.5.
  - `Build_falls_back_to_post_chain_then_endpoints_then_none`: three cases, asserting `km-chain`, `endpoints` and `null`.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** both classes.
- [ ] **Step 4: Run.** Expected: PASS.
- [ ] **Step 5: Commit (ask first).** `feat: calibrate km on baked centerlines and cut segment geometry`

## Task 4: `GET api/v1/gis/route-segments` — coloured-by-client segment layer

**Files:**
- Create: `api/domains/gis/LINM.RMMS.Gis.Models/DTOs/GisRouteSegmentDtos.cs`, `Services/IRouteSegmentService.cs`, `Services/RouteSegmentService.cs`, `Controllers/GisRouteSegmentController.cs`
- Modify: GIS DI registration. Register `IRouteSegmentService` as scoped and use `IMemoryCache`; call `AddMemoryCache()` if it is not registered yet.

**Interfaces — Consumes:** Tasks 1–3, `AppDbContext.RouteDesignSegments`, `AppDbContext.GisRouteGeoms`, `AppDbContext.RoadAssets` (`Type == "KM_POST"`, `RouteCanon`, `KmFromNum`).

**Interfaces — Produces:**
- `IRouteSegmentService.GetLayerAsync(string? route, string? bbox, CancellationToken) → GisGeoJsonFeatureCollection`
- One `LineString` feature per segment that has geometry. `Id = segment.Code`. Properties:
  - `segmentCode`, `routeCanon`, `roadName`, `segmentName`, `kmFrom`, `kmTo` (numbers)
  - `lengthKm`, `coordSource`, `layer = "route-segment"`
- No colour property.
- Ordering: longer segments first, so shorter ones draw on top.
- `route` filter compares `GisRouteCanon.Canon(route)` with `RouteCanon`.
- Cache per tenant + routeCanon: calibration + geometry for 6 h (`gis:seg:{company}:{canon}`).
- `GisKmCalibration.Build` input:
  - baked `CoordinatesJson` rows for that `RouteCode == canon`, `Status == "Ok"`, concatenated by `SegmentIndex`;
  - posts are `KM_POST` with `Lat/Lng` and `KmFromNum`.

- [ ] **Step 1: Write the controller and service.** There is no pure logic left to unit test here; it was covered in Task 3.
- [ ] **Step 2: Run the API locally and verify.**
  - `curl -s "http://localhost:<api-port>/api/v1/gis/route-segments?route=QL1" -H "<same auth headers the phone uses; copy from an existing gis/geojson request in browser devtools>"`.
  - Expected:
    - `success: true`;
    - `features` length between 1 and 90;
    - every feature has `kmFrom < kmTo`;
    - `coordSource` values are in {centerline, km-chain, endpoints};
    - at least one feature is `centerline`.
  - Record the counts per `coordSource` for QL1, CTBACNAMPHIADONG and QLHCM in the task report.
- [ ] **Step 3: Check a second time through the phone BFF:** `curl -s "http://localhost:5202/mobile-bff/api/v1/gis/route-segments?route=QL1" …`. Expected: the same feature count.
- [ ] **Step 4: Commit (ask first).** `feat: serve route segments snapped to the baked centerline`

## Task 5: Segment detail + segments at a point

**Files:**
- Create: `Services/GisIncidentRange.cs`, `GisIncidentRangeTests.cs`
- Modify: `RouteSegmentService.cs`, `GisRouteSegmentController.cs`, `GisRouteSegmentDtos.cs`

**Interfaces — Consumes:**
- `IPatrolDataScope` (`ResolveAsync`, `WhereVisibleIncidents`)
- asset type names from the same catalog `GisAssetSearch` uses. Locate where `GisService` loads `GisAssetSearch.TypeName` and reuse that loader.

**Interfaces — Produces:**

```csharp
public static class GisIncidentRange {
  public static bool Overlaps(decimal? kmStart, decimal? kmEnd, decimal segFrom, decimal segTo); // point if kmEnd null; null kmStart -> false
  public static bool SameRoute(string? incidentRouteCode, string? incidentRouteName, string segmentCanon); // Canon(code) or Canon(name)
  public static GisSegmentIncidentStatsDto Aggregate(IEnumerable<IncidentRow> rows, int latest = 5);
  public readonly record struct IncidentRow(Guid Id, string Code, string Title, string? Status, string? Severity, string? IncidentType, decimal? KmStart, DateTime? RequestedAt);
}
```

DTOs:
- `GisRouteSegmentDetailDto { Segment: GisRouteSegmentInfoDto; AssetCounts: List<GisTypeCountDto>; Incidents: GisSegmentIncidentStatsDto }`
- `GisRouteSegmentInfoDto` holds every `RouteDesignSegmentEntity` field in spec §5.2 tabs 1–2.
- `GisTypeCountDto { Type, Name, Count }`
- `GisSegmentIncidentStatsDto { Total, ByStatus, BySeverity, ByType (Dictionary<string,int>), Latest: List<GisIncidentBriefDto> }`
- `GisIncidentBriefDto { Id, Code, Title, Status, Severity, KmStart, RequestedAt }`

Endpoints:
- `GET api/v1/gis/route-segments/{code}` → `GisRouteSegmentDetailDto`, or 404 `Fail("Không tìm thấy đoạn tuyến")`.
  - Asset counts: `RoadAssets` where `RouteCanon == seg.RouteCanon && KmFromNum >= KmFrom && KmFromNum <= KmTo`, `GroupBy(Type)`.
  - `BRIDGE` and `TUNNEL` always appear in `AssetCounts`, with 0 when there are no rows.
- `GET api/v1/gis/route-segments/at?lat=&lng=&route=` → `List<GisRouteSegmentBriefDto { Code, SegmentName, RoadName, RouteCanon, KmFrom, KmTo, LengthKm, Km }>`.
  - Projects the point on the cached calibration of `route`, or of the nearest calibrated route when `route` is empty. Max distance 200 m, otherwise empty.
  - Returns **every** segment containing that km, shortest first.

- [ ] **Step 1: Write failing tests.**
  - `Overlaps_point_and_range_cases`: point inside / at ends / outside; range partly overlapping; null kmStart → false.
  - `Incident_route_matches_by_canon_of_name_or_code`: `("QL.1", null, "QL1")` true; `(null, "Quốc lộ 1", "QL1")` gives what `GisRouteCanon.Canon("Quốc lộ 1") == "QL1"` gives (assert it is true; if Canon does not do that, assert false and note it); `("QL.15", null, "QL1")` false.
  - `Aggregate_counts_and_latest_order`: 7 rows → `Total 7`, `Latest.Count 5`, ordered by `RequestedAt` descending.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement** the helper, DTOs, service methods and controller actions.
  - Incident query: `access.WhereVisibleIncidents(_db.Incidents.Where(x => x.IsActive))`, then filter in memory with `SameRoute` + `Overlaps`. 40 rows today; cap at 5000 and log if hit.
  - Incidents whose route does not canon to any segment route: log at Debug, not counted.
- [ ] **Step 4: Verify locally.**
  - Find the QL1 segment containing Km650: `select "Code" from rmms_route_design_segments where "RouteCanon"='QL1' and 650 between "KmFrom" and "KmTo"`.
  - `GET route-segments/{that code}`. Expected:
    - `Segment.LaneCount == 4`;
    - `CarriagewayWidthM == 19.5`;
    - `AssetCounts` contains `TRAFFIC_SIGN` > 0 and `BRIDGE` = 0.
  - `Incidents.Total` must equal this SQL (run as a user who sees all):

    ```sql
    select count(*) from rmms_incidents
    where "IsActive" and "RouteCode" in ('QL.1','QL1')
      and "KmStart" between <KmFrom> and <KmTo>
    ```

  - `GET route-segments/at?lat=17.63&lng=106.52&route=QL1` returns at least 1 row with `Km` ≈ 641.
- [ ] **Step 5: Commit (ask first).** `feat: segment detail with asset and incident stats, segments at a point`

## Task 6: Straight-line plan sheet (Mẫu 10)

**Files:**
- Create: `Services/StraightPlanSheet.cs`, `StraightPlanSheetTests.cs`
- Modify: service, controller, DTOs

**Interfaces — Produces:**

```csharp
public static class StraightPlanSheet {
  public sealed record AssetRow(string Code, string Type, string? Name, decimal Km, string? Status);
  public sealed record PostRow(decimal Km);
  public static string SignGroup(string? signName); // "P"|"W"|"R"|"I"|"S"|"" from first letter of the sign number (e.g. "W.207b"→"W", "I.414a"→"I"); TRAFFIC_SIGN only
  public static GisStraightPlanSheetDto Build(GisRouteSegmentInfoDto seg, int km,
      IReadOnlyList<AssetRow> assets, IReadOnlyList<PostRow> posts, IReadOnlyList<GisIncidentBriefDto> incidents);
}
```

`GisStraightPlanSheetDto` fields:
- **Header:** `RoadName`, `SegmentCode`, `SegmentName`, `Km` (int), `SheetIndex`, `SheetCount`, `ManageUnit`.
- **Cross section:** `LaneCount`, `LaneWidthM`, `CarriagewayWidthM`, `PavementType`.
- **Ticks:**
  - `HStakes` = `[km+0.1 … km+0.9]`;
  - `KmPosts` = posts in `[km, km+1)`.
- **Symbols:** `List<{ Code, Type, Group, Label, Km, Side }>`. `Side` is always `null` today. Sorted by `Km`. Assets in `[km, km+1)` only.
- **Incidents:** in `[km, km+1)`.
- **Info rows:** `List<{ Key, Value, HasSource }>`, with keys:
  - `bnenBmat` — value `"{CarriagewayWidthM}/{CarriagewayWidthM}/{PavementType}"`, HasSource true when width is present;
  - `congTrinh` — bridges/tunnels/culverts in range, else no source;
  - `atgt` — sign labels joined;
  - `nutGiao` — INTERCHANGE in range;
  - `ranhTuongChan` — DITCH/RETAINING in range;
  - `scdkDuAn` — always HasSource false;
  - `tinhTrangMat` — always HasSource false.
- **Volumes:** `List<{ Key, Value (string), HasSource }>`, with keys:
  - `cau` (BRIDGE count / total length unknown → count only);
  - `bienPWRIS` as `"p/w/r/i/s"`;
  - `cocH` = 9;
  - `cocKm` = KmPosts count;
  - `hoLan` = GUARDRAIL count;
  - `cocTieu` = DELINEATOR count;
  - `chieuSang` = LIGHTING count;
  - `ranh` = DITCH count;
  - `viPhamHldb`, `tonTai` with HasSource false.
- `SheetCount = ceil(seg.KmTo) - floor(seg.KmFrom)`.
- `SheetIndex = km - floor(seg.KmFrom) + 1`.

Endpoint `GET api/v1/gis/route-segments/{code}/straight-plan?km={int}`:
- 400 `Fail("Km ngoài phạm vi đoạn")` when `km < floor(KmFrom)` or `km >= ceil(KmTo)`.
- Assets are loaded with `RouteCanon == seg.RouteCanon && KmFromNum >= km && KmFromNum < km+1`, all types.

- [ ] **Step 1: Write failing tests.**
  - `SignGroup_reads_prefix`: `"W.207b"`→W, `"P.102"`→P, `"I.414a"`→I, `"R.302"`→R, `"S.502"`→S, `"abc"`→"".
  - `Sheet_keeps_only_assets_in_km_window`: assets at 640.999, 641.0, 641.5, 642.0 → symbols 641.0 and 641.5.
  - `Sheet_volume_counts_by_group`: 2 W, 1 P, 3 I → `bienPWRIS == "1/2/0/3/0"`; `cocH == "9"`.
  - `Sheet_missing_sources_flagged`: `scdkDuAn.HasSource == false`; with no DITCH and no RETAINING, `ranhTuongChan.HasSource == false`.
  - `Sheet_rejects_km_outside_segment`: service-level guard as a static `StraightPlanSheet.InRange(seg, km)`. For a segment 641–657.1, 640 and 658 are false; 641 and 657 are true (sheet 17 covers 657–658).
  - `Sheet_index_and_count`: segment 641–657.1, km 641 → index 1, count 17.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Verify locally.**
  - `GET route-segments/{QL1 Km650 code}/straight-plan?km=641`: `Symbols` count of TRAFFIC_SIGN equals

    ```sql
    select count(*) from rmms_road_assets
    where "RouteCanon"='QL1' and "Type"='TRAFFIC_SIGN'
      and "KmFromNum">=641 and "KmFromNum"<642 and "IsActive"
    ```

  - `?km=700` returns 400.
- [ ] **Step 5: Commit (ask first).** `feat: build straight-line plan sheets per km from real assets`

## Task 7: `GET api/v1/gis/search-suggest`

**Files:**
- Create: `Services/GisSuggestQuery.cs`, `GisSuggestQueryTests.cs`
- Modify: service, controller, DTOs

**Interfaces — Produces:**

```csharp
public static class GisSuggestQuery {
  public sealed record Parsed(string? RouteCanon, double? Km, string Text, string Folded);
  public static Parsed Parse(string? q); // "QL1 641+500" -> (QL1, 641.5, "...", ...); "Km650" -> (null, 650); "650+300" -> (null, 650.3); "CT 700" -> (CTBACNAMPHIADONG? — see note, 700)
  public static bool FoldContains(string? haystack, string folded); // GisRouteCanon.Fold-based, case/diacritic-insensitive
}
```

**Note on `CT`:** map the route token with `GisRouteCanon.Canon`. If `Canon("CT")` is not `CTBACNAMPHIADONG`, add a single alias table inside `GisSuggestQuery` with `{"CT","CT01","CT.01","CAOTOC"}` → `CTBACNAMPHIADONG` and `{"HCM"}` → `QLHCM`, and test it.

**Response** `GisSuggestResultDto { Chainage, Segments, Assets, Incidents }`. Each group is a `List<GisSuggestItemDto>`, max 5. Item fields:
- `{ Group, Id, Title, Subtitle, Lat?, Lng?, SegmentCode?, RouteCanon?, Km? }`

Group contents:
- **Chainage:** only when `Km` is parsed. For the given route, or for each calibrated route if no route token, `AlongAt(km)` → point. One item per route that contains that km within its calibrated range, plus `SegmentCode` of the shortest containing segment.
- **Segments:** `RouteDesignSegments` (181 rows, cached) where `FoldContains(SegmentName|RoadName|RouteCanon, Folded)`. When `RouteCanon`+`Km` are parsed, filter by containment.
- **Assets:** reuse `GisAssetSearch.Parse(q, catalog)` + `GisAssetSearch.Apply(...)`, `Take(5)`, rows with Lat/Lng only.
- **Incidents:** visible incidents (scope) with `FoldContains(Code|Title|RouteName, Folded)`, `Take(5)` by `RequestedAt` descending.

`q` shorter than 2 characters returns empty groups.

- [ ] **Step 1: Write failing tests.**
  - `Parse_route_and_plus_km`: `"QL1 641+500"` → RouteCanon `"QL1"`, Km 641.5.
  - `Parse_km_only`: `"Km650"` → Km 650, RouteCanon null.
  - `Parse_ct_alias`: `"CT 700"` → `"CTBACNAMPHIADONG"`, 700.
  - `Parse_text_only`: `"quang tri"` → Km null, Folded `"quang tri"`.
  - `Parse_route_words_exact_not_prefix` (user feedback 24/11): `"quốc lộ 1"`, `"quoc lo 1"`, `"QL1"` and `"QL.1"` → RouteCanon `"QL1"`, Km null. Route matching is **exact on the canon**: `"quốc lộ 1"` must NOT match `QL15`, `QL15A`, `QL1A` or `QL48E`. Add service-level checks: for `q=quốc lộ 1` the Segments group holds only `RouteCanon == "QL1"` rows, and Assets only `Route` canon `QL1` rows.
  - `Fold_matches_unaccented_and_case_insensitive`: `FoldContains("QL.1 - Quảng Trị", Parse("quang tri").Folded)` is true. `FoldContains("Cầu Bến Thủy", Parse("BEN THUY").Folded)` is true.
  - `Parse_km_beyond_known_range_yields_no_chainage_hit`: static helper `GisSuggestQuery.InCalibratedRange(double km, double minKm, double maxKm)` is false for 999 with range 382–905.
- [ ] **Step 2: Run.** Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Verify locally (spec §8).**
  - `q=Km650` → `Chainage` has ≥1 item.
  - `q=quang tri` → `Segments` has an item with `RoadName` QL.1 Quảng Trị.
  - `q=biển báo QL.1 Km467` → `Assets` has ≥1 item.
  - Median response time over 10 calls is < 800 ms (`curl -w "%{time_total}"`).
- [ ] **Step 5: Commit (ask first).** `feat: grouped search suggestions for chainage, segments, assets and incidents`

## Task 8: FE — types, endpoints, colour SSOT, labels

**Files:**
- Modify: `src/services/gis/types.ts`, `src/services/gis/endpoint.ts`, `src/pages/WebRmmsGis/lookupStatic.ts`
- Create: `src/shared/map/routeColorSsot.ts`, `src/shared/map/routeColorSsot.test.ts`, `src/pages/WebRmmsGis/segmentFormat.ts`, `src/pages/WebRmmsGis/segmentFormat.test.ts`

**Interfaces — Produces:**

```ts
// types.ts — mirror the C# DTOs of Tasks 4–7 (camelCase):
// GisRouteSegmentDetailDto, GisRouteSegmentInfoDto, GisTypeCountDto, GisSegmentIncidentStatsDto,
// GisIncidentBriefDto, GisRouteSegmentBriefDto, GisStraightPlanSheetDto, GisSuggestResultDto, GisSuggestItemDto
// endpoint.ts (gisEndpoint):
getRouteSegments(route?: string, bbox?: string): Promise<GisGeoJsonFeatureCollection>;
getRouteSegment(code: string): Promise<GisRouteSegmentDetailDto | null>;
getRouteSegmentsAt(lat: number, lng: number, route?: string): Promise<GisRouteSegmentBriefDto[]>;
getStraightPlan(code: string, km: number): Promise<GisStraightPlanSheetDto | null>;
searchSuggest(q: string): Promise<GisSuggestResultDto>;
// routeColorSsot.ts
export const ROUTE_COLOR_FIXED: Record<string, string>; // CTBACNAMPHIADONG #B71C1C, QL1 #EF6C00, QLHCM #1565C0
export const ROUTE_COLOR_PALETTE: readonly string[];      // 12 colours, none equal to fixed ones
export function routeColor(routeCanon: string): string;   // fixed first, else palette[hash(canon) % len]; hash = FNV-1a 32-bit
// segmentFormat.ts
export function fmtChainage(km: number | null | undefined): string; // 641.5 -> "Km641+500", null -> "—"
export function segmentInfoRows(info: GisRouteSegmentInfoDto): Array<[labelKey: string, value: string]>; // tab Đoạn tuyến
export function crossSectionRows(info: GisRouteSegmentInfoDto): Array<[labelKey: string, value: string]>; // tab Mặt cắt
```

Label keys to add to `GIS_MAP_LOOKUP_STATIC`:
- `segment.tab.info` "Đoạn tuyến", `segment.tab.section` "Mặt cắt", `segment.tab.assets` "Tài sản", `segment.tab.incidents` "Sự cố"
- `segment.plan` "Bình đồ duỗi thẳng", `segment.fit` "Xem toàn đoạn", `segment.chooser` "Vị trí này thuộc nhiều đoạn — chọn đoạn"
- `segment.noData` "chưa có dữ liệu", `segment.docCoord` "Tọa độ theo hồ sơ đoạn"
- `plan.prev` "Tờ trước", `plan.next` "Tờ sau", `plan.jump` "Đến Km", `plan.noSide` "chưa có dữ liệu phía", `plan.infoTitle` "THÔNG TIN TUYẾN", `plan.volumeTitle` "KHỐI LƯỢNG CHỦ YẾU"
- `suggest.chainage` "Lý trình", `suggest.segments` "Đoạn tuyến", `suggest.assets` "Tài sản", `suggest.incidents` "Sự cố"
- One key per segment field shown in `segmentInfoRows` / `crossSectionRows`.

- [ ] **Step 1: Write failing tests.**
  - `routeColor fixed codes`: `QL1` → `#EF6C00`.
  - `routeColor stable`: `routeColor('QL48B') === routeColor('QL48B')`, and the result is in the palette.
  - `palette excludes fixed colours`.
  - `fmtChainage`: 641.5 → `Km641+500`; 657.1 → `Km657+100`; null → `—`.
  - `segmentInfoRows shows dash for null`: a field with null value gives `—`.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/shared/map/routeColorSsot.test.ts src/pages/WebRmmsGis/segmentFormat.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run tests.** Expected: PASS. Then `yarn typecheck`, expected 0 errors.
- [ ] **Step 5: Commit (ask first).** `feat: gis segment endpoints, route colour SSOT and labels`

## Task 9: FE — coloured segment layer replaces the single-colour phone corridor

**Files:**
- Modify: `src/pages/WebRmmsGis/GisMapPage.tsx`:
  - corridor load effect ~640–676;
  - `ensureOverlayLayers` ~1945–1965;
  - click wiring ~730;
  - layer legend in the "Lớp" sheet.

**Interfaces — Consumes:** `gisEndpoint.getRouteSegments`, `routeColor`.

**Behaviour:**
- When `phonePublic`, the corridor effect calls `getRouteSegments(phTab === 'ct' ? 'CTBACNAMPHIADONG' : undefined)` instead of `getGeoJson('tuyen-duong', …)`.
- Each feature is mapped client-side to add `properties.color = routeColor(routeCanon)`.
- The non-phone path stays unchanged.
- In `ensureOverlayLayers`:
  - `'line-color'` becomes `['coalesce', ['get', 'color'], '#3CB448']` (the non-phone path keeps its green fallback);
  - add a second line layer `overlay-corridor-selected`, filtered to `['==', ['get','segmentCode'], selectedCode]`, width 10, on top. Update its filter when the selection changes.
- **Low-trust lines (controller ruling after Task 7b):** a feature with `coordSource` of `endpoints` or `km-chain`, or with `sectionAmbiguous === true`, is drawn **dashed** (`line-dasharray [2,2]`) at opacity 0.45. Do this with a data-driven filter, as a separate line layer or with `case` expressions. The segment sheet (Task 10) shows the note label `segment.lowTrust` "Vị trí vẽ gần đúng — thiếu cọc Km / tọa độ hồ sơ" for those features. Add that label to lookupStatic.
- **"Lớp" sheet:** one row per `routeCanon` present, showing a colour swatch, `roadName` and a checkbox. Unchecking sets a MapLibre filter `['!in', ['get','routeCanon'], ['literal', hidden]]` on both corridor layers.
- `routeRowsOf(corridorFc)` (Cao tốc catalog) must keep working with the new properties. Adapt `PhoneMapPanels.routeRowsOf` to read `roadName`/`segmentName` when `layer === 'route-segment'`.

- [ ] **Step 1: Implement the steps above.**
- [ ] **Step 2: Verify.**
  - `yarn typecheck` and `yarn build` give 0 errors.
  - Run the Mobile MFE locally (see the repo README / `/deploy-mfe-core-local` flow), open `/cuc/ban-do-so`, log in.
  - Expected: QL1 is orange, CT.01 dark red, HCM blue, and other routes are distinct colours.
  - After reload, the colours are the same.
  - The Cao tốc tab shows only CT segments.
  - Unchecking QL1 in Lớp hides it.
  - Save a screenshot to `Linm.RMMS.Data/specs/web-rmms-ph-map/qa/screens/PH-25-segments.png`.
- [ ] **Step 3: Commit (ask first).** `feat: draw route segments in per-route colours on the phone map`

## Task 10: FE — segment sheet + overlap chooser (replaces route-design card on phone)

**Files:**
- Create: `src/pages/WebRmmsGis/RouteSegmentSheet.tsx`
- Modify: `GisMapPage.tsx`:
  - `openSheetFromEvent` for corridor clicks;
  - the `route-design` effect ~1100–1125;
  - sheet render ~1540–1560 (`RouteStrip`/`designFactRows`).

**Interfaces — Consumes:** `getRouteSegmentsAt`, `getRouteSegment`, `segmentInfoRows`, `crossSectionRows`, `fmtChainage`, the existing incident sheet opener (the `incId` state / `selectedIncident`).

**Interfaces — Produces:** `RouteSegmentSheet` props:

```ts
{ detail: GisRouteSegmentDetailDto | null; loading: boolean;
  onOpenPlan: (code: string, km: number) => void; onFit: () => void; onOpenIncident: (id: string) => void;
  googleMapsHref?: string }
```

Also a small `SegmentChooser` (in the same file):

```ts
{ items: GisRouteSegmentBriefDto[]; onPick: (code: string) => void }
```

**Behaviour:**
- On a corridor tap:
  - take `segmentCode` and the tap lat/lng;
  - call `getRouteSegmentsAt(lat, lng, routeCanon)`;
  - 0 results → use the tapped `segmentCode`;
  - 1 result → open it;
  - more than 1 → show `SegmentChooser`.
- Opening a segment:
  - `getRouteSegment(code)`;
  - set the selected filter (Task 9);
  - `fitBounds` to the feature geometry.
- **Tabs:**
  - Đoạn tuyến: `segmentInfoRows`, plus `FromLat/Lng` labelled `segment.docCoord`.
  - Mặt cắt: `crossSectionRows`.
  - Tài sản: `AssetCounts` with type name + count; count 0 shows `segment.noData`.
  - Sự cố: `Total`, then the ByStatus/BySeverity/ByType chips, then the `Latest` list. Tapping an item opens the existing incident sheet.
- On the phone, the old `route-design` fetch and `RouteStrip` no longer run for corridor taps. Keep the files; the desktop page does not use them, so check with grep before deleting anything. Delete nothing in this task.

- [ ] **Step 1: Implement.**
- [ ] **Step 2: Verify locally.**
  - Tap QL1 near Km650. The sheet shows `QL.1 - Quảng Trị`, Km641+000 – Km657+100, 4 làn, 19.5 m.
  - The Sự cố total equals the Task 5 SQL.
  - Tap a place covered by overlapping segments (e.g. QL1 near Km690). The chooser lists ≥2 segments.
  - Screenshot `qa/screens/PH-25-sheet.png`.
  - `yarn typecheck` and `yarn build` are clean.
- [ ] **Step 3: Commit (ask first).** `feat: segment detail sheet with stats and overlap chooser on phone map`

## Task 11: FE — straight-line plan view

**Files:**
- Create: `src/pages/WebRmmsGis/straightPlanModel.ts`, `straightPlanModel.test.ts`, `StraightPlanView.tsx`
- Modify: `GisMapPage.tsx` to hold plan state `{ code, km } | null` and render `StraightPlanView` full-screen inside the phone frame (`phone-desktop-site.md` overlay rules).

**Interfaces — Produces:**

```ts
export type PlanDraw = { width: 1400; height: 900; x0: 150; x1: 1340;
  hStakes: { x: number; label: string }[]; kmPosts: { x: number }[];
  road: { y0: number; y1: number; lanes: number; median: boolean };
  symbols: { x: number; y: number; group: 'P'|'W'|'R'|'I'|'S'|''; label: string; type: string }[];
  infoRows: { key: string; value: string; missing: boolean }[];
  volumes: { key: string; value: string; missing: boolean }[]; };
export function buildPlanDraw(sheet: GisStraightPlanSheetDto): PlanDraw;
```

`buildPlanDraw` rules:
- `x = x0 + (km - sheet.km) * (x1 - x0)`;
- all symbols on one row above the road, because `side` is null;
- `median = lanes >= 4`;
- `missing = !hasSource`.

**StraightPlanView:**
- Draws `PlanDraw` as SVG with the Mẫu 10 layout. Use the reference image `Linm.RMMS.Data/ref-repo/khu-2-app/docs/BDDT_QL1_VPII.4_Km641+000-Km672+000.pdf` page 3 for look and feel.
- Symbol shapes per group: W yellow triangle with red border, P red ring, R blue disc, I/S blue square.
- Shows the `plan.noSide` note.
- Header buttons: prev / next (disabled at the ends from `SheetIndex`/`SheetCount`), a jump-to-Km input, and close.
- On a phone in portrait: horizontal scroll inside a container with pinch zoom (`touch-action: pan-x pan-y pinch-zoom`).
- A 400 response shows the error toast through the single toast host.

- [ ] **Step 1: Write failing tests.**
  - `x maps km window`: sheet.km 641, symbol km 641.5 → x 745.
  - `median only from 4 lanes`: lanes 2 → false, lanes 4 → true.
  - `missing flags follow hasSource`.
  - `nine H stakes labelled H1..H9`.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/pages/WebRmmsGis/straightPlanModel.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** the model, the view and the wiring (`onOpenPlan` from Task 10 opens at `floor(kmFrom)`).
- [ ] **Step 4: Verify.**
  - Tests pass; `yarn typecheck` and `yarn build` are clean.
  - Locally, open the QL1 Km641 sheet. The number of sign symbols equals the Task 6 SQL count.
  - Prev is disabled on sheet 1.
  - Screenshot `qa/screens/PH-25-plan.png`.
- [ ] **Step 5: Commit (ask first).** `feat: straight-line plan view per km on phone map`

## Task 12: FE — grouped search suggestions

**Files:**
- Create: `src/pages/WebRmmsGis/SearchSuggestList.tsx`
- Modify: `GisMapPage.tsx`, the phone search effect ~499–567 and `PhoneResultList` usage ~1436.

**Interfaces — Consumes:** `gisEndpoint.searchSuggest`, the segment opener (Task 10), the existing asset sheet opener, the incident opener.

**Behaviour:**
- While typing (debounced 320 ms, `q.length >= 2`), call `searchSuggest(q)` and show `SearchSuggestList`.
  - **Position (user feedback 24/11):** the list is attached directly under the search input. It has the same left/right edges as the input, no gap, and overlays the chip row (Lớp / Dữ liệu / Cầu yếu / Sự cố) and the map above everything except the input itself. It must not render below the chips. Max height is 60% of the map area, with internal scroll. Tapping outside or pressing Esc closes it.
  - Groups appear in the order Lý trình, Đoạn tuyến, Tài sản, Sự cố, each with its label and icon.
  - Each row has a bold title, with the folded query match bold, and a subtitle.
  - Empty groups are hidden. If every group is empty, show `search.empty`.
- **Picking a row:**
  - Chainage → `flyTo(lat,lng, 15)` + open that segment.
  - Segment → open segment (fit). If the segment is not in the drawn layer because it has no geometry, open the sheet without moving the map.
  - Asset → fly + open existing asset sheet.
  - Incident → open incident sheet.
- **Enter / search button:** keeps today's behaviour, i.e. the `geojson/all` result pins + fit. The suggest list closes.
- The UI does not filter or reorder what the backend returns.

- [ ] **Step 1: Implement.**
- [ ] **Step 2: Verify locally.**
  - `Km650` → a Lý trình row; picking it flies there and opens the QL1 segment.
  - `quang tri` → a Đoạn tuyến row.
  - `biển báo QL.1 Km467` → Tài sản rows.
  - Enter still drops pins.
  - Screenshot `qa/screens/PH-25-suggest.png`.
  - `yarn typecheck`, `yarn lint` and `yarn build` are clean.
- [ ] **Step 3: Commit (ask first).** `feat: grouped search suggestions on phone map`

## Task 13: Whole-feature verification + docs

**Files:**
- Modify: `Linm.RMMS.Data/specs/web-rmms-ph-map/ui/design.md`. Add row **NOTE-PH-MAP-25** linking the design + plan. It should summarise segments by colour, the segment sheet, the plan sheet and suggest, plus the gaps: BRIDGE/TUNNEL = 0, no side data, no VP colour.
- Modify: `Linm.RMMS.Data/specs/web-rmms-ph-map/implement/web-rmms-ph-map.md` Notes, with what shipped and the per-route `coordSource` counts from Task 4.

- [ ] **Step 1: Run all checks.**
  - BE: `dotnet build Linm.RMMS.WebService.sln` and `dotnet test api/tests/RMMS.Service.Api.Tests` pass.
  - FE: `yarn typecheck`, `yarn lint`, `yarn build`, and `node --experimental-strip-types --test src/shared/map/routeColorSsot.test.ts src/pages/WebRmmsGis/*.test.ts` pass.
- [ ] **Step 2: Run the data gate (`/data-gov-integration` verify).**
  - `git diff` across both repos shows no new CSV rows, seeds, `HasData` or JSON fixtures.
  - The BRIDGE tile in the sheet shows 0 + `segment.noData`.
- [ ] **Step 3: Re-run spec §8 end to end** on the local phone map and confirm each line. Record pass/fail in the implement notes.
- [ ] **Step 4: Commit docs (ask first).** `docs: NOTE-PH-MAP-25 route segment map`
