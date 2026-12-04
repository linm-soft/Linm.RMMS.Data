# UX analy — cuc-dbvn (mobile hub · Staff hoạt động Cục)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/cuc-dbvn-control-hint.md` · `cuc-dbvn-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /cuc/dbvn · auth required)
  → guest → login next=/cuc/dbvn
  → #sc-cuc-dbvn DES-MOB-CUC-DBVN LAY-HUB data-testid=cuc-home   ← this pack
  → rowPlan → cuc-ke-hoach
  → rowPatrol → cuc-tuan
  → rowAccept → cuc-nghiem-thu
  → rowStorm → cuc-thien-tai
  → rowSafety → cuc-atgt
  → rowReport → cuc-bao-cao
  → viewChip (canPickRole) → web-rmms-role-gate · cấm enqueue
  → navBack → cuc
  → tabs: none trên content
  → không child form / sheet / Lưu (GAP-MOB-ACT-02)
```

**Cấm** invent tab · invent `rootAsset` · reorder rows · gộp child hub body.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-DBVN `#sc-cuc-dbvn` | Hoạt động quản lý, bảo trì đường bộ | TopBar + list HIG | TopAppBar + M3 list OK | 6 rows |
| DES-MOB-CUC-DBVN-HERO | Hero | title + heroPhoto | same copy | display |
| DES-MOB-CUC-DBVN-ROWS | 6 cửa | HubRow cards | HubRow M3 | nav |
| DES-MOB-CUC-DBVN-CHIP | View chip | optional chip | same | role-gate |

## 3. Zone

### DES-MOB-CUC-DBVN `#sc-cuc-dbvn`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `.nav-back` | `LinmTopBar` back | same |
| Title L1 | Hoạt động quản lý, ≥16 | A `#page-title-l1` | title | same |
| Title L2 | bảo trì đường bộ ≥16 | A `#page-title-l2` | title2 | same |
| View chip | Cục đường bộ Việt Nam 13 | A `#view-chip` | Chip optional | same |
| Hero | heroPhoto decorative | A `#hero-photo` | `Image` · **≠** GIS | same |
| Row plan | Kế hoạch bảo trì · cal · sub · › | B `#row-plan` | `LinmListRow` | same |
| Row patrol | Hoạt động Tuần đường… · tools · › | B `#row-patrol` | row | same |
| Row accept | Nghiệm thu, thanh toán · tasks · › | B `#row-accept` | row | same |
| Row storm | Phòng chống thiên tai · cloud · › | B `#row-storm` | row | same |
| Row safety | An toàn giao thông · shield · › | B `#row-safety` | row | same |
| Row report | Báo cáo, thống kê · chart · › | B `#row-report` | row | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | hero + 6 rows · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A home API · sibling fail = blocker feature đó |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/cuc/dbvn` · **cấm** `alert` |
| !canPickRole | ẩn viewChip |
| canPickRole | hiện viewChip → role-gate |

## 4. Copy SSOT

Hoạt động quản lý, · bảo trì đường bộ · Kế hoạch bảo trì · Lập, phê duyệt và theo dõi kế hoạch · Hoạt động Tuần đường và Tuần kiểm đường bộ · Kiểm tra, phát hiện, xử lý, theo dõi hiện trạng · Nghiệm thu, thanh toán · Nghiệm thu khối lượng, hồ sơ, thanh toán · Phòng chống thiên tai · Theo dõi, cảnh báo, chỉ đạo ứng phó · An toàn giao thông · Quản lý ATGT, khắc phục điểm đen, điểm tiềm ẩn tai nạn · Báo cáo, thống kê · Tổng hợp, phân tích, báo cáo định kỳ · Cục đường bộ Việt Nam · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» / foot Gói · device label · proto tap-cycle tín hiệu · «gen realapp» · invent row `rootAsset` · label lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white cards · caption gray · surface `#F2F2F7`.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator.

## 6. Signal

**N/A** trên `#sc-cuc-dbvn` — không capsule tín hiệu (chrome shared_kit nếu shell có · **không** tap cycle).

## 7. Pictogram

| Control | Motif demo / web | SF Symbol | Material |
|---------|------------------|-----------|----------|
| rowPlanIcon | cal | `calendar` | `CalendarMonth` |
| rowPatrolIcon | tools | `wrench.and.screwdriver` | `Handyman` |
| rowAcceptIcon | tasks | `checklist` | `TaskAlt` |
| rowStormIcon | cloud | `cloud.fill` | `Cloud` |
| rowSafetyIcon | shield | `shield.fill` | `Shield` |
| rowReportIcon | chart | `chart.bar` | `BarChart` |
| rowChevron | › | `chevron.right` | `ChevronRight` |
| navBack | ‹ | `chevron.left` | `ArrowBack` |

**Cấm** invent glyph · Must GAP-MOB-ICON-* = closed khi reuse web motif.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade hero + rows | same |
| Row tap | push sibling | same |
| Chip tap | push role-gate | same |
| Offline | no block animation | same |

**Cấm** noise infinite pulse trên row.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Cùng 6 row copy LOOKUP · auth gate · optional viewChip
- [ ] Type: title/row ≥16 · sub/chip 13
- [ ] `map:none` — heroPhoto decorative only
- [ ] BFF none · **cấm** invent dbvn-home API · **cấm** `rootAsset`
- [ ] **Cấm** WebView · alert · watermark Gói · device label title
- [ ] Sibling `pending_confirm` không start trong pack
- [ ] Packet cite `ui/html-to-native-map.md` mỗi field §3

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | `2026-11-19T03:58:00.000Z` |
| taskId | `task_71edd013` |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
