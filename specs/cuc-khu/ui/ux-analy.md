# UX analy — cuc-khu

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → board / cuc-dbvn → zone card / deep-link /cuc/:khuKey
  → push #sc-cuc-khu DES-MOB-CUC-KHU   ← this pack
#sc-cuc-khu  data-testid=cuc-khu
  → Back = pop parent
  → Appear = GET zone + GET infrastructure
  → Segment segWork | segArea (local qs mat · không đổi feature route)
  → work: asOf · KPI×8 · donut+legend · office · summary · opsTile
  → area: Đoạn tuyến · routes[] / routeEmpty
  → KPI/legend/office/summary → cuc-ha-tang (pending_confirm)
  → opsTile → cuc-van-hanh (pending_confirm)
  → no token = blank · không GET
  → catch = ErrorBand + Thử lại · cấm fake 200
  → không toolbar / export / MapLibre / Tab 5 invent / typed CRUD
```

**tabs:** content segment 2 face (`GAP-TAB-01` = local) · shell tabs giữ.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-KHU `#sc-cuc-khu` | Khu QL | nav-bar · chevron · segment | top-bar · icon back · segment | Thử lại / tiles |
| DES-MOB-CUC-KHU-WORK | Dashboard | KPI grid · donut · ops | same | → ha-tang / van-hanh |
| DES-MOB-CUC-KHU-AREA | Khu QL | route groups | same | — |
| DES-MOB-CUC-KHU-EMPTY | Empty | blank / emptyInfra | same | — |
| DES-MOB-CUC-KHU-ERROR | Error | ErrorBand + Secondary | same | Thử lại |
| DES-MOB-CUC-KHU-LOADING | Loading | skelBar | same | — |

## 3. Zone

### DES-MOB-CUC-KHU

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · zone title | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Segment | Dashboard · Khu QL | `.segment` | `LinmSegment` | same |
| Work KPI | 8 HubTile | `.kpi-grid` `.hub-tile` | `LinmHubTile` | same |
| Donut | Cơ cấu tuyến | `.donut-host` | `LinmChartHost` Donut | same |
| Office | StackBar / rows | `.office-row` | `LinmListRow` | same |
| Summary | 3 SummaryRow | `.summary-row` | SummaryRow | same |
| Ops | wide tile 4 metric | `.ops-tile` | `LinmHubTile` | same |
| Area | route groups | `.route-group` | Text / Stamp | same |
| Empty | emptyInfra / blank | `.empty` | EmptyChrome | same |
| Error | Không tải… + Thử lại | `.error-band` `.btn-retry` | ErrorBand + Secondary | same |
| Loading | skel | `.skel-wrap` | Skeleton | same |

**States:**

| State | Hành vi |
|-------|---------|
| work default | GET · InfraDashboard |
| area default | routes[] hoặc routeEmpty |
| empty auth | blank · **cấm** alert · **cấm** fake KPI |
| emptyInfra | available=false · EmptyChrome / `—` |
| loading | skel · aria-busy · segment visible |
| error / offline | ErrorBand + retry · **cấm** hardcode |
| leave dirty | **N/A** — RO |

## 4. Copy SSOT

Dashboard · Khu quản lý · Số liệu {asOf} · Chưa có sổ hạ tầng. · Vận hành · Điểm tuần · Người · Sự cố · Việc đã giao · Cơ cấu chiều dài theo tuyến · Văn phòng · Quốc lộ · Cao tốc CT.01 · Quy mô mặt cắt · Đoạn tuyến · Cả tuyến · Chưa có đoạn tuyến… · Không tải được số liệu. · Thử lại

**Cấm trên máy:** device label «iPhone» / «· Android» · invent Edit/Save/Xuất · English button · invent toolbar.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** network chip invent. Offline → error + Retry. No-token → blank.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left | `chevron.left` | `ArrowBack` |
| Segment | pill tabs | Segment | same |
| KPI / Ops | HubTile | HubTile kit | same |
| Donut | ChartHost | Donut | same |
| Retry | Secondary | — | — |

## 8. A11y / touch

| Rule | Value |
|------|-------|
| Touch | ≥44×44 |
| Title | 17 |
| Body / tile | ≥16 |
| Muted / stamp | 13 |
| Contrast | brand blue on white / surface |

## 9. Handoff

| Role | Packet |
|------|--------|
| SA | giữ GET zone + infra · cấm invent write |
| Dev | dual kit · §B bind · sibling CTA stamp |
| QA | CKH-AC-01…10 · dual empty/error · e2e queued |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102 |
| taskId | `task_19e6ffe3` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
