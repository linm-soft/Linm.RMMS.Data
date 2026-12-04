# Data-analy — giam-sat-ban-do (controlHint · mobile Bản đồ giám sát `/giam-sat/ban-do`)

| | |
|---|---|
| feature | `giam-sat-ban-do` |
| title | [Mobile] Bản đồ giám sát tuần đường |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`map`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_6fbe9f21` |
| demo | **N/A** |
| ctx | `docs/context/features/giam-sat-ban-do.md` · peer `web-rmms-supervise.md` · BY-URL `/giam-sat/ban-do` → `SuperviseMapPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsSupervise/SuperviseMapPage.tsx` |
| generatedAt | `2026-11-18T22:10:00.000Z` |

**Cấm:** invent `api/v1/giam-sat-ban-do` · typed CRUD · ERP.* · mfeStdUrl · WebView · ship hardcode pins · gộp field `ban-do-tuan` · POST check-in trên slug · overwrite list owner `giam-sat`.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`giam-sat-ban-do-bff-endpoints.md`](giam-sat-ban-do-bff-endpoints.md) | 6 BFF |
| [`giam-sat-ban-do-action-tree.md`](giam-sat-ban-do-action-tree.md) | 7 tree |
| [`giam-sat-ban-do-real-data.md`](giam-sat-ban-do-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL map)

| ID | Current | New (BY-URL + SuperviseMapPage + Patrol) | Surface |
|----|---------|------------------------------------------|---------|
| GAP-MOB-GSBD-NAV-01 | slug specs draft | Native route `/giam-sat/ban-do` · supervise overlay | screen |
| GAP-MOB-GSBD-DATA-01 | — | GET `patrol/check-ins` · gis/tiles · group by user/ca | BFF |
| GAP-MOB-GSBD-PEER-01 | field `ban-do-tuan` khác UX | **reuse** clip/tiles only · **không** fork field ca | share |
| GAP-MOB-GSBD-CRUD-01 | — | **cấm** typed CRUD new_page (map-only RO) | pack |

**OUT:** drawings* · asset geojson · invent path · ERP · POST check-in · camera map enqueue.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | **yes** | MapLibre clip / BFF MVT · R1–R11 · **cấm** WebView |
| GPS | **yes** | locate me · deny toast · **cấm** fake · **cấm** POST track |
| Camera | n/a write | photo gallery RO from check-in |
| Offline | yes | GET fail → empty overlay + toast · map **vẫn mở** |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Patrol + Gis GET |

## § Tab index

`tabs: none` trên surface map (segment list↔map = in-pack chrome). Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo web `SuperviseMapPage`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron → list | icon back | GSBD-01 |
| Title | Giám sát tuần đường | **same** | |
| Segment | Danh sách điểm tuần · Bản đồ | **same** | GSBD-02 |
| Basemap | Tiêu chuẩn · Vệ tinh | **same** | **cấm** OSM.org |
| Locate | Vị trí của tôi | **same** | GSBD-05 |
| Sheet | Danh sách / Chi tiết | **same** | GSBD-07 |
| Query | search · from/to · Hôm nay | **same** | RANGE-01 |

## controlHint — GSBD-* (`packKind=map`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (list) | BackButton | 13/16 | TopBar leading | pop `giam-sat` |
| title | Giám sát tuần đường | NavTitle | 17 | TopBar | fixed |
| segList | Danh sách điểm tuần | Segment | 13 | Segment | → `giam-sat` |
| segMap | Bản đồ | Segment | 13 | Segment | this on |
| mapHost | Bản đồ | Map | full | MapLibre clip | R1 live · R4 full fill |
| baseStd | Tiêu chuẩn | Chip | 13 | Chip | clip default |
| baseSat | Vệ tinh | Chip | 13 | Chip | clip sat · R5b |
| locateMe | Vị trí của tôi | Chip / FAB | 13 | Chip | me-dot · **cấm** fake |
| searchHint | Tìm người, tuyến, điểm | SearchField | 15 | sheet query | → `?search=` |
| dateFrom | Từ ngày | DateField | 15 | sheet | from |
| dateTo | Đến ngày | DateField | 15 | sheet | to · max 62d |
| btnToday | Hôm nay | TextButton | 13 | sheet | settle today |
| sheetList | Danh sách | SegmentTab | 13 | sheet | user/ca |
| sheetDetail | Chi tiết | SegmentTab | 13 | sheet | pin hit |
| sheetToggle | Thu gọn / Mở rộng | TextButton | 13 | sheet | collapse |
| userHead | (tên) | Text + Dot | 15 | list | color per user |
| caRow | (mã · tuyến · status · điểm) | ListRow | 15 | list | select/fit |
| trackLine | (hành trình ca) | Polyline | — | overlay | OSRM · OSRM-01 |
| pinStop | (điểm tuần) | MapPin | — | stop # | click → detail |
| hitPlace | Điểm | Text | 15 | detail | planPointLabel |
| hitOrg | Tổ / đơn vị | Text | 15 | detail | cardSub |
| hitContent | Nội dung | Text | 15 | detail | |
| hitPlanned | Tuyến dự kiến | Text | 15 | detail | |
| hitActual | Tuyến thực tế | Text | 15 | detail | chainage |
| hitTime | Thời gian | Text | 15 | detail | ICT |
| hitGeo | Tọa độ | Text | 13 | detail | lat·lng RO |
| hitPhotos | (ảnh) | PhotoGallery | — | detail | PHOTO-01 |
| emptyFloat | Chưa có ca… | EmptyState | 15 | overlay | map mở |
| toastErr | (lỗi mạng) | Toast | 13–16 | Toast | fail · map mở |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| listSegMap | Bản đồ | Segment | `giam-sat` → this |
| focusSession | (deep link) | — | `?sessionId=` |

## OMS map gate (R1–R11) — analy cite

| R | Apply giam-sat-ban-do |
|---|----------------------|
| R1 | Live map — **cấm** screenshot |
| R2 | MFE/native clip BFF — **cấm** OSM.org/Esri/Google |
| R3–R4e | titles · full fill · host→bar · **cấm** 3D placeholder |
| R5–R5b | zoom · sat clip native |
| R6–R7c | stop pins · line levels · sheet/detail on click (**không** invent popup CRUD) |
| R8–R9 | OSRM track bake — GAP-MOB-GSBD-OSRM-01 |
| R10–R11 | overlay z · Fit pins / VN clip empty |
| R-LEAVE | dirty N/A RO · **cấm** alert |

## UNCLEAR

**none** trên path GET `patrol/check-ins` + `gis/tiles` live. Open Q = OSRM native parity · photo media bind — PO/Design · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/giam-sat/ban-do` mở = track/pin thật · basemap+locate · sheet list/detail · dual chrome |
| Gaps | PEER/OSRM/RANGE/EMPTY/PHOTO · CTX-01 closed by Write CTX |
| OUT | invent path · CRUD · ERP · mfeStdUrl · WebView · POST check-in · gộp ban-do-tuan |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T22:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-control-hint-20261118 |
| status | done |
| taskId | `task_6fbe9f21` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
