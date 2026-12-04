# UX analy — hoat-dong-ke-hoach (mobile hub · Kế hoạch bảo trì)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/hoat-dong-ke-hoach-control-hint.md` · `hoat-dong-ke-hoach-real-data.md`  
**Brand tokens:** primary `#0C84C0` · sky `#0B4F8A`/`#2A9AD4` · card `#FFFFFF` · label `#1C1C1E` · caption `#8E8E93` · surface `#F2F2F7`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`

## 1. IA

```
(entry /hoat-dong/ke-hoach · auth required)
  → guest → login next=/hoat-dong/ke-hoach
  → #sc-hoat-dong-ke-hoach DES-MOB-HDKH LAY-PLAN PH-HUB data-testid=hoat-dong-ke-hoach   ← this pack
  → rowPlanInfo → hoat-dong-ke-hoach-thong-tin
  → zone1..4 → accordion local (default zone1 open)
  → kidRoutine/Periodic/Emergency ×4 → no-op · pendingCopy
  → ?focus=… → open zone + scroll kid
  → navBack → hoat-dong
  → tabs: none · toolbar: none
  → không child form / sheet / Lưu
  → twin cuc-ke-hoach = done (cite · cấm overwrite)
```

**Cấm** invent tab · invent kid BY-URL · reorder zones · bind work-orders trên hub · overwrite twin hub.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` | Kế hoạch bảo trì | TopBar + HIG list | TopAppBar + M3 list OK | hub |
| DES-MOB-HDKH-PLAN-INFO | Thông tin chung | HubRow | HubRow | nav thong-tin |
| DES-MOB-HDKH-ZONES | Khu QLĐB 1..4 | Accordion | Accordion | toggle |
| DES-MOB-HDKH-KIDS | Placeholder kids | PlaceholderRow | same | no-op |

## 3. Zone

### DES-MOB-HDKH `#sc-hoat-dong-ke-hoach`

| Zone | Demo (user thấy) | Map row (`ui/html-to-native-map.md`) | SwiftUI | Compose |
|------|------------------|--------------------------------------|---------|---------|
| Back | Quay lại | A `#nav-back` | `LinmTopBar` back | same |
| Title | Kế hoạch bảo trì ≥16 | A `#page-title` | title + cal | same |
| Plan info | Thông tin chung · info · › | B `#row-plan-info` | `LinmListRow` | same |
| Zone 1..4 | Khu Quản lý đường bộ N · road · ›/▾ | B `#zone-{n}` | Accordion | same |
| Kid routine | Bảo dưỡng thường xuyên + pending | B `.kid-routine` | PlaceholderRow | same |
| Kid periodic | Sửa chữa định kỳ + pending | B `.kid-periodic` | PlaceholderRow | same |
| Kid emergency | Sửa chữa đột xuất + pending | B `.kid-emergency` | PlaceholderRow | same |
| Pending | Chưa có màn hình. 13 | B `.pending-copy` | caption | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | title + planInfo + zone1 open · zones 2–4 collapsed · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API · sibling fail = blocker `hoat-dong-ke-hoach-thong-tin` |
| offline | hub **vẫn mở** sau auth · **cấm** full-screen block |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** (không form) |
| guest | navigate login `next=/hoat-dong/ke-hoach` · **cấm** `alert` |
| kid tap | **no-op** · giữ pending copy |
| focus query | open zone + `data-focus=1` scroll · ignore unknown |

## 4. Copy SSOT

Kế hoạch bảo trì · Thông tin chung · Khu Quản lý đường bộ 1 · Khu Quản lý đường bộ 2 · Khu Quản lý đường bộ 3 · Khu Quản lý đường bộ 4 · Bảo dưỡng thường xuyên · Sửa chữa định kỳ · Sửa chữa đột xuất · Chưa có màn hình. · Quay lại

**Cấm trên máy:** «Có mạng» · «Hiện trường · iPhone» · «· Android» title · «Phiên bản Gói N» / foot Gói · device label · proto tap-cycle tín hiệu · «gen realapp» · invent kid routes · label lệch LOOKUP.

## 5. Brand

Primary `#0C84C0` · sky wash `#0B4F8A`/`#2A9AD4` · white cards · caption gray · surface `#F2F2F7` · info tone blue trên planInfo.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím indicator.

## 6. Signal

**N/A** trên `#sc-hoat-dong-ke-hoach` — không capsule tín hiệu (chrome shared_kit nếu shell có · **không** tap cycle).

## 7. Pictogram

| Control | Motif demo / web | SF Symbol | Material |
|---------|------------------|-----------|----------|
| pageTitle / cal | cal | `calendar` | `CalendarMonth` |
| rowPlanInfoIcon | info | `info.circle.fill` | `Info` |
| zoneIcon | road | `road.lanes` / road asset | `AddRoad` / road vector |
| chevronZone closed | › | `chevron.right` | `ChevronRight` |
| chevronZone open | ▾ | `chevron.down` | `ExpandMore` |
| rowChevron | › | `chevron.right` | `ChevronRight` |
| navBack | ‹ | `chevron.left` | `ArrowBack` |

**Cấm** invent glyph · Must GAP-MOB-ICON-* = closed khi reuse web motif cal/info/road.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade planInfo + zones | same |
| Zone toggle | accordion expand/collapse | same |
| PlanInfo tap | push thong-tin | same |
| Kid tap | no-op (no push) | same |
| Focus | scrollIntoView kid | same |
| Offline | no block animation | same |

**Cấm** noise infinite pulse trên row/kid.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Cùng planInfo + 4 zones × 3 kids + auth + focus
- [ ] Type: title/row/zone/kid ≥16 · pending 13
- [ ] Kid = PlaceholderRow · **cấm** NavLink
- [ ] BFF none · **cấm** invent hub API · **cấm** bind work-orders
- [ ] **Cấm** WebView · alert · watermark Gói · device label title
- [ ] Twin `cuc-ke-hoach` cite · **cấm** overwrite
- [ ] Sibling `hoat-dong-ke-hoach-thong-tin` pending_confirm không auto start
- [ ] Packet cite `ui/html-to-native-map.md` mỗi field §3

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T06:45:00.000Z` |
| taskId | `task_65f8e5f1` |
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
