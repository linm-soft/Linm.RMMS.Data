# Real-data bind — ban-do-tuan

| | |
|---|---|
| feature | `ban-do-tuan` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol (+ Gis tiles/chainage) · peer `patrol-map` |
| taskId | `task_1dd64697` |
| packKind | `map` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `ban-do-tuan.md` · `PatrolSessionsController` · URL-MAP `/ban-do-tuan` · `PatrolMapPage.tsx` · BFF table | Empty overlay · map mở · toast no-ca | toast · map mở · **cấm** fake 200 |
| `api` | `GET …/check-ins` · `…/plan-points` | hide done/next layers | toast · keep map |
| `geo` | `gis/tiles/*` clip MVT | clip vẫn render | toast tile fail |
| `api` | `gis/chainage` khi Ghim | user nhập km | toast · giữ GPS pin |
| `derived` | legend isolate track/done/next | missing → all | — |
| `seedCite` | DB patrol sessions + check-ins | empty overlay OK | Dev/QA seed nếu AC cần ≥1 ca |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| mapHost | Bản đồ | Map | — | appear = GET sessions + tiles | — | yes (`PatrolMapPage`) | yes |
| overlayTrack | Hành trình | Polyline | — | plan-points / session route bake | — | yes | yes |
| overlayDone | Đã ghi | MapPin | — | `GET …/check-ins` | — | yes | yes |
| overlayNext | Kế tiếp | MapPin | — | `GET …/plan-points` | — | yes | yes |
| nextTitle | Điểm tiếp theo | Text | — | plan-points / `Route` | — | yes | yes |
| meDot | Vị trí của tôi | MapPin | — | device GPS | — | yes | yes |
| pinHere | Ghim… | PrimaryButton | — | GPS + opt `gis/chainage` | — | yes | yes |
| baseStd/Sat | Tiêu chuẩn/Vệ tinh | Chip | — | tiles | — | yes | yes |
| lg* | Legend | Chip | — | local isolate | — | yes | yes |
| navCheckin | Ghi điểm tuần | TextButton | — | sibling POST | check-ins body | yes | yes |
| navBack | Tuần đường | BackButton | — | local | — | n/a | yes |

§B path **khớp** `ban-do-tuan-bff-endpoints.md` — **không** invent `ban-do-tuan` resource · **không** pin từ `gis/geojson/all`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Active sessions | `GET patrol/sessions` | seed patrol | Invent mobile map controller |
| Basemap | clip tiles | map-service | OSM.org/Esri/Google MFE |
| Plan points | `…/plan-points` | DOMAIN Patrol | Invent per-map API |

## §D — Map / vẽ (`packKind=map`)

| Mục | Ghi |
|-----|-----|
| Engine | MapLibre clip / BFF MVT — CTX + `/agent-dev-oms-map` R1–R11 · **cấm invent** SDK |
| Tools | **View/isolate/locate/Ghim only** P1 — **không** Point/Line/Polygon draw |
| Layer | `track` · `ci-done` · `ci-next` · me-dot |
| Load | GET sessions / check-ins / plan-points / tiles — cite §B |
| Save | **none** P1 trên slug map (POST = sibling) |
| Pick | legend isolate **trước** khi filter visual — yes |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Active session | DB Patrol | hub open-ca | GET sessions | header / empty |
| Check-in pins | DB | sibling POST | GET refresh | pins done |
| Plan next | DB plan-points | plan service | GET | next card |
| Isolate / basemap | local | user | — | chips |
| Offline / fail | — | network | — | empty + toast · map mở |

`progress: none` lifecycle entity trên map — overlay refresh only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «map mở = ca/pin thật» · dual gaps |
| Design | control-map §B · OMS dual · **cấm** Fit chip |
| SA | giữ `patrol/sessions*` + Gis tiles/chainage · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · reuse peer patrol-map |

## § Cấm

- Mock / `demoItems` / hardcode pins khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `ban-do-tuan` API · ERP.* · mfeStdUrl · WebView  
- Pin tài sản từ `gis/geojson/*` trên slug này  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Draw/heatmap/TS overlay trong slug  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T19:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-real-data-20261118 |
| taskId | `task_1dd64697` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
