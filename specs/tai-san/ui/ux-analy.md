# UX analy — tai-san (mobile hub · Tài sản)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/tai-san-control-hint.md` · `tai-san-real-data.md` · `po/requirement.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · surface `#F2F2F7` · card `#FFFFFF` · label `#1C1C1E` · muted `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`  
**Hash skip:** **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 1. IA

```
(entry trang-chu / deep-link /tai-san · guest hoặc signed-in)
  guest → guestGate «Đăng nhập để mở Tài sản.» + CTA → trang-chu · không GET
  staff → #sc-tai-san DES-MOB-TS
    TopBar: back Trang chủ · title Tài sản · reload Làm mới
    wallet AH-02..04 Live (routes + asset-types)
    sec Tra cứu → tileKcht · tileList (toast)
    sec Thu thập → tileCollect · tileAi (toast)
    sec Quản lý → tileAdjust (toast)
    AH-06 rowGis → nav ban-do (done)
    AH-07 Draft>0 → pendingItem toast HITL · pendingCta toast AI · ẩn khi 0
  tabs: none · shell tab giữ · FormMode none
```

**Cấm** invent tab · FAB · FilterBar · export · start sibling `pending_confirm`.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TS `#sc-tai-san` | Tài sản | HIG TopBar 390×844 | M3 TopAppBar 412×915 | hub scroll |
| guestGate | Gate | Empty + Primary | same | → trang-chu |
| AH-02..04 | Wallet | LinmWalletCard | same | Live |
| tiles | 5 HubTile | 2-col grid | same | toast sibling |
| AH-06 | Xem bản đồ | ListRow | same | nav ban-do |
| AH-07 | Chờ AI | Section + row + CTA | same | toast · ẩn empty |

## 3. Zone

### DES-MOB-TS `#sc-tai-san`

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| TopBar | Trang chủ · Tài sản · Làm mới | A `.topbar` | `LinmTopBar` | same |
| Guest | Đăng nhập để mở Tài sản. · Đăng nhập | A `#guest-gate` | Empty + Primary | same |
| Wallet | Hồ sơ · route · N loại | B `#wallet` AH-02..04 | `LinmWalletCard` | same |
| secLookup | Tra cứu | B `.section` | `LinmSectionLabel` | same |
| tileKcht/List | Kết cấu / Danh sách | B `.hub-tile` | `LinmHubTile` | same |
| secCollect + tiles | Thu thập · thủ công · AI | B | same | same |
| secManage + tile | Quản lý · Cập nhật / bớt | B | same | same |
| rowGis | Xem bản đồ › | B `#row-gis` AH-06 | `LinmListRow` | same |
| AH-07 | Chờ xác nhận… · draft · CTA | B `#ah-07` | Section+Row+Button | same |
| Toast | load/cand/sibling | C `#toast` | `LinmToast` | same |

**States:**

| State | Hành vi |
|-------|---------|
| guest | gate · **không** GET |
| loading | «Đang tải…» · **cấm** full-screen block |
| empty candidates | **ẩn** AH-07 |
| wallet fail | `—` + toast · tiles nav |
| cand fail | [] + toast · hub mở |
| offline | hub mở · toast · **cấm** block |
| leave dirty | **N/A** |
| sibling tap | toast VN · **cấm** alert |
| rowGis | push ban-do |

## 4. Copy SSOT

Tài sản · Trang chủ · Làm mới · Đăng nhập để mở Tài sản. · Đăng nhập · Đang tải… · Hồ sơ tài sản · Tra cứu · Kết cấu hạ tầng · Danh sách · Thu thập · Thêm thủ công · Nhận diện ảnh · Quản lý · Cập nhật / bớt · Xem bản đồ · Chờ xác nhận nhận diện · Bản nháp · Xem danh sách chờ · Không tải wallet… · Không tải danh sách chờ AI…

Wallet sample proto: title `QL.1` · sub `128 loại tài sản` (Live bind · **cấm** ship hardcode «32»).

**Cấm trên máy:** «Có mạng» · watermark Gói · device label · invent org API · hardcode «32» · alert.

## 5. Brand

Primary `#0C84C0` · wallet `#086A9A`→`#0C84C0`→`#2A9AD4` · surface `#F2F2F7` · card white · muted gray.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím.

## 6. Signal

**N/A** trên hub Tài sản — không capsule tín hiệu (shell chrome riêng).

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| navBack | chevron | `chevron.left` | `ArrowBack` |
| btnReload | refresh | `arrow.clockwise` | `Refresh` |
| tileKcht | building | `building.2` | `Apartment` |
| tileList | list | `list.bullet` | `List` |
| tileCollect | plus | `plus.circle` | `Add` |
| tileAi | camera | `camera` | `PhotoCamera` |
| tileAdjust | pencil | `pencil` | `Edit` |
| rowGis | map | `map` | `Map` |
| pending | doc | `doc.text` | `Description` |

**Cấm** invent glyph lệch web LOOKUP motif.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade hub + wallet | same |
| Reload | spin disable → Live | same |
| Tile / pending tap | toast 1.6s | same |
| rowGis | push ban-do | same |
| Guest CTA | pop/push trang-chu | same |

**Cấm** noise infinite pulse trên tile.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Zones `AH-02`…`AH-07` · `#sc-tai-san` parity web
- [ ] GAP-F-TS-01/02 Live wallet · **cấm** hardcode «32»
- [ ] Guest gate · no GET
- [ ] Toast sibling · rowGis nav ban-do · **cấm** alert · **cấm** start pending_confirm
- [ ] Kit map dual · **cấm** raw LazyVGrid / M3 invent
- [ ] 3 GET only · **cấm** invent asset-hub / ERP.* / mfeStdUrl
- [ ] Offline hub mở · AH-07 ẩn empty
- [ ] demo-parity Must closed · hash skip no re-scan

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=tai-san · packKind=hub · generatedAt=2026-11-19T13:20:00.000Z · taskId=task_dbab16ca · status=done
