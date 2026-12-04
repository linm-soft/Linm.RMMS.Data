# Data-analy — ban-do (controlHint · mobile Bản đồ `/ban-do`)

| | |
|---|---|
| feature | `ban-do` |
| title | [Mobile] Bản đồ tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`map`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_b71109b8` |
| demo | **N/A** |
| ctx | `docs/context/features/ban-do.md` · peer `gis-map.md` · BY-URL `/ban-do` → `GisMapPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsGis/GisMapPage.tsx` |
| generatedAt | `2026-11-18T16:25:07.000Z` |

**Cấm:** invent `api/v1/ban-do` · typed CRUD · ERP.* · mfeStdUrl · WebView · ship hardcode pins · gộp draw/heatmap/Twin · overwrite peer `gis-map` owner khi chỉ alias route.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`ban-do-bff-endpoints.md`](ban-do-bff-endpoints.md) | 6 BFF |
| [`ban-do-action-tree.md`](ban-do-action-tree.md) | 7 tree |
| [`ban-do-real-data.md`](ban-do-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL map)

| ID | Current | New (BY-URL + GisMapPage + Gis) | Surface |
|----|---------|----------------------------------|---------|
| GAP-MOB-BAN-DO-NAV-01 | slug specs draft | Native route `/ban-do` · same GIS overlay | screen |
| GAP-MOB-BAN-DO-DATA-01 | — | GET `gis/geojson/*` · tiles/clusters · focus GetById | BFF |
| GAP-MOB-BAN-DO-PEER-01 | peer `gis-map` đã có | **reuse** APIs/chrome · **không** fork DTO | share |
| GAP-MOB-BAN-DO-CRUD-01 | — | **cấm** typed CRUD new_page (map-only) | pack |

**OUT:** heatmap · drawings* · Cesium · invent incident Lat · ERP.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | **yes** | MapLibre clip / BFF MVT · R1–R11 · **cấm** WebView |
| GPS | me-dot optional | display only · **cấm** POST track từ map P1 |
| Camera | n/a | |
| Offline | yes | GET fail → empty overlay + toast · map **vẫn mở** |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer GIS GET |

## § Tab index

`tabs: none` trên surface map. Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo peer `gis-map` / web `GisMapPage`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron + hub | chevron | BD-01 |
| Title | Bản đồ tài sản | **same** | |
| Trailing | **Lớp** toast P1 | **Danh sách** → list | LAYER-01 |
| Search | overlay | local/parity | SEARCH-01 |
| Basemap | Tiêu chuẩn · Vệ tinh · Fit | **same** | **cấm** OSM.org chip MFE |
| Legend | Tất cả · TS · SC · Hành lang? | dual | CORRIDOR-LEGEND-01 |

## controlHint — BD-* (`packKind=map`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (hub) | BackButton | 13/16 | TopBar leading | pop hub |
| title | Bản đồ tài sản | NavTitle | 17 | TopBar | fixed |
| navLayers | Lớp | TextButton | 13 | TopBar trailing | iOS · toast P1 |
| navList | Danh sách | TextButton | 13 | TopBar trailing | Android · list reuse |
| searchHint | Tìm tài sản, sự cố… | SearchField | 15 | overlay | local / `?search=` · **cấm invent** API |
| mapHost | Bản đồ | Map | full | MapLibre clip | R1 live · R4 full fill |
| baseStd | Tiêu chuẩn | Chip | 13 | Chip | clip default |
| baseSat | Vệ tinh | Chip | 13 | Chip | clip sat · R5b |
| fitAll | Toàn tuyến | Chip | 13 | Chip | Fit · R11 |
| lgAll | Tất cả | Chip | 13 | Chip | isolate all |
| lgTs | Tài sản | Chip | 13 | Chip | isolate ts |
| lgSc | Sự cố | Chip | 13 | Chip | isolate sc |
| lgCorridor | Hành lang | Chip | 13 | Chip | dual GAP |
| pinTs | (popup TS) | MapPin | — | QCVN icon | geojson |
| pinSc | (popup SC) | MapPin | — | incident pin | geojson/incidents |
| toastErr | (lỗi mạng) | Toast | 13–16 | Toast | fail · map mở |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubMap | Xem trên bản đồ / Bản đồ | HubTile / ListRow | → `ban-do` / peer `gis-map` |
| btnPinMap | Ghim trên bản đồ | PrimaryButton | detail · pass Id |
| incidentMap | Bản đồ | Segment / Secondary | shared_action |

## OMS map gate (R1–R11) — analy cite

| R | Apply ban-do |
|---|--------------|
| R1 | Live map — **cấm** screenshot |
| R2 | MFE/native clip BFF — **cấm** OSM.org/Esri/Google |
| R3–R4e | titles · full fill · host→bar · **cấm** 3D placeholder |
| R5–R5b | zoom CSS · sat maxNative 17 (demo) / clip sat native |
| R6–R7c | QCVN pins · line levels · popup-only click (không Fit on map click) |
| R8–R9 | OSRM/snap khi track — corridor load từ geojson |
| R10–R11 | overlay z · Fit clip fill |
| R-LEAVE | dirty panel → LeaveConfirm · **cấm** alert |

## UNCLEAR

**none** trên path GET `gis/*` live. Open Q = dual search/Lớp/Hành lang · slug alias vs `gis-map` owner — PO/Design · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/ban-do` mở = overlay thật · basemap+legend · focus · dual chrome |
| Gaps | SEARCH/LAYER/CORRIDOR/SC/FOCUS · CTX-01 closed by Write CTX |
| OUT | invent path · CRUD · ERP · mfeStdUrl · WebView · draw/heatmap/Twin |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:25:07.000Z |
| versionGate | ok |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a+ba47b76a810f2c655e7ef9e86384400aad1e87526103eb8196b8a7a48b9c6452+70f091f5b9e1d037889d47fc0a2cdee96b53eda1791634b41ae2e44d8f7e7689 |
| status | done |
| taskId | `task_b71109b8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
