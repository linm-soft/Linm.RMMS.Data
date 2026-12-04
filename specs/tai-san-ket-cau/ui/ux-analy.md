# UX analy — tai-san-ket-cau (mobile hub · Kết cấu hạ tầng)

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · `_data-analy/tai-san-ket-cau-control-hint.md` · `tai-san-ket-cau-real-data.md` · `po/requirement.md`  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · surface `#F2F2F7` · card `#FFFFFF` · label `#1C1C1E` · muted `#8E8E93`  
**Slash:** `/mobile-ui-ux-analy` · mode both · packKind `hub`  
**Hash skip:** **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 1. IA

```
(entry tai-san tileKcht / deep-link /tai-san/ket-cau · guest hoặc signed-in)
  guest → akGuestGate «Đăng nhập để xem kết cấu hạ tầng.» + CTA → trang-chu · không GET
  staff → #sc-tai-san-ket-cau DES-MOB-TSKC
    TopBar: back Quay lại · title Kết cấu hạ tầng
    appear → GET integration/asset-types?page=1&pageSize=200
    AK-03 search · client fold name/code · không re-GET
    AK-04 grid Live HubTile · AK-06 tap → tai-san-danh-sach?type={code} (done)
    AK-05 empty / emptyFilter / error+retry+toast
  back → tai-san
  tabs: none · shell tab giữ · FormMode none
```

**Cấm** invent tab · FAB · FilterBar Kind B · export · invent kcht API · hardcode 32/36.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TSKC `#sc-tai-san-ket-cau` | Kết cấu hạ tầng | HIG TopBar 390×844 | M3 TopAppBar 412×915 | hub scroll |
| guestGate | Gate | Empty + Primary | same | → trang-chu |
| AK-03 | Search | LinmSearchField | same | client fold |
| AK-04 / AK-06 | Type grid | LinmHubTile + pict | same | nav list `?type=` |
| AK-05 | Empty/error | Empty + retry | same | re-GET |

## 3. Zone

### DES-MOB-TSKC `#sc-tai-san-ket-cau`

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| TopBar | Quay lại · Kết cấu hạ tầng | A `.topbar` | `LinmTopBar` | same |
| Guest | Đăng nhập để xem kết cấu hạ tầng. · Đăng nhập | A `#guest-gate` | Empty + Primary | same |
| Loading | Đang tải… | A `#ak-loading` | Text 13 | same |
| Search | Tìm loại tài sản… | B `#ak-03` AK-03 | `LinmSearchField` | same |
| Grid | tiles Live | B `#ak-04` AK-04 | LazyVGrid / Lazy | same |
| Tile | name + pict | B `.hub-tile` AK-06 | `LinmHubTile` + pict | same |
| Empty | Không có loại… | B `#ak-05-empty` | EmptyChrome | same |
| EmptyFilter | Không tìm thấy… | B `#ak-05-filter` | EmptyChrome | same |
| Error | Không tải được… · Thử lại | B `#ak-05-error` | Text + Button | same |
| Toast | loadError | C `#toast` | `LinmToast` | same |

**States:**

| State | Hành vi |
|-------|---------|
| guest | gate · **không** GET |
| loading | «Đang tải…» · **cấm** full-screen block |
| empty types | AK-05 empty |
| filter 0 | AK-05 emptyFilter · giữ search |
| GET fail | AK-05 error + retry + toast · **cấm** fake tiles |
| offline | error path |
| leave dirty | **N/A** |
| tile tap | push `tai-san-danh-sach?type=` · **cấm** alert |

## 4. Copy SSOT

Kết cấu hạ tầng · Quay lại · Đăng nhập để xem kết cấu hạ tầng. · Đăng nhập · Tìm loại tài sản… · Đang tải… · Không có loại tài sản. · Không tìm thấy loại phù hợp. · Không tải được danh sách loại · Thử lại · Không tải được danh mục loại…

Proto sample tiles (illustrative · **cấm** ship hardcode count): Cầu · Đường · Hầm · Cống · Biển báo · …

**Cấm trên máy:** watermark Gói · device label · invent kcht API · hardcode «32/36» · alert.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · sky `#2A9AD4` · surface `#F2F2F7` · card white · muted gray.  
**Cấm** skin đỏ CCCD · **cấm** invent M3 tím.

## 6. Signal

**N/A** trên hub KCHT — không capsule tín hiệu.

## 7. Pictogram

| Control | Motif | SF Symbol | Material |
|---------|-------|-----------|----------|
| navBack | chevron | `chevron.left` | `ArrowBack` |
| search | magnifier | `magnifyingglass` | `Search` |
| tile (default) | building | `building.2` | `Apartment` |
| tile pict | code→`LinmAssetKchtPict` | motif map | same map |
| retry | refresh | `arrow.clockwise` | `Refresh` |
| guest CTA | login | — | — |

**Cấm** invent glyph lệch web LOOKUP / pict map.

## 8. A11y / touch

| Rule | Spec |
|------|------|
| Tap target | ≥44×44 (iOS) / ≥48×48 (Android) |
| Search label | 13 · field text ≥16 |
| Tile label | ≥16 |
| Contrast | label on surface · white on primary CTA |
| Toast | **không** modal alert |

## 9. DoR UX

| Check | Status |
|-------|--------|
| Dual prototype zones AK-03…AK-06 | PASS |
| Guest / empty / error / filter modes | PASS |
| Bind §B GET asset-types only | PASS |
| Nav tile → list `?type=` cite done | PASS |
| **Cấm** Kind B / CRUD / invent kcht / alert | PASS |
| Hash skip · no demo re-scan | PASS |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-19T15:30:00.000Z |
| taskId | `task_48689364` |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 taskId=task_48689364 -->
