# Design — giam-sat-ban-do (mobile map · Bản đồ giám sát)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| title | [Design] [Mobile] Bản đồ giám sát tuần đường |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_2f6eec60`) |
| changeScope | `new_page` |
| packKind | **`map`** (PO confirm) |
| stack | `native_dual` |
| formPattern | N/A (Map full + bottom sheet · FormMode none · **cấm** typed CRUD) |
| kit_missing_confirm | **N/A** — chrome kit có · map = feature `GisClipMapView` MapLibre dual (**cấm** `LinmMap` kit · **cấm** WebView · **cấm** osmdroid PBF) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/ios/index.html#sc-giam-sat-ban-do` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do/ui/prototype/android/index.html#sc-giam-sat-ban-do` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` · BY-URL `/giam-sat/ban-do` · SuperviseMapPage |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · `handoff/po-compact.md` · analy hash skip |
| analyHashCite | `sha256:giam-sat-ban-do-control-hint-20261118` · `sha256:giam-sat-ban-do-real-data-20261118` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** `yarn start:std` / e2e this role |
| updatedAt | `2026-11-19T05:15:00.000Z` |
| taskId | `task_2f6eec60` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/giam-sat-ban-do-control-hint.md` · `giam-sat-ban-do-real-data.md` | hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| PO | `po/requirement.md` · `handoff/po-compact.md` | OSRM-01 · PHOTO-01 · RANGE-01 closed |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-giam-sat-ban-do` | board dual · Leaflet stand-in |
| MAP | `ui/html-to-native-map.md` | kit dual + OMS |
| Peer | field `ban-do-tuan` | **reuse clip/tiles only** · **cấm** fork UX |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / invent `giam-sat-ban-do` API / POST check-in / camera CTA / Fit chip field-style / fake pins.

## 1. Pattern

| | |
|--|--|
| Surface | Push map full · TopBar + Segment · OMS host · basemap/locate chips · **bottom sheet** list↔detail + query |
| FormMode | none |
| Action this slug | Appear GET check-ins + tiles · basemap · locate · filter · select/fit · pin→detail · photo RO |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map` |
| Frame | iOS 390×844 · Android 412×915 · safe area · Tab shell **giữ** (không invent) |

## 2. Screens / DES-MOB-* · GSBD-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-GSBD` `#sc-giam-sat-ban-do` | Giám sát tuần đường | GSBD-01..11 | pop / sheet / locate |
| `DES-MOB-OMS-GSBD` | OMS host | mapHost · tracks · pins · me-dot | basemap · fit select |
| `DES-MOB-GSBD-SHEET` | Sheet | query · list · detail · photos | select / collapse |
| `DES-MOB-TABBAR` | Tab shell | parent | **cấm** invent |

### Zones GSBD-*

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| GSBD-00 | Entry | Segment `listSegMap` | từ parent `giam-sat` |
| GSBD-01 | TopBar | BackButton + NavTitle | dual chrome |
| GSBD-02 | Segment | Danh sách điểm tuần · Bản đồ | map **on** |
| GSBD-03 | Map host | Map full fill | R1 live · R4 · Leaflet board / MapLibre native |
| GSBD-04 | Basemap | Chip Tiêu chuẩn · Vệ tinh | **cấm** OSM.org |
| GSBD-05 | Locate | Chip «Vị trí của tôi» | me-dot · **cấm** fake |
| GSBD-06 | Query | Search · dateFrom/To · Hôm nay | max **62d** |
| GSBD-07 | Sheet tabs | Danh sách · Chi tiết · collapse | |
| GSBD-08 | Sheet list | userHead · caRow | select → fit |
| GSBD-09 | Overlay | trackLine · pinStop | OSRM-01 |
| GSBD-10 | Detail | hit* · hitPhotos | PHOTO-01 RO |
| GSBD-11 | Empty/Toast | emptyFloat · toastErr | map **vẫn mở** |

### IA lock

```
(auth) → Tab shell
  Giám sát list `giam-sat` → segment Bản đồ
    push → #sc-giam-sat-ban-do DES-MOB-GSBD   ← this pack
      ← back → pop `giam-sat`
      → segment Danh sách điểm tuần → pop/navigate list owner
      → appear GET patrol/check-ins + gis/tiles
      → basemap Tiêu chuẩn|Vệ tinh · locate me-dot
      → sheet: search/date/Hôm nay → re-GET ≤62d
      → caRow select → fit + emphasize track
      → pin click → sheet Chi tiết hit* + PhotoGallery RO
      → GET 0/fail → emptyFloat + toast · map mở · Fit VN clip
      → OSRM fail → straight/skip · map mở
  peer ban-do-tuan = clip/tiles share ONLY · cấm fork field UX
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | Notes |
|-------|----|-------------|----------|-------|
| navBack | (list) | BackButton | `LinmTopBar` | iOS chevron+text · Android icon |
| title | Giám sát tuần đường | NavTitle | `LinmTopBar` | fixed |
| segList | Danh sách điểm tuần | Segment | `LinmSegment` | → `giam-sat` |
| segMap | Bản đồ | Segment | `LinmSegment` | **on** |
| mapHost | Bản đồ | Map | `GisClipMapView` | R1–R11 · **cấm** WebView |
| baseStd | Tiêu chuẩn | Chip | `LinmChip` | default clip |
| baseSat | Vệ tinh | Chip | `LinmChip` | sat clip · R5b |
| locateMe | Vị trí của tôi | Chip | `LinmChip` | me-dot · deny toast |
| searchHint | Tìm người, tuyến, điểm | SearchField | sheet | `?search=` |
| dateFrom / dateTo | Từ / Đến | DateField | sheet | RANGE-01 ≤62d |
| btnToday | Hôm nay | TextButton | sheet | settle today |
| sheetList / sheetDetail | Danh sách / Chi tiết | SegmentTab | sheet | |
| sheetToggle | Thu gọn / Mở rộng | TextButton | sheet | |
| userHead | (tên) | Text + Dot | list | color/user |
| caRow | (mã · tuyến · status) | ListRow | list | select/fit |
| trackLine | (hành trình) | Polyline | overlay | OSRM-01 |
| pinStop | (điểm tuần) | MapPin | overlay | → detail |
| hitPlace/Org/Content/Planned/Actual/Time/Geo | … | Text | detail | RO |
| hitPhotos | (ảnh) | PhotoGallery | detail | PHOTO-01 · **cấm** upload/camera |
| emptyFloat | Chưa có ca… | EmptyState | overlay | map mở |
| toastErr | (lỗi) | Toast | `LinmToast` | map mở · **cấm** alert |

## 4. Tokens

SSOT `docs/mobile-tokens.json` · primary `#0C84C0` · track `#0A84FF` · pin stop green/user-tint · warn `#FCB43C` · danger `#F03C30`.  
**Cấm** skin Ministry / OSM.org chip / EN basemap labels.

## 5. Copy VN (SSOT máy)

Giám sát tuần đường · Danh sách điểm tuần · Bản đồ · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tìm người, tuyến, điểm · Từ ngày · Đến ngày · Hôm nay · Danh sách · Chi tiết · Thu gọn · Mở rộng · Chưa có ca trong khoảng ngày · Điểm · Tổ / đơn vị · Nội dung · Tuyến dự kiến · Tuyến thực tế · Thời gian · Tọa độ.

**Cấm trên máy:** Check-in (EN) · GPS label · Offline chrome · watermark Gói · «· iPhone» / «· Android» · Fit/Toàn tuyến chip · Ghim / camera CTA.

## 6. Behaviors

| Case | UI |
|------|-----|
| Appear | GET `patrol/check-ins` + tiles · overlay / empty |
| Back | pop `giam-sat` · **cấm** leave alert (RO) |
| Segment list | navigate parent list |
| Basemap | switch clip/sat |
| Locate | me-dot thật · deny → toast |
| Query | re-GET · range >62d → toast · không spoof |
| Select ca | emphasize + fit bounds |
| Pin click | sheet detail + photos RO |
| OSRM fail | straight/skip · optional toast 1×/session |
| Empty/fail | float + toast · map mở · **cấm** fake pins |

## 7. OMS R1–R11 (Device AC)

Cite PO §7 · AC-NAV/MAP/BASE/LOC/QRY/SHEET/PHOTO/OSRM/EMPTY/OUT/DUAL/PEER.  
R-LEAVE dirty N/A · **cấm** alert.

## 8. Demo rows (UI-only · không ship runtime)

| user | ca | route | pins |
|------|-----|-------|------|
| Nguyễn Văn A | PAT-20261119-0012 | QL.1 | 3 stops + track |
| Trần Khánh | PAT-20261119-0008 | HCM | 2 stops |

## 9. Handoff

| Next | Do |
|------|-----|
| SA | Keep `patrol/check-ins` + `gis/tiles` · **cấm invent** · migration=none |
| TL/Dev | Dual native MapLibre · §B bind · R1–R11 |
| QA | After Dev · e2e queued · **cấm** e2e this role |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:15:00.000Z` |
| versionGate | ok |
| status | confirmed |
| taskId | `task_2f6eec60` |
| analyHashCite | sha256:giam-sat-ban-do-control-hint-20261118 · sha256:giam-sat-ban-do-real-data-20261118 |
| priorRole | po · task_01653f35 · confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
