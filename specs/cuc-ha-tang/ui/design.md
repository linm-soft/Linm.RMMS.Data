# Design — cuc-ha-tang (mobile sheet · Chi tiết sổ hạ tầng)

| Field | Value |
|-------|-------|
| feature | `cuc-ha-tang` |
| title | [Design] [Mobile] Hạ tầng (chi tiết topic) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_9fcde297`) |
| packKind | **`sheet`** (PO + analy) |
| changeScope | `new_page` (native) · web `InfraDetailPage` live RO |
| formPattern | **N/A** (sheet chart+rows · no submit) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmChartHost` (Donut \| BarList) · `LinmListRow` · EmptyChrome · `LinmSecondaryButton` · Toast |
| chartKit | **dual** · field `chart` = `donut` → Donut (+ center) · `bars` → BarList · **cấm** type thứ 3 / invent API |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/ios/index.html#sc-cuc-ha-tang` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ha-tang/ui/prototype/android/index.html#sc-cuc-ha-tang` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `InfraDetailPage` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T06:35:00.000Z` |
| taskId | `task_9fcde297` |
| hashSkip | **yes** — **GAP-DES-DEMO-RESCAN-01** |
| analyHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |

## 0. Context & sources (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-ha-tang-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + §A+§B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | AC-SHT-01…10 · AC-OUT-01 |
| CTX | `docs/context/features/cuc-ha-tang.md` | |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-ha-tang` | UI ref · runtime = GET |
| ENTRY | `cuc-khu` InfraDashboard tile → `cucPaths.infra` | overview owner **`cuc-khu`** · **không** bind trên slug này |
| WEB | `InfraDetailPage.tsx` · route `/cuc/:khuKey/ha-tang/:topic` | visual peer · cite only |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent write / toolbar / export / GIS `/gis/ha-tang` / overview bind.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-ha-tang` · TopBar + ChartHost + rows · **không** bottom-sheet chrome · **không** Tab 5 |
| FormMode | display GET (read-only) |
| Action this slug | Appear GET by zone+topic(+id) · ChartHost dual · rows RO · empty/error/retry · back → `cuc-khu` |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` · **cấm** invent write |
| Offline | fail → ErrorBand + Retry · **cấm** fake 200 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-CUC-HA-TANG` `#sc-cuc-ha-tang` | Hạ tầng (topic) | Nav · Chart · Rows · Empty · Error · Loading | retry / pop |
| `DES-MOB-CUC-HA-TANG-NAV` | Nav | back · title (`detail.title` / «Hạ tầng») | pop → `cuc-khu` |
| `DES-MOB-CUC-HA-TANG-CHART` | ChartHost | Donut **\|** BarList từ `chart` + `series[]` | — |
| `DES-MOB-CUC-HA-TANG-ROWS` | Rows RO | title · meta? · value | — |
| `DES-MOB-CUC-HA-TANG-EMPTY` | Empty | «Chưa có sổ hạ tầng.» | — |
| `DES-MOB-CUC-HA-TANG-ERROR` | Error | «Không tải được số liệu.» + Thử lại | re-GET |
| `DES-MOB-CUC-HA-TANG-LOADING` | Loading | busy / Progress | — |

### IA lock

```
(auth) Login → … → #sc-cuc-khu (hub InfraDashboard)
  → tile topic (+ opt id) → push #sc-cuc-ha-tang   ← this pack
#sc-cuc-ha-tang  DES-MOB-CUC-HA-TANG  data-testid=cuc-infra-detail
  → nav back = pop cuc-khu
  → no token / missing / null / 404 = EmptyChrome «Chưa có sổ hạ tầng.»
  → appear = GET cuc/zones/{code}/infrastructure/{topic}?id?
  → chart=donut → Donut + center = sum series.km (blank → —)
  → chart=bars → BarList từ series[]
  → rows[] bind title/meta/value · meta empty → hide
  → catch/network = ErrorBand + Thử lại → re-GET same params
  → Available=false / non REG-II = placeholder empty OK
  → tabs: none · cấm invent FAB / edit / export / filter / map / overview GET
  → siblings cuc-khu / cuc-van-hanh = pending_confirm · cấm auto start
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | (chrome) | BackButton | * | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` | pop `cuc-khu` · iOS chevron · Android icon-only |
| title | (detail.title) | NavTitle | * | `LinmTopBar` title | — | GET `title` · fallback LOOKUP `infra.title` / «Hạ tầng» |
| chartHost | Biểu đồ | ChartHost | * | `LinmChartHost` | Donut \| BarList | `chart` + `series[]` · **cấm** type 3 |
| chartCenter | (sum km) | Text | * | Donut center | — | derived Σ `series.km` · blank rows → `—` |
| rowTitle | (row.title) | Text | * | `LinmListRow` leading | — | `rows[].title` ≥16 |
| rowMeta | (row.meta) | Text | | `LinmListRow` caption | — | hide nếu empty · 13 |
| rowValue | (row.value) | Text | * | `LinmListRow` trailing | — | bold ≥16 |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | * | EmptyChrome | — | no token / missing / null / 404 |
| errLoad | Không tải được số liệu. | Text | * | ErrorBand | — | catch only |
| btnRetry | Thử lại | Button | * | `LinmSecondaryButton` | — | re-GET |
| busy | (loading) | Progress | * | Progress | — | aria-busy |

**Filter / toolbar / export:** không · **cấm** invent.

### Topics (path `:topic` · SSOT)

`tuyen` · `van-phong` · `cau` · `ham` · `nut-giao` · `tdn` · `tmc` · `don-vi` · `quoc-lo` · `cao-toc` · `mat-cat` · opt `id`

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Sample |
|-------|--------|
| Title | Tuyến đường |
| chart | `donut` (state) / `bars` (state) |
| series | QL1A 120 km · QL20 45 km · … |
| rows | title/meta/value RO |
| Center | `165` km / blank → `—` |

## 4. States

| State | UI |
|-------|-----|
| default | GET OK · title + ChartHost + rows |
| loading | busy Progress · **cấm** hardcode series khi BFF OK |
| empty | EmptyChrome «Chưa có sổ hạ tầng.» · no fake success |
| error / offline | ErrorBand + Thử lại · re-GET |
| chart=donut | Donut + center |
| chart=bars | BarList |
| leave dirty | **N/A** — RO |

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · retry · chart |
| Deep | `#086A9A` | chart secondary |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#FFFBFE` / `#F2F2F7` | underlay |
| Card | `#FFFFFF` | chart + rows |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` | meta 13 |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói.

## 6. Parity note (iOS ↔ Android)

Cùng copy VN · cùng zones `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` · cùng ChartHost switch từ `chart` · cùng empty/error/retry · cùng GET path.  
Chrome only: status bar / TopBar vs TopAppBar / tap ≥44 vs ≥48.

## 7. OUT / cấm

- invent API / typed CRUD / ERP.* / mfeStdUrl / WebView
- `/gis/ha-tang` · MapLibre · overview GET trên slug này
- toolbar / export / FAB / filter Zone C
- chart type thứ 3 · hardcode series khi BFF OK
- re-scan demo (**GAP-DES-DEMO-RESCAN-01**) · auto-start sibling pending_confirm

## 8. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-ha-tang` |
| Android | `ui/prototype/android/index.html#sc-cuc-ha-tang` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:35:00.000Z |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| versionGate | ok |
| taskId | `task_9fcde297` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
