# Design — ban-do-tuan (mobile map · Bản đồ tuần)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| title | [Design] [Mobile] Bản đồ tuần |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_31acc4f2`) |
| changeScope | `new_page` |
| packKind | **`map`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — chrome kit sẵn · map = `GisClipMapView` MapLibre dual (**cấm** `LinmMap` kit · **cấm** WebView · **cấm** osmdroid PBF) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/prototype/ios/index.html#sc-ban-do-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do-tuan/ui/prototype/android/index.html#sc-ban-do-tuan` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:ban-do-tuan-control-hint-20261118` · real-data `sha256:ban-do-tuan-real-data-20261118` · **hash skip** · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| peer | `patrol-map` · shared_action reuse chrome/APIs · **không** fork · `ban-do-tuan` = VN route owner `/ban-do-tuan` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| updatedAt | `2026-11-19T02:45:00.000Z` |
| taskId | `task_31acc4f2` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/ban-do-tuan.md` | BY-URL `/ban-do-tuan` → PatrolMapPage |
| CTX-02 | peer `patrol-map.md` | same overlay family · reuse |
| DEM | `specs/ban-do-tuan/ui/prototype/{ios,android}/index.html` `#sc-ban-do-tuan` | dual board · zones BDT-* |
| DEM peer | `specs/patrol-map/…` `#sc-patrol-map` · web PatrolMapPage | visual peer · **không** re-scan demo |
| MAP | `ui/html-to-native-map.md` | kit topbar/chip/pin/toast |
| DA | `_data-analy/ban-do-tuan-control-hint.md` · `ban-do-tuan-real-data.md` · bff · action-tree | hash skip |
| PO | `po/requirement.md` | Chainage Ghim=opt label · slug owner · AC-BDT-* |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView / ERP.* / watermark Gói / device label / Fit chip / OSM.org chip UI.

**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| | |
|--|--|
| Surface | Push map full · nav + OMS host + next overlay + Ghim + basemap + locate + legend · **không** Modal/Sheet trên slug |
| FormMode | none |
| Action this slug | Appear GET sessions/check-ins/plan-points/tiles · basemap/legend/locate · Ghim GPS+opt chainage label · check-in → sibling |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` (+ `/agent-dev-oms-map` R1–R11) |
| Frame | iOS 390×844 · Android 412×915 · Tab 5 **giữ** (`data-tab="field"`) |

## 2. Screens / DES-MOB-* · zones BDT-*

| DES / sc-* | Zone | Tên VN | Chrome | CTA |
|------------|------|--------|--------|-----|
| `DES-MOB-BDT` `#sc-ban-do-tuan` | **BDT-00** | Ca đang chạy | dual | overlay · toast · pop |
| Nav back | **BDT-01** | Tuần đường | iOS text+chevron · Android icon | pop hub |
| Title | **BDT-02** | Ca đang chạy | NavTitle | fixed |
| Trailing | **BDT-03** | Ghi điểm tuần | TextButton | → sibling sheet · **cấm** POST trên map |
| Map host | **BDT-04** | Bản đồ | MapLibre clip | R1–R11 live |
| Next card | **BDT-05** | Điểm tiếp theo | Text overlay | plan-points |
| Ghim | **BDT-06** | Ghim vị trí hiện tại | PrimaryButton + `#i-mappin` | GPS + opt `gis/chainage` label |
| Basemap | **BDT-07** | Tiêu chuẩn · Vệ tinh | Chip | clip · **cấm** OSM.org / Đường/Phố EN |
| Locate | **BDT-08** | Vị trí của tôi | Chip | me-dot · **cấm** Fit / Toàn tuyến |
| Legend | **BDT-09** | Tất cả · Hành trình · Đã ghi · Kế tiếp | Chip | isolate |
| Me popup | **BDT-10** | Vị trí của bạn | MapPopup | GPS decimals |
| Toast | **BDT-11** | lỗi / Ghim / locate | LinmToast | map **vẫn mở** |

### IA lock

```
(auth) Login → Tab 5
  Tuần đường → patrol-home
    push #sc-ban-do-tuan DES-MOB-BDT   ← this pack (slug owner)
    peer patrol-map = shared_action reuse (cấm fork/re-enqueue)
      ← back pop hub
      → Ghi điểm tuần = sibling sheet (không POST trên map)
      → Ghim = GPS live + opt GET gis/chainage label · cấm POST chainage
      → basemap Tiêu chuẩn/Vệ tinh · locate · legend isolate
  Tab 5 shell giữ (field selected)
```

## 3. Field inventory (kit dual)

Nguồn: DA controlHint + real-data §B + PO · UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| navBack | Tuần đường | BackButton | * | `LinmTopBar` `#i-chevron-left` | iOS text · Android icon |
| title | Ca đang chạy | NavTitle | * | `LinmTopBar` | fixed |
| navCheckin | Ghi điểm tuần | TextButton | * | trailing | sibling sheet · **cấm** invent POST |
| mapHost | Bản đồ | Map | * | `GisClipMapView` MapLibre | R1 live · R4 full fill · **cấm** WebView |
| nextEyebrow | Điểm tiếp theo | Text | * | overlay | **13** |
| nextTitle | (km · địa danh) | Text | * | overlay | plan-points / Route · **16** |
| pinHere | Ghim vị trí hiện tại | PrimaryButton | * | `LinmPrimaryButton` + `LinmMapPinGlyph` | GPS + opt chainage label · deny toast · **cấm** fake |
| baseStd | Tiêu chuẩn | Chip | * | `LinmChip` | clip default |
| baseSat | Vệ tinh | Chip | * | `LinmChip` | sat clip · R5b |
| locateMe | Vị trí của tôi | Chip | * | `LinmChip` | me-dot · **cấm** Fit chip |
| lgAll / lgTrack / lgDone / lgNext | legend | Chip | * | `LinmChip` | isolate |
| mePopup | Vị trí của bạn | MapPopup | | popup | GPS decimals |
| toastErr | (lỗi mạng) | Toast | * | `LinmToast` | fail · map mở |

Toast → `LinmToast`. **Cấm** raw control khi kit đã map.

## 4. Tokens

Same SSOT `docs/mobile-tokens.json` · primary `#0C84C0` · success `#3CB448` · warn `#FCB43C`.  
Track `#0A84FF`. Pin done iOS `#34C759` / Android `#1B8A4A`. Next iOS `#FF9500` / Android `#E67E00`.

**Cấm** skin Ministry / CCCD.

## 5. Copy VN (SSOT máy)

Ca đang chạy · Tuần đường · Ghi điểm tuần · Điểm tiếp theo · Ghim vị trí hiện tại · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tất cả · Hành trình · Đã ghi điểm tuần · Điểm kế tiếp · Vị trí của bạn.

**Cấm trên máy:** Check-in (EN) · GPS label · Offline chrome · Có mạng · P1/P2 · watermark Gói · Toàn tuyến / Fit · Đường/Phố OSM · «· iPhone» / «· Android».

## 6. Icon `#i-*`

| Id | Use | SF ↔ Material |
|----|-----|----------------|
| `#i-chevron-left` | back | chevron.left ↔ ArrowBack |
| `#i-mappin` | pin CTA | mappin ↔ Place |

**Cấm** invent `#i-*`.

## 7. Type / pad

| Role | Size |
|------|------|
| Nav title | **17** |
| Overlay eyebrow / chip / legend | **13** (`GAP-TYP-01`) |
| Next title / primary CTA | **≥16** |

Safe area: nav + map + overlay + tab không đè notch / home indicator.

## 8. States

| State | UI |
|-------|-----|
| default | overlay live GET · Tiêu chuẩn on · Tất cả on |
| isolate track/done/next | legend filter client |
| GET sessions fail / offline | map **mở** · empty overlay · toast · **cấm** mock / full-screen block |
| check-in tap | navigate sibling sheet · **cấm** POST trên map · **cấm** alert |
| pin-here ok | GPS live · opt chainage label · pin `.here` · toast · **cấm** POST chainage |
| pin-here deny / timeout | toast locDeny/locTimeout · **cấm** fake pin |
| locate | camera → me-dot · toast **Vị trí của tôi** |
| back | pop hub · không confirm |

## 9. BFF (Design cite — SA map)

App `{BffBase}/mobile-bff/api/v1` · `GET patrol/sessions` · `…/{id}/check-ins` · `…/{id}/plan-points` · `gis/tiles/*` · opt `gis/chainage` (Ghim label).  
Peer reuse `patrol-map` — **cấm** invent `ban-do-tuan` API · drawings* · asset geojson · ERP.*.

## 10. Out of scope (board)

- Fit / Toàn tuyến chip (`GAP` PO OUT)
- OSM.org / Đường/Phố EN basemap chips
- POST check-in / chainage trên map (sibling)
- Invent path · typed CRUD · WebView · mfeStdUrl · ERP.*
- Asset geojson overlay · TS heatmap · draw tools
- Start sibling check-in Dev trong task design

## 11. Handoff → SA

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do-tuan` / **`map`** |
| phase_from / phase_to | design **confirmed** → sa pending |
| STATUS | `specs/ban-do-tuan/STATUS.md` |
| reviewUrl | dual `file://…/prototype/{ios,android}/index.html#sc-ban-do-tuan` |
| ux-analy / demo-parity | §1–§9 · Must đóng |
| Kit | reuse chrome · map feature composition · `kit_missing_confirm` **N/A** |
| BFF | GET patrol/sessions* + gis/tiles + opt chainage · Step 4b **N/A** |
| Next AskQuestion | autoApprove=ON — `solution_confirm` khi SA xong |
| Next slash | `/agent-sa-mobile` |
| Chain this turn | **không** (roleOnly=design · GAP-PKT-ROLE-01) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| realDataHash | sha256:ban-do-tuan-real-data-20261118 |
| taskId | `task_31acc4f2` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
