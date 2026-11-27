# SA — Solution — web-rmms-ph-map

> Status: **confirmed** · autoApprove ON · task `task_3f36dd3f` · 2026-11-14T05:20:00.000Z  
> **Cấm** ERP.* · **cấm** invent `PhMap*` / `api/v1/gis-map` · **cấm** Step 4b / migration ở role SA · **cấm** Write MFE/native · **cấm** draw/CRUD P1 · **cấm** Web BFF client base.

| | |
|--|--|
| Feature | `web-rmms-ph-map` |
| Title | Bản đồ số & tra cứu thông tin — Live Gis |
| Role | `sa` |
| packKind | `map` |
| changeScope | `edit_page` |
| formPattern | Mobile Map(+tra cứu RO) Full phone ≤430 · N/A ERP Modal/Slideout · no master write · no draw P1 |
| formType pack | map · screens PH-* · FormMode↔API §2 · filterBar **N/A** |
| domain | **Gis** (`gis`) · cite **Asset** (focus GetById opt) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/ban-do-so` · std `/web-rmms-ph-map` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `http://localhost:5202` · prefix `mobile-bff/api/v1` |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html` |
| real_view_parity | `v1` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Gis / `gis` · DOMAIN-MAP · cite Asset focus |
| API host | reuse GisMapController · Asset `road-assets/{id}` — **no new** controller |
| BFF | Mobile.Bff `gis/*` proxy · GisTiles→MapService · proxy Asset GetById · **proxy only** |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · phone ≤430 |
| Response | Linm.Platform.CommonLib ApiResponse / geojson FeatureCollection |
| Auth perm | shell JWT + tenant · guest → `/dang-nhap?next=/cuc/ban-do-so` |
| Persist | none P1 (RO map) · no-parent-json-field **n/a** |
| Out of pack | draw CRUD · heatmap · Twin · Web BFF · ERP.* · invent PhMap* · `/hoat-dong` map row |

### SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · peer gis map stack | no local Lin* / PhMap clones |
| Map | `/agent-dev-oms-map` R1–R11 · `mfe-map-gis-stack` · peer `web-rmms-gis` | clip MVT · **cấm** OSM.org/Esri client |
| HTTP | apiClient SSOT · Mobile.Bff `:5202` | **cấm** web-bff base |
| BE | Linm.Platform.CommonLib | ApiResponse |
| Auth | shell session · next= rewrite | public `/cuc` + hotline giữ |
| Persist | no-parent-json-field | **none** parent `*Json` inventory |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-map` → **Gis** / `gis` |
| Rationale | Live `gis/geojson|tiles|layers|basemap` · hub phone map · peer `web-rmms-gis` — **không** domain Map mới |
| Cite peers | `web-rmms-gis` overlays/tiles · Asset focus GetById · layout hub `/cuc/thong-tin` |
| API folder | **reuse** Gis + Mobile.Bff GisTiles→MapService · Asset GetById · **no new** entity |
| Route alias | `mfeStdRoute=/web-rmms-ph-map` → product `/cuc/ban-do-so` · đổi `paths.map` **khỏi** `/ban-do` · hub giữ `map`+`mapSub` · **bỏ** `wait` |
| **Cấm** | invent PhMap* · ERP.* · Web BFF client · POST/PUT/DELETE map P1 · draw · mock SSOT |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-map` | Gis | `gis` · Live geojson/tiles/layers/basemap · cite Asset focus · MFE `Linm.Web.RMMS.Mobile` product `/cuc/ban-do-so` · alias `/web-rmms-ph-map` · hub `/cuc/thong-tin` map · **cấm** invent PhMap* · **cấm** `/ban-do` · **cấm** draw/CRUD P1 |

→ resolves **GAP-PH-DOMAIN-MAP** · **GAP-PH-ROUTE-ALIAS** (contract).

## 2. Form data analysis / FormMode ↔ API

Map **không** Modal/Slideout master. Modes = hub Nav + RO map browse + local chrome + auth gate.

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| PH-HUB hub.map | map / mapSub Button/Nav | LOOKUP_STATIC | — | useFormOptions `web-rmms-cuc-public` · **remove** wait |
| PH-HUB path | paths.map | derived | — | → `/cuc/ban-do-so` · **cấm** `/ban-do` |
| PH-01 chrome | navBack · title | LOOKUP_STATIC | — | title=copy `map` |
| PH-02 search | search Text/Search | query | — | `gis/geojson/*?search=` |
| PH-03 mapHost | tiles + overlays | geojson/mvt | Gis reuse | Live BFF |
| PH-04 basemap/legend | chips | config RO / local | — | basemap-config opt · isolate client |
| PH-05 empty/error | toast | derived | — | retry · **cấm** alert |
| PH-06 pin.popup | Feature RO | geojson props | — | no write |
| PH-AUTH | login Navigate | session | — | `next=/cuc/ban-do-so` |
| Leave | LeaveConfirmModal | local dirty search | — | **cấm** native alert |
| DES-GRID / filterBar | — | N/A | — | phone Map |

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 | phone frame ≤430 | — | — | edit_page |
| PH-HUB | hub map row | — | route product | 1 nút only |
| PH-01 | back + title | — | nav hub | dirty→Leave |
| PH-02 | search | API-01/02 `?search=` | filter | copy |
| PH-03 | map host | API-01…05 | — | clip MVT + geojson |
| PH-04 | basemap/legend | API-06 opt | local | isolate |
| PH-05 | toast | — | — | map vẫn mở |
| PH-06 | popup RO | Feature props · API-07 opt focus | — | no invent popup API |
| PH-AUTH | login | session | next= | public `/cuc`+hotline giữ |
| PH-STD | alias | — | — | → product |

## 3. API catalog

Base client: `http://localhost:5202` + `mobile-bff/api/v1` — **không** `web-bff`.

### API-01: GET /api/v1/gis/geojson/all

| | |
|--|--|
| Purpose | Overlay tài sản / all features cho map host |
| Permission | staff JWT (shell) |
| Tenant | X-Company-Id · companyCode |
| Request | query `search?` string |
| Response | GeoJSON FeatureCollection |
| Errors | 503 BFF · network → toast retry · map mở |
| Form surfaces | PH-03 overlay · PH-02 search |
| Field map | `overlay.all` → FeatureCollection → Gis store |
| gates.tz | n/a |
| gates.xco | n/a |
| gates.shared | tenant_keep |
| Context docs | `docs/context/features/web-rmms-ph-map.md` · peer gis |
| Demo HTML | **N/A** |
| Demo JSON | **N/A** — **cấm** mock SSOT |
| data-import | none (Live Gis) |
| Sample | reuse peer gis Live |
| Migration | none |

### API-02: GET /api/v1/gis/geojson/tuyen-duong

| | |
|--|--|
| Purpose | Overlay tuyến đường / corridor |
| Permission | staff JWT |
| Tenant | X-Company-Id |
| Request | query `search?` · `lod?` |
| Response | GeoJSON FeatureCollection |
| Errors | 503 → toast |
| Form surfaces | PH-03 · PH-04 legend |
| Field map | `overlay.route` → FeatureCollection |
| gates.tz / xco | n/a |
| gates.shared | tenant_keep |
| Context / Demo / DI | CTX ph-map · N/A · none |
| Migration | none |

### API-03: GET /api/v1/gis/geojson/incidents (opt)

| | |
|--|--|
| Purpose | Overlay sự cố (peer) |
| Permission | staff JWT |
| Tenant | X-Company-Id |
| Request | query `search?` |
| Response | GeoJSON FeatureCollection |
| Errors | optional fail → hide layer + toast |
| Form surfaces | PH-03 · PH-04 |
| Field map | `overlay.sc` → FeatureCollection |
| gates | n/a · tenant_keep |
| Context / Demo / DI | peer gis · N/A · none |
| Migration | none |

### API-04: GET /api/v1/gis/layers

| | |
|--|--|
| Purpose | Danh sách lớp — toast/sheet P1 |
| Permission | staff JWT |
| Tenant | X-Company-Id |
| Request | — |
| Response | `{ value, label }[]` / layer DTO |
| Errors | 503 → toast |
| Form surfaces | PH-04 |
| Field map | `layers` → layer list |
| gates | n/a · tenant_keep |
| Context / Demo / DI | CTX · N/A · none |
| Migration | none |

### API-05: GET /api/v1/gis/tiles/{layer}/{z}/{x}/{y}.pbf

| | |
|--|--|
| Purpose | MVT tiles clip VN via Mobile.Bff→MapService |
| Permission | staff JWT |
| Tenant | via BFF |
| Request | path layer/z/x/y |
| Response | application/x-protobuf |
| Errors | 503 tile miss → empty tile · map mở |
| Form surfaces | PH-03 |
| Field map | `tiles` → MapLibre source |
| gates | n/a · tenant_keep |
| Context / Demo / DI | CTX · N/A · none |
| Migration | none |

### API-06: GET /api/v1/gis/basemap-config (opt)

| | |
|--|--|
| Purpose | Basemap chip config RO |
| Permission | staff JWT |
| Tenant | X-Company-Id |
| Request | — |
| Response | basemap DTO (clip) — **cấm** OSM.org DTO wire |
| Errors | opt miss → local default clip |
| Form surfaces | PH-04 |
| Field map | `basemap.cfg` → chips |
| gates | n/a · tenant_keep |
| Context / Demo / DI | peer gis · N/A · none |
| Migration | none |

### API-07: GET /api/v1/asset/road-assets/{id} (opt focus)

| | |
|--|--|
| Purpose | Center map trên tài sản khi `?focus=` |
| Permission | staff JWT · Asset read |
| Tenant | X-Company-Id · AllowedCompanyIds |
| Request | path `id` |
| Response | road-asset DTO · Lat/Lng |
| Errors | 404 → toast · map mở |
| Form surfaces | PH-06 focus |
| Field map | `focus` → Lat/Lng center |
| gates.tz | n/a |
| gates.xco | **yes** (GET/{id}) |
| gates.shared | tenant_keep |
| Context / Demo / DI | peer gis FOCUS · N/A · none |
| Migration | none |

**API mới:** none · **entity mới:** none · **POST/PUT/DELETE:** none P1.  
Labels: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN.

## 4. BFF vs API · tenant

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy `gis/*` · GisTiles→MapService · proxy `asset/road-assets/{id}` · auth |
| RMMS.Service.Api | existing Gis + Asset — **no new** PhMap controller |
| web-bff | cite only · **not** Mobile client base |
| x-company-id | required trên Live GET · focus XCO AllowedCompanyIds |

Fail: 503/network → toast + retry · map trống vẫn mở — **cấm** mock · **cấm** `window.alert`.

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| — | reuse Gis + Asset | **none** / Step 4b **skip** at SA |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GeoJSON / scalar DTO only · no write lines |

## 5b. Implement gates (confirm) — REQUIRED

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_get_only` · `sa_shared_table=share_tenant` · 2026-11-14T05:20:00.000Z

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | all API-01…07 — no date / from-to | `/review-timezone-implement` | map RO · no period filter |
| XCO | **get_only** | API-07 GET asset/road-assets/{id} | `/implement-view-cross-company` | AllowedCompanyIds · list overlays n/a |
| SHARE | **tenant_keep** | Gis overlays + Asset road-asset | `/implement-shared-table` | tenant-scoped · không shared master |

## 6. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…06 · PH-HUB · PH-AUTH · PH-PUBLIC · PH-STD | phone ≤430 · LeaveConfirm dirty search · toast no alert |
| Hub | 1 nút `map` → `/cuc/ban-do-so` · giữ map+mapSub · bỏ wait · **cấm** `/ban-do` |
| `/hoat-dong` | **no-op** — không thêm PH-map row |
| Map | `/agent-dev-oms-map` R1–R11 · peer gis stack · Fit clip · popup-only click |
| DES-GRID / LinErpListFilterBar | **N/A** |
| Route | product `/cuc/ban-do-so` · alias `/web-rmms-ph-map` |

## 7. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — DOMAIN-MAP row `web-rmms-ph-map` → Gis |
| GAP-PH-ROUTE-ALIAS | **resolved** (contract) — alias std → `/cuc/ban-do-so` · Dev đổi `paths.map` |
| NOTE-HOAT-DONG | **closed** — no-op · cấm invent |
| NOTE-PEER | **cite** — peerStdUrl gis · reuse Live APIs |
| NOTE-SCOPE | **closed** — edit_page Mobile · 1 nút hub |

## Confirm

`solution_confirm=approve` (autoApprove ON) · gates confirmed · **cấm** Dev trước confirmed — **PASS**.

## Handoff → Team lead

| Field | Value |
|-------|-------|
| API ids | API-01…07 |
| Form↔API | §2–§3 |
| Gates | TZ=n/a · XCO=get_only · SHARE=tenant_keep |
| Context · Demo · data-import | CTX ph-map · Demo N/A · DI none |
| Migrations | none |
| DOMAIN-MAP | Gis row `web-rmms-ph-map` |
| Route | product `/cuc/ban-do-so` · std `/web-rmms-ph-map` |
| Next | `/agent-team-lead` · devSlash=`/agent-dev-oms-map` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa |
| skillVersion | 2026.09.05.03 |
| schemaVersion | 1 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.09.25.2 |
| contentHash | sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e |
| generatedAt | 2026-11-14T05:20:00.000Z |
| versionGate | ok |
| solution_confirm | approve |
