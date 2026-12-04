# Real-data bind — tai-san-thu-thap (mobile)

| | |
|---|---|
| feature | `tai-san-thu-thap` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_0f3a9d7f` |
| at | `2026-11-19T20:00:00.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Asset + Integration · `RoadAssetsMobileController` POST + init |
| bffAlign | khớp `tai-san-thu-thap-bff-endpoints.md` · POST create + catalogs |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` (create) | `RoadAssetsController` POST · URL-MAP `/tai-san/thu-thap` · `AssetCollectPage.tsx` · BFF table | — | LOOKUP `error.create` toast |
| `api` (init) | GET `asset/road-assets/init-data` · statuses | fallback `STATUS_FALLBACK` | LOOKUP `error.loadLookups` |
| `api` (types) | GET `integration/asset-types` | empty select | same loadLookups |
| `api` (routes) | GET `integration/road-routes/search` | no match → `--` | loadLookups / inline |
| `api` (prefill opt) | GET `patrol/sessions` | skip prefill | ignore fail |
| `device` (gps) | geolocation → Lat/Lng | deny on submit | LOOKUP gps* + `error.gpsRequired` |
| `device` (photos) | local files | require ≥1 UI | LOOKUP `error.photosRequired` · media POST **GAP** |
| `catalog` (labels) | `lookupStatic.ts` `ASSET_COLLECT_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-collect')` | — | — |
| `derived` (auth) | `hasAccessToken()` · guest → `paths.home` | — | Navigate home/login |
| `seedCite` | DB Asset domain after POST | empty form OK | Dev/QA seed catalogs nếu AC cần |

**CTX:** `docs/context/features/tai-san-thu-thap.md` · peer `asset-collect.md` · `web-rmms-asset-collect.md`. **Cấm** invent form mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Thêm tài sản thủ công | Text | LOOKUP `title` | **—** | — | yes | gap |
| name | Tên tài sản | TextInput | LOOKUP `field.name` | POST → `Name` | `Name` | yes | gap |
| type | Loại tài sản | Select | asset-types | GET types → POST `Type` | `Type` | yes | gap |
| route | Tuyến đường | SearchInput | road-routes | GET search → POST `Route` | `Route` | yes | gap |
| kmFrom | Km từ | TextInput | LOOKUP `field.kmFrom` | POST → `KmFrom` | `KmFrom` | yes | gap |
| kmTo | Km đến | TextInput | LOOKUP `field.kmTo` | POST → `KmTo` | `KmTo` | yes | gap |
| status | Tình trạng | Select | init-data | GET init → POST `Status` | `Status` | yes | gap |
| lat/lng | Vị trí định vị | Text RO | LOOKUP `field.gps*` | device → POST Lat/Lng | `Lat`/`Lng` | yes | gap |
| photos | Ảnh (thiết bị) | PhotoRow | LOOKUP `field.photos*` | local only | — (media GAP) | yes | gap |
| source | — | — | const | POST `manual` | `Source` | yes | gap |
| btnSubmit | Lưu | Button | LOOKUP `action.submit` | POST `asset/road-assets` | body | yes | gap |
| btnCancel | Hủy | Button | LOOKUP `action.cancel` | **—** nav hub | — | yes | gap |
| errBanner | … | Banner | LOOKUP `error.*` | **—** after attempt | — | yes | gap |
| toastOk | Đã tạo {code} | Toast | LOOKUP `toast.created` | after POST 200 | `code` | yes | gap |
| toastFail | Không tạo… | Toast | LOOKUP `error.create` | after POST fail | — | yes | gap |
| leave | Huỷ thay đổi? | Modal | LOOKUP `leave.*` | **—** | — | yes | gap |

**write field** = CreateRoadAssetRequest. §B path **khớp** BFF table — **không** invent resource · media POST = GAP.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_COLLECT_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-asset-collect')` | file cite | Dropdown cứng copy khác page |
| asset-types | GET `integration/asset-types` | Integration DB | invent type list hardcode SSOT |
| road-routes | GET `integration/road-routes/search` | Integration DB | `ROAD_ROUTE_SEED` |
| statuses | GET `asset/road-assets/init-data` | BE StatusOptions · fallback file | invent status codes |
| road-assets create | POST `asset/road-assets` | Asset domain | in-app fake success |

## §D — Map / vẽ

`map: none` trên slug. GPS = text Lat/Lng only — **không** bind map engine trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| form fields | local + catalogs | user edit | GET catalogs · POST create | AC-* |
| `validationAttempted` | local | first submit | — | banner + inline |
| `saving` | local | during POST | POST | disable CTA |
| GPS status | device | retry / deny | — | AC-07 |
| photos local | device | add/remove | — | AC-08 · media GAP |
| Offline / fail | — | network | — | toast · **cấm** fake 200 |
| Created entity | POST response | server Code | POST | toast · nav hub |

`progress: none` lifecycle entity — create-once sheet.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = catalogs thật · POST create thật · Pattern B · GPS · photos local» · AC auth/leave/empty |
| Design | control-map khớp §B · dual iOS/Android · **không** invent Excel/AI |
| SA | **không** migration create · giữ path `asset/road-assets` · media GAP optional Step 4b later · data_analy **cấm** migration |
| Dev iOS+Android | **cấm** mock form SSOT · load BFF · Pattern B · GPS · local photos · POST |

## § Empty / fail

| Case | UI |
|------|-----|
| Catalogs fail | LOOKUP `error.loadLookups` + retry · status fallback ok |
| Route 0 match | display `--` · route invalid on submit |
| Network / 4xx POST | toast `error.create` · giữ form · **cấm** fake ok |
| GPS deny | báo lúc submit · LOOKUP gpsDeny / gpsRequired |
| Photos 0 | Pattern B `error.photosRequired` |
| Offline | error path · không ship hardcode success |
| Guest | Empty + Đăng nhập · không GET/POST |

## Cấm

- Watermark / «bản Gói N»  
- Fake success khi POST fail  
- Invent mobile-only path `asset-collect` / Finance `assets`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Ship `demoItems` khi BFF live (**GAP-MOB-REAL-02**)  
- Gõ tay Lat/Lng · invent media POST path P1  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T20:00:00.000Z` |
| contentHash | sha256:tstt-rd-20261119a |
| versionGate | ok |
| taskId | `task_0f3a9d7f` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
