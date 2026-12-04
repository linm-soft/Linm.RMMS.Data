# Design — cuc-van-hanh (mobile hub · Vận hành theo khu)

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| title | [Design] [Mobile] Vận hành (theo khu) |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_68ccb4f7`) |
| packKind | **`hub`** (PO + analy) |
| changeScope | `new_page` (native) · web `CucOpsPage` live |
| formPattern | **N/A** (hub KPI + date filter · no submit) |
| real_view_parity | `v1` · native dual · peerStdUrl **—** · **cấm** mfeStdUrl |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmFilterRow` · `LinmBottomSheet` · `LinmDateField` · `LinmPrimaryButton` · `LinmSecondaryButton` · `LinmHubTile` / DashCard · `LinmSectionLabel` · Skeleton · ErrorBand · Toast |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web `CucOpsPage` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior · po | `confirmed` · `po/requirement.md` · compact `handoff/po-compact.md` |
| prior · data_analy | `confirmed` · contentHash `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` · **hash skip** · **cấm** re-scan |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở role này |
| updatedAt | `2026-11-19T09:25:00.000Z` |
| taskId | `task_68ccb4f7` |
| hashSkip | **yes** — **GAP-DES-DEMO-RESCAN-01** |
| analyHash | sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea |

## 0. Context & sources (hash skip — **cấm** re-scan)

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/cuc-van-hanh-control-hint.md` · `…-real-data.md` · `…-action-tree.md` · `…-bff-endpoints.md` | inventory + §A+§B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | AC-CVH-01…12 · AC-OUT-01 |
| CTX | `docs/context/features/cuc-van-hanh.md` | |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-cuc-van-hanh` | UI ref · runtime = GET |
| ENTRY | `cuc-khu` OpsCriterion → `cucPaths.ops(zone)` | |
| WEB | `CucOpsPage.tsx` · route `/cuc/:khuKey/van-hanh` · `data-testid=cuc-ops` | visual peer · cite only |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / re-crawl demo / invent write / toolbar / export / MapLibre / gộp sibling list body.

## 1. Pattern

| | |
|--|--|
| Surface | Push Full `#sc-cuc-van-hanh` · TopBar + FilterRow + dashGrid (3) + secWork (4) · filter BottomSheet · **không** Tab 5 |
| FormMode | display GET (read-only hub KPI) |
| Action this slug | Appear GET by zone+from+to · filter apply · 7 HubTile nav sibling · empty/error/retry · back → `cuc-khu` |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |
| BFF | **chỉ** `GET cuc/zones/{code}/dashboard?from&to` · **cấm** invent write |
| Offline | fail → ErrorBand + Retry · hub chrome vẫn mở · **cấm** fake 200 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-CUC-VAN-HANH` `#sc-cuc-van-hanh` | Vận hành | Nav · Filter · Lead3 · Work4 · Sheet · Empty · Error · Loading | apply / retry / pop / card nav |
| `DES-MOB-CUC-VAN-HANH-NAV` | Nav | back · title (`detail.name` / «Vận hành») | pop → `cuc-khu` |
| `DES-MOB-CUC-VAN-HANH-FILTER` | Filter | FilterRow meta `dd/MM – dd/MM` | open sheet |
| `DES-MOB-CUC-VAN-HANH-SHEET` | Bộ lọc | from · to · Hôm nay · Áp dụng | apply → re-GET |
| `DES-MOB-CUC-VAN-HANH-LEAD` | Lead KPI | patrol · inspect · incident | → giam-sat / cuc-phien / van-de |
| `DES-MOB-CUC-VAN-HANH-WORK` | Công việc | secWork + work×4 | → cong-viec + status/overdue |
| `DES-MOB-CUC-VAN-HANH-EMPTY` | Empty | blank (no token) | — |
| `DES-MOB-CUC-VAN-HANH-ERROR` | Error | «Không tải được số liệu.» + Thử lại | re-GET |
| `DES-MOB-CUC-VAN-HANH-LOADING` | Loading | skelBar ×4 · aria-busy | — |

### IA lock

```
(auth) Login → … → #sc-cuc-khu (OpsCriterion)
  → Ops tile → push #sc-cuc-van-hanh   ← this pack
#sc-cuc-van-hanh  DES-MOB-CUC-VAN-HANH  data-testid=cuc-ops
  → nav back = pop cuc-khu
  → no token = blank · không GET
  → appear signed-in = from=to=ictToday · GET cuc/zones/{code}/dashboard?from&to
  → filterBtn → BottomSheet draftFrom/draftTo · btnToday · btnApply → set from/to · close · re-GET
  → cardPatrol → push giam-sat?group&from&to
  → cardInspect → push cuc-phien?zone&from&to
  → cardIncident → push van-de?group&from&to
  → cardWorkNew|Prog|Done → cong-viec?group&from&to&status=
  → cardWorkOver → cong-viec?…&overdue=1
  → catch/network = ErrorBand + Thử lại → re-GET same params
  → secWork ẩn khi work×4 empty (all 0 / missing)
  → tabs: none · cấm invent FAB / edit / export / MapLibre / typed CRUD
  → siblings giam-sat / cuc-phien / van-de / cong-viec = pending_confirm · cấm auto start
```

## 3. Field inventory (kit dual · khớp DA + real-data §B)

| Field | VN | controlHint | Required | Kit dual | SF ↔ Material | Notes |
|-------|----|-------------|----------|----------|---------------|-------|
| navBack | (chrome) | BackButton | * | `LinmTopBar` leading | `chevron.left` ↔ `ArrowBack` | pop `cuc-khu` · iOS chevron · Android icon-only |
| title | (detail.name) | NavTitle | * | `LinmTopBar` title | — | GET `name` · fallback LOOKUP `infra.ops` / «Vận hành» |
| filterBtn | Lọc thời gian | FilterRow | * | `LinmFilterRow` | — | LOOKUP `dash.filter` · meta `dd/MM – dd/MM` |
| filterSheet | Bộ lọc | BottomSheet | * | `LinmBottomSheet` | — | LOOKUP `dash.filterTitle` |
| draftFrom | Từ ngày | DateField | * | `LinmDateField` | — | LOOKUP `dash.from` · ISO `YYYY-MM-DD` |
| draftTo | Đến ngày | DateField | * | `LinmDateField` | — | LOOKUP `dash.to` |
| btnToday | Hôm nay | SecondaryButton | * | `LinmSecondaryButton` | — | `ictToday()` ICT |
| btnApply | Áp dụng | PrimaryButton | * | `LinmPrimaryButton` | — | set from/to · close · re-GET |
| cardPatrol | Tuần đường | HubTile | * | `LinmHubTile` | Glyph circle | GET `patrolCount` · `#245a86` · → giam-sat |
| cardInspect | Tuần kiểm | HubTile | * | `LinmHubTile` | Glyph circle | GET `inspectCount` · `#3a6b93` · → cuc-phien |
| cardIncident | Sự cố | HubTile | * | `LinmHubTile` | Glyph circle | GET `incidentCount` · `#d5765d` · → van-de |
| secWork | Công việc | SectionLabel | * | `LinmSectionLabel` | — | LOOKUP `dash.work` · ẩn khi work empty |
| cardWorkNew | Tạo mới | HubTile | * | `LinmHubTile` | Glyph | GET `workNewCount` · `#4b8962` · status=new |
| cardWorkProg | Đang thực hiện | HubTile | * | `LinmHubTile` | Glyph | GET `workInProgressCount` · `#d19d4d` · status=in_progress |
| cardWorkDone | Hoàn thành | HubTile | * | `LinmHubTile` | Glyph | GET `workDoneCount` · `#3b958b` · status=done |
| cardWorkOver | Trễ hạn | HubTile | * | `LinmHubTile` | Glyph | GET `workOverdueCount` · `#b3261e` · overdue=1 |
| glyph | (circle) | Icon | * | DashIco 22 | circle | web Glyph · **cấm** invent icon set |
| skel | (loading) | Skeleton | * | skelBar ×4 | — | aria-busy |
| errLoad | Không tải được số liệu. | Text | * | ErrorBand | — | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | * | `LinmSecondaryButton` | — | re-GET · LOOKUP `retry` |

**Toolbar / export:** **none** · **cấm** invent.

### Card nav (query only · không GET list trên owner)

| Card | Sibling | Query |
|------|---------|-------|
| patrol | `giam-sat` | `group` `from` `to` |
| inspect | `cuc-phien` | `zone`=`groupKey` `from` `to` |
| incident | `van-de` | `group` `from` `to` |
| workNew | `cong-viec` | + `status=new` |
| workInProgress | `cong-viec` | + `status=in_progress` |
| workDone | `cong-viec` | + `status=done` |
| workOverdue | `cong-viec` | + `overdue=1` |

### Demo / fallback SSOT (UI ref only · runtime ≠ demo)

| Field | Sample |
|-------|--------|
| Title | Khu QLĐB III · Vận hành |
| from / to | hôm nay ICT |
| patrol / inspect / incident | 12 · 5 · 3 |
| work×4 | 2 · 4 · 8 · 1 |
| Counts format | `toLocaleString('vi-VN')` |

## 4. States

| State | UI |
|-------|-----|
| default | GET OK · title + filter meta + 7 tiles |
| loading | skelBar ×4 · aria-busy · **cấm** hardcode counts khi BFF OK |
| empty / guest | blank · **không** GET · **cấm** mock counts |
| error / offline | ErrorBand + Thử lại · re-GET · chrome vẫn mở |
| filter open | BottomSheet draft · Áp dụng → re-GET |
| leave dirty | **N/A** — không form entity |

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · apply · filter |
| Deep | `#086A9A` | secondary |
| Patrol | `#245a86` | cardPatrol |
| Inspect | `#3a6b93` | cardInspect |
| Incident | `#d5765d` | cardIncident |
| Work new | `#4b8962` | cardWorkNew |
| Work prog | `#d19d4d` | cardWorkProg |
| Work done | `#3b958b` | cardWorkDone |
| Work over | `#b3261e` | cardWorkOver |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#FFFBFE` / `#F2F2F7` | underlay |
| Card | `#FFFFFF` | tiles |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` | meta 13 |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói.

## 6. Parity note (iOS ↔ Android)

Cùng copy VN LOOKUP · cùng `#sc-cuc-van-hanh` · `data-testid=cuc-ops` · cùng 7 tile id · cùng filter sheet · cùng empty/error/retry · cùng GET path · cùng card nav qs.  
Chrome only: status bar / TopBar vs TopAppBar / tap ≥44 vs ≥48 / corner radius.

## 7. OUT / cấm

- invent API / typed CRUD / ERP.* / mfeStdUrl / WebView
- MapLibre · toolbar / export / FAB
- hardcode counts khi BFF OK · fake 200 offline
- gộp list body sibling trên slug này
- re-scan demo (**GAP-DES-DEMO-RESCAN-01**) · auto-start sibling pending_confirm

## 8. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-van-hanh` |
| Android | `ui/prototype/android/index.html#sc-cuc-van-hanh` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T09:25:00.000Z` |
| contentHash | sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea |
| versionGate | ok |
| taskId | `task_68ccb4f7` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
