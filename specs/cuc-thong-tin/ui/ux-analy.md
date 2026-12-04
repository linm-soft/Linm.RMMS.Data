# UX analy — cuc-thong-tin (mobile hub · Info Cục)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-thong-tin-control-hint.md` · `cuc-thong-tin-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · surface `#F2F2F7` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry cuc doorInfo / deep-link /cuc/thong-tin)
  → guest → login next=/cuc/thong-tin
  → signed-in → #sc-cuc-thong-tin DES-MOB-CUC-INFO LAY-M2 data-testid=cuc-info   ← this pack
  → rowNet → cuc-mang-luoi
  → rowWorks → cuc-tai-san
  → rowMap → cuc-ban-do-so
  → Back → pop cuc
  → tabs: none · không child form / sheet (GAP-MOB-ACT-02)
  → sibling pending_confirm = route đúng · cấm auto start (GAP-MOB-ACT-06)
```

**Cấm** invent tab · reorder rows · gộp mang-luoi / tai-san / ban-do-so body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-INFO `#sc-cuc-thong-tin` | Thông tin về hệ thống đường bộ | TopBar back+title | TopAppBar back+title | 3 HubRow |
| DES-MOB-CUC-INFO-BAND | Band road | decorative Image | same | display |
| DES-MOB-CUC-INFO-ROWS | Hub rows | insetGrouped rows | M3 cards | nav sibling |

## 3. Zone

### DES-MOB-CUC-INFO `#sc-cuc-thong-tin`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| TopBar title | Thông tin về hệ thống đường bộ ≥16 | A `.nav-title` / `#page-title` | `LinmTopBar` | TopAppBar |
| Back | Quay lại → cuc | A `.back` / `#nav-back` | interactive pop | predictive back |
| Band | road band decorative | A `.band` / `#band-photo` `img` | `Image` · **≠** GIS | same |
| Row net | net + netSub 13 · RoadMark · › | B `.hub-row` `#row-net` | `LinmListRow` | same |
| Row works | works + worksSub · BridgeMark · › | B `#row-works` | `LinmListRow` | same |
| Row map | map + mapSub · Pin · › · `data-field=map` | B `#row-map` | `LinmListRow` | same |

**States:**

| State | Hành vi |
|-------|---------|
| default (signed-in) | band + 3 rows · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP |
| error | N/A hub API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** trên slug này |
| leave dirty | **N/A** (không form) |
| guest | Navigate login `next=/cuc/thong-tin` · **cấm** `alert` |
| tap row | push sibling slug (pending_confirm OK route) |

## 4. Copy SSOT

Thông tin về hệ thống đường bộ · Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý · Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý · Công trình đường bộ (cầu, hầm, cống...) · Tra cứu thông tin, hiện trạng công trình · Bản đồ số & tra cứu thông tin · Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» · device label · proto tap-cycle tín hiệu · «gen realapp» · invent row label lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · surface `#F2F2F7` · white cards · caption gray · band wash sky.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím tab indicator · **cấm** GIS overlay trên band.

## 6. Signal

**N/A** trên `#sc-cuc-thong-tin` — không capsule tín hiệu · **không** tap cycle.

## 7. Pictogram

| Control | Motif demo / web | SF Symbol | Material |
|---------|------------------|-----------|----------|
| rowNetIcon | RoadMark | `road.lanes` | `AddRoad` / `AltRoute` |
| rowWorksIcon | BridgeMark | bridge motif / curvepath | `Bridge` / `Architecture` |
| rowMapIcon | Pin | `mappin.and.ellipse` | `Place` |
| rowChevron | › | `chevron.right` | `ChevronRight` |
| navBack | ‹ | `chevron.left` | `ArrowBack` |

**Cấm** invent glyph · Must GAP-MOB-ICON-* = closed khi reuse web motif.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade band + rows | same |
| Row tap | push sibling / toast route | same |
| Back | pop → cuc | same |
| Offline | no block animation | same |

**Cấm** noise infinite pulse trên row.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Copy LOOKUP dual same · type title/row ≥16 · sub 13
- [ ] Auth gate guest → login next · signed-in show hub
- [ ] 3 routes: cuc-mang-luoi · cuc-tai-san · cuc-ban-do-so
- [ ] Back → cuc · **cấm** invent API · **cấm** WebView UI
- [ ] Icons RoadMark / BridgeMark / Pin only
- [ ] `map:none` trên band · GIS = sibling
- [ ] **cấm** alert / confirm native system
- [ ] Offline OK · leave dirty N/A
- [ ] e2e chỉ `/agent-qa*` · design **không** chạy

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.15.2 · feature=cuc-thong-tin · generatedAt=2026-11-19T00:00:00.000Z · contentHash=sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba · taskId=task_565ef830
