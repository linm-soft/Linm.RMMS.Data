# UX analy — cuc-ke-hoach-thong-tin-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-ke-hoach-thong-tin (list)
  → row + id → push #sc-cuc-ke-hoach-thong-tin-detail DES-MOB-PLAN-INFO-DETAIL   ← this pack
#sc-cuc-ke-hoach-thong-tin-detail  data-testid=cuc-ke-hoach-thong-tin-detail  zone=PH-10
  → Back = pop cuc-ke-hoach-thong-tin (planInfoListBase)
  → Appear = GET maintenance/work-orders/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login PLAN_INFO_LOGIN
  → progress = display `{n}%` · cấm PATCH / slider
  → không child form / sheet / segment / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-PLAN-INFO-DETAIL `#sc-cuc-ke-hoach-thong-tin-detail` | Chi tiết kế hoạch | nav-bar · back text «Thông tin chung» | top-bar · icon-only back | Thử lại (empty) |
| DES-MOB-PLAN-INFO-DETAIL-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-PLAN-INFO-DETAIL-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-PLAN-INFO-DETAIL-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-PLAN-INFO-DETAIL

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết kế hoạch | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Tiêu đề · Tuyến · Loại việc · Trạng thái · Hạn · Tiến độ · Đơn vị · Người nhận · Ghi chú | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Empty | Không tìm thấy kế hoạch. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
| Loading | Đang tải… | `.loading` | Progress / HintText | same |
| Feedback | toast lỗi | toast | Toast | Toast |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET by id · bind 10 RO fields |
| empty 404 / miss id | EmptyChrome + Thử lại · **cấm** alert · **không** GET nếu id thiếu |
| loading | «Đang tải…» · **cấm** invent skeleton phức tạp |
| error / offline | toast `loadError` + empty + retry · **cấm** hardcode WO |
| permission | N/A |
| leave dirty | **N/A** — RO |
| progress | text `{n}%` · **cấm** slider / PATCH |

## 4. Copy SSOT

Chi tiết kế hoạch · Thông tin chung · Mã · Tiêu đề · Tuyến · Loại việc · Trạng thái · Hạn · Tiến độ · Đơn vị · Người nhận · Ghi chú · KH-2026-0012 · Vá ổ gà QL.1A Km 12+200 · QL.1A · Sửa chữa · Đang thực hiện · 2026-11-30 · 45% · Đội QLĐB 1 · Nguyễn Văn A · Ưu tiên đoạn Phan Rang · Không tìm thấy kế hoạch. · Thử lại · Đang tải… · Không tải được kế hoạch.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất/progress slider · English button.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-ke-hoach-thong-tin-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · không icon row.

## 8. Motion

Không `/wf-anim` trên detail `cuc-ke-hoach-thong-tin-detail`.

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
| GAP-MOB-UX-07 | design ↔ HTML | Pack proto khớp design.md · 10 fields RO |
| GAP-MOB-DES-PFX-01 | Board path | `ios/` · `android/` tách |
| GAP-DES-DEV-VIEW-01 | real_view_parity | `v1` · peerStdUrl — · web PlanInfoDetailPage visual only |
| GAP-MOB-ACT-06 | Twin | enqueue pending_confirm · **cấm** auto start |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| taskId | `task_c49cb81c` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
