# Real-data bind — tai-san-ket-cau (mobile · Kết cấu hạ tầng `/tai-san/ket-cau`)

| | |
|---|---|
| feature | `tai-san-ket-cau` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_6a952e6b` |
| at | `2026-11-19T15:01:00.000Z` |
| bffAlign | khớp `tai-san-ket-cau-bff-endpoints.md` · 1 GET catalog |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` (type grid) | GET `integration/asset-types?page=1&pageSize=200` · `endpoint.ts` | LOOKUP `empty` | toast `loadError` + AK-05 + retry |
| `static` (LOOKUP + paths) | `lookupStatic.ts` · `paths.ts` · AssetKchtPage | n/a | n/a |
| `derived` (search) | client fold name/code | LOOKUP `emptyFilter` | n/a |
| `derived` (auth) | `hasAccessToken` | guestGate | CTA `/trang-chu` |

**Cấm** invent kcht API · hardcode 32/36 tiles SSOT · in-app `demoItems` · bind CRUD asset-types trên hub.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP `title` | **—** | — | yes | gap (native) |
| search | Tìm loại… | SearchText | LOOKUP | **—** (client) | — | yes | gap |
| tile.code | mã | data-code | asset-type | `integration/asset-types` | — | yes | gap |
| tile.name | tên | HubTile label | asset-type | same | — | yes | gap |
| tile.icon | pict | Icon | code→pict map | **—** (local map) | — | yes | gap |
| empty / error / retry | … | Empty / Button | LOOKUP | re-GET on retry | — | yes | gap |
| guestGate / login | … | Empty + CTA | LOOKUP | **—** | — | yes | gap |
| navBack | Quay lại | BackButton | path hub | **—** (nav) | — | yes | gap |
| tile tap | → list | HubTile | path list+type | **—** (nav sibling) | — | yes | gap |

**Không** hàng CRUD trên hub — packKind hub · URL-MAP 1 GET only.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_KCHT_LOOKUP_STATIC` (`web-rmms-asset-kcht`) | **không** search API cho copy | `lookupStatic.ts` / `useFormOptions` | Dropdown cứng lệch web |
| asset-types (grid) | GET pageSize=200 | DOMAIN-MAP Integration · peer `asset-kcht-32` | hardcode count 32/36 SSOT · invent kcht path |

## §D — Map / vẽ

`map: none` trên slug — không GPS / map engine.

## §E — Progress / vòng đời

`progress: none` trên hub · lifecycle tài sản = sibling list/collect/AI.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «auth + GET types + search client + grid + empty/error/retry + tap list ?type= · không CRUD» |
| Design | control-map §B · dual · zones AK-* · kit tile/pict/search |
| SA | **không** migration · giữ GET asset-types proxy · **cấm** invent kcht |
| Dev | bind endpoint parity web · toast **không** alert · nav stub list done |

## § Empty / fail

| Case | UI |
|------|-----|
| Guest | gate + CTA trang-chu · không GET |
| 0 types | AK-05 empty |
| Filter 0 | AK-05 emptyFilter |
| GET fail | AK-05 error + retry + toast |
| Sibling list | cite `tai-san-danh-sach` done · **không** block hub |
| Offline | error path · **cấm** fake tiles |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/asset/kcht` | GET `integration/asset-types` |
| Hardcode 32/36 tiles | Live items + filter code |
| Bind POST/PUT/DELETE loại | master / other feature |
| Overwrite `web-rmms-asset-kcht` | cite peer only |
| ERP.* · mfeStdUrl | DOMAIN-MAP RMMS only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:01:00.000Z |
| versionGate | ok |
| taskId | `task_6a952e6b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
