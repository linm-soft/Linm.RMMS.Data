# Data-analy — ban-do-tuan (controlHint · mobile Bản đồ tuần `/ban-do-tuan`)

| | |
|---|---|
| feature | `ban-do-tuan` |
| title | [Mobile] Bản đồ tuần |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`map`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_1dd64697` |
| demo | **N/A** |
| ctx | `docs/context/features/ban-do-tuan.md` · peer `patrol-map.md` · `web-rmms-patrol-map.md` · BY-URL `/ban-do-tuan` → `PatrolMapPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx` |
| generatedAt | `2026-11-18T19:40:00.000Z` |

**Cấm:** invent `api/v1/ban-do-tuan` · typed CRUD · ERP.* · mfeStdUrl · WebView · ship hardcode pins · lớp TS · gộp check-in sheet · overwrite peer `patrol-map` owner khi chỉ alias route.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`ban-do-tuan-bff-endpoints.md`](ban-do-tuan-bff-endpoints.md) | 6 BFF |
| [`ban-do-tuan-action-tree.md`](ban-do-tuan-action-tree.md) | 7 tree |
| [`ban-do-tuan-real-data.md`](ban-do-tuan-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL map)

| ID | Current | New (BY-URL + PatrolMapPage + Patrol/Gis) | Surface |
|----|---------|-------------------------------------------|---------|
| GAP-MOB-BDT-NAV-01 | slug specs draft | Native route `/ban-do-tuan` · same patrol overlay | screen |
| GAP-MOB-BDT-DATA-01 | — | GET sessions · check-ins · plan-points · tiles · opt chainage | BFF |
| GAP-MOB-BDT-PEER-01 | peer `patrol-map` đã có | **reuse** APIs/chrome · **không** fork DTO | share |
| GAP-MOB-BDT-CRUD-01 | — | **cấm** typed CRUD new_page (map-only) | pack |

**OUT:** drawings* · asset geojson overlay · invent path · ERP · Fit/Toàn tuyến chip.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | **yes** | MapLibre clip / BFF MVT · R1–R11 · **cấm** WebView |
| GPS | **yes** | me-dot + locate · deny toast · **cấm** fake |
| Camera | n/a | |
| Offline | yes | GET fail → empty overlay + toast · map **vẫn mở** |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Patrol + Gis GET |

## § Tab index

`tabs: none` trên surface map. Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo peer `patrol-map` / web `PatrolMapPage` / `/gis/live`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Tuần đường + chevron | icon back | BDT-01 |
| Title | Ca đang chạy | **same** | |
| Trailing | Ghi điểm tuần | **same** | toast / sibling · CHECKIN-01 |
| Basemap | Tiêu chuẩn · Vệ tinh | **same** | **cấm** OSM.org / Đường/Phố EN |
| Locate | Vị trí của tôi | **same** | **cấm** Fit chip |
| Legend | Tất cả · Hành trình · Đã ghi · Kế tiếp | **same** | |
| Next card | Điểm tiếp theo | **same** | plan-points / Route |

## controlHint — BDT-* (`packKind=map`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | Tuần đường | BackButton | 13/16 | TopBar leading | pop hub |
| title | Ca đang chạy | NavTitle | 17 | TopBar | fixed |
| navCheckin | Ghi điểm tuần | TextButton | 13 | TopBar trailing | toast P1 · sibling sheet |
| mapHost | Bản đồ | Map | full | MapLibre clip | R1 live · R4 full fill |
| nextEyebrow | Điểm tiếp theo | Text | 13 | overlay card | |
| nextTitle | (km · địa danh) | Text | 16 | overlay | plan-points / Route |
| pinHere | Ghim vị trí hiện tại | PrimaryButton | 16 | Primary + MapPin | GPS + opt chainage |
| baseStd | Tiêu chuẩn | Chip | 13 | Chip | clip default |
| baseSat | Vệ tinh | Chip | 13 | Chip | clip sat · R5b |
| locateMe | Vị trí của tôi | Chip / FAB | 13 | Chip | me-dot · **cấm** Fit |
| lgAll | Tất cả | Chip | 13 | Chip | isolate all |
| lgTrack | Hành trình | Chip | 13 | Chip | polyline |
| lgDone | Đã ghi điểm tuần | Chip | 13 | Chip | check-ins done |
| lgNext | Điểm kế tiếp | Chip | 13 | Chip | plan next |
| mePopup | Vị trí của bạn | MapPopup | — | popup | GPS decimals |
| toastErr | (lỗi mạng) | Toast | 13–16 | Toast | fail · map mở |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubMap | Tiếp tục bản đồ / Bản đồ ca | HubTile / ListRow | → `ban-do-tuan` / peer `patrol-map` |
| superviseMap | Bản đồ | Segment | shared_action |

## OMS map gate (R1–R11) — analy cite

| R | Apply ban-do-tuan |
|---|-------------------|
| R1 | Live map — **cấm** screenshot |
| R2 | MFE/native clip BFF — **cấm** OSM.org/Esri/Google |
| R3–R4e | titles · full fill · host→bar · **cấm** 3D placeholder |
| R5–R5b | zoom · sat clip native |
| R6–R7c | pins · line levels · popup-only click |
| R8–R9 | OSRM/snap khi track bake — plan/check-in overlay từ GET |
| R10–R11 | overlay z · fit ca/clip load (**không** Fit chip UI) |
| R-LEAVE | dirty panel → LeaveConfirm · **cấm** alert |

## UNCLEAR

**none** trên path GET `patrol/sessions*` + `gis/tiles` live. Open Q = chainage UX on Ghim vs sibling sheet · slug alias vs `patrol-map` owner — PO/Design · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/ban-do-tuan` mở = ca overlay thật · basemap+legend+locate · next-card · dual chrome |
| Gaps | PEER/CHECKIN/CHAINAGE/EMPTY · CTX-01 closed by Write CTX |
| OUT | invent path · CRUD · ERP · mfeStdUrl · WebView · TS overlay · Fit chip |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T19:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| status | done |
| taskId | `task_1dd64697` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
