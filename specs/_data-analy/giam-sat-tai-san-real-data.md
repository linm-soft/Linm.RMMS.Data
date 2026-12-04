# Real-data bind — giam-sat-tai-san

| | |
|---|---|
| feature | `giam-sat-tai-san` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Gis |
| taskId | `task_fece9d2c` |
| packKind | `hub` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX · `GisMapController.GetSummaryByType` · BY-URL `/giam-sat/tai-san` · `SuperviseAssetDashPage.tsx` · BFF table | EmptyState + hint · hub mở | error + Retry · **cấm** fake counts |
| `derived` | sort by count desc · `shownTotal = totalCount ?? sum(items.count)` · label/icon client | filter drop empty `type` | — |
| `seedCite` | DB gis/asset geo counts | empty OK | Dev/QA seed nếu AC cần ≥1 loại |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| totalCount | Tổng số | Text | — | `GET gis/summary-by-type` → `totalCount` / sum | — | yes (`SuperviseAssetDashPage`) | yes |
| typeRow | (loại) | ListRow | — | `items[]` · `type` · `count` · `assetCode?` | — | yes | yes |
| typeName | (label) | Text | — | derived `assetTypeLabel(type)` | — | yes | yes |
| typeIcon | (icon) | AssetIcon | — | `assetCode` / fallback | — | yes | yes |
| typeCount | (n) | Text | — | `count` | — | yes | yes |
| segList/Map | Segment | Segment | — | local nav | — | yes | yes |
| guest* | Guest | Empty+CTA | — | local auth | — | yes | yes |
| btnRetry | Thử lại | PrimaryButton | — | re-GET | — | yes | yes |
| navBack | (list) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `giam-sat-tai-san-bff-endpoints.md` — **không** invent `giam-sat-tai-san` resource · **không** primary `asset/road-assets/summary-by-type`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Type summary | `GET gis/summary-by-type` | Gis seed / asset geo | Invent supervise-asset controller |
| Type label/icon | client map (MFE shared) | assetTypeLabels / mapAssetIcons | Invent label API |

## §D — Map / vẽ (`packKind=hub`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** trên slug — segment → sibling `ban-do` |
| Tools | N/A |
| Save | **none** P1 — RO dash |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Items/total | DB → summary | field/GIS siblings write | GET refresh appear/retry | dash |
| Guest | token | user | — | gate |
| Offline / fail | — | network | — | error + Retry · **cấm** fake |

`progress: none` lifecycle entity — refresh only · **cấm** POST trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «dash = counts thật» · ≠ AssetHub `tai-san` |
| Design | control GSTS-* · dual chrome · rich cards |
| SA | giữ `gis/summary-by-type` · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff |

## § Cấm

- Mock / hardcode counts khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `giam-sat-tai-san` API · ERP.* · mfeStdUrl · WebView  
- Gộp AssetHub `tai-san` · CRUD road-assets · FilterBar/export  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:54:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tai-san-real-data-20261119 |
| taskId | `task_fece9d2c` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
