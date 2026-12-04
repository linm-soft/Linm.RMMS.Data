# SA — Solution — ban-do (mobile map · Bản đồ)

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| title | [Mobile] Bản đồ · BY-URL `/ban-do` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_5ab44015`) |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **map** · `#sc-ban-do` `DES-MOB-BD` · OMS R1–R11 · **cấm** Kind A–G web / Grid / Report / invent tab |
| thisAction | **Bản đồ** only · VN route owner · **cấm** gộp list / draw / heatmap / Twin / patrol-map (`GAP-MOB-ACT-01/02`) |
| domain | **Gis** overlay + tiles + **Asset** focus GetById · **cấm** invent `api/v1/ban-do` / `BanDoController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| peer | `gis-map` — **reuse** cùng overlay/focus APIs · **không** fork DTO · ban-do = VN route owner |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-ban-do` · `task_47b74d1d` |
| prior · po | **confirmed** · `po/requirement.md` · `task_2bbead93` |
| prior · data_analy | **confirmed** · `_data-analy/ban-do-*.md` · contentHash `sha256:70f091f5b9e1d037889d47fc0a2cdee96b53eda1791634b41ae2e44d8f7e7689` · bffContentHash `sha256:gis-proxy-tiles-passthrough-20261118` · `task_b71109b8` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| version_mismatch_action | **recheck_new** — stamp SSOT workflow `2026.11.18.1` · rules `2026.11.15.2` · agent-sa-mobile align prior packs |
| versionGate | `rechecked` |
| taskId | `task_5ab44015` |
| confirmedBy | agent autoApprove · `task_5ab44015` |
| updatedAt | `2026-11-18T16:50:00.000Z` |

**Cấm:** invent `api/v1/ban-do` · invent path ngoài BFF table · fork DTO · DbContext trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · WebView HTML Leaflet-as-app · system `UIAlert` / `AlertDialog` · fake lat/lng / fake TS-*/SC-* khi API OK · pin từ `incident/incidents` · ship hardcode pins khi BFF live (`GAP-MOB-REAL-02`) · OSM.org / Esri / Google tile CDN trên prod (`GAP-MAP-GIS-COMMON-01`) · watermark · Write MFE/native ở role SA · Step 4b / migration / e2e ở role này · gộp sibling (`GAP-MOB-ACT-01/02/07`) · re-scan demo · `localhost` / LAN IP store listing (`GAP-SA-STORE-01`) · claim iPad family `1`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety · `/agent-dev-oms-map` R1–R11 (clip MVT · Fit clip · popup-only click).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **Gis** `GisMapController` + MapService tiles · **Asset** `RoadAssetsController.GetById` |
| API downstream | `GET api/v1/gis/geojson/{layer}` · `GET api/v1/gis/tiles/...` · `GET api/v1/asset/road-assets/{id}` live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all · `GisTilesController` tiles → `ApiBase` |
| App | iOS MapKit/MVT + Android MapView clip tiles · base `{BffBase}/mobile-bff/api/v1` · **cấm** URLSession/OkHttp trong View |
| Overlay P1 | Appear: parallel GET `gis/geojson/all` · `gis/geojson/incidents` · `gis/geojson/tuyen-duong` |
| Basemap P1 | Clip MVT via `gis/tiles/{layer}/{z}/{x}/{y}.pbf` · chips **Tiêu chuẩn** / **Vệ tinh** · **cấm** OSM.org |
| Focus P1 | Nav args `id` → `GET asset/road-assets/{id}` · center `Lat`/`Lng` |
| Legend / fit | **local** client isolate + Fit · **không** API bắt buộc |
| Search (iOS) | local filter pins **hoặc** `?search=` trên geojson · **cấm invent** dedicated search API |
| Lớp (iOS) | toast P1 · `GET gis/layers` sheet **P2** |
| Clusters | `GET gis/clusters` optional viewport / z≤8 · **không** invent |
| Offline | GET fail / empty → demo OMS pins + corridor · `LinmToast` · map **vẫn mở** · **không** OfflineQueue P1 |
| Persist BE mới | **không** — GIS GET + tiles + Asset GetById **DONE** · Step 4b **N/A** |
| Sibling | peer `gis-map` reuse APIs · Android list nav · **cấm** re-own / enqueue |
| Out of pack | draw CRUD · heatmap PCI · Cesium Twin · invent tab · `incident/incidents` pin |

### Route decision

| | Choice |
|--|--------|
| Slug | `ban-do` → **map** · owner `#sc-ban-do` `DES-MOB-BD` · BY-URL `/ban-do` GisMapPage |
| App prefix | `mobile-bff/api/v1` |
| App path overlay TS | `GET gis/geojson/all` — isolate `ts` client |
| App path overlay SC | `GET gis/geojson/incidents` — **cấm** `incident/incidents` pin |
| App path corridor | `GET gis/geojson/tuyen-duong` (`lod=corridor`) |
| App path tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` — clip basemap |
| App path focus | `GET asset/road-assets/{id}` — center Lat/Lng |
| App path optional | `GET gis/layers` (P2) · `GET gis/basemap-config` · `GET gis/clusters` · `?search=` |
| Downstream | existing `GisMapController` + `GisTilesController` + `RoadAssetsController` · **không** dedicated mobile controller |
| GPS device | **N/A P1** — center từ API / nav args · deny GPS **không** chặn map |
| Step 4b | **N/A** — endpoints live · **cấm** SA chạy `/new-endpoint` / `/database-migration` |
| Rationale | BFF table + peer gis-map · same Gis/Asset · ban-do VN owner · no invent path |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` + `GisTilesController` | **cấm** `BanDoController` local trên BFF |
| BE HTTP Gis | `GisMapController` `[Route("api/v1/gis")]` | live geojson · layers · basemap · tiles |
| BE HTTP Asset | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` | live `GET {id}` |
| Response DTO geojson | `GisGeoJsonFeatureCollection` / `GisGeoJsonFeature` | Point/LineString · `properties.*` |
| Response DTO focus | `RoadAssetDto` | `Lat` · `Lng` · code/name/route/km |
| HTTP app | `ApiClient` iOS · Retrofit Android | **cấm** VM→raw HTTP |
| Kit chrome | `LinmTopBar` · `LinmChip` · `LinmToast` · `LinmTabBar` shell | **cấm** invent `LinmMap` kit |
| Map host | feature MapKit / MapView + clip tiles · OMS R1–R11 | **cấm** WebView HTML · **cấm** OSM.org |
| Persist | no-parent-json-field | map **không** ghi inventory JSON parent |
| Peer | `gis-map` | **reuse** API catalog · dual chrome pattern · **không** fork |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | GET geojson / tiles / GetById — **không** DATE form filter | `/review-timezone-implement` | header `X-Timezone` interceptor chung |
| XCO | **xco_na** | map overlay + focus current-tenant · **không** View catalog cross-company UI | `/implement-view-cross-company` | Bearer + `X-Company-Id` giữ interceptor |
| SHARE | **share_tenant** | reuse Gis inventory + RoadAssets **DONE** · **không** shared-table new | `/implement-shared-table` | **cấm** assume new table |
| Offline | **no queue** · map **vẫn mở** | GET fail → demo OMS + toast | offline-sync | **cấm** full-screen block · **cấm** fake 200 |
| GPS | **n/a device P1** | focus Lat/Lng từ GetById / nav | — | deny device GPS **không** chặn map |
| Camera | **n/a** | — | — | |
| Push | **n/a** | — | — | |
| Store | **N/A** signup | map không signup/xóa TK | GAP-SA-STORE-01 | **cấm** `localhost` / LAN listing · family `1` **cấm** iPad claim |
| OMS | R1–R11 | clip MVT · Fit clip · popup-only · host→bar | `/agent-dev-oms-map` | **cấm** OSM.org/Esri DTO wire |

AskQuestion (autoApprove=ON · không chờ board): `be_repo_confirm=approve` · `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_tenant` · `solution_confirm=approve` · `version_mismatch_action=recheck_new` · `2026-11-18T16:50:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — reuse Gis seed/inventory + `rmms_road_assets` |
| API shape | GeoJSON FeatureCollection + RoadAssetDto scalars + MVT tiles |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |
| TZ / XCO / SHARE | **tz_na** · **xco_na** · **share_tenant** |

---

## Live vs delta (audit 2026-11-18)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/gis/geojson/all` | `GisMapController.GetGeoJson` | **Giữ** · overlay TS |
| `GET …/gis/geojson/incidents` | same · layer incidents | **Giữ** · overlay SC · **GAP-MOB-GIS-SC-01** |
| `GET …/gis/geojson/tuyen-duong` | corridor LineString | **Giữ** · hành lang |
| `GET …/gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` / MapService | **Giữ** · clip Tiêu chuẩn/Vệ tinh |
| `GET …/gis/layers` | live | toast P1 · sheet **P2** |
| `GET …/gis/basemap-config` | live | optional · **cấm** wire OSM/Esri DTO lên app |
| `GET …/gis/clusters` | live | optional viewport / z≤8 |
| `gis/heatmap/pci` · `gis/drawings*` | live web | **OUT** P1 |
| `GET …/asset/road-assets/{id}` | `RoadAssetsController.GetById` | **Giữ** · focus center |
| `GET incident/incidents` | live list | **Không gọi** pin |
| `api/v1/ban-do` | **không** | **Cấm** tạo |
| Native `#sc-ban-do` | Design dual proto BD-00..08 | **DELTA UI** MapKit/MapView + bind §B |

---

## API catalog (app paths — `{BffPrefix}`)

### API-01: GET gis/geojson/all

| | |
|--|--|
| Purpose | Overlay pin tài sản (TS) |
| Permission | existing Gis read |
| Tenant | X-Company-Id |
| Request | query: `bbox` · `search` · `route` · `lod` · `skip` · `take` · pci* |
| Response | GeoJSON FeatureCollection · Point · `properties.code/name/route/km/layer` |
| Errors | 401 · 403 · empty → demo fallback + toast |
| Form surfaces | `#sc-ban-do` mapHost · overlayTs · BD-03 |
| Field map | pin ← geometry · popup ← properties.* |
| BFF | proxy catch-all |
| Migration | none |
| gates | tz_na · xco_na · share_tenant |

### API-02: GET gis/geojson/incidents

| | |
|--|--|
| Purpose | Overlay pin sự cố (SC) · **cấm** `incident/incidents` |
| Permission | existing Gis read |
| Request | same geojson query + `status` · `incidentType` · `severity` · date range |
| Response | GeoJSON FeatureCollection · `properties.layer=incidents` |
| Form surfaces | overlaySc |
| BFF | proxy |
| Migration | none |

### API-03: GET gis/geojson/tuyen-duong

| | |
|--|--|
| Purpose | Hành lang polyline |
| Request | optional `lod=corridor` |
| Response | LineString features |
| Form surfaces | corridor · lgCorridor (iOS) |
| BFF | proxy |
| Migration | none |

### API-04: GET gis/tiles/{layer}/{z}/{x}/{y}.pbf

| | |
|--|--|
| Purpose | Clip basemap MVT · Tiêu chuẩn / Vệ tinh / boundaries / mask |
| Permission | existing Gis tiles |
| Request | path layer · z/x/y |
| Response | protobuf tile bytes |
| Form surfaces | baseStd · baseSat |
| BFF | `GisTilesController` |
| Migration | none |
| Note | **cấm** OSM.org / Esri / Google CDN |

### API-05: GET asset/road-assets/{id}

| | |
|--|--|
| Purpose | Focus pin center từ detail entry |
| Permission | existing Asset read |
| Request | path `{id}` |
| Response | `RoadAssetDto` · `Lat` · `Lng` · code/name/route/km |
| Form surfaces | focusPin |
| BFF | proxy |
| Migration | none |
| Note | thiếu coords → fit all · **cấm** fake |

### API-06: GET gis/geojson/*?search= (optional)

| | |
|--|--|
| Purpose | iOS search overlay · **hoặc** local filter |
| Form surfaces | searchHint (iOS P1 only) |
| Note | **cấm invent** dedicated search API |

### API-07: GET gis/layers (P2)

| | |
|--|--|
| Purpose | Layer catalog sheet · toast P1 only |
| Form surfaces | navLayers (iOS) |
| BFF | proxy |

### API-08: GET gis/basemap-config (optional)

| | |
|--|--|
| Purpose | optional config · **cấm** wire OSM/Esri DTO lên prod chips |
| Form surfaces | basemap chrome |
| BFF | proxy |

### API-09: GET gis/clusters (optional)

| | |
|--|--|
| Purpose | viewport clusters z≤8 |
| Form surfaces | mapHost dense zoom |
| BFF | proxy |
| Note | không bắt buộc appear P1 nếu geojson đủ |

Query geojson (reuse BE): `bbox` · `pciMin` · `pciMax` · `search` · `route` · `lod` · `skip` · `take` · `status` · `incidentType` · `severity` · `fromDate` · `toDate`.

---

## FormMode ↔ API (REQUIRED)

| FormMode / surface | Method/Path | Notes |
|--------------------|-------------|-------|
| Map View · overlayTs | `GET gis/geojson/all` | appear parallel |
| Map View · overlaySc | `GET gis/geojson/incidents` | **GAP-MOB-GIS-SC-01** |
| Map View · corridor | `GET gis/geojson/tuyen-duong` | load khi «Tất cả» cả hai OS |
| Map View · basemap | `GET gis/tiles/...` | Tiêu chuẩn / Vệ tinh clip |
| Map View · focus | `GET asset/road-assets/{id}` | nav args id |
| Map View · search (iOS) | local / `?search=` | Android **không** P1 |
| Map View · Lớp (iOS) | toast · `gis/layers` P2 | Android **Danh sách** local nav |
| Create/Edit/PATCH | **n/a** | map view-only · **cấm** invent write |
| FormMode typed CRUD | **N/A** | packKind=map |

### Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-ban-do` map | nav · map · chips · pins · toast | query Gis geojson/tiles + Asset GetById | **không** form entity |

### Field map (ui → dto → store)

| uiField | Label VN | dtoField / wire | GET / write | Notes |
|---------|----------|-----------------|-------------|-------|
| mapHost | Bản đồ | — | appear = geojson ×3 + tiles | MapKit/MapView · **cấm** WebView |
| overlayTs | Pin TS | Point · `properties.*` | `GET gis/geojson/all` | isolate `ts` |
| overlaySc | Pin SC | Point · layer=incidents | `GET gis/geojson/incidents` | **cấm** incident list |
| corridor | Hành lang | LineString | `GET gis/geojson/tuyen-duong` | |
| focusPin | Focus | `RoadAssetDto.Lat/Lng` | `GET asset/road-assets/{id}` | thiếu → fit all |
| searchHint | Tìm… | local / `?search=` | iOS only | **cấm invent** |
| baseStd / baseSat | Tiêu chuẩn / Vệ tinh | MVT tiles | `GET gis/tiles/...` | **cấm** OSM.org |
| fitAll | Toàn tuyến | local camera | — | Fit clip / overview |
| lg* | Legend | local show/hide | — | corridor chip **iOS only P1** |
| navLayers | Lớp | toast / layers P2 | iOS | |
| navList | Danh sách | local nav | Android | |
| toastErr | Lỗi | — | fail path | map vẫn mở |

**Cấm** invent DTO / fork properties keys / pin từ IncidentDto.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| Back | pop shell / hub | cùng slug |
| Android Danh sách | local list nav | peer reuse · **cấm** invent ban-do list API |
| iOS Lớp | `LinmToast` Lớp… | cùng slug · sheet P2 |
| Basemap / legend / fit / search | local | cùng slug · **cấm** enqueue |
| Focus entry | push + asset id | `shared_action` · reuse GetById |

**Cấm** start sibling pending (`GAP-MOB-ACT-06`) · enqueue chrome/GET (`GAP-MOB-ACT-07`) · `UIAlert` / `AlertDialog`.

---

## Dual chrome (PO+Design chốt — SA giữ)

| Zone | iOS | Android |
|------|-----|---------|
| Trailing | **Lớp** toast P1 | **Danh sách** → list |
| Search | overlay glass P1 | **không** P1 |
| Legend Hành lang | chip **có** | chip **không** (corridor vẫn load khi Tất cả) |
| Basemap | Tiêu chuẩn · Vệ tinh · Fit | same |

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-MOB-GIS-SEARCH-01 | iOS local/`?search=` · Android không · **cấm invent** search API |
| GAP-MOB-GIS-LAYER-01 | dual chrome · sheet layers **P2** |
| GAP-MOB-GIS-CORRIDOR-LEGEND-01 | iOS chip · Android không chip P1 |
| GAP-MOB-GIS-SC-01 | SC = **chỉ** `gis/geojson/incidents` |
| GAP-MOB-GIS-FOCUS-01 | GetById center · thiếu Lat/Lng → fit all · **cấm** fake coords |
| GAP-MAP-GIS-COMMON-01 | clip MVT tiles · **cấm** OSM.org/Esri/Google CDN |
| GAP-MOB-REAL-01/02 | §B bind live · demo fallback chỉ fail/empty |
| GAP-MOB-ACT-01/02 | **none** — 1 map · không gộp list/draw |
| GAP-MOB-ACT-05 | kit chrome reuse · map = feature composition |
| GAP-MOB-ACT-06/07 | không start/enqueue sibling chrome |
| GAP-TAB-01 | Tab shell giữ · **cấm** invent tab trên map |
| GAP-SA-STORE-01 | **cấm** localhost/LAN listing · **cấm** iPad claim |
| GAP-MOB-BFF-01 | **không** hàng mới — Gis + tiles + Asset live đủ |
| Step 4b / T-BE-* | **N/A** |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/BanDo/*` (hoặc Map alias) | `presentation/feature/ban_do/*` |
| Map | MapKit/MVT + overlays · OMS R1–R11 | MapView clip tiles + overlays |
| Use case | `LoadGisOverlayUseCase` · `FocusRoadAssetUseCase` · tile loader | same · **reuse** peer gis-map usecase nếu đã có |
| State | overlays · isolate · basemap · focusId · toast · loading | same |
| DI | `AppContainer` wire VM | Hilt VM |
| Nav args | optional `assetId` | same |
| Offline | appear try live → demo OMS + toast | same |
| Dev slash | `/agent-dev-ios` + `/agent-dev-android` (+ `/agent-dev-oms-map`) | same |

**Cấm** WebView HTML · watermark · hardcode production pins khi live OK · OSM.org.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do` / **`map`** |
| solution_confirm | **approve** |
| FormMode↔API | Map View → API-01..05 (+06..09 opt) · Create/Edit **n/a** |
| entity / migration | **none** · reuse Gis + RoadAssets |
| TZ / XCO / SHARE | **tz_na** · **xco_na** · **share_tenant** |
| BFF | `gis/geojson/*` · `gis/tiles/*` · `asset/road-assets/{id}` (+ opt layers/basemap/clusters/search) · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-BAN-DO` · `T-AND-BAN-DO` · `T-KIT` **n/a** · `T-BE` **n/a** |
| Kit | reuse chrome dual — map composition · **không** `implement_kit` LinmMap |
| Nav | dual chrome Lớp/search/Hành lang (iOS) · Danh sách (Android) |
| Verify (Dev) | iOS `xcodegen` + `xcodebuild` · Android `assembleDebug` · BFF `dotnet build` — **cấm** ở SA |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl / e2e ở SA |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:50:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:70f091f5b9e1d037889d47fc0a2cdee96b53eda1791634b41ae2e44d8f7e7689 |
| bffContentHash | sha256:gis-proxy-tiles-passthrough-20261118 |
| realDataContentHash | (cite `_data-analy/ban-do-real-data.md`) |
| actionTreeContentHash | (cite `_data-analy/ban-do-action-tree.md`) |
| taskId | `task_5ab44015` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=rechecked -->
