# Design — cuc-khu (mobile hub · Khu quản lý)

| Field | Value |
|-------|-------|
| feature | `cuc-khu` |
| title | [Design] [Mobile] Cục · Khu (hub) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_19e6ffe3`) |
| packKind | **`hub`** (PO + analy) |
| changeScope | `new_page` (native) · web `CucKhuPage` live RO |
| formPattern | **N/A** (hub 2-face · no submit · toolbar/export none) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmSegment` · `LinmHubTile` · `LinmChartHost` (Donut) · `LinmListRow` / StackBar · SummaryRow · SectionLabel · EmptyChrome · ErrorBand · `LinmSecondaryButton` · Skeleton · Toast |
| chartKit | **Donut** trên work face (`routes[]`) · StackBar office · **cấm** MapLibre / GIS |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `CucKhuPage` + `InfraDashboard` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T18:30:00.000Z` |
| taskId | `task_19e6ffe3` |
| hashSkip | **yes** — **GAP-DES-DEMO-RESCAN-01** |
| analyHash | sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102 |

## 0. Context & sources (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-khu-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + §A+§B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | CKH-AC-01…10 |
| CTX | `docs/context/features/cuc-khu.md` | |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-khu` | UI ref · runtime = GET |
| ENTRY | deep-link `/cuc/:khuKey` · board → `cucPaths.khu(code)` | parent board wire = parent feature |
| WEB | `CucKhuPage.tsx` · `InfraDashboard.tsx` · `data-testid=cuc-khu` | visual peer · cite only |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent write / toolbar / export / MapLibre / bind dashboard GET / infra detail GET trên owner.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-khu` · TopBar + SegmentTab 2 face · work InfraDashboard · area routes · **không** Tab 5 shell invent |
| FormMode | display GET (read-only hub) |
| Action this slug | Appear GET zone + infra · segment local qs `mat` · KPI/legend/office/summary → `cuc-ha-tang` · ops → `cuc-van-hanh` · empty/error/retry · back → parent |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET cuc/zones/{code}` + `GET cuc/zones/{code}/infrastructure` · **cấm** invent write |
| Offline | fail → ErrorBand + Retry · segment chrome vẫn mở · **cấm** fake 200 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-CUC-KHU` `#sc-cuc-khu` | Khu QL | Nav · Segment · Work · Area · Empty · Error · Loading | retry / pop / tile nav |
| `DES-MOB-CUC-KHU-NAV` | Nav | back · title (zone name) | pop → board / `cuc-dbvn` |
| `DES-MOB-CUC-KHU-SEG` | Segment | segWork · segArea | local qs `mat` |
| `DES-MOB-CUC-KHU-WORK` | Dashboard | asOf · emptyInfra · kpi×8 · donut · office · summary · ops | → ha-tang / van-hanh |
| `DES-MOB-CUC-KHU-AREA` | Khu QL | routeTitle · route groups · routeEmpty | — |
| `DES-MOB-CUC-KHU-EMPTY` | Empty | blank (no token) / emptyInfra | — |
| `DES-MOB-CUC-KHU-ERROR` | Error | «Không tải được số liệu.» + Thử lại | re-GET |
| `DES-MOB-CUC-KHU-LOADING` | Loading | skelBar · aria-busy | — |

### IA lock

```
(auth) Login → board / cuc-dbvn → zone card
  → push #sc-cuc-khu   ← this pack · data-testid=cuc-khu
#sc-cuc-khu  DES-MOB-CUC-KHU
  → nav back = pop parent
  → no token = blank · không GET
  → appear signed-in = GET zone + GET infrastructure
  → segWork (default) = clear mat · InfraDashboard
  → segArea = set mat=khu · routes[] / routeEmpty
  → kpi* / legend / office / summary → push cuc-ha-tang topic (+id) · pending_confirm
  → opsTile → push cuc-van-hanh · pending_confirm
  → available=false = emptyInfra / — · cấm hardcode KPI
  → catch/network = ErrorBand + Thử lại → re-GET zone (+ infra)
  → tabs: content segment 2 face · shell tabs giữ · cấm invent FAB / export / MapLibre / typed CRUD
  → siblings cuc-ha-tang / cuc-van-hanh = pending_confirm · cấm auto start
  → OUT: bind .../dashboard · .../infrastructure/{topic} trên owner
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | (chrome) | BackButton | * | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` | pop parent · iOS chevron · Android icon-only |
| title | (zone name) | NavTitle | * | `LinmTopBar` title | — | `displayZoneName(name,state,code)` |
| segWork | Dashboard / Công việc | SegmentTab | * | `LinmSegment` | — | LOOKUP `tab.work` · clear `mat` |
| segArea | Khu quản lý | SegmentTab | * | `LinmSegment` | — | LOOKUP `tab.area` · `mat=khu` |
| asOf | Số liệu {asOf} | Text | | muted Text | — | LOOKUP `infra.asOf` · work |
| emptyInfra | Chưa có sổ hạ tầng. | EmptyChrome | * | EmptyChrome | — | `available=false` |
| kpiKm | km đường | HubTile | * | `LinmHubTile` | — | topic `tuyen` |
| kpiBridge | Cầu | HubTile | * | `LinmHubTile` | — | `cau` |
| kpiTunnel | Hầm | HubTile | * | `LinmHubTile` | — | `ham` |
| kpiNode | Nút giao | HubTile | * | `LinmHubTile` | — | `nut-giao` |
| kpiRest | Trạm dừng nghỉ | HubTile | * | `LinmHubTile` | — | `tdn` |
| kpiTmc | Trạm TMC | HubTile | * | `LinmHubTile` | — | `tmc` |
| kpiOffice | Văn phòng | HubTile | * | `LinmHubTile` | — | `van-phong` |
| kpiUnit | Đơn vị QL, BDTX | HubTile | * | `LinmHubTile` | — | `don-vi` |
| opsTile | Vận hành | HubTile wide | * | `LinmHubTile` span2 | — | → `cuc-van-hanh` |
| metricPatrol | Điểm tuần | Text/Stat | * | ops item | — | `patrolCount` |
| metricPeople | Người | Text/Stat | * | ops item | — | `peopleCount` |
| metricIncident | Sự cố | Text/Stat | * | ops item | — | `incidentCount` |
| metricWork | Việc đã giao | Text/Stat | * | ops item | — | `workCount` |
| secRoutes | Cơ cấu chiều dài… | SectionLabel | * | `LinmSectionLabel` | — | LOOKUP `infra.routes` |
| donutHost | (donut) | ChartHost | * | `LinmChartHost` Donut | — | infra `routes[]` |
| legendSlice | (label · km) | Chip / Button | * | legend | — | → `tuyen` + id |
| secOffice | Văn phòng | SectionLabel | * | `LinmSectionLabel` | — | |
| officeRow | (office · km) | ListRow / StackBar | * | `LinmListRow` | — | → `van-phong` + id |
| sumNational | Quốc lộ | SummaryRow | * | SummaryRow | — | → `quoc-lo` |
| sumExpress | Cao tốc CT.01 | SummaryRow | * | SummaryRow | — | → `cao-toc` |
| sumSection | Quy mô mặt cắt… | SummaryRow | * | SummaryRow | — | → `mat-cat` |
| routeTitle | Đoạn tuyến | SectionLabel | * | `LinmSectionLabel` | — | area · LOOKUP `route.title` |
| routeName | (routeName) | Text | * | group H3 | — | zone `routes[]` |
| segmentKm | kmFrom – kmTo / Cả tuyến | Text / Stamp | * | kmStamp | — | LOOKUP `route.whole` |
| routeEmpty | Chưa có đoạn tuyến… | EmptyChrome | * | EmptyChrome | — | LOOKUP `route.empty` |
| skel | (loading) | Skeleton | * | Skeleton | — | aria-busy |
| errLoad | Không tải được số liệu. | Text | * | ErrorBand | — | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | * | `LinmSecondaryButton` | — | re-GET zone (+ infra) |

**Filter / toolbar / export:** không · **cấm** invent.

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Sample |
|-------|--------|
| Title | Khu QLĐB II |
| asOf | 26/10/2026 |
| KPI | km / cầu / hầm / nút / TĐN / TMC / VP / ĐV |
| Ops | 12 · 8 · 3 · 15 |
| Donut | QL1A · QL20 · … |
| Area routes | QL.1A · Km 0–120 |

## 4. States

| State | UI |
|-------|-----|
| default work | GET OK · InfraDashboard · asOf |
| default area | routes[] groups |
| loading | skel · aria-busy · chrome segment vẫn hiện |
| empty auth | blank · **không** GET |
| emptyInfra | `available=false` · EmptyChrome / `—` |
| routeEmpty | area · LOOKUP `route.empty` |
| error / offline | ErrorBand + Thử lại · **cấm** fake KPI |
| leave dirty | **N/A** — RO |

## 5. Navigation / siblings

| From | To | Notes |
|------|----|-------|
| board / deep-link | `#sc-cuc-khu` | `cucPaths.khu` |
| kpi / legend / office / summary | `cuc-ha-tang` | pending_confirm · topic (+id) |
| opsTile | `cuc-van-hanh` | pending_confirm |
| navBack | parent | board / `cuc-dbvn` |

## 6. Dual chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | chevron | icon-only ArrowBack |
| Surface | `#F2F2F7` | `#FFFBFE` |
| Segment | LinmSegment | same kit |
| Brand | primary `#0C84C0` · deep `#086A9A` | **same** |

## 7. AC map (PO)

CKH-AC-01…10 · cite `po/requirement.md` §5 · dual iOS+Android.

## 8. OUT / cấm

- invent API · typed CRUD · ERP.* · mfeStdUrl · WebView
- toolbar / export · MapLibre · `/gis/ha-tang`
- bind `.../dashboard` / `.../infrastructure/{topic}` trên owner
- re-scan demo (**GAP-DES-DEMO-RESCAN-01**)
- hardcode KPI khi BFF OK (**GAP-MOB-REAL-02**)

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102 |
| taskId | `task_19e6ffe3` |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
