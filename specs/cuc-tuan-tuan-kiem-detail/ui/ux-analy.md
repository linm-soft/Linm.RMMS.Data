# UX analy — cuc-tuan-tuan-kiem-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-tuan-tuan-kiem (list)
  → row + id → push #sc-cuc-tuan-tuan-kiem-detail DES-MOB-PATROL-INSPECT-DETAIL   ← this pack
#sc-cuc-tuan-tuan-kiem-detail  data-testid=cuc-tuan-tuan-kiem-detail  zone=PH-10
  → Back = pop cuc-tuan-tuan-kiem
  → Appear = GET patrol/findings/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login PATROL_INSPECT_LOGIN
  → hide-null 11 fields · km derived · dueAt ICT · status raw
  → map: none · không pinMap / child form / sheet / segment / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-PATROL-INSPECT-DETAIL `#sc-cuc-tuan-tuan-kiem-detail` | Chi tiết phát hiện | nav-bar · back text «Tuần kiểm» | top-bar · icon-only back | Thử lại |
| DES-MOB-PATROL-INSPECT-DETAIL-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-PATROL-INSPECT-DETAIL-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-PATROL-INSPECT-DETAIL-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-PATROL-INSPECT-DETAIL

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết phát hiện | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Loại · Trạng thái · Hạng mục · KM · Phía · Phạm vi · Nguồn · Tuyến · Hạn xử lý · Mô tả | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Empty | Không tìm thấy phát hiện. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
| Loading | Đang tải… | `.loading` | Progress / HintText | same |
| Feedback | toast lỗi | toast | Toast | Toast |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET by id · bind RO hide-null |
| empty 404 / miss id | EmptyChrome + Thử lại · **cấm** alert · **không** GET nếu id thiếu |
| loading | «Đang tải…» · **cấm** invent skeleton phức tạp |
| error / offline | toast `loadError` + empty + retry · **cấm** hardcode DTO |
| permission | N/A |
| leave dirty | **N/A** — RO |

## 4. Copy SSOT

Chi tiết phát hiện · Tuần kiểm · Mã · Loại · Trạng thái · Hạng mục · KM · Phía · Phạm vi · Nguồn · Tuyến · Hạn xử lý · Mô tả · TK-QL1A-0042 · Hư hỏng mặt đường · open · Mặt đường · 12+100 — 12+250 · Trái · Km 12 · QL.1A · 25/11/2026 17:00 · Nứt ngang bề mặt đường khoảng 3m · Không tìm thấy phát hiện. · Thử lại · Đang tải… · Không tải được dữ liệu tuần kiểm.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất/pinMap/recheck · English button.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-tuan-tuan-kiem-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · không icon row · không pin.

## 8. Motion

| Trigger | Motion |
|---------|--------|
| Appear | fade fields / loading |
| Empty → content | crossfade |
| Toast | slide-up ~1.8s |

**Cấm** decorative confetti / parallax.

## 9. Dual parity checklist

| Item | iOS | Android |
|------|-----|---------|
| sc-* + data-testid | yes | yes |
| zone PH-10 | yes | yes |
| hide-null 11 fields | yes | yes |
| empty + retry | yes | yes |
| toast err | yes | yes |
| **cấm** pinMap / embed map / CRUD | yes | yes |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-ux-20261119-025500 |
| taskId | `task_8b7188a3` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.08.25.01 schemaVersion=1 -->
