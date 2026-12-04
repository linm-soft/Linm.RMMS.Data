# UX analy — web-rmms-role-gate

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint · real-data §A+§B  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#34C759` · warn `#FF9500` · danger `#F03C30` · surface `#F2F2F7`

## 1. IA

```
Login → GET auth/profile (+enrich) → DES-MOB-RG-01 (Hồ sơ vai trò)
Persona (review board only): Tuần đường | Tuần kiểm | Nghiệm thu | Hạt trưởng (QL_HAT)
Screens (content panels · peer tabs shared_kit):
- RG-01 Hồ sơ → RO profile + caps
- RG-03a Trang chủ → tiles gated roleCaps (peer home)
- RG-03b Hub / Tab → quick ẩn NT trên hub TD · tab highlight theo vai
- RG-03c Sự cố → CTA Giao việc iff qlHat → assign sheet (assignee/team/hangMuc/dueAt/note)
- RG-03d Phát hiện / NT → Pass/Fail iff tuanKiem · NT link prior RO · cấm assign
Tab order (peer shell · **cấm invent**): Trang chủ · Tuần đường · Tuần kiểm · Sự cố · Thêm
```

**Cấm** invent tab / reorder. tabs=none trên surface gate; shell tabs = peer gated.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-RG-00 | Frame phone | HIG ≤430 | M3 ≤430 | — |
| DES-MOB-RG-01 | Hồ sơ vai trò | Nav title inline | SmallTopAppBar | — (RO) |
| DES-MOB-RG-02 | Chức danh Hạt (seed cite) | peer Master | peer | LeaveConfirm dirty |
| DES-MOB-RG-03a | Trang chủ | tab Trang chủ | same | tiles gated |
| DES-MOB-RG-03b | Hub / Tab | `LinmTabBar` | same | quick · tab |
| DES-MOB-RG-03c | Sự cố | sheet assign | bottom sheet | **Giao việc xử lý** / Hủy / Giao |
| DES-MOB-RG-03d | Phát hiện / NT | Full | Full | **Đạt** / **Không đạt** · link NT |

## 3. Zone

### DES-MOB-RG-01

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Hồ sơ vai trò | A `.topbar .title` | `NavigationStack` title | `TopAppBar` |
| Body profile | Họ tên · Chức danh Chip · Gói quyền Chip | B `.row` / `.chip` | Text + Chip RO | same |
| Caps | Tuần đường / Tuần kiểm / Nghiệm thu / QL_HAT Flag | B `.flag` | Flag RO | same |
| Seed cite | HAT-TRUONG/HAT-PHO → QL_HAT · MANAGER không suy Giao việc | B RG-02 chips | Text/Chip cite | same |

**States:** default (Live profile) · loading bone · error/offline toast · empty guest→login · permission N/A · leave N/A

### DES-MOB-RG-03a

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| Grid | ô Tuần đường / Tuần kiểm / Nghiệm thu / Sự cố / Bản đồ / Giao việc | B `#homeGrid .tile` | peer HomeGrid gated | same |

### DES-MOB-RG-03b

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| Quick | Mở ca · Nhật ký · Báo cáo ca · (NT **ẩn**) | B `.quick .q` | Quick gated | same |
| Tab | 5 tab label 13 · highlight theo vai | B `.tabs .tab` | `LinmTabBar` | same |

### DES-MOB-RG-03c

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| CTA | Giao việc xử lý (qlHat) | B `#btnAssign` | Button primary | same |
| Deny | toast Không có quyền… | B `#denyToast` | `LinmToast` | same |
| Sheet | Người nhận · Đơn vị · Hạng mục · Hạn · Ghi chú · Hủy/Giao | B `#assignSheet` | sheet | ModalBottomSheet |
| Leave | dirty Master/assign | — | LeaveConfirmModal | same |

### DES-MOB-RG-03d

| Zone | Demo | Map | SwiftUI | Compose |
|------|------|-----|---------|---------|
| SLA | Trong hạn Chip | B `#slaChip` | Chip RO | same |
| Confirm | Đạt / Không đạt (tuanKiem) | B `#btnPass` `#btnFail` | Buttons gated | same |
| NT | Xem phiếu đã xác nhận · **cấm** Giao việc | B `#ntLink` · `#btnNtAssign` hidden | Link RO | same |

## 4. Copy SSOT

Hồ sơ vai trò · Thông tin đăng nhập · Họ tên · Chức danh · Gói quyền · Năng lực vai · Tuần đường · Tuần kiểm · Nghiệm thu · QL_HAT · Trang chủ · Hub / Tab · Sự cố · Phát hiện / NT · Giao việc xử lý · Giao việc · Người nhận · Đơn vị bảo dưỡng · Hạng mục · Hạn xử lý · Ghi chú · Hủy · Giao · Đạt · Không đạt · Trong hạn · Xem phiếu đã xác nhận · Không có quyền giao việc. Chỉ gói QL_HAT. · Chỉ tuần kiểm được xác nhận · Mở ca · Nhật ký · Báo cáo ca · Thêm · Hạt trưởng (QL_HAT)

**Cấm trên máy:** «Có mạng» · device label «iPhone»/«Android» title · watermark Gói / gen realapp · Kind B / GAP-* / stub / CREATE·EDIT·VIEW EN · Signal tap cycle · hardcode SLA 24h · trừ tiền Mục IV.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · ok `#34C759` · warn `#FF9500` · danger `#F03C30` · surface `#F2F2F7`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím tab indicator.

## 6. Signal

N/A trên RG-01 — không pill mạng. Peer Home giữ signal OS path.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| Tab Trang chủ | house | `house.fill` | `Home` |
| Tab Tuần đường | mappin | `mappin.and.ellipse` | `Place` |
| Tab Tuần kiểm | check | `checkmark.shield` | `VerifiedUser` |
| Tab Sự cố | warning | `exclamationmark.triangle` | `Warning` |
| Tab Thêm | ellipsis | `ellipsis.circle` | `MoreHoriz` |
| Cap on | dot green | `circle.fill` | `Circle` |
| CTA assign | — | text CTA | text CTA |

**Cấm** invent `#i-*` lệch dual · Android-only filled pill.

## 8. Motion

Không `/wf-anim` trên role-gate shell. Sheet present/dismiss platform default.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · dùng control-hint + real-data · **cấm** re-scan |
| GAP-MOB-DES-PFX-01 | board path | dual `ios/` · `android/` |
| GAP-MOB-ACT-02 | action-tree | 1 slug gate · sheet peer cite only |
| GAP-MOB-REAL-02 | profile | bind Live GET · **cấm** in-app mock |
| GAP-MOB-ALIGN-01 | dual chrome | cùng copy VN · type 13/16 · chrome HIG vs M3 only |
| GAP-TYP-01 | type | label/tab 13 · field ≥16 |
| GAP-MOB-UX-07 | design ↔ HTML | khớp zone RG-* · persona board |

## Version meta

`skillId=mobile-ui-ux-analy` · `skillVersion=2026.11.15.2` · `writtenAt=2026-11-18T13:10:00.000Z` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `status=done`
