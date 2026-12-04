# UX analy — giam-sat-tuan-kiem

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/giam-sat-tuan-kiem-control-hint.md` (hash skip) · po-compact  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` / iOS `#34C759` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
Home/Field/Cuc → /giam-sat/tuan-kiem · SUP-01 #sc-giam-sat-tuan-kiem
  GET patrol/check-ins?patrolType=Tuần kiểm → Summary + rich cards
  Lọc sheet (scope supervise-inspect) → search/route/from/to → live GET
  Summary expand → group= toggle
  segMap → /giam-sat/ban-do · reset list
  card → /giam-sat/:id
  load-more · empty/error/guest
```

In-page tabs: segment list↔map (map = sibling push). Filter: **sheet**. Export: **none**. Type: **locked**.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-SUP `SUP-01` `#sc-giam-sat-tuan-kiem` | Giám sát tuần kiểm | TopBar + pill seg | TopBar + underline tabs | list |
| DES-MOB-SUP-FILTER | Sheet Lọc | bottom sheet 44 | bottom sheet 48 | Apply/Today/Clear |
| DES-MOB-SUP-SUM | Summary | 3-col cells | 3-col cells | expand/group |
| DES-MOB-SUP-LIST | Cards | inset RichCard | elevated RichCard | detail · more |
| DES-MOB-SUP-EMPTY | Empty/Error/Guest | EmptyChrome | same | Retry · Login |

## 3. Zone

### DES-MOB-SUP `#sc-giam-sat-tuan-kiem`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | title inspect + Back + Lọc | `.nav-bar` / `.top-bar` | `LinmTopBar` | TopAppBar |
| Segment | Danh sách / Bản đồ | `.seg` | `LinmSegment` | TabRow |
| Chip | applied filter | `.filter-chip` | Chip | FilterChip |
| Summary | Khu·VP·Phòng | `.summary` | SummaryCell | same |
| Cards | check-in inspect rows | `.rich-card` | `LinmRichCheckinCard` | same |
| Load more | Tải thêm | `.btn-more` | Ghost | TextButton |
| Sheet | Lọc fields · scope inspect | `#filter-sheet` / `#filterSheet` | Modal sheet | ModalBottomSheet |
| Empty/Error | states | `.state` | Empty/Error | same |
| Toast/cue | nav feedback | `.toast` / `.nav-cue` | Toast | Snackbar |
| Lock | patrolType hidden | `data-patrol-type` | query always | same |

**States:** loading · ready · filterOpen · filterApplied · summaryExpanded · empty · error · offline · guest · hasMore  
**OUT:** export · POST · invent API · ERP.* · embed map · attendance primary · omit type · root/`supervise-road` filter session · fake cards · toast giả filter/map · M3 tím · hub/journal gộp slug.

## 4. Copy SSOT

Giám sát tuần kiểm · Lọc · Danh sách điểm tuần · Bản đồ · Tìm kiếm · Tuyến · Từ ngày · Đến ngày · Hôm nay · Áp dụng · Xóa lọc · Khu · Văn phòng · Phòng · Tuyến dự kiến · Tuyến thực tế · Thời tiết · Sự cố · Xử lý · Nội dung · xem thêm · Tải thêm · Không có điểm tuần · Không tải được danh sách · Thử lại · Đăng nhập · Mất sóng — không giả dữ liệu

**Cấm trên máy:** «bản Gói N» · device watermark · raw `alert` · fake success · demoItems SSOT · omit type label as editable.

## 5. Brand

Primary `#0C84C0` · surface platform · radius 12–16 · type ≥13/16 · control ≥44/48 · **cấm** M3 tím.

## 6. Signal

Seg idx 0 = owner. Chip on = filter applied (`supervise-inspect`). Summary counts = Live `Summary`. HasMore footer = paging. Nav-cue only for sibling push (map/detail) — **không** toast giả filter. Query always includes `patrolType=Tuần kiểm`.

## 7. Pictogram

Building / mappin / weather icons stroke · thumb RO — **cấm** Material random Icons.Filled · **cấm** camera CTA trên list.

## 8. Motion

Không `/wf-anim`. Sheet present · chip fade · card press · load-more append · toast/cue short.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data · không crawl |
| GAP-MOB-GSTK-NAV-01 | dual `/giam-sat/tuan-kiem` | **PASS** |
| GAP-MOB-GSTK-SCR-01 | dual pack | **PASS** · ios+android `#sc-giam-sat-tuan-kiem` |
| GAP-MOB-GSTK-API-01 | BFF check-ins + type | **PASS** · Step 4b N/A design |
| GAP-MOB-GSTK-FLT-01 | live sheet · scope inspect | **PASS** · ≠ root/road session · cấm toast giả |
| GAP-MOB-GSTK-SUM-01 | summary+group | **PASS** |
| GAP-MOB-GSTK-MAP-01 | seg → ban-do | **PASS** · cấm embed |
| GAP-MOB-GSTK-DTL-01 | card → detail | **cite** pending_confirm |
| GAP-MOB-GSTK-PEER-01 | peer reuse | **PASS** · không overwrite |
| GAP-MOB-REAL-02 | fake cards | **PASS** · empty/error live-only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T07:13:20.000Z |
| status | confirmed |
| taskId | task_3b2fa813 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 -->
