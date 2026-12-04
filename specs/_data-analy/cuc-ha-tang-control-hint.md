# Control hint — cuc-ha-tang (mobile · Chi tiết sổ hạ tầng)

| | |
|---|---|
| feature | `cuc-ha-tang` |
| title | [Mobile] Hạ tầng (chi tiết topic) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web `InfraDetailPage` live RO |
| status | **done** |
| taskId | `task_9fd062a5` |
| demo | **N/A** |
| ctx | `docs/context/features/cuc-ha-tang.md` (Write this turn · was MISSING) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/InfraDetailPage.tsx` |
| webRoute | `/cuc/:khuKey/ha-tang/:topic` · opt `?id=` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T06:15:00.000Z` |
| thisAction | Sheet RO chart+rows theo `topic` (+ opt `id`) · entry từ hub `cuc-khu` tile hạ tầng |

**Cấm:** typed CRUD · invent path ngoài `cuc/zones/{code}/infrastructure/{topic}` · ERP.* · mfeStdUrl · WebView · gộp overview KPI · gộp `/gis/ha-tang` map · ship hardcode series khi BFF OK.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`cuc-ha-tang-bff-endpoints.md`](cuc-ha-tang-bff-endpoints.md) | 6 BFF |
| [`cuc-ha-tang-action-tree.md`](cuc-ha-tang-action-tree.md) | 7 tree |
| [`cuc-ha-tang-real-data.md`](cuc-ha-tang-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-CHT-NAV-01 | slug draft | Native `/cuc/:khuKey/ha-tang/:topic` · same params | screen |
| GAP-MOB-CHT-DATA-01 | — | GET `cuc/zones/{code}/infrastructure/{topic}` · opt `id` | BFF |
| GAP-MOB-CHT-PEER-01 | overview trên `cuc-khu` | **reuse** overview API chỉ entry · **không** fork DTO detail | share |
| GAP-MOB-CHT-CRUD-01 | — | **cấm** typed CRUD new_page (sheet RO) | pack |

**OUT:** POST/PUT/DELETE · GIS draw `/gis/ha-tang` · invent mobile infra controller · ERP.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a | chart Donut/Bar · **không** MapLibre |
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | fail → placeholder + toast/error + Retry · **cấm** fake 200 success |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer · no token → empty «Chưa có sổ hạ tầng.» |

## § Tab index

`tabs: none` — 1 surface sheet. Entry `cuc-khu` InfraDashboard tile → `cucPaths.infra`. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome từ web `InfraDetailPage` + shell title:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron pop `cuc-khu` | icon back | CHT-01 |
| Title | `detail.title` / «Hạ tầng» | **same** | shell |
| Chart | Donut **hoặc** BarList | **same** | `chart` field |
| Rows | title · meta · value | **same** | list RO |
| Empty | Chưa có sổ hạ tầng. | **same** | missing / no detail |
| Error | Không tải được số liệu. + Thử lại | **same** | catch → placeholder |

## controlHint — CHT-* (`packKind=sheet`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (chrome) | BackButton | 16 | TopBar leading | pop `cuc-khu` |
| title | (detail.title) | NavTitle | 17 | TopBar | fallback LOOKUP `infra.title` |
| chartHost | (biểu đồ) | ChartHost | full card | Donut **\|** BarList | `chart=donut\|bars` · series[] |
| chartCenter | (sum km) | Text | 16 | Donut center | blank rows → `—` |
| rowTitle | (row.title) | Text | ≥16 | ListRow leading | |
| rowMeta | (row.meta) | Text | 13 | ListRow | hide nếu empty |
| rowValue | (row.value) | Text | ≥16 bold | ListRow trailing | km / count text |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | 16 | Empty | no token / missing / null |
| errLoad | Không tải được số liệu. | Text | 16 | ErrorBand | |
| btnRetry | Thử lại | Button | 16 | Secondary | re-GET |
| busy | (loading) | Progress | — | aria-busy | |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| khuInfraTile | KPI / tile topic | HubTile | `CucKhuPage` → `cucPaths.infra(zone, topic, id?)` |
| overviewEmbed | Sổ overview | InfraDashboard | owner **`cuc-khu`** · GET overview · **không** bind trên slug này |

### Topics (path `:topic` · SSOT `INFRA_TOPICS` / `CucInfraRules.Topics`)

`tuyen` · `van-phong` · `cau` · `ham` · `nut-giao` · `tdn` · `tmc` · `don-vi` · `quoc-lo` · `cao-toc` · `mat-cat`  
Opt query `id` (slice route/office). Topic lạ / id lạ → 404 / missing UI.

## UNCLEAR

**none** — URL-MAP + `InfraDetailPage` + `CucBoardController` + `CucInfraRules` chốt GET RO. Open Q = native chart kit (Donut/Bar) PO/Design chọn kit dual · **không** bịa API.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | mở `/cuc/{khu}/ha-tang/{topic}` = chart+rows từ GET thật · dual empty/error/retry |
| Gaps | Mobile.Bff catch-all proxy · REG-II available · zone khác placeholder |
| OUT | invent path · CRUD · ERP · mfeStdUrl · `/gis/ha-tang` |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| status | done |
| taskId | `task_9fd062a5` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
