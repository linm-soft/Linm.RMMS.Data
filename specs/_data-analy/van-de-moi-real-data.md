# Real-data bind — van-de-moi

| | |
|---|---|
| feature | `van-de-moi` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Incident + Patrol + Integration + Gis + File/AiVision capture |
| changeScope | `new_page` |
| taskId | `task_6774490f` |
| status | **confirmed** |
| packKind | `sheet` |
| generatedAt | `2026-11-20T07:35:53.000Z` |

Skill: `example/real-data-bind.md` · **GAP-MOB-REAL-01** · **GAP-MOB-VDM-*** · peer **GAP-MOB-FIELD-SESS-01** / **PA-SESS-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` asset-types | `GET integration/asset-types` | empty grid + copy | banner + Retry · **cấm** fake types |
| `api` checklist | `GET incident/checklist?assetTypeCode=` | empty chk · mô tả * | toast/banner · **cấm** invent lines |
| `api` init-data | `GET incident/incidents/init-data` | fallback lookup keys | toast · keep static keys |
| `api` sessions | `GET patrol/sessions` | empty stamp + toast no active | toast fail · **cấm** itemsOrDemo |
| `api` gis street | `GET gis/streets/search` | giữ chainage/GPS | silent/keep · **cấm** fake street |
| `api` create | `POST incident/incidents` | — | toast · offline queue |
| `api` image-marks | `POST incident/image-marks` | skip nếu no pin | non-blocking |
| `api` files/uploads | capture peer | — | toastFail · **cấm** fake mediaId |
| `geo` | Device GPS | deny → `DES-MOB-GPS-DENY` | timeout toast · **cấm** fake |
| `catalog` kind/severity | lookup OMS / init-data | — | **cấm** hardcode VN ngoài fallback |
| `derived` title | asset + kindTitle | — | — |

## §B — Bind field (HARD · khớp BFF)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| assetSearch/grid | loại TS | Text search / Grid | `asset-type` | GET `integration/asset-types` | AssetLabel / pick | gap | yes |
| identify | Đã/Chưa xác định | Radio | — | local | UNIDENTIFIED | gap | yes |
| kindPills | Loại ghi nhận | PillSelect | kind | local → Create | `IncidentType` / `Kind` | gap | yes |
| checklist | Hạng mục | TunnelCheck | checklist | GET `incident/checklist` | `Checks` · Description | gap | yes |
| photos | Ảnh hiện trường | PhotoRow | — | files/uploads · INC-CAP | `MediaIds` · `Pins` | gap | yes |
| chainage | Tuyến/Km | RouteChainageField | — | local + GIS near | `RouteName` · `KmStart/End` | gap | yes |
| sessionStamp | Ca / tuyến | ListRow RO | — | GET `patrol/sessions` live-only | Route/PatrolType stamp | gap | yes |
| streetHit | (hidden) | — | — | GET `gis/streets/search` | RouteName assist | gap | yes |
| assignee | Nhân viên | Text RO | — | profile actor | `AssigneeCode/Name` | gap | yes |
| gpsLock | Định vị | GpsBar | — | Device | `HasGps` · Lat/Lng | gap | yes |
| severity | Mức độ | Select | severity | lookup / init-data | `Severity` | gap | yes |
| description | Mô tả | Textarea | — | local | `Description` | gap | yes |
| resolvedOnSite | Đã giải quyết… | Checkbox | — | local | Status / note | gap | yes |
| onSiteResult | Kết quả | Textarea | — | local | Description sidecar | gap | yes |
| btnCreate | Tạo vấn đề | PrimaryButton | — | POST `incident/incidents` | CreateIncidentRequest | gap | yes |
| imageMarks | (post) | — | — | POST `incident/image-marks` | Pin marks | gap | yes |

§B path **khớp** `van-de-moi-bff-endpoints.md` — **không** invent `van-de`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `asset-type` | GET `integration/asset-types` | AK32 / Integration | demo-only dropdown |
| kind pills | closed by asset | lookup `incident.kind.*` | invent loại |
| severity | lookup / init-data | `low\|medium\|high\|critical` | invent enum |
| checklist | GET `incident/checklist` | BE by assetTypeCode | invent checklist API ngoài path |
| sessions | **live GET only** | — | **`itemsOrDemo` / demoToday** |

## §D — Map / vẽ

`map: none` trên form · INC-CAP / FieldImageView pin-geo = peer `anh-vi-tri` · street/route near = GIS assist · **cấm** invent map CRUD.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| pick → form | local | user | — | screen |
| Incident Status | `rmms_incidents` | Create | POST | toast · → detail/list |
| Offline draft | local queue | Create fail | offline | toast nháp |
| Session bind | patrol sessions | bootstrap | GET | sessionStamp · live-only |
| Media | File/AiVision | capture | files/uploads | PhotoRow / INC-CAP |
| Pins | image-marks | after create | POST marks | sidecar |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD sheet `/van-de/moi` · pick+form+Create · live sessions · dual Design · reviewUrl |
| Design | zones INC-N · INC-CAP · DES-MOB-INC-FORM · INC-KIND · GPS-DENY · dual proto |
| SA | reuse Incident Create · checklist GET · GIS street · **không** Step 4b analy |
| Dev iOS+Android | BY-URL owner · same BFF · INC-CAP / anh-vi-tri · peer incident-create / phan-anh keep |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title chrome | Ghi sự cố |
| Kind | Hư/Hỏng |
| Asset | (pick) · hoặc Chưa xác định |
| Session | QL.1 · Km … · Tuần đường — **chỉ prototype** |
| GPS | Đã chốt · ±n m |
| Toast ok | Đã tạo vấn đề |
| Toast sessions | Không có ca đang tuần / Không tải được ca tuần |

## § Cấm

- Watermark / «bản Gói N»
- Fake lat/lng · invent `van-de` / `van-de-moi` path
- `itemsOrDemo` / demo tuyến khi GET sessions fail
- Excel / export toolbar trên pack sheet
- Gộp `phan-anh` / `chup-hien-truong` / `camera-tuan` / list `van-de`

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T07:35:53.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-moi-real-data-20261120 |
| ctxHash | sha256:van-de-moi-ctx-20261120 |
| demoHash | sha256:van-de-moi-demo-NA |
| taskId | `task_6774490f` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
