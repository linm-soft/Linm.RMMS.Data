# UX analy — giam-sat-tai-san (mobile hub · Thông tin tài sản)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/giam-sat-tai-san-control-hint.md` · `giam-sat-tai-san-real-data.md` · `po/requirement.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · surface `#F2F2F7` · card `#FFFFFF` · label `#1C1C1E` · muted `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`  
**Hash skip:** **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 1. IA

```
(entry giam-sat / deep-link /giam-sat/tai-san · guest hoặc signed-in)
  guest → guestMsg + CTA Đăng nhập → dang-nhap · không GET
  staff → #sc-supervise-asset-dash DES-MOB-GSTS
    TopBar: back Giám sát · title Thông tin tài sản
    Segment: Danh sách (ON) · Bản đồ → ban-do
    Total Live (GSTS-04) · typeRow* (GSTS-05) → tai-san-danh-sach?type=
    empty GSTS-06 · error+Retry GSTS-07
  tabs: none · shell tab giữ · FormMode none
```

**Cấm** invent tab · FAB · FilterBar · export · map engine on slug · start sibling (NAV-01 cite done).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-GSTS `#sc-supervise-asset-dash` | Thông tin tài sản | HIG TopBar 390×844 | M3 TopAppBar 412×915 | hub scroll |
| GSTS-02 guest | Gate | Empty + Primary | same | → dang-nhap |
| GSTS-03 segment | Danh sách / Bản đồ | Segment | same | map → ban-do |
| GSTS-04 total | Tổng số + n | dash card | same | Live |
| GSTS-05 rows | type rows | ListRow/RichCard | same | → list?type= |
| GSTS-06 empty | Chưa có số liệu… | EmptyState | same | — |
| GSTS-07 error | Không tải… · Retry | Error + Primary | same | re-GET |

## 3. Zone

### DES-MOB-GSTS `#sc-supervise-asset-dash`

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| TopBar | Giám sát · Thông tin tài sản | A `.topbar` | `LinmTopBar` | same |
| Guest | Đăng nhập để xem… · Đăng nhập | A `#guest-gate` GSTS-02 | Empty + Primary | same |
| Segment | Danh sách · Bản đồ | B `#seg` GSTS-03 | SegmentedControl kit | same |
| Total | Tổng số · n | B `#total` GSTS-04 | dash Text / Wallet-lite | same |
| typeRow | icon · label · count › | B `#type-list` GSTS-05 | `LinmListRow` / RichCard | same |
| Empty | Chưa có số liệu… | B `#empty` GSTS-06 | EmptyState | same |
| Error | Không tải… · Thử lại | B `#error` GSTS-07 | Error + Primary | same |
| Loading | Đang tải… | B `#loading` | Text/Progress | same |
| Toast | nav hint | C `#toast` | `LinmToast` | same |

**States:**

| State | Hành vi |
|-------|---------|
| guest | gate · **không** GET |
| loading | «Đang tải…» · **cấm** full-screen block chrome |
| OK | total + rows Live |
| empty | GSTS-06 · **cấm** fake |
| error / offline | GSTS-07 + Retry · **cấm** fake |
| leave dirty | **N/A** |
| typeRow tap | push `tai-san-danh-sach?type=` |
| segMap | push `ban-do` |

## 4. Copy SSOT

Thông tin tài sản · Giám sát · Đăng nhập để xem thông tin tài sản. · Đăng nhập · Danh sách · Bản đồ · Tổng số · Đang tải… · Chưa có số liệu tài sản · Chưa có loại tài sản để hiển thị. · Không tải thông tin tài sản · Thử lại

Proto sample (Live bind · **cấm** ship hardcode): total `128` · rows Biển báo `42` · Cầu `18` · Cống `12`.

**Cấm trên máy:** watermark Gói · device label · invent label API · fake counts · alert.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · surface `#F2F2F7` · card white · muted gray.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím.

## 6. Signal

**N/A** trên hub Giám sát tài sản — không capsule tín hiệu (shell chrome riêng).

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| navBack | chevron | `chevron.left` | `ArrowBack` |
| segMap | map | `map` | `Map` |
| typeIcon | per assetCode | client LABEL-01 | same |
| typeRow chevron | disclosure | `chevron.right` | `ChevronRight` |
| empty | tray | `tray` | `Inbox` |
| retry | refresh | `arrow.clockwise` | `Refresh` |

**Cấm** invent glyph lệch web LOOKUP motif · **cấm** invent label API.

## 8. Motion

| Event | iOS | Android |
|-------|-----|---------|
| Appear | fade dash + rows | same |
| Retry / appear GET | spin inline → Live | same |
| typeRow tap | push list?type= | same |
| segMap | push ban-do | same |
| Guest CTA | push dang-nhap | same |

**Cấm** noise infinite pulse trên row.

## 9. Dev checklist (parity)

- [ ] Dual prototype path `ios/` · `android/` (**GAP-MOB-DES-PFX-01**)
- [ ] Zones `GSTS-01`…`GSTS-07` · `#sc-supervise-asset-dash` parity web
- [ ] Live GET `gis/summary-by-type` · **cấm** fake counts
- [ ] Guest gate · no GET
- [ ] typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do` · cite siblings done
- [ ] LABEL-01 client label/icon · **cấm** invent label API
- [ ] Kit map dual · **cấm** raw invent · **cấm** alert · **cấm** mfeStdUrl / ERP.*

## Version meta

skillId=mobile-ui-ux-analy · skillVersion=2026.11.18.1 · feature=giam-sat-tai-san · generatedAt=2026-11-20T02:05:00.000Z · taskId=task_1308c045 · status=confirmed
