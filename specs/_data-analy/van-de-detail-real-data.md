# Real-data bind — van-de-detail

| | |
|---|---|
| feature | `van-de-detail` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Incident (+ File photos optional) |
| changeScope | `new_page` |
| taskId | `task_6ce155ad` |
| status | **confirmed** |
| packKind | `sheet` |
| generatedAt | `2026-11-20T11:11:48.000Z` |

Skill: `example/real-data-bind.md` · **GAP-MOB-REAL-01** · **GAP-MOB-VDD-***

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` detail | `GET incident/incidents/{id}` | Empty 404 · back `van-de` | banner + Retry · **cấm** ship mock SSOT |
| `api` close | `POST incident/incidents/{id}/close` | — | toast fail · **cấm** fake 200 |
| `api` files | `GET files/{id}/object` optional | omit photo | toast/skip · **cấm** fake media |
| `derived` | Status/Severity → VN labels | raw | **cấm** invent catalog API |
| `geo` | DTO `Lat`/`Lng` · HasGps | chip «Chưa có định vị» | **cấm** fake coords · GAP-MOB-VDD-GPS-01 |
| `catalog` | lookup static severity/status | — | **cấm** hardcode ngoài fallback keys |

## §B — Bind field (HARD · khớp BFF)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| code | Mã | Text hero | — | GET `{id}` → `Code` | — | gap | yes |
| statusBadge | Trạng thái | Badge | — | `Status` | — | gap | yes |
| rowType | Loại | ListRow | — | `Title` · `IncidentType` | — | gap | yes |
| rowRoute | Tuyến | ListRow | — | `RouteName`/`RouteCode` | — | gap | yes |
| rowKm | Km | ListRow | — | `KmStart`/`KmEnd` | — | gap | yes |
| rowSeverity | Mức | ListRow | severity | `Severity` | — | gap | yes |
| rowGps | Định vị | Chip + coords | — | `HasGps` · `Lat`/`Lng` | — | gap | yes |
| rowDiscoverer | Người phát hiện… | ListRow | — | reporter/discoverer | — | gap | yes |
| rowPhone | Số điện thoại | Tel | — | `ReporterPhone` | — | gap | yes |
| rowWhen | Thời gian | Datetime | — | `RequestedAt`/`CreatedAt` | — | gap | yes |
| rowChecks | Hạng mục… | Multiline | — | `Checks[]` | — | gap | yes |
| rowDesc | Mô tả | Multiline | — | `Description` | — | gap | yes |
| rowResult | Kết quả | Multiline | — | `OnSiteResult` | — | gap | yes |
| photos | Ảnh | Gallery RO | — | `MediaIds` · `Pins` · files | — | gap | yes |
| btnChat | Trao đổi | PeerButton | — | nav trao-doi | — | n/a | yes |
| btnEstimate | Ước lượng | PeerButton | — | nav uoc-luong | — | n/a | yes |
| btnAssign | Giao việc xử lý | PeerButton | — | nav cong-viec | — | n/a | yes |
| btnClose | Đóng sự cố | PrimaryButton | — | POST `…/close` | `CloseIncidentRequest` | gap | yes |

§B path **khớp** `van-de-detail-bff-endpoints.md` — **không** invent `van-de`.

### Display rules

| Line | Rule |
|------|------|
| code | `Code` \|\| id.slice(0,8) |
| status | `incidentStatusLabel(Status)` |
| type | `"{Title} · {IncidentType}"` · thiếu → `—` |
| route/km | shownRouteName · chainage · **cấm** fake |
| severity | severity label map |
| gps | HasGps \|\| coords → «Có định vị» + lat/lng · else «Chưa có định vị» · tap → map focus |
| when | ICT · empty `—` |
| close | 200 → toast «Đã đóng sự cố» · refresh · disable nếu closed/completed |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| severity/status display | derived DTO + lookup | `INCIDENT_LOOKUP_STATIC` | invent status catalog API |
| assign people | — | nav cong-viec | invent assign picker trên detail |

## §D — Map / vẽ

`map: none` trên surface detail — GPS open → `van-de?view=map&focus=` · photos pin = RO capture view. **Cấm** sửa định vị · **cấm** invent map CRUD.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Detail payload | GET by id | open / retry | GET `{id}` | hero + rows + photos |
| Incident `Status` | `rmms_incidents` | user Close | POST close | badge · disable close |
| Offline | — | network | — | banner · close blocked |
| Peer nav | local | user | — | trao-doi / uoc-luong / cong-viec |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD sheet `/van-de/:id` · GET+close · peer CTAs · dual Design · reviewUrl |
| Design | zones INC-D · DES-MOB-INC-DETAIL · dual proto |
| SA | reuse Incident GetById/Close · **không** Step 4b analy |
| Dev iOS+Android | BY-URL owner · same BFF · peer incident-detail keep |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title chrome | Chi tiết sự cố |
| Code | SC-2401 |
| Status | Đang mở |
| Loại | Nứt mặt đường |
| Tuyến / Km | QL.1 · Km 1556+080 |
| GPS | Có định vị · (coords prototype only) |
| Toast close | Đã đóng sự cố |

## § Cấm

- Watermark / «bản Gói N»
- Fake lat/lng khi live GetById thiếu coords
- Invent `van-de` / `van-de-detail` path
- Excel / export toolbar trên pack sheet
- Gộp list/create/checklist/chat · overwrite peer `incident-detail`
- Ship mock detail SSOT khi API fail (banner+retry only)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:11:48.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-detail-real-data-20261120 |
| ctxHash | sha256:van-de-detail-ctx-20261120 |
| demoHash | sha256:van-de-detail-demo-NA |
| taskId | `task_6ce155ad` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
