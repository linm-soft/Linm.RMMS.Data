# UX analy — cong-viec

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/cong-viec-control-hint.md` + `cong-viec-real-data.md` (hash skip) · po/requirement.md  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
trang-chu / shell Work → push cong-viec / GV-W (DES-MOB-CV-LIST)
  GET maintenance/work-orders → cards / empty / error / offline
  btnFilter → filter.sheet (route · from/to · Hôm nay/Áp dụng) · persist rmms.work.listFilter
  orgBand → group filter từ page.summary
  search debounce 300ms → GET search
  hub qlHat → /van-de | ?mode=assign
  card WORK-L press → cong-viec-detail
  act.chat/progress/log/estimate → siblings (stopPropagation)
  watchOnly cuc → ẩn chat/progress/estimate
  back → trang-chu
```

In-page tabs: **none**. Filter: **sheet+orgBand**. Export: **none**. Toolbar: **filter** · **không** reload icon riêng.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-CV-LIST `GV-W` | Danh sách công việc | LargeTitle + funnel | TopAppBar + filter | list |
| DES-MOB-CV-ORG `orgBand` | Band org | summary band | same | group |
| DES-MOB-CV-SEARCH `mnt-search` | Tìm kiếm | SearchField | same | debounce |
| DES-MOB-CV-HUB `row-mnt-hub` | Giao việc xử lý | HubRow | same | qlHat |
| DES-MOB-CV-CARD `WORK-L` | Card | pressable card | same | → detail |
| DES-MOB-CV-ACTIONS `act.*` | Peer icons | IconButton ×≤4 | same | siblings |
| DES-MOB-CV-FILTER `filter.sheet` | Bộ lọc | bottom sheet | ModalBottomSheet | apply |
| DES-MOB-CV-ASSIGN `mode=assign` | Embed | in-slug | same | **không** list DoD |

## 3. Zone

### DES-MOB-CV-LIST `GV-W`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + Lọc + back | LargeTitle/TopBar | `LinmLargeTitle` | `LinmTopBar` |
| orgBand | summary/group | Manager band | org band | same |
| Search `mnt-search` | Tìm kiếm công việc… | SearchField | `LinmSearchField` | same |
| Hub `row-mnt-hub` | Giao việc xử lý | HubRow | `LinmListRow` | same |
| Loading/Error/Empty/Offline | §E copy | state | Empty/Toast | same |
| Card `WORK-L` | title·org·facts·status | list card | `LinmListCard` | same |
| Actions `act.*` | chat/progress/log/estimate | IconButton | `LinmIconButton` | same |
| Filter sheet | Tuyến · Từ/Đến · Áp dụng | sheet | bottom sheet | ModalBottomSheet |

**States:** loading · ready · empty · filterEmpty · error · offline · watchOnly · !qlHat  
**OUT:** export · typed CRUD · invent API · gộp siblings form · map GPS · mfeStdUrl.

## 4. Copy SSOT

Danh sách công việc · Lọc · Tìm kiếm công việc… · Giao việc xử lý · Đang tải… · Chưa có công việc · Không có công việc trong khoảng ngày đã chọn. · Không tải được danh sách công việc. · Mất sóng — không giả dữ liệu. · Tuyến · Từ ngày · Đến ngày · Hôm nay · Áp dụng · Đóng · Tình trạng xử lý: · Chờ xử lý · Đang xử lý · Đã hoàn thành · Đã hủy · giao việc cho… · thời hạn · Gọi điện · Trao đổi · Cập nhật tiến độ · Nhật ký · Ước lượng · `—`

**Cấm trên máy:** export · «bản Gói» · watermark · raw alert · ERP copy · invent status ngoài map VN · demo-json rows.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · warn `#FCB43C` · success `#3CB448` · danger `#F03C30` · radius card 14–16 · sheet radius 16 top · **cấm** M3 tím indicator trên Android.

## 6. Signal

Home tile «Công việc» / shell Work tab. Error/offline = toast + empty items — **không** giả list khi BFF fail. Filter badge khi from/to ≠ default hoặc route set.

## 7. Pictogram

Back chevron dual · funnel filter · search · hub chevron+ · status chrome · act icons (chat/sync/list/plus). **Cấm** Material invent ngoài kit map · **cấm** FAB · **cấm** export icon.

## 8. Motion

Không `/wf-anim`. Search debounce · card press opacity · icon stopPropagation · sheet slide-up · toast fade · state crossfade list↔empty/error.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data · không crawl |
| GAP-F-CV-01 | CTX | **PASS** · PO closed |
| GAP-F-CV-02 | assign embed DoD | **PASS** · in-slug · không primary list DoD |
| GAP-F-CV-03 | export | **PASS** · OUT · cấm invent |
| GAP-F-CV-04 | siblings enqueue | **PASS** · pending_confirm · không start |
| GAP-MOB-CV-LIST-01 | dual Design + reviewUrl | **PASS** · this turn |
| GAP-MOB-CV-FILTER-01 | sheet+orgBand | **PASS** · prototype dual |
| kit_missing | LargeTitle/search/hub/card/sheet/Empty/Toast | **implement_kit** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T04:25:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-design-list-20261120a |
| taskId | task_05bc0753 |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
