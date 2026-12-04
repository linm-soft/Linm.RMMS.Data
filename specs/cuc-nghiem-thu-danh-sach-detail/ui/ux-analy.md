# UX analy — cuc-nghiem-thu-danh-sach-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-nghiem-thu-danh-sach (list)
  → row + id → push #sc-cuc-nghiem-thu-danh-sach-detail DES-MOB-ACCEPT-DETAIL   ← this pack
#sc-cuc-nghiem-thu-danh-sach-detail  data-testid=cuc-nghiem-thu-danh-sach-detail  zone=PH-10
  → Back = pop cuc-nghiem-thu-danh-sach
  → Appear = GET patrol/nghiem-thu/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login ACCEPT_LOGIN
  → hide-null 14 fields · km derived · dates ICT · template/assignee/zone coalesce
  → map: none · không scores / media / child form / sheet / segment / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ACCEPT-DETAIL `#sc-cuc-nghiem-thu-danh-sach-detail` | Chi tiết nghiệm thu | nav-bar · back text «Nghiệm thu» | top-bar · icon-only back | Thử lại |
| DES-MOB-ACCEPT-DETAIL-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-ACCEPT-DETAIL-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-ACCEPT-DETAIL-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-ACCEPT-DETAIL

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết nghiệm thu | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Mẫu · Tuyến · KM · Trạng thái · Kết quả · Ghi chú kết quả · Ngày · Bắt đầu · Kết thúc · Người · Khu · Hiện trường · Ghi chú | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Empty | Không tìm thấy hồ sơ nghiệm thu. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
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

Chi tiết nghiệm thu · Nghiệm thu · Mã · Mẫu · Tuyến · KM · Trạng thái · Kết quả · Ghi chú kết quả · Ngày nghiệm thu · Bắt đầu · Kết thúc · Người nghiệm thu · Khu · Thông tin hiện trường · Ghi chú · NT-QL1A-0012 · Nghiệm thu định kỳ · QL.1A · 10+000 — 10+500 · completed · Đạt · Đạt yêu cầu kỹ thuật · 18/11/2026 09:30 · 18/11/2026 08:00 · 18/11/2026 09:15 · Nguyễn Văn A · Khu 1 · Mặt đường khô, tầm nhìn tốt · Không phát sinh · Không tìm thấy hồ sơ nghiệm thu. · Thử lại · Đang tải… · Không tải được dữ liệu nghiệm thu.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất/scores/media · English button.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-nghiem-thu-danh-sach-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · không icon row · không camera.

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
| hide-null 14 fields | yes | yes |
| empty + retry | yes | yes |
| toast err | yes | yes |
| **cấm** scores / media / CRUD / export | yes | yes |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:cntdd-detail-ux-20261119-044000 |
| taskId | `task_2b1589a3` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.08.25.01 schemaVersion=1 -->
