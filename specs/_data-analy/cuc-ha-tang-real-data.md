# Real-data bind — cuc-ha-tang

| | |
|---|---|
| feature | `cuc-ha-tang` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy `cuc/zones/.../infrastructure/{topic}` · same BE |
| taskId | `task_9fd062a5` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `cuc-ha-tang.md` · `CucBoardController.GetInfrastructureDetail` · URL-MAP · `InfraDetailPage` · BFF table | empty «Chưa có sổ hạ tầng.» | toast/band + Retry · placeholderDetail **chỉ** catch · **cấm** fake success |
| `api` | qs `id` slice | 404 / null → empty | same |
| `derived` | Donut center = sum `series.km` | blank rows → `—` | — |
| `seedCite` | `CucInfraRules` REG-II asOf `2026-10-26` · zone khác `Available=false` placeholder | empty/blank OK | Dev/QA seed nếu AC ≥1 REG-II |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | (detail.title) | NavTitle | — | GET detail | — | yes | yes |
| chartHost | Biểu đồ | ChartHost | — | `series[]` · `chart` | — | yes | yes |
| chartCenter | (sum km) | Text | — | derived series.km | — | yes | yes |
| rowTitle | (row.title) | Text | — | `rows[].title` | — | yes | yes |
| rowMeta | (row.meta) | Text | — | `rows[].meta` | — | yes | yes |
| rowValue | (row.value) | Text | — | `rows[].value` | — | yes | yes |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | LOOKUP `infra.empty` | local | — | yes | yes |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | LOOKUP | re-GET | — | yes | yes |
| navBack | (back) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `cuc-ha-tang-bff-endpoints.md` — **không** invent `cuc-ha-tang` resource · **không** bind overview trên slug này.

### DTO fields (GET body · `CucInfraDetailDto`)

| field | UI |
|-------|-----|
| `topic` | path echo / analytics |
| `title` | NavTitle |
| `chart` | `donut` \| `bars` → ChartHost |
| `series[]` {id,label,km,count,color} | chart slices |
| `rows[]` {id,title,meta,value} | detail rows |

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Infra topics | path allowlist `INFRA_TOPICS` | `CucInfraRules.Topics` | invent topic ngoài list |
| Zone code | từ `cuc-khu` route | Cuc board zones | hardcode chỉ REG-II trong UI |

## §D — Map / vẽ

`map: none` — **cấm** gắn `/gis/ha-tang` · MapLibre trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Detail payload | BE CucInfraRules | — (RO snapshot) | GET | chart+rows |
| Loading | local | appear/retry | — | busy |
| Error / empty | network / auth / 404 | user retry | GET | band / empty |
| Offline | — | network | — | error + Retry |

`progress: none` — không % / status entity trên sheet.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «mở = GET chart+rows thật» · dual empty/error · REG-II vs placeholder |
| Design | control-map §B · Donut/Bar dual · **cấm** invent toolbar/export |
| SA | giữ `cuc/zones/.../infrastructure/{topic}` · **cấm invent** write |
| Dev iOS+Android | cùng §B · prefix mobile-bff · proxy catch-all |

## § Cấm

- Mock / `demoItems` / hardcode series khi BFF OK → **GAP-MOB-REAL-02**
- Invent `cuc-ha-tang` API · ERP.* · mfeStdUrl · WebView
- Bind overview GET trên owner detail
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**
- Typed CRUD / export toolbar trên sheet pack

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:87257cdd36bcab48445b8527423830d3e74b45a0c9267c03a5859e53c52aaa70 |
| taskId | `task_9fd062a5` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
