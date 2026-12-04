# UX analy — cuc-phien

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
(auth) … → cuc-van-hanh
  tile «Tuần kiểm» + query zone/from/to
  → push #sc-cuc-phien DES-MOB-CUC-PHIEN   ← this pack
#sc-cuc-phien
  → Back = pop cuc-van-hanh
  → Query strip = read-only khu · từ · đến (không edit bar)
  → Appear query đủ = GET patrol/sessions (patrolType=Tuần kiểm)
  → Missing query = error + Thử lại · không GET
  → 0 items = empty route.empty
  → 4xx/5xx/offline = error loadError + retry
  → Tap row = no-op (display only)
  → không segment · không FAB · không child form
```

**Cấm** invent tab / Kind B filter / export. `tabs: none` (GAP-TAB-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-PHIEN `#sc-cuc-phien` | Tuần kiểm | nav-bar | top-app-bar | list · empty/error |
| DES-MOB-CUC-PHIEN-FILTER | Khu · kỳ | query strip | same | read-only |
| DES-MOB-CUC-PHIEN-ROW | Phiên | list-row | same | display |
| DES-MOB-CUC-PHIEN-EMPTY | Empty | EmptyChrome | same | — |
| DES-MOB-CUC-PHIEN-ERROR | Error | text + secondary btn | same | retry |

## 3. Zone

### DES-MOB-CUC-PHIEN

| Zone | Demo (user thấy) | Map | SwiftUI | Compose |
|------|------------------|-----|---------|---------|
| Header | Back · Tuần kiểm | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Filter | Khu · Từ · Đến | `.query-strip` | Text strip | same |
| List | 3 sample rows | `.list` / `.row` | `LinmList` · `LinmListRow` | same |
| Empty | route.empty | `.empty` | `EmptyChrome` | same |
| Error | loadError + Thử lại | `.error` | Text + `LinmSecondaryButton` | same |
| Loading | busy | chrome | Progress | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET bind rows · sample trong prototype only |
| empty | EmptyChrome LOOKUP `route.empty` |
| loading | chrome busy · **cấm** fake success list |
| error / offline / missing query | loadError + Thử lại · **cấm** demoItems ship |
| permission | GPS/camera **N/A** |
| leave dirty | **N/A** |

## 4. Copy SSOT

Tuần kiểm · Khu · Từ · Đến · Chưa có đoạn tuyến tuần kiểm trong khu này. · Không tải được số liệu. · Thử lại · TK-2026-1101 · TK-2026-1102 · TK-2026-1103 · QL.1 Km 12+000–18+500 · QL.1 Km 18+500–24+000 · ĐT.179 Km 0+000–6+200 · 2026-11-10 · 2026-11-11 · 2026-11-12

**Cấm trên máy:** «Có mạng» · device label «iPhone» / «· Android» · «Phiên bản Gói N» · «gen realapp» · status chip · Xuất Excel · Thêm mới · FAB.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-phien`. **Cấm** «Có mạng» · **cấm** tap-cycle.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left | `chevron.left` | `ArrowBack` |

`#i-chevron-left` dual cùng `d=`. **Cấm** invent icon không có trên web SSOT.

## 8. Motion

Không `/wf-anim` trên list `cuc-phien`.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | Hash skip | **Cấm** re-scan · dùng control-hint + real-data |
| GAP-DES-GRID-FLOW-01 | Kind B | **N/A** · mobile_list_readonly · **cấm** invent DES-GRID |
| GAP-FILTER-WRAP-02 | Filter bar | **N/A** · query entry only · **cấm** LinErpListFilterBar |
| GAP-MOB-ACT-02 | Row tap / siblings | display only · **cấm** invent detail / mở đợt / sổ |
| GAP-TYP-01 | Type | label/meta **13** · title **≥16** |
| GAP-TAB-01 | Tab | `tabs: none` |
| GAP-MOB-UX-07 | design ↔ HTML | Proto khớp design.md · **không** foot Gói |
| GAP-MOB-ALIGN-01 | Dual | Cùng copy + 3 rows + query · HIG vs Material chrome OK |
| GAP-MOB-DES-PFX-01 | Board | `ios/index.html` · `android/index.html` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:50:44.000Z |
| versionGate | rechecked |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| taskId | `task_6d56c8c9` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.15.2 schemaVersion=1 -->
