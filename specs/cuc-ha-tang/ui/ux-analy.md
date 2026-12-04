# UX analy — cuc-ha-tang

**Sources:** prototype/ios · prototype/android · ui/design.md · control-hint + real-data (hash skip) · PO  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`

## 1. IA

```
Login → … → #sc-cuc-khu (InfraDashboard)
  → tile topic (+ opt id) → push #sc-cuc-ha-tang DES-MOB-CUC-HA-TANG   ← this pack
#sc-cuc-ha-tang  data-testid=cuc-infra-detail
  → Back = pop cuc-khu
  → Appear = GET cuc/zones/{code}/infrastructure/{topic}?id?
  → chart=donut|bars → LinmChartHost (Donut|BarList)
  → rows[] RO · meta empty → hide
  → no token / 404 / null = EmptyChrome «Chưa có sổ hạ tầng.»
  → catch = ErrorBand + Thử lại · cấm fake 200
  → không child form / sheet chrome / segment / Tab 5 / map / toolbar
```

**Cấm** invent tab. Surface: `tabs: none` (`GAP-TAB-01`). Overview owner = `cuc-khu` · **không** bind trên slug này.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-CUC-HA-TANG `#sc-cuc-ha-tang` | Hạ tầng (topic) | nav-bar · chevron back | top-bar · icon-only back | Thử lại (error) |
| DES-MOB-CUC-HA-TANG-CHART | ChartHost | card Donut\|Bars | same | — |
| DES-MOB-CUC-HA-TANG-ROWS | Rows RO | list card | same | — |
| DES-MOB-CUC-HA-TANG-EMPTY | Empty | EmptyChrome | same | — |
| DES-MOB-CUC-HA-TANG-ERROR | Error | ErrorBand + Secondary | same | Thử lại |
| DES-MOB-CUC-HA-TANG-LOADING | Loading | Progress | same | — |

## 3. Zone

### DES-MOB-CUC-HA-TANG

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Back · title topic | `.nav-bar` / `.top-bar` | `LinmTopBar` | `LinmTopBar` |
| Chart | Donut center / BarList | `.chart-host` | `LinmChartHost` | same |
| Rows | title · meta · value | `.list-row` | `LinmListRow` | same |
| Empty | Chưa có sổ hạ tầng. | `.empty` | EmptyChrome | same |
| Error | Không tải… + Thử lại | `.error-band` `.btn-retry` | ErrorBand + `LinmSecondaryButton` | same |
| Loading | busy | `.loading` | Progress | same |

**States:**

| State | Hành vi |
|-------|---------|
| default | GET · ChartHost + rows |
| empty | EmptyChrome · **cấm** alert · **cấm** fake series |
| loading | Progress · aria-busy |
| error / offline | ErrorBand + retry · **cấm** hardcode series |
| chart=donut | Donut + Σ km (blank → `—`) |
| chart=bars | BarList series |
| leave dirty | **N/A** — RO |
| meta empty | **ẩn** rowMeta dual |

## 4. Copy SSOT

Hạ tầng · Tuyến đường · Chưa có sổ hạ tầng. · Không tải được số liệu. · Thử lại · (row title/meta/value từ GET) · center km / `—`

**Cấm trên máy:** device label «iPhone» / «· Android» · «Phiên bản Gói N» · invent Edit/Save/Xuất · English button · invent toolbar.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · surface iOS `#F2F2F7` · Android `#FFFBFE`.  
**Cấm** skin đỏ CCCD · **cấm** M3 tím.

## 6. Signal

**N/A** trên `#sc-cuc-ha-tang` (không network chip invent). Offline → error + Retry.

## 7. Pictogram

| Control | Motif demo | SF Symbol | Material |
|---------|------------|-----------|----------|
| Back | chevron-left | `chevron.left` | `ArrowBack` |
| Chart | Donut / Bars | ChartHost kit | same dual |

**Cấm** invent `#i-*` ngoài back + chart kit. Rows = text only.

## 8. Motion

Không `/wf-anim` bắt buộc trên sheet `cuc-ha-tang`. Appear fade optional · **cấm** confetti.

## 9. Dual parity checklist

| # | Check | PASS |
|---|-------|------|
| 1 | `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` dual | ✓ |
| 2 | ChartHost `donut`\|`bars` từ field `chart` | ✓ |
| 3 | Empty / Error / Retry copy dual | ✓ |
| 4 | Rows title/meta/value · meta hide | ✓ |
| 5 | Back → `cuc-khu` · no overview bind | ✓ |
| 6 | No toolbar / export / map / CRUD | ✓ |
| 7 | peerStdUrl — · **cấm** mfeStdUrl | ✓ |
| 8 | hash skip · **cấm** re-scan demo | ✓ |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| taskId | `task_9fcde297` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
