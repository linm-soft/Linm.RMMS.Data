# UX analy — van-de

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/van-de-control-hint.md` + `van-de-real-data.md` (hash skip) · po/requirement.md  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
trang-chu / shell Incident → push van-de / INC-L (DES-MOB-VD-LIST)
  GET incident/incidents → cards / empty / error / offline
  btnFilter → filter.sheet → Today/Apply → sessionStorage + refetch
  chips status/severity + orgBand → refetch
  segment map → incident.map embed peer ban-do
  write: FAB/banner → van-de-moi · checklist → van-de-checklist
  card → van-de-detail · chat → van-de-trao-doi · assign → cong-viec
  back → trang-chu
```

In-page tabs: **none** (segment ≠ tabs). Filter: **sheet+chips+orgBand**. Export: **none**. Toolbar: filter (+ checklist if write).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-VD-LIST `INC-L` | Quản lý vấn đề | LargeTitle + Lọc + checklist | TopAppBar + filter + checklist | list |
| DES-MOB-VD-FILTER `filter.sheet` | Lọc | bottom sheet | ModalBottomSheet | Apply/Today |
| DES-MOB-VD-CHIPS `chips` | status/severity | chip row | chip row | toggle refetch |
| DES-MOB-VD-MAP `incident.map` | Bản đồ sự cố | embed Gis | embed Gis | peer |
| DES-MOB-VD-CARD `card.*` | Card | rich card | rich card | → detail |
| DES-MOB-VD-FAB `fabCreate` | Tạo | FAB | FAB | → moi |

## 3. Zone

### DES-MOB-VD-LIST `INC-L`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + Lọc + checklist | LargeTitle/TopBar | `LinmLargeTitle` | `LinmTopBar` |
| Segment | Danh sách / Bản đồ sự cố | Segment | `LinmSegment` | same |
| OrgBand | summary/group | Band | org band | same |
| Chips | TT / severity | Chip | chips | same |
| Banner | Nhận diện sự cố | Banner write | banner | same |
| Loading/Error/Empty/Offline | §E copy | state | Empty/Toast | same |
| Card | title…status+icons | rich card | `LinmListCard` | same |
| FAB | Tạo | FAB write | `LinmFAB` | same |
| Filter sheet | search…dates | sheet | bottom sheet | ModalBottomSheet |

**States:** loading · ready · empty · filter-empty · error · offline · map · filter · write-nav  
**OUT:** export · typed CRUD · invent filter · invent map API · gộp siblings form.

## 4. Copy SSOT

Quản lý vấn đề · Lọc · Mẫu kiểm tra · Danh sách · Bản đồ sự cố · Tất cả TT · Mới · Cao · Trung bình · Nhận diện sự cố · Tạo · Tìm kiếm vấn đề… · Tuyến · Loại · Trạng thái · Từ ngày · Đến ngày · Hôm nay · Áp dụng · Đang tải… · Chưa có vấn đề · Không có vấn đề khớp bộ lọc. · Không tải danh sách. Thử lại. · Mất sóng — không giả dữ liệu. · Có định vị · Chưa định vị · Trạng thái: … · `—`

**Cấm trên máy:** export · «bản Gói» · watermark · raw alert · ERP copy · invent chip ngoài web KIND/STATUS/SEVERITY.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · warn `#FCB43C` · success `#3CB448` · danger `#F03C30` · radius card 14–16 · segment label **13** · **cấm** M3 tím indicator trên Android.

## 6. Signal

N/A badge trên slug (entry từ Home/shell). Offline/error = banner+toast — **không** giả list.

## 7. Pictogram

Back chevron dual · filter funnel · checklist · camera banner · warning/type · mappin · person · phone · chat · briefcase · list · plus FAB · gps chip. **Cấm** Material invent ngoài kit map.

## 8. Motion

Không `/wf-anim`. Sheet present/dismiss · chip toggle · card press opacity · FAB scale · toast fade · segment crossfade list↔map.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data · không crawl |
| GAP-F-VD-01 | CTX | **PASS** · PO closed |
| GAP-F-VD-02 | map embed peer | **PASS** · ban-do · cấm invent API |
| GAP-F-VD-03 | export OUT | **PASS** · cấm invent |
| GAP-F-VD-04 | siblings enqueue | **PASS** · pending_confirm · không gộp |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** `INC-L` ios+android |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | LargeTitle/TopBar/Segment/chips/card/FAB/sheet/Empty/Toast | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T00:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-design-20261120 |
| taskId | task_db4ca65d |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
