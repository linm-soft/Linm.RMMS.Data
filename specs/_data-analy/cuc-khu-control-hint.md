# Control hint — cuc-khu (mobile · Hub một khu quản lý)

| | |
|---|---|
| feature | `cuc-khu` |
| title | [Mobile] Cục · Khu (hub) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web `CucKhuPage` live |
| status | **done** |
| taskId | `task_b283a3bb` |
| demo | **N/A** |
| ctx | `docs/context/features/cuc-khu.md` (Write this turn · was MISSING) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucKhuPage.tsx` · `InfraDashboard.tsx` |
| webRoute | `/cuc/:khuKey` · qs `?mat=khu` (area) · `data-testid=cuc-khu` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T11:15:00.000Z` |
| thisAction | Hub 2-face (work InfraDashboard + area routes) · KPI/ops tiles enqueue sibling · **cấm** gộp dashboard/detail body |

**Cấm:** invent API ngoài `cuc/zones/{code}` + `cuc/zones/{code}/infrastructure` · typed CRUD · ERP.* · mfeStdUrl · ship hardcode KPI khi BFF OK · gộp `.../dashboard` / `.../infrastructure/{topic}` vào owner · WebView · MapLibre trên slug.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`cuc-khu-bff-endpoints.md`](cuc-khu-bff-endpoints.md) | 6 BFF |
| [`cuc-khu-action-tree.md`](cuc-khu-action-tree.md) | 7 tree |
| [`cuc-khu-real-data.md`](cuc-khu-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-CKH-NAV-01 | slug draft | Native `/cuc/:khuKey` · same qs `mat` | screen |
| GAP-MOB-CKH-DATA-01 | — | GET zone + GET infrastructure overview | BFF |
| GAP-MOB-CKH-PEER-01 | siblings ops/detail | **reuse** zone code · **không** fork DTO | share |
| GAP-MOB-CKH-CRUD-01 | — | **cấm** typed CRUD new_page (hub RO) | pack |

**OUT:** POST/PUT/DELETE · invent mobile-only khu API · ERP · bind dashboard 7-count / detail topic trên owner.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a | Donut/StackBar chart · **không** MapLibre |
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | fail → error + Retry · **cấm** fake 200 · segment chrome vẫn mở |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer · no token → empty (không GET) |

## § Tab index

Content segment **2 face** (`segWork` / `segArea`) trên cùng slug — **không** đổi route feature. `GAP-TAB-01` = segment local · shell tabs giữ. Entry deep-link / board → `cucPaths.khu`.

## § Demo dual

demo **N/A**. Dual chrome từ web `CucKhuPage` + `InfraDashboard`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron pop parent | icon back | CKH-01 |
| Title | zone display name | **same** | shell |
| Segment | Công việc · Khu quản lý | **same** | LOOKUP tab.* · qs `mat` |
| Work face | KPI grid + donut + office + summary + Ops | **same** | InfraDashboard |
| Area face | Đoạn tuyến groups | **same** | routes[] |
| Empty/auth | blank (no GET) | **same** | no token |
| Error | Không tải… + Thử lại | **same** | catch |

## controlHint — CKH-* (`packKind=hub`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (chrome) | BackButton | 16 | TopBar leading | pop board / `cuc-dbvn` |
| title | (zone name) | NavTitle | 17 | TopBar | `displayZoneName` |
| segWork | Dashboard / Công việc | SegmentTab | ≥16 | Segment | LOOKUP `tab.work` · clear `mat` |
| segArea | Khu quản lý | SegmentTab | ≥16 | Segment | LOOKUP `tab.area` · set `mat=khu` |
| asOf | Số liệu {asOf} | Text | 13 | muted | LOOKUP `infra.asOf` · work |
| emptyInfra | Chưa có sổ hạ tầng. | EmptyChrome | 16 | Text | LOOKUP `infra.empty` · `available=false` |
| kpiKm | km đường | HubTile | value≥16 | KPI | topic `tuyen` |
| kpiBridge | Cầu | HubTile | — | KPI | `cau` |
| kpiTunnel | Hầm | HubTile | — | KPI | `ham` |
| kpiNode | Nút giao | HubTile | — | KPI | `nut-giao` |
| kpiRest | Trạm dừng nghỉ | HubTile | — | KPI | `tdn` |
| kpiTmc | Trạm TMC | HubTile | — | KPI | `tmc` |
| kpiOffice | Văn phòng | HubTile | — | KPI | `van-phong` |
| kpiUnit | Đơn vị QL, BDTX | HubTile | — | KPI | `don-vi` |
| opsTile | Vận hành | HubTile wide | — | OpsCriterion | 4 metric · → `cuc-van-hanh` |
| metricPatrol | Điểm tuần | Text/Stat | — | ops item | `patrolCount` |
| metricPeople | Người | Text/Stat | — | ops item | `peopleCount` |
| metricIncident | Sự cố | Text/Stat | — | ops item | `incidentCount` |
| metricWork | Việc đã giao | Text/Stat | — | ops item | `workCount` |
| secRoutes | Cơ cấu chiều dài… | SectionLabel | ≥16 | Label | LOOKUP `infra.routes` |
| donutHost | (donut) | ChartHost | — | Donut | `routes[]` |
| legendSlice | (label · km) | Chip / Button | 13 | legend | → `tuyen` + id |
| secOffice | Văn phòng | SectionLabel | ≥16 | Label | |
| officeRow | (office · km) | ListRow / StackBar | — | officeBtn | → `van-phong` + id |
| sumNational | Quốc lộ | SummaryRow | — | summary | → `quoc-lo` |
| sumExpress | Cao tốc CT.01 | SummaryRow | — | summary | → `cao-toc` |
| sumSection | Quy mô mặt cắt… | SummaryRow | — | summary | → `mat-cat` |
| routeTitle | Đoạn tuyến | SectionLabel | ≥16 | Label | area face · LOOKUP `route.title` |
| routeName | (routeName) | Text | ≥16 | group H3 | |
| segmentKm | kmFrom – kmTo / Cả tuyến | Text / Stamp | 13 | kmStamp | LOOKUP `route.whole` |
| routeEmpty | Chưa có đoạn tuyến… | EmptyChrome | 16 | Text | LOOKUP `route.empty` |
| skel | (loading) | Skeleton | — | skelBar | aria-busy |
| errLoad | Không tải được số liệu. | Text | 16 | ErrorBand | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | 16 | Secondary | re-GET zone (+ infra) |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| boardZone | (zone card) | HubTile / ListRow | → `cucPaths.khu(code)` · state.name |
| deepLink | `/cuc/:khuKey` | Route | URL-decode zone |

## Toolbar / export

**none** — hub RO · **cấm** invent export/Excel trên pack hub này.

## UNCLEAR

**none** trên path GET zone + infrastructure live (URL-MAP · CucBoardController · web peer). Open Q = parent board feature slug (dbvn vs supervise) wiring `loadCucBoard` — PO · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/cuc/:khuKey` mở = 2 face · zone+infra thật · tiles → ha-tang/ops · dual empty/error |
| Gaps | PARENT-BOARD wire · dual label `tab.work` LOOKUP vs fallback |
| OUT | invent path · CRUD · ERP · mfeStdUrl · bind dashboard/detail trên owner |
| Artifacts | control-hint · bff · action-tree · real-data · CTX |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:e502f54a09184feb868756aed8613c2981ac8b00a17152d130b5fb7fdef79b8d |
| taskId | `task_b283a3bb` |
| status | done |
