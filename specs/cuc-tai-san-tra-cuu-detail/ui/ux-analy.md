# UX analy — cuc-tai-san-tra-cuu-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-tai-san-tra-cuu (list)
  → row + id → push #sc-cuc-tai-san-tra-cuu-detail DES-MOB-ASSET-SEARCH-DETAIL   ← this pack
#sc-cuc-tai-san-tra-cuu-detail  data-testid=cuc-tai-san-tra-cuu-detail  zone=PH-10
  → Back = pop cuc-tai-san-tra-cuu
  → Appear = GET asset/road-assets/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login next=/cuc/tai-san/tra-cuu
  → pinMap = PrimaryButton → /gis?focus={id} khi lat+lng · disabled !coords · cấm embed
  → hide-null fields · name hide nếu = code
  → không child form / sheet / segment / Tab 5 / list search
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ASSET-SEARCH-DETAIL `#sc-cuc-tai-san-tra-cuu-detail` | Chi tiết tài sản | nav-bar · back text «Tra cứu tài sản» | top-bar · icon-only back | pinMap / Thử lại |
| DES-MOB-ASSET-SEARCH-DETAIL-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-ASSET-SEARCH-DETAIL-PIN | Pin map | primary full-width | primary filled | → gis focus |
| DES-MOB-ASSET-SEARCH-DETAIL-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-ASSET-SEARCH-DETAIL-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-ASSET-SEARCH-DETAIL

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết tài sản | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Tên · Loại · Tuyến · KM · Trạng thái · Định vị · Cập nhật | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Pin | Xem trên bản đồ | `.btn-pin` `data-field=detail.pinMap` | `LinmPrimaryButton` | same |
| Empty | Không tìm thấy tài sản. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
| Loading | Đang tải… | `.loading` | Progress / HintText | same |
| Feedback | toast lỗi | toast | Toast | Toast |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET by id · bind RO hide-null · pin enabled nếu coords |
| empty 404 / miss id | EmptyChrome + Thử lại · **cấm** alert · **không** GET nếu id thiếu |
| loading | «Đang tải…» · **cấm** invent skeleton phức tạp |
| error / offline | toast `loadError` + empty + retry · **cấm** hardcode DTO |
| pin no coords | pinMap **disabled** · vẫn show button |
| pin has coords | pinMap enabled → `/gis?focus={id}` |
| permission | N/A |
| leave dirty | **N/A** — RO |

## 4. Copy SSOT

Chi tiết tài sản · Tra cứu tài sản · Mã · Tên · Loại · Tuyến · KM · Trạng thái · Định vị · Cập nhật · TS-QL1A-012 · Cầu vượt Phan Rang Km 12 · Cầu · QL.1A · 12+200 — 12+400 · Đang dùng · 11.567890, 108.987654 · 18/11/2026 14:30 · Xem trên bản đồ · Không tìm thấy tài sản. · Thử lại · Đang tải… · Không tải được tài sản.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất/embed map · English button.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-tai-san-tra-cuu-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · pin = text primary · không icon row.

## 8. Motion

| Trigger | Motion |
|---------|--------|
| Appear | fade fields / loading |
| Empty → content | crossfade |
| Toast | slide-up ~1.8s |
| Pin tap | native push gis (sibling) |

**Cấm** decorative confetti / parallax.

## 9. Dual parity checklist

| Item | iOS | Android |
|------|-----|---------|
| sc-* + data-testid | yes | yes |
| zone PH-10 | yes | yes |
| hide-null fields | yes | yes |
| pinMap disabled state | yes | yes |
| empty + retry | yes | yes |
| toast err | yes | yes |
| **cấm** embed map / CRUD | yes | yes |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.08.25.01 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:9bbb10c0+cts-detail-ux-20261119 |
| taskId | `task_5bcc5388` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.08.25.01 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
