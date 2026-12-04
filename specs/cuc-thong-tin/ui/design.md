# Design — cuc-thong-tin (mobile hub · Info Cục)

| Field | Value |
|-------|-------|
| feature | `cuc-thong-tin` |
| title | [Design] [Mobile] Thông tin về hệ thống đường bộ (InfoHub) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_565ef830`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` / hub row · RoadMark · BridgeMark · Pin · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · web peer `InfoHubPage` `/cuc/thong-tin` cite only |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T00:00:00.000Z` |
| taskId | `task_565ef830` |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-thong-tin.md` |
| DA | `_data-analy/cuc-thong-tin-control-hint.md` · `cuc-thong-tin-real-data.md` · `cuc-thong-tin-action-tree.md` · `cuc-thong-tin-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` · `data-testid=cuc-info` · `LAY-M2` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-thong-tin/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent info-hub API / ERP.* / gộp sibling body / re-scan demo.

## 1. Pattern

| Surface | Full-screen stack hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · band + 3 HubRow nav · Back → `cuc` |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-INFO` `#sc-cuc-thong-tin` `LAY-M2` | Thông tin về hệ thống đường bộ | band + 3 rows · `data-testid=cuc-info` |
| `DES-MOB-CUC-INFO-BAND` | Band road | decorative Image · `map:none` |
| `DES-MOB-CUC-INFO-ROWS` | 3 hub rows | rowNet · rowWorks · rowMap |
| chrome | TopBar | Back → `cuc` · title LOOKUP `infoTitle` |

### IA lock

```
(entry from cuc doorInfo / deep-link /cuc/thong-tin)
  → guest → login next=/cuc/thong-tin
  → signed-in → #sc-cuc-thong-tin DES-MOB-CUC-INFO LAY-M2   ← this pack
  → rowNet → push cuc-mang-luoi
  → rowWorks → push cuc-tai-san
  → rowMap → push cuc-ban-do-so
  → Back → pop cuc
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
  → sibling pending_confirm = route đúng slug · cấm start (GAP-MOB-ACT-06)
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Thông tin về hệ thống đường bộ | Text | `LinmTopBar` title | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| bandPhoto | (road band) | Image | Image decorative | — | full · `map:none` |
| rowNet | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý | HubRow | `LinmListRow` | RoadMark | ≥16 |
| rowNetSub | Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý | Text | caption | — | 13 |
| rowNetIcon | RoadMark | Icon | reuse web `RoadMark` | `road.lanes` ↔ `AddRoad`/`AltRoute` | — |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | HubRow | `LinmListRow` | BridgeMark | ≥16 |
| rowWorksSub | Tra cứu thông tin, hiện trạng công trình | Text | caption | — | 13 |
| rowWorksIcon | BridgeMark | Icon | reuse web `BridgeMark` | `bridge` / `point.topleft.down.to.point.bottomright.curvepath` ↔ `Bridge`/`Architecture` | — |
| rowMap | Bản đồ số & tra cứu thông tin | HubRow | `LinmListRow` · `data-field=map` | Pin | ≥16 |
| rowMapSub | Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng | Text | caption | — | 13 |
| rowMapIcon | Pin | Icon | reuse web `Pin` | `mappin.and.ellipse` ↔ `Place` | — |
| rowChevron | › | Chrome | chevron | `chevron.right` ↔ `ChevronRight` | — |

Toast → `LinmToast`. **Cấm** invent glyph ngoài RoadMark / BridgeMark / Pin.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · row icon chip · back tint |
| Sky deep | `#0B4F8A` | optional header wash |
| Surface iOS | `#F2F2F7` | grouped list underlay |
| Surface Android | `#FFFBFE` / `#F2F2F7` | M3 surface OK |
| Card | `#FFFFFF` | row cards |
| Label | `#1C1C1E` | row titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs 13 |
| Band wash | `#0C84C0`→`#2A9AD4` | decorative band when asset missing |

**Cấm** skin đỏ CCCD · **cấm** watermark Gói / «gen realapp» · **cấm** invent tab pill.

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| Auth + 3 rows + band | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Row chrome | insetGrouped / 16px radius | M3 elevated card OK |
| Top bar | large/inline HIG | TopAppBar M3 — **cùng** title + back |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-M2` · TopBar · bandPhoto · 3 HubRow |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens S-HUB |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Chrome] Back → cuc · pageTitle LOOKUP infoTitle ≥16
[Band]   bandPhoto decorative (bg-info-road) · map:none
[Rows]   rowNet(+sub+RoadMark) · rowWorks(+sub+BridgeMark) · rowMap(+sub+Pin) · ›
[CTA]    tap row → sibling slug · no submit · no invent API
```

## 6. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` / e2e ở role design
- Invent tab content · invent `#i-*` · invent `GET …/cuc/thong-tin`
- `UIAlert` / `AlertDialog` / `window.alert`
- Gộp NetList / Asset / Map body · start `pending_confirm` · Lưu/submit
- Device label «iPhone»/«Android» như product title · Signal tap cycle
- Board prototype không prefix `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- Re-scan DemoRoot khi hash skip (**GAP-DES-DEMO-RESCAN-01**)

## 7. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | **none** · Step 4b **N/A** |
| Open Q | none |
| Chain | roleOnly=design · **không** chain SA turn này (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** design chạy e2e |
| siblings | cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so = **pending_confirm** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:00:00.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
| sources | cuc-thong-tin-control-hint · cuc-thong-tin-real-data · po/requirement · PUBLIC_LOOKUP_STATIC cite |
