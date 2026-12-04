# Control hint — cuc-van-hanh (mobile · Hub vận hành theo khu)

| | |
|---|---|
| feature | `cuc-van-hanh` |
| title | [Mobile] Vận hành (theo khu) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web `CucOpsPage` live |
| status | **done** |
| taskId | `task_e1c49667` |
| demo | **N/A** |
| ctx | `docs/context/features/cuc-van-hanh.md` (Write this turn · was MISSING) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCuc/CucOpsPage.tsx` |
| webRoute | `/cuc/:khuKey/van-hanh` · `data-testid=cuc-ops` |
| webCommit | cite SCREEN-HISTORY / URL-MAP `/cuc/:khuKey/van-hanh` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T09:12:49.000Z` |
| thisAction | **Hub ops KPI + filter kỳ only** · 7 cards enqueue sibling `pending_confirm` · **cấm** gộp list body |

**Cấm:** invent API ngoài `cuc/zones/{code}/dashboard` · typed CRUD · ERP.* · mfeStdUrl · ship hardcode counts khi BFF OK · gộp `/giam-sat` `/cuc/phien` `/van-de` `/cong-viec` body vào slug.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`cuc-van-hanh-bff-endpoints.md`](cuc-van-hanh-bff-endpoints.md) | 6 BFF |
| [`cuc-van-hanh-action-tree.md`](cuc-van-hanh-action-tree.md) | 7 tree |
| [`cuc-van-hanh-real-data.md`](cuc-van-hanh-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-CVH-NAV-01 | slug draft | Native `/cuc/:khuKey/van-hanh` · same params | screen |
| GAP-MOB-CVH-DATA-01 | — | GET `cuc/zones/{code}/dashboard?from&to` · 7 counts | BFF |
| GAP-MOB-CVH-PEER-01 | entry từ `cuc-khu` Ops | **reuse** zone code · **không** fork DTO | share |
| GAP-MOB-CVH-CRUD-01 | — | **cấm** typed CRUD new_page (hub KPI) | pack |

**OUT:** POST/PUT/DELETE · invent mobile-only dashboard · ERP · list bodies sibling.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a | KPI tiles · **không** MapLibre |
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | fail → error + Retry · **cấm** fake 200 · hub chrome vẫn mở |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer · no token → empty (không GET) |

## § Tab index

`tabs: none` — 1 surface hub. Entry `cuc-khu` OpsCriterion → `cucPaths.ops`. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome từ web `CucOpsPage`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron pop `cuc-khu` | icon back | CVH-01 |
| Title | `detail.name` / Vận hành | **same** | shell |
| Filter | Lọc thời gian + range | **same** | sheet from/to |
| Lead 3 | Tuần đường · Tuần kiểm · Sự cố | **same** | dashGrid |
| Work 4 | Tạo mới · Đang TH · HT · Trễ hạn | **same** | section Công việc |
| Empty/auth | blank (no GET) | **same** | no token |
| Error | Không tải… + Thử lại | **same** | catch |

## controlHint — CVH-* (`packKind=hub`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (chrome) | BackButton | 16 | TopBar leading | pop `cuc-khu` |
| title | (detail.name) | NavTitle | 17 | TopBar | fallback LOOKUP `infra.ops` |
| filterBtn | Lọc thời gian | FilterRow | ≥16 | ListRow / filter | LOOKUP `dash.filter` · meta `dd/MM – dd/MM` |
| filterSheet | Bộ lọc | BottomSheet | — | Sheet | LOOKUP `dash.filterTitle` |
| draftFrom | Từ ngày | DateField | 16 | Sheet | LOOKUP `dash.from` · ISO `YYYY-MM-DD` |
| draftTo | Đến ngày | DateField | 16 | Sheet | LOOKUP `dash.to` |
| btnToday | Hôm nay | SecondaryButton | 16 | Sheet | `ictToday()` ICT |
| btnApply | Áp dụng | PrimaryButton | 16 | Sheet | set from/to · close · re-GET |
| cardPatrol | Tuần đường | HubTile / DashCard | title≥16 · count | KPI tile | `patrolCount` · → `giam-sat` · color `#245a86` |
| cardInspect | Tuần kiểm | HubTile / DashCard | title≥16 · count | KPI tile | `inspectCount` · → `cuc-phien` · `#3a6b93` |
| cardIncident | Sự cố | HubTile / DashCard | title≥16 · count | KPI tile | `incidentCount` · → `van-de` · `#d5765d` |
| secWork | Công việc | SectionLabel | ≥16 | Label | LOOKUP `dash.work` · ẩn khi work empty |
| cardWorkNew | Tạo mới | HubTile | — | KPI | `workNewCount` · → `cong-viec` status=new · `#4b8962` |
| cardWorkProg | Đang thực hiện | HubTile | — | KPI | `workInProgressCount` · status=in_progress · `#d19d4d` |
| cardWorkDone | Hoàn thành | HubTile | — | KPI | `workDoneCount` · status=done · `#3b958b` |
| cardWorkOver | Trễ hạn | HubTile | — | KPI | `workOverdueCount` · overdue=1 · `#b3261e` |
| glyph | (circle) | Icon | 22 | DashIco | web Glyph circle · **cấm** invent icon set |
| skel | (loading) | Skeleton | — | skelBar ×4 | aria-busy |
| errLoad | Không tải được số liệu. | Text | 16 | ErrorBand | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | 16 | Secondary | re-GET · LOOKUP `retry` |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| khuOpsTile | Vận hành KPI | OpsCriterion / HubTile | `CucKhuPage` · `InfraDashboard` `onOpenOps` → `cucPaths.ops(zone)` |

## Hành vi

| Case | UI |
|------|-----|
| Guest / no token | empty · **không** GET |
| Signed-in Appear | default from=to=ictToday · GET dashboard |
| Tap filter | sheet draft · Áp dụng → re-GET |
| Tap cardPatrol | push `giam-sat?group&from&to` |
| Tap cardInspect | push `cuc-phien?zone&from&to` |
| Tap cardIncident | push `van-de?group&from&to` |
| Tap work* | push `cong-viec?group&from&to&status|overdue` |
| Back | pop → `cuc-khu` |
| Leave dirty | N/A (không form entity) |

## UNCLEAR

**none** — web + URL-MAP + `CucBoardController.GetDashboard` chốt path · sibling URL-MAP đã có.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth + filter kỳ + 7 KPI live + nav sibling query
- siblings `giam-sat` · `cuc-phien` · `van-de` · `cong-viec` = pending_confirm (GAP-MOB-ACT-06)
- toolbar/export: **none** (hub pack)
- **cấm** AC Lưu/submit / typed CRUD trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T09:12:49.000Z |
| versionGate | ok |
| contentHash | sha256:4e559ba2377c193a1e50323e89c883e64d09d02ad010dc3f5853d66b5ecb390f |
| sources | CucOpsPage.tsx · dashboardLinks.ts · endpoint.ts · lookupStatic.ts · CucBoardController · URL-MAP · BY-URL |
| taskId | `task_e1c49667` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
