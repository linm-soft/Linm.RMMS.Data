# UX analy — cuc-tuan-tuan-duong-detail

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-tuan-tuan-duong (list)
  → row + id → push #sc-cuc-tuan-tuan-duong-detail DES-MOB-CTTDD   ← this pack
#sc-cuc-tuan-tuan-duong-detail  data-testid=cuc-tuan-tuan-duong-detail  zone=PH-10
  → Back = pop cuc-tuan-tuan-duong (patrolRoadListBase)
  → Appear = GET patrol/sessions/{id}
  → 404/null/missing id = EmptyChrome + Thử lại
  → 4xx/5xx/catch = toast + empty + retry · cấm fake 200
  → no token = auth gate login PATROL_ROAD_LOGIN
  → coverage = display `{n}%` · checkIns = count · cấm PATCH / nested / map
  → hide-null · cấm «—» filler · không child form / sheet / segment / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Cuc public — **không** shell Tab 5 trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CTTDD `#sc-cuc-tuan-tuan-duong-detail` | Chi tiết tuần đường | nav-bar · back text «Tuần đường» | top-bar · icon-only back | Thử lại (empty) |
| DES-MOB-CTTDD-FIELDS | Fields RO | card group | card group | — |
| DES-MOB-CTTDD-EMPTY | Empty | EmptyChrome | same | Thử lại |
| DES-MOB-CTTDD-LOADING | Loading | HintText | same | — |

## 3. Zone

### DES-MOB-CTTDD

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title Chi tiết tuần đường | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Fields | Mã · Loại tuần · Tuyến · KM · Trạng thái · Ngày tuần · Bắt đầu · Người tuần · Khu · Điểm tuần · Phủ sóng · Ghi chú | `.card-group` `.detail-field` | `LinmDetailField` | same |
| Empty | Không tìm thấy phiên tuần đường. + Thử lại | `.empty` `.btn-retry` | EmptyChrome + `LinmSecondaryButton` | same |
| Loading | Đang tải… | `.loading` | Progress / HintText | same |
| Feedback | toast lỗi | toast | Toast | Toast |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET by id · bind RO fields · hide-null |
| empty 404 / miss id | EmptyChrome + Thử lại · **cấm** alert · **không** GET nếu id thiếu |
| loading | «Đang tải…» · **cấm** invent skeleton phức tạp |
| error / offline | toast `loadError` + empty + retry · **cấm** hardcode session |
| permission | N/A |
| leave dirty | **N/A** — RO |
| coverage / checkIns | text only · **cấm** slider / PATCH / nested map |

## 4. Copy SSOT

Chi tiết tuần đường · Tuần đường · Mã · Loại tuần · Tuyến · KM · Trạng thái · Ngày tuần · Bắt đầu · Người tuần · Khu · Điểm tuần · Phủ sóng · Ghi chú · TD-2026-0042 · QL.1A · 12+000 — 15+500 · Đang tuần · 19/11/2026 · 19/11/2026 07:30 · Nguyễn Văn B · Khu QLĐB 1 · 8 · 72% · Đoạn Phan Rang ưu tiên · Không tìm thấy phiên tuần đường. · Thử lại · Đang tải… · Không tải được danh sách tuần đường.

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất/check-in · English button · «—» filler.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-tuan-tuan-duong-detail`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left `#i-chevron-left` | `chevron.left` | `ArrowBack` |

**Cấm** invent `#i-*` mới trên detail P1. Fields = text only · không icon row · không map pin.

## 8. Motion

Không `/wf-anim` trên detail `cuc-tuan-tuan-duong-detail`.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-CTTDD-NAV-01 | Native route detail | Push Full RO · back list |
| GAP-MOB-CTTDD-DATA-01 | GET by id | `patrol/sessions/{id}` only |
| GAP-MOB-CTTDD-CRUD-01 | Sheet RO | **cấm** typed CRUD / check-in write |
| GAP-MOB-CTTDD-TWIN-01 | Twin hoat-dong | reuse · **cấm** fork / auto-start |
| GAP-MOB-ACT-05 | Kit đã map | reuse TopBar / DetailField / Secondary / Empty / Toast |
| GAP-MOB-ALIGN-01 | Dual chrome | Cùng zones + copy · back HIG vs Material OK |
| GAP-TAB-01 | Tab | `tabs: none` · **cấm** invent Tab 5 / segment |
| GAP-TYP-01 | Type | label **13** · value **≥16** |
| GAP-DES-DEMO-RESCAN-01 | Hash skip | **Cấm** re-scan · dùng control-hint + real-data |
| GAP-MOB-UX-07 | design ↔ HTML | Pack proto khớp design.md · 12 fields RO hide-null |
| GAP-MOB-DES-PFX-01 | Board path | `ios/` · `android/` tách |
| GAP-DES-DEV-VIEW-01 | real_view_parity | `v1` · peerStdUrl — · web PatrolRoadDetailPage visual only |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:a3daad73+cttd-detail-ux-20261119 |
| priorContentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| taskId | `task_417dbc02` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
