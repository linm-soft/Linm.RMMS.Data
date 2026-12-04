# UX analy — cuc-mang-luoi-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-mang-luoi (list)
  → row + id → push #sc-cuc-mang-luoi-detail DES-MOB-CUC-NET-DETAIL   ← this pack
#sc-cuc-mang-luoi-detail  data-testid=cuc-mang-luoi-detail  zone=PH-10
  → Back = pop cuc-mang-luoi
  → Appear = GET integration/road-routes/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login next list
  → không child form / sheet / segment / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-NET-DETAIL `#sc-cuc-mang-luoi-detail` | Chi tiết tuyến | nav-bar · back text «Mạng lưới» | top-bar · icon-only back | Thử lại (empty) |
| DES-MOB-CUC-NET-DETAIL-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-CUC-NET-DETAIL-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-CUC-NET-DETAIL-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-CUC-NET-DETAIL

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết tuyến | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Tên · Loại · Cấp · (cha) · (ghi chú) | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Empty | Không tìm thấy tuyến. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
| Loading | Đang tải… | `.loading` | Progress / HintText | same |
| Feedback | toast lỗi | toast | Toast | Toast |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET by id · bind 4–6 fields |
| empty 404 / miss id | EmptyChrome + Thử lại · **cấm** alert · **không** GET nếu id thiếu |
| loading | «Đang tải…» · **cấm** invent skeleton phức tạp |
| error / offline | toast `netLoadError` + empty + retry · **cấm** hardcode tuyến |
| permission | N/A |
| leave dirty | **N/A** — RO |
| parent/notes empty | **ẩn** field dual |

## 4. Copy SSOT

Chi tiết tuyến · Mạng lưới · Mã · Tên · Loại tuyến · Cấp đường · Tuyến cha · Ghi chú · QL.1A · Quốc lộ 1A · đoạn Phan Rang · Quốc lộ · Cấp I · NT.NET — Mạng lưới Ninh Thuận · Đoạn giám sát Cục · Không tìm thấy tuyến. · Thử lại · Đang tải… · Không tải được mạng lưới.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất · English button.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-mang-luoi-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · không icon row.

## 8. Motion

Không `/wf-anim` trên detail `cuc-mang-luoi-detail`.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-ACT-01/02 | Gộp list/search/write | **Cấm** — 1 slug = detail RO |
| GAP-MOB-ACT-05 | Kit đã map | reuse TopBar / DetailField / Secondary / Empty / Toast |
| GAP-MOB-ACT-07 | GET / retry / back | **cùng slug** · **không** enqueue |
| GAP-MOB-ALIGN-01 | Dual chrome | Cùng zones + copy · back HIG vs Material OK |
| GAP-TAB-01 | Tab | `tabs: none` · **cấm** invent Tab 5 / segment |
| GAP-TYP-01 | Type | label **13** · value **≥16** |
| GAP-DES-DEMO-RESCAN-01 | Hash skip | **Cấm** re-scan · dùng control-hint + real-data |
| GAP-MOB-UX-07 | design ↔ HTML | Pack proto khớp design.md · conditional parent/notes |
| GAP-MOB-DES-PFX-01 | Board path | `ios/` · `android/` tách |
| GAP-DES-DEV-VIEW-01 | real_view_parity | `v1` · peerStdUrl — · web NetDetailPage visual only |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| taskId | `task_e3e789c1` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
