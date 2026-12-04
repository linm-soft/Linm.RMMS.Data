# UX analy — thong-bao

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/thong-bao-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
shell / Home bell → push thong-bao / OP-02 (DES-MOB-INBOX)
  !token → OP-06 guest + CTA → trang-chu
  GET notification/inbox → rows / empty / error
  reload → GET refetch
  unread tap → POST mark-read · clear badge
  read row → disabled (no detail P1)
  back → shell / Home
```

In-page tabs: **none**. Filter: **none**. Export: **none**. Toolbar: **reload**. TabBar chrome: **không** trên slug này (push từ Home/shell).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-INBOX `OP-02` | Thông báo | LargeTitle + back + reload | TopAppBar + back + reload | toolbar |
| `#opsList` | List rows | scroll | scroll | unread mark-read |
| `#opsGuestGate` `OP-06` | Guest | Empty + primary | Empty + primary | → trang-chu |
| `#opsEmpty` | Empty | EmptyChrome | EmptyChrome | reload OK |

## 3. Zone

### DES-MOB-INBOX `OP-02`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back + Làm mới | LargeTitle / top bar | `LinmLargeTitle` + back + toolbar | `LinmTopBar` + reload |
| Loading | Đang tải… | `.meta` | Text / busy | same |
| Error | Không tải được… | `.error` | error / `LinmToast` + retry | same |
| Empty | Không có thông báo | EmptyChrome | `EmptyChromeView` | `EmptyChrome` |
| Guest | Đăng nhập… + CTA | Empty + primary | EmptyChrome + `LinmPrimaryButton` | same |
| Row | title · unread · chips · datetime | `.row` `OP-03` | `LinmListRow` | same |
| Unread | Chưa đọc | `.unreadBadge` `OP-04` | badge/dot | same |
| Chips | priority / type | `.chip` | caption chips | same |
| Toast | mark-read fail | toast | `LinmToast` | same |

**States:** guest · loading · ready · empty · error · mark-read · mark-read-error · reload · leave N/A  
**OUT:** filter chips · search · export · detail sheet · mark-all · invent `api/v1/ops` · overwrite peer `ops`.

## 4. Copy SSOT

Thông báo · Làm mới · Đăng nhập để xem thông báo. · Đăng nhập · Đang tải… · Không tải được thông báo. Thử lại. · Không có thông báo · Chưa đọc · Không đánh dấu đã đọc. Thử lại. · `—`

**Cấm trên máy:** filter placeholder · mark-all · detail title · «bản Gói N» · watermark · raw `alert` · ERP copy.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 16 · unread accent primary · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug (bell badge ở parent Home / shell).

## 7. Pictogram

Back system chevron dual. Reload toolbar icon/text «Làm mới». Unread dot/badge — **cấm** Material invent ngoài kit. Priority/type = caption chips (ẩn empty).

## 8. Motion

Không `/wf-anim`. Reload busy · row press opacity (unread only) · toast fade mark-read error. Read row no press affordance.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-F-TB-01 | BE filter · UI không | **PASS** · **cấm** invent filter |
| GAP-F-TB-02 | BE mark-all · UI không | **PASS** · **OUT** |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** `OP-02` ios+android |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | LargeTitle / TopBar / ListRow / badge / Empty / Toast | **implement_kit** dual |
| GAP-MOB-ACT-07 | no typed CRUD | **PASS** · list + reload + mark-read only |
| peer ops | same API | **PASS** · không overwrite |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-19T10:02:00.000Z` |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
