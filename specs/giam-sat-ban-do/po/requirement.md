# PO — Requirement — giam-sat-ban-do

> Status: **confirmed** · task `task_01653f35` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)

| | |
|--|--|
| Feature | `giam-sat-ban-do` |
| Title | [Mobile] Bản đồ giám sát tuần đường |
| Role | `po` · `/agent-po-mobile` |
| packKind | **map** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat/ban-do` → `SuperviseMapPage` |
| Parent | `giam-sat` (list) |
| Peer | field `ban-do-tuan` — **reuse clip/tiles only · không gộp UX** |
| Demo | **N/A** |

## 1. Goal / DoD

Người giám sát mở native `/giam-sat/ban-do` → **map live** (MapLibre clip / BFF MVT) hiển thị **track + pin thật** từ `GET patrol/check-ins` (+ gis/tiles), basemap Tiêu chuẩn/Vệ tinh, locate me, sheet Danh sách/Chi tiết + filter ngày/search — dual chrome iOS/Android khớp web SuperviseMapPage.

**DoD P1:** map mở = overlay thật (hoặc empty+float đúng AC) · không fake pins · không WebView · không typed CRUD · không POST check-in trên slug.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat-ban-do` | dùng Patrol + Gis |
| Typed CRUD / invent popup CRUD | map-only RO |
| POST check-in / camera enqueue | sibling `giam-sat-ban-do-camera` |
| ERP.* | DOMAIN-MAP Patrol |
| mfeStdUrl / WebView | native only |
| Gộp UX `ban-do-tuan` | peer field ca |
| Draw Point/Line/Polygon | view/select/fit/locate only |
| Hardcode / demoItems pins khi BFF OK | GAP-MOB-REAL-02 |
| Re-enqueue sibling list/detail/camera/asset | GAP-MOB-ACT-06 |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Giám sát / điều hành | Shell → `giam-sat` → segment **Bản đồ** · hoặc deep link `?sessionId=` |
| Back | pop → `giam-sat` list |

## 4. Screens / zones (GSBD-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| GSBD-00 | Entry | Segment `listSegMap` | từ parent list |
| GSBD-01 | TopBar | BackButton + NavTitle «Giám sát tuần đường» | dual |
| GSBD-02 | Segment | Danh sách điểm tuần · Bản đồ | map on |
| GSBD-03 | Map host | Map (full fill) | R1 live · R4 |
| GSBD-04 | Basemap | Chip Tiêu chuẩn · Vệ tinh | **cấm** OSM.org |
| GSBD-05 | Locate | Chip/FAB «Vị trí của tôi» | me-dot · cấm fake |
| GSBD-06 | Query | SearchField · dateFrom/To · Hôm nay | max **62d** |
| GSBD-07 | Sheet tabs | Danh sách · Chi tiết · collapse | |
| GSBD-08 | Sheet list | userHead · caRow | select → fit |
| GSBD-09 | Overlay | trackLine · pinStop | OSRM-01 |
| GSBD-10 | Detail | hitPlace/Org/Content/Planned/Actual/Time/Geo · hitPhotos | PHOTO-01 |
| GSBD-11 | Empty/Toast | emptyFloat · toastErr | map **vẫn mở** |

`reviewUrl` = Design next (prototype/ios|android).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat-ban-do`** | Bản đồ giám sát (owner) | **this** |
| `giam-sat` | Danh sách điểm tuần (segment) | không |
| `ban-do-tuan` / camera / `ban-do` / detail | peer/sibling | **cấm** |

Chrome same-slug (basemap, locate, search, date, sheet, select, GET bind, toast) = **không** enqueue.

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| mapHost / tiles | `gis/tiles/*` clip MVT | appear |
| overlayPins / tracks | `GET patrol/check-ins` (+ derived OSRM) | group user/ca |
| search / from / to | query params | re-GET |
| hit* / hitPhotos | same DTO · photo ids | RO |
| locateMe | GPS local | deny → toast |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** primary `sessions/{id}/check-ins`.

## 7. OMS map gate (R1–R11) — Device AC cite

| R | AC |
|---|-----|
| R1 | Live map — **cấm** screenshot placeholder |
| R2 | Clip BFF tiles — **cấm** OSM.org/Esri/Google |
| R3–R4e | Title dual · full fill · host→bar · **cấm** 3D placeholder |
| R5–R5b | Zoom · sat clip |
| R6–R7c | Stop pins · lines · sheet/detail on click — **không** invent CRUD popup |
| R8–R9 | Track bake — **OSRM-01** (below) |
| R10–R11 | Overlay z · Fit pins / VN clip khi empty |
| R-LEAVE | dirty N/A RO · **cấm** leave alert |

## 8. PO decisions (open Q từ analy · autoApprove)

### OSRM-01 — native track parity
- **P1:** ưu tiên OSRM bake khi service/BFF sẵn (parity web).
- **Fallback HARD:** OSRM fail / timeout → **straight-line** giữa điểm có GPS (hoặc skip segment thiếu toạ độ) · **không** block map · toast optional 1 lần/session.
- Design/Dev ghi GAP cite · **không** invent routing API mới.

### PHOTO-01 — media bind
- **P1:** PhotoGallery RO từ photo ids trên check-in DTO · load media qua **cùng** media/Patrol bind đã có (BFF) · empty gallery nếu không id.
- **Cấm** invent upload · **cấm** camera CTA trên slug này.

### RANGE-01
- `from`/`to` max **62 ngày** · Hôm nay settle local today · invalid range → toast + không GET spoof.

### EMPTY / OFFLINE
- GET fail hoặc 0 ca → emptyFloat «Chưa có ca…» + toast lỗi mạng · **map vẫn mở** · Fit VN clip · **cấm** fake 200 pins.

## 9. Acceptance criteria (Device)

| ID | Given / When / Then |
|----|---------------------|
| AC-NAV-01 | From `giam-sat` tap Bản đồ → route `/giam-sat/ban-do` · title «Giám sát tuần đường» · segment map on |
| AC-MAP-01 | Appear → GET check-ins + tiles · pins/tracks thật hoặc empty đúng AC-EMPTY |
| AC-BASE-01 | Chip Tiêu chuẩn/Vệ tinh đổi clip · không OSM.org |
| AC-LOC-01 | Locate → me-dot thật hoặc deny toast · không fake GPS |
| AC-QRY-01 | Search/date/Hôm nay → rebind overlay · range ≤62d |
| AC-SHEET-01 | Chọn caRow → fit + emphasize · pin click → sheet Chi tiết hit* |
| AC-PHOTO-01 | Có photo ids → gallery RO; không id → empty · không crash |
| AC-OSRM-01 | Có bake → polyline route; fail → straight/skip · map mở |
| AC-EMPTY-01 | 0 ca / lỗi mạng → float+toast · map mở |
| AC-OUT-01 | Không POST check-in · không CRUD form · không WebView |
| AC-DUAL-01 | iOS + Android cùng zones GSBD-01..11 (chrome label same) |
| AC-PEER-01 | Không fork UX field `ban-do-tuan` · chỉ share clip/tiles |

## 10. Non-functional

| Item | Req |
|------|-----|
| Auth | Bearer Keychain/Encrypted · Patrol + Gis GET |
| Offline | empty+toast · map host vẫn render |
| Perf | overlay refresh on appear/filter · không spam GET |
| A11y | hit targets ≥44pt · VoiceOver/TalkBack labels trên Chip/Segment |

## 11. Handoff

| Next | Artifact |
|------|----------|
| Design | `ui/design.md` · `ui/ux-analy.md` · prototype ios/android · zones GSBD-* · OMS dual |
| SA | giữ `patrol/check-ins` + `gis/tiles` · **cấm invent** |
| TL/Dev | implement iOS+Android · R1–R11 · §B bind |
| QA | e2e-qa-mobile (queued · **không** chạy ở role PO) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:07:00.000Z |
| versionGate | ok |
| status | confirmed |
| taskId | `task_01653f35` |
| analyHashCite | sha256:giam-sat-ban-do-control-hint-20261118 · sha256:giam-sat-ban-do-real-data-20261118 |
| priorRole | data_analy · task_6fbe9f21 · confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
