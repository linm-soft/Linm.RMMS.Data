# UX analy — cuc-van-hanh

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-khu (OpsCriterion)
  → Ops tile → push #sc-cuc-van-hanh DES-MOB-CUC-VAN-HANH   ← this pack
#sc-cuc-van-hanh  data-testid=cuc-ops
  → Back = pop cuc-khu
  → no token = blank · không GET
  → Appear = from=to=ictToday · GET cuc/zones/{code}/dashboard?from&to
  → FilterRow → BottomSheet · Áp dụng → re-GET
  → Lead3 HubTile → giam-sat / cuc-phien / van-de (+ qs)
  → Work4 HubTile → cong-viec (+ status|overdue)
  → catch = ErrorBand + Thử lại · cấm fake 200
  → không typed CRUD / toolbar / export / MapLibre / Tab 5
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Sibling list bodies = pending_confirm · **không** bind trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-VAN-HANH `#sc-cuc-van-hanh` | Vận hành | nav-bar · chevron back | top-bar · icon-only back | apply / retry / cards |
| DES-MOB-CUC-VAN-HANH-FILTER | Lọc thời gian | FilterRow | same | open sheet |
| DES-MOB-CUC-VAN-HANH-SHEET | Bộ lọc | BottomSheet | same | Hôm nay / Áp dụng |
| DES-MOB-CUC-VAN-HANH-LEAD | Lead KPI | 3 HubTile | same | nav sibling |
| DES-MOB-CUC-VAN-HANH-WORK | Công việc | Section + 4 HubTile | same | nav cong-viec |
| DES-MOB-CUC-VAN-HANH-EMPTY | Empty | blank | same | — |
| DES-MOB-CUC-VAN-HANH-ERROR | Error | ErrorBand + Secondary | same | Thử lại |
| DES-MOB-CUC-VAN-HANH-LOADING | Loading | skelBar ×4 | same | — |

## 3. Zone

### DES-MOB-CUC-VAN-HANH

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title name | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Filter | Lọc thời gian + meta | `.filter-row` | `LinmFilterRow` | same |
| Sheet | from · to · Hôm nay · Áp dụng | `.sheet` | `LinmBottomSheet` + DateField | same |
| Lead | 3 KPI tiles | `.dash-grid` `.hub-tile` | `LinmHubTile` | same |
| Work | Section + 4 tiles | `.sec-work` `.hub-tile` | SectionLabel + HubTile | same |
| Empty | blank | `.empty` | EmptyChrome blank | same |
| Error | Không tải… + Thử lại | `.error-band` `.btn-retry` | ErrorBand + Secondary | same |
| Loading | skel | `.skel` | Skeleton | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET · filter meta + 7 tiles |
| empty / guest | blank · **cấm** alert · **cấm** mock counts |
| loading | skelBar ×4 · aria-busy |
| error / offline | ErrorBand + retry · chrome mở · **cấm** fake counts |
| filter | sheet draft · apply → re-GET |
| leave dirty | **N/A** — RO hub |
| work empty | ẩn secWork |

## 4. Copy SSOT

Vận hành · Lọc thời gian · Bộ lọc · Từ ngày · Đến ngày · Hôm nay · Áp dụng · Tuần đường · Tuần kiểm · Sự cố · Công việc · Tạo mới · Đang thực hiện · Hoàn thành · Trễ hạn · Không tải được số liệu. · Thử lại · (counts từ GET · `vi-VN`)

**Cấm trên máy:** device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất · English button · invent toolbar.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · tile colors từ control-hint (`#245a86`…`#b3261e`) · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** network chip invent. Offline → error + Retry · hub chrome vẫn mở.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left | `chevron.left` | `ArrowBack` |
| Filter | calendar / filter | `calendar` / filter | `DateRange` / `FilterList` |
| Glyph tile | circle 22 | circle Glyph | same dual |
| Retry | — | — | Secondary button |

**Cấm** invent icon set ngoài web Glyph circle.

## 8. A11y / tap

Tap target ≥44 (iOS) / ≥48 (Android). Title ≥16 · caption 13. Counts readable. Sheet dismiss + Apply accessible. `aria-busy` trên loading.

## 9. Dual parity gate

| Check | Pass |
|-------|------|
| Same zone ids `#sc-cuc-van-hanh` · `data-testid=cuc-ops` | ✓ |
| Same 7 card field ids | ✓ |
| Same filter sheet fields | ✓ |
| Same GET + nav qs | ✓ |
| Same empty/error/retry copy | ✓ |
| Chrome-only diff (TopBar / tap / radius) | ✓ |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T09:25:00.000Z` |
| contentHash | sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea |
| versionGate | ok |
| taskId | `task_68ccb4f7` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
