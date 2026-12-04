# UX analy — giam-sat-tk-gs-td

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/giam-sat-tk-gs-td-control-hint.md` (hash skip) · po-compact  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` / iOS `#34C759` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
Home/Field/Cuc → /giam-sat/tk-gs-td · SUP-JRN-01 #sc-giam-sat-tk-gs-td
  multi-page GET patrol/check-ins?patrolType=Tuần đường&pageSize=500 → Summary + rows
  Lọc sheet (scope supervise-road) → from/to → live GET · chip
  viewChat ↔ viewCard · groupPerson client
  Summary expand → group= toggle
  row → /giam-sat/tk-gs-td/:id · review → sign sheet POST receiver-sign
  cap hint · empty/error/guest
```

In-page tabs: segment **chat↔card** (**≠** list↔map). Filter: **sheet** from/to only. Export: **none**. Type: **locked**. Map: **none**.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-JRN `SUP-JRN-01` `#sc-giam-sat-tk-gs-td` | Giám sát tuần đường | TopBar + pill seg | TopBar + underline tabs | journal |
| DES-MOB-JRN-FILTER | Sheet Lọc | bottom sheet 44 | bottom sheet 48 | Apply/Today |
| DES-MOB-JRN-SUM | Summary | 3-col cells | 3-col cells | expand/group |
| DES-MOB-JRN-ROWS | Rows | Thread / inset Card | Thread / elevated Card | detail · review |
| DES-MOB-JRN-SIGN | Sign sheet | note+pad | note+pad | Save/Clear |
| DES-MOB-JRN-EMPTY | Empty/Error/Guest/Cap | EmptyChrome | same | Retry · Login |

## 3. Zone

### DES-MOB-JRN `#sc-giam-sat-tk-gs-td`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | title road + Back + Lọc | `.nav-bar` / `.top-bar` | `LinmTopBar` | TopAppBar |
| View seg | Dòng thời gian / Danh sách | `.seg` | `LinmSegment` | TabRow |
| Group | Group theo nhân sự | `.group-check` | Toggle | Checkbox |
| Chip | applied filter | `.filter-chip` | Chip | FilterChip |
| Summary | Khu·VP·Phòng | `.summary` | SummaryCell | same |
| Chat rows | bubbles + review | `.thread` | ThreadBubble | same |
| Card rows | road cards + review | `.rich-card` | `LinmRichCheckinCard` | same |
| Cap | total > loaded | `.cap-hint` | Text muted | same |
| Filter sheet | from/to · scope road | `#filterSheet` | Modal sheet | ModalBottomSheet |
| Sign sheet | note + pad | `#signSheet` | Modal sheet | ModalBottomSheet |
| Empty/Error | states | `.state` | Empty/Error | same |
| Lock | patrolType hidden | `data-patrol-type` | query always | same |

**States:** loading · ready · filterOpen · filterApplied · grouped · summaryExpanded · signOpen · empty · error · offline · guest · capped  
**OUT:** map seg · export · POST check-in mới · invent API · ERP.* · journal-lines primary · pageSize 20 · omit type · toast giả filter · fake rows · M3 tím · gộp road-list/inspect/nhat-ky.

## 4. Copy SSOT

Giám sát tuần đường · Lọc · Dòng thời gian · Danh sách · Group theo nhân sự · Từ ngày · Đến ngày · Hôm nay · Áp dụng · Khu · Văn phòng · Phòng · Tuyến dự kiến · Tuyến thực tế · Thời tiết · Sự cố · Xử lý · Nội dung · Nhận xét · Đã nhận xét · Lưu chữ ký · Xóa pad · Xóa chữ ký · Không có điểm tuần · Không tải được danh sách · Thử lại · Đăng nhập · Mất sóng — không giả dữ liệu · Đã tải {n}/{total} điểm

**Cấm trên máy:** «bản Gói N» · device watermark · raw `alert` · fake success · demoItems SSOT · editable patrolType · map tab.

## 5. Brand

Primary `#0C84C0` · surface platform · radius 12–16 · type ≥13/16 · control ≥44/48 · **cấm** M3 tím.

## 6. Signal

Seg chat = default timeline. Chip on = filter applied (`supervise-road`). Summary = Live `Summary`. Cap hint = total > loaded (bulk 500 · **≠** load-more 20). Review label flips when signed. Nav-cue for detail/sign only — **không** toast giả filter. Query always `patrolType=Tuần đường`.

## 7. Pictogram

Building / mappin / weather stroke · thumb RO · sign pad canvas — **cấm** Material random Icons.Filled · **cấm** camera CTA / GPS capture trên list.

## 8. Motion

Không `/wf-anim`. Sheet present · chip fade · bubble/card press · sign pad stroke · toast/cue short.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data · không crawl |
| GAP-MOB-GSTJ-NAV-01 | dual `/giam-sat/tk-gs-td` | **PASS** |
| GAP-MOB-GSTJ-SCR-01 | dual pack | **PASS** · ios+android `#sc-giam-sat-tk-gs-td` |
| GAP-MOB-GSTJ-API-01 | BFF check-ins + type + pageSize 500 | **PASS** · Step 4b N/A design |
| GAP-MOB-GSTJ-FLT-01 | live sheet · scope road · no search/route | **PASS** · cấm toast giả |
| GAP-MOB-GSTJ-VIEW-01 | chat↔card · group person | **PASS** · ≠ list↔map |
| GAP-MOB-GSTJ-SUM-01 | summary+group | **PASS** |
| GAP-MOB-GSTJ-SIGN-01 | sign sheet | **PASS** design · SA verify BE |
| GAP-MOB-GSTJ-DTL-01 | row → detail | **cite** pending_confirm |
| GAP-MOB-GSTJ-PEER-01 | peer reuse | **PASS** · không overwrite |
| GAP-MOB-REAL-02 | fake rows | **PASS** · empty/error live-only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T08:50:00.000Z |
| status | confirmed |
| taskId | task_9005489a |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 -->
