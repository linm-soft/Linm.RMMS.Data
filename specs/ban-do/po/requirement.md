# PO — Requirement — ban-do (mobile map)

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| title | [Mobile] Bản đồ tài sản |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`map`** (PO confirm · data-analy đề xuất) |
| stack | `native_dual` |
| thisAction | **Bản đồ tài sản** route `/ban-do` · BD-00 only · push hub/detail/incident · **không** gộp list / draw / heatmap / Twin / `ban-do-tuan` |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_2bbead93` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/ban-do` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / test thủ công thay runtime |
| prior | data-analy **confirmed** · `specs/_data-analy/ban-do-control-hint.md` · `ban-do-bff-endpoints.md` · `ban-do-action-tree.md` · `ban-do-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:8f0c37d50a25a5c7…+ba47b76a…+70f091f5…` · **hash skip** · **cấm** re-scan demo · **no Excel** |
| peer | `gis-map` — **reuse** overlay APIs/chrome · **cấm** fork DTO / invent `api/v1/ban-do` |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` (+ `/agent-dev-oms-map` R1–R11 khi Dev map) |
| updatedAt | `2026-11-18T16:29:45.000Z` |
| taskId | `task_2bbead93` |

**Cấm:** gộp list / draw / heatmap / Twin / `ban-do-tuan` (`GAP-MOB-ACT-01/02`) · invent `api/v1/ban-do` · invent Lat trên Incident · WebView HTML · ERP.* · native alert · watermark Gói · device label «iPhone» / «· Android» · `mfeStdUrl` · `UIAlert` / `AlertDialog` · ship hardcode pins khi BFF live (`GAP-MOB-REAL-02`) · enqueue basemap/legend/fit/search (`GAP-MOB-ACT-07`) · start sibling hub/list/detail/incident/`gis-map` (`GAP-MOB-ACT-06`) · re-scan demo (**GAP-PO-DEMO-RESCAN-01**).

## 1. Goal

Màn **Bản đồ tài sản** native dual (iOS SwiftUI + Android Compose) theo VN route **`/ban-do`** (= web `GisMapPage`): full-page map OMS · overlay ghim TS + SC · hành lang · basemap chips · legend isolate · fit toàn tuyến · focus từ detail · entry hub / detail / incident. Persona Tuần đường · Hạt QLĐB. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · WebView · `mfeStdUrl`.

**1 action = 1 feature.** Slug `ban-do` = screen BD-00 · zones BD-01..08. Basemap / legend / fit / search / GET geojson = **cùng slug** — **cấm** enqueue sibling. Peer `gis-map` = same surface family · **reuse** · **không** re-enqueue.

Entry (shared_action reuse · **không** re-enqueue):
- `asset-hub` / `tai-san` tile **Xem trên bản đồ** / row **Bản đồ tài sản**
- `asset-detail` CTA **Ghim trên bản đồ** · pass Id
- `incident-*` CTA **Bản đồ** / **Xem trên bản đồ**

Back → `asset-hub` / `tai-san` (reuse · **cấm** reimplement hub).

## 2. changeScope `new_page`

Pack **map mới** theo data-analy (`changeScope=new_page`). Visual SSOT = peer dual `#sc-gis-map` / zones BD-* (demo **N/A** · Design prototype pack stub). Map = **feature composition** MapLibre clip / MapKit+OSM clip BFF · **cấm** kit `LinmMap` · **cấm** WebView.

Delta Current vs New (analy):

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-BAN-DO-NAV-01 | slug draft | Native route `/ban-do` · same GIS overlay |
| GAP-MOB-BAN-DO-DATA-01 | — | GET `gis/geojson/*` · tiles/clusters · focus GetById |
| GAP-MOB-BAN-DO-PEER-01 | peer `gis-map` | **reuse** APIs/chrome · **không** fork |
| GAP-MOB-BAN-DO-CRUD-01 | — | **cấm** typed CRUD (map-only) |
| GAP-MOB-GIS-SEARCH-01 | dual | §7 chốt |
| GAP-MOB-GIS-LAYER-01 | dual | §7 chốt |
| GAP-MOB-GIS-CORRIDOR-LEGEND-01 | dual | §7 chốt |
| GAP-MOB-GIS-SC-01 | — | SC = `gis/geojson/incidents` only |
| GAP-MOB-GIS-FOCUS-01 | — | detail Id → GetById center |

**OUT:** draw CRUD · heatmap PCI · Cesium Twin · Kind F toolbar · invent ban-do API · ERP.* · mfeStdUrl · WebView.

## 3. DoD (đo được)

1. Dual native push `/ban-do` BD-00: nav · map full · basemap · legend · overlay TS/SC/corridor. Frame proto iOS 390×844 · Android 412×915 · Tab shell **giữ** (`GAP-TAB-01` · **cấm** invent tab trên map).
2. Back → pop hub (`reuse`). Label iOS **Tài sản** + chevron · Android icon-only chevron.
3. Title **Bản đồ tài sản** fixed.
4. Trailing **dual chrome** (§7):
   - **iOS:** **Lớp** → toast P1 · sheet loại tài sản **P2** (`GET gis/layers` opt).
   - **Android:** **Danh sách** → `asset` / `tai-san-danh-sach` reuse.
5. **Search (iOS only P1):** overlay placeholder **Tìm tài sản, sự cố…** · local filter / `?search=` trên geojson · **cấm invent** search API. Android **không** search overlay P1.
6. Basemap chips (cả hai): **Tiêu chuẩn** default · **Vệ tinh** · **Toàn tuyến** fit. **Cấm** OSM.org / Esri / Google MFE (R2 clip).
7. Legend isolate:
   - **Cả hai:** **Tất cả** · **Tài sản** · **Sự cố**
   - **iOS thêm:** **Hành lang** · Android **không** chip P1 (corridor vẫn vẽ khi «Tất cả»).
8. Overlay bind (real-data §B · **hash skip**):
   - Appear: `GET gis/geojson/all` + tiles · `GET gis/geojson/incidents` · `GET gis/geojson/tuyen-duong` · opt `gis/clusters`
   - Isolate client theo `properties.layer` / legend chips
   - Fail / empty → overlay trống · toast · map **vẫn mở** · **cấm** fake 200 / hardcode pins khi BFF OK
9. Focus (**GAP-MOB-GIS-FOCUS-01**): nav Id → `GET asset/road-assets/{id}` · center Lat/Lng · thiếu / fail → fit all · toast · **cấm** fake coords.
10. Popup bind live `properties.code` / `name` / `route` / km (peer SSOT demo chỉ Design fallback).
11. Kit reuse: `LinmTopBar` · `LinmChip` · `LinmToast` · `LinmTabBar` shell. Map host = feature composition · **cấm** WebView · **cấm** raw M3 NavBar/TabView (`GAP-MOB-ACT-05`).
12. App chỉ `{BffPrefix}` · Step 4b **N/A** (GIS GET + Asset GetById live · **cấm invent**).
13. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS · OMS R1–R11 — **cấm** `yarn start:std`.
14. QA (role sau): Maestro slug `ban-do` only · live sim 6.9" + emulator · store PNG `qa/store/ban-do` · **cấm** `yarn e2e-qa` web.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/ban-do.md` | map · zones BD-* · API · gaps |
| CTX-02 | `docs/context/features/gis-map.md` | peer P1 native SSOT |
| CTX-03 | `docs/context/features/gis.md` | domain Gis |
| CTX-04 | `docs/context/features/asset-hub.md` | parent entry |
| CTX-05 | `docs/context/features/asset-detail.md` | CTA Ghim · focus Id |
| DEM-01 | **N/A** (pack demo) · peer `specs/mobile-p1/ui/prototype/ios/index.html` `#sc-gis-map` | Design parity |
| DEM-02 | peer `…/android/index.html` `#sc-gis-map` | dual chrome |
| DEM-03 | peer `…/map-oms.js` `initGis` | OMS demo |
| DEM-04 | `specs/ban-do/ui/prototype/{ios,android}/index.html` | Design stub |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/ban-do-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/ban-do-bff-endpoints.md` | BFF |
| DA-03 | `specs/_data-analy/ban-do-action-tree.md` | 1 map + shared_action |
| DA-04 | `specs/_data-analy/ban-do-real-data.md` | §A+§B bind |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP Gis (+ Asset) · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / Chip / Toast **đã có** |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo HTML (**GAP-PO-DEMO-RESCAN-01**).

## 5. controlHint (PO chốt — cite DA-01 + real-data §B)

UNCLEAR field = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| navBack | Tài sản | BackButton | * | `LinmTopBar` leading | iOS text+chevron · Android icon-only · pop hub |
| title | Bản đồ tài sản | NavTitle | * | `LinmTopBar` | fixed |
| navLayers | Lớp | TextButton | * | trailing | **iOS only** · toast P1 · sheet **P2** |
| navList | Danh sách | TextButton | * | trailing | **Android only** · list reuse |
| searchHint | Tìm tài sản, sự cố… | SearchField | | overlay | **iOS only P1** · local/`?search=` · **cấm invent** API |
| mapHost | Bản đồ | Map | * | MapLibre clip / feature map | R1 live · R4 full fill · **cấm** WebView |
| baseStd | Tiêu chuẩn | Chip | * | `LinmChip` | clip default |
| baseSat | Vệ tinh | Chip | * | `LinmChip` | clip sat · R5b |
| fitAll | Toàn tuyến | Chip | * | `LinmChip` | Fit · R11 |
| lgAll | Tất cả | Chip | * | `LinmChip` | isolate all |
| lgTs | Tài sản | Chip | * | `LinmChip` | isolate ts |
| lgSc | Sự cố | Chip | * | `LinmChip` | isolate sc |
| lgCorridor | Hành lang | Chip | | `LinmChip` | **iOS only P1** |
| pinTs | (popup TS) | MapPin | * | QCVN / pin glyph | `gis/geojson/all` |
| pinSc | (popup SC) | MapPin | * | pin glyph | `gis/geojson/incidents` |
| toastErr | (lỗi mạng) | Toast | * | `LinmToast` | fail · map mở |

### Entry (parent — không control riêng slug)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubMap | Xem trên bản đồ / Bản đồ | HubTile / ListRow | → `ban-do` |
| btnPinMap | Ghim trên bản đồ | PrimaryButton | detail · pass Id |
| incidentMap | Bản đồ | Segment / Secondary | shared_action |

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Khớp DA-02 + real-data §B · **cùng** peer `gis-map`.

| Action / zone | Method | Path | In slug `ban-do`? |
|---------------|--------|------|---------------------|
| Overlay TS / all | GET | `gis/geojson/all` | **yes** |
| Overlay SC | GET | `gis/geojson/incidents` | **yes** — **cấm** `incident/incidents` pin |
| Corridor | GET | `gis/geojson/tuyen-duong` | **yes** |
| Type filter (opt) | GET | `gis/geojson/{layerCode}` | **P2** |
| Layer catalog | GET | `gis/layers` | toast P1 · sheet **P2** |
| Basemap config | GET | `gis/basemap-config` | optional |
| Clip tiles | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | **yes** · R2 |
| Clusters | GET | `gis/clusters` | **yes** (viewport) |
| Focus | GET | `asset/road-assets/{id}` | **yes** |
| Basemap / fit / legend / nav | — | — | local |
| Draw / heatmap | * | `gis/drawings*` · `gis/heatmap/pci` | **OUT** |

**Cấm** `GET ban-do` · invent controller · DbContext Mobile.Bff · ERP.*.

## 7. Open questions — PO chốt (autoApprove)

| ID | Question | Decision (PO) |
|----|----------|----------------|
| GAP-MOB-GIS-SEARCH-01 | dual search | **P1:** iOS search overlay local/`?search=` · Android **không** search. **Cấm invent** search API. |
| GAP-MOB-GIS-LAYER-01 | Lớp vs Danh sách | **Dual chrome OK.** iOS **Lớp** toast P1 · sheet P2. Android **Danh sách** → list reuse. |
| GAP-MOB-GIS-CORRIDOR-LEGEND-01 | Hành lang | **iOS có** chip · Android **không** chip P1. Corridor load cả hai khi «Tất cả». |
| GAP-MOB-GIS-SC-01 | SC geometry | **chỉ** `GET gis/geojson/incidents`. **Cấm** invent Lat Incident. |
| GAP-MOB-GIS-FOCUS-01 | Focus | Id → GetById center · thiếu → fit all + toast. **Cấm** fake coords. |
| PEER-ALIAS-01 | `ban-do` ↔ `gis-map` | **`ban-do` = VN route owner** · peer `gis-map` **reuse** same APIs/chrome · **không** fork · **không** overwrite peer owner pack. |
| packKind | map? | **Confirm `map`.** **≠** hub/list. **Cấm** Grid/Report AC. |
| Step 4b | new endpoint? | **N/A** — GIS + Asset GetById **DONE**. |
| Sibling | hub/list/detail/incident/`gis-map`/`ban-do-tuan` | **Không** start · shared_action reuse · **cấm** enqueue chrome/GET (`GAP-MOB-ACT-06/07`). |
| Offline / fail | blank map? | empty overlay + toast · map **vẫn mở** · **cấm** mock-only ship khi live OK. |
| GAP-PO-STORE-01 | signup | **N/A** — map không signup. |

UNCLEAR field = **none** — không AskQuestion (autoApprove=ON).

## 8. Screens (REQUIRED)

| Surface | Zones | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------|---------|----------|------------------------------|------------|
| Bản đồ tài sản | BD-00..08 · peer `#sc-gis-map` | **Map full + overlay** (push · không Modal) | none | GET geojson/tiles/clusters · focus GetById · basemap/legend · search iOS · Lớp toast / Danh sách | `/agent-dev-ios` + `/agent-dev-android` (+ oms-map) |

**Không** trên pack: hub/list/detail/incident reimplement · draw · heatmap · Twin · `ban-do-tuan` · invent ban-do API · watermark.

Reuse: `asset-hub` (back/entry) · list (Android Danh sách) · detail/incident (entry shared_action) · peer `gis-map` APIs.

Frame: iOS 390×844 · Android 412×915 · safe area · map + chips không đè notch / home / TabBar.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline / GET fail | Map **mở** · overlay trống/partial · `LinmToast` · **cấm** full-screen block · **cấm** hardcode pins khi live OK |
| AC-D-02 | GPS deny | **N/A P1** — me-dot optional display only · **cấm** POST track từ map |
| AC-D-03 | Leave dirty | **N/A** — không form |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert` → `LinmToast` |
| AC-D-05 | Keyboard | iOS search: không đè notch · dismiss OK · Android N/A |
| AC-D-06 | Safe area | Nav + map + chips + tab không đè notch / home |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** |
| AC-D-09 | Token | Bearer Keychain / Encrypted · chỉ `{BffPrefix}` |
| AC-D-10 | Tab | Shell Tab **giữ** · **cấm** invent tab trên map (`GAP-TAB-01`) |
| AC-D-11 | Camera / push | **N/A** |
| AC-F-01 | Entry hub | Tile/row → push `/ban-do` |
| AC-F-02 | Entry detail | **Ghim** → push + focus Id |
| AC-F-03 | Entry incident | CTA → push · SC từ GIS incidents |
| AC-F-04 | Back | Pop hub · **cấm** reimplement |
| AC-F-05 | Live map | Live tiles + overlay · **cấm** screenshot/gradient-only · **cấm** WebView (R1) |
| AC-F-06 | Dual chrome | iOS Lớp + search + Hành lang · Android Danh sách · zones còn lại parity (`GAP-MOB-ALIGN-01`) |
| AC-F-07 | Basemap / legend | chips local · Fit · isolate |
| AC-F-08 | Real data | §B bind · **cấm** hardcode pins (`GAP-MOB-REAL-01/02`) |
| AC-T-01 | Typography | label/tab **13** · field/search ≥**16** · title 17 |

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Dirty leave | **Không áp dụng** |
| Geojson / focus / tile fail | `LinmToast` · map mở · **cấm** native alert (`GAP-PO-LEAVE-01`) |
| Lớp tap (iOS) | Toast in-app P1 |
| Search (iOS) | Local filter hoặc toast · **cấm** crash |
| Back | Pop hub · không confirm |
| Success load | Không toast bắt buộc · bind pins |

## 11. Out of scope (this pack)

- Hub / list / detail / incident / peer `gis-map` **implement** (reuse only)
- Draw CRUD · heatmap · Cesium Twin · `ban-do-tuan`
- Invent `api/v1/ban-do` / Incident Lat
- WebView · fake lat/lng khi API OK
- Watermark Gói / device label
- Start sibling · enqueue chrome/GET
- ERP.* · `mfeStdUrl` · Step 4b · e2e ở role PO

## 12. KPI

Bản đồ tài sản hiện trường: một push `/ban-do` xem TS + SC + hành lang trên OMS clip. DoD: **map mở = pin thật** khi BFF live · dual chrome đã chốt · **không** omni-implement list/draw/heatmap trong 1 slug.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do` / **`map`** (confirmed) |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/ban-do/STATUS.md` |
| Context / Demo / DI | CTX-01..05 · DEM=N/A + peer `#sc-gis-map` · no Excel |
| controlHint / UNCLEAR | §5 · none |
| Screens / Pattern / `devSlash` | BD-00 Map · `/agent-dev-ios` + `/agent-dev-android` (+ oms-map) |
| Grid AC / Report AC | **N/A** — pack map |
| Leave | **N/A** (no form) · fail → Toast |
| peerStdUrl / reviewUrl | **cấm** `mfeStdUrl` · Design dual `file://…` peer `#sc-gis-map` + `specs/ban-do/ui/prototype/` · reviewUrl **cả hai** |
| ux-analy | `/mobile-ui-ux-analy` → `ui/ux-analy.md` **REQUIRED** trước `design_confirm` |
| Kit | chrome kit reuse · map feature composition · OMS R1–R11 |
| BFF | DA-02 · real-data §B · `gis/*` + `asset/road-assets/{id}` |
| Open questions | §7 đã chốt — Design **giữ** dual SEARCH/LAYER/CORRIDOR · SC từ GIS incidents · alias reuse peer |
| Next AskQuestion | autoApprove=ON — `design_confirm` khi Design xong **cả hai** mock + ux-analy |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po · **GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · **cấm** yarn start:std / e2e ở PO |

Design: HIG + Material · copy VN parity trừ dual chrome · **cấm** skin Ministry.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:29:45.000Z |
| versionGate | ok |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a+ba47b76a810f2c655e7ef9e86384400aad1e87526103eb8196b8a7a48b9c6452+70f091f5b9e1d037889d47fc0a2cdee96b53eda1791634b41ae2e44d8f7e7689 |
| bffContentHash | sha256:gis-proxy-tiles-passthrough-20261118 |
| realDataContentHash | sha256:8f0c37d50a25a5c7+ba47b76a810f2c65+70f091f5b9e1d037 |
| taskId | `task_2bbead93` |
| status | confirmed |
| priorTaskId | `task_b71109b8` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
