# Design — cuc-thien-tai (mobile hub · Phòng chống thiên tai)

| Field | Value |
|-------|-------|
| feature | `cuc-thien-tai` |
| title | [Design] [Mobile] Phòng chống thiên tai |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_755e2468`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` · ActivityIcon · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/ios/index.html#sc-cuc-thien-tai` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/android/index.html#sc-cuc-thien-tai` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T05:42:15.000Z` |
| taskId | `task_755e2468` |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| hashSkip | **yes** — analy done · contentHash skip · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |
| analyHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-thien-tai.md` |
| DA | `_data-analy/cuc-thien-tai-control-hint.md` · `cuc-thien-tai-real-data.md` · `cuc-thien-tai-action-tree.md` · `cuc-thien-tai-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `StormHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhStorm* `paths.ts` · zones `LAY-STORM` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-thien-tai/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / invent row `to` / listDeferred / Forecast* / ERP.* / typed CRUD / gộp twin / re-scan demo.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · hero decorative + 4 PlaceholderRow (no `to`) |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-THIEN-TAI` `#sc-cuc-thien-tai` `LAY-STORM` | Phòng chống thiên tai | hero + 4 placeholder · `data-testid=cuc-thien-tai` |
| `DES-MOB-CUC-THIEN-TAI-HUB` `PH-HUB` | Row hub | 4 PlaceholderRow · no NavLink |

### IA lock

```
(entry /cuc/thien-tai · signed-in required)
  → guest → login next=/cuc/thien-tai
  → #sc-cuc-thien-tai DES-MOB-CUC-THIEN-TAI LAY-STORM PH-HUB   ← this pack
  → heroPhoto decorative (bg-storm-hq.jpg) · ≠ map
  → rowDoc|Forecast|Work|Result → no-op · pending «Chưa có màn hình.» · cấm invent to
  → ?focus=stormDoc|stormForecast|stormWork|stormResult (+ short) → scrollIntoView · không route mới
  → navBack → pop cuc-dbvn (/cuc) · twin → /hoat-dong
  → tabs: none
  → không form / sheet / Lưu / filter Kind B / export FAB
  → twin hoat-dong-thien-tai = pending_confirm · cấm invent route (GAP-MOB-ACT-06)
  → listDeferred kids = do-not-mount · không enqueue
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Phòng chống thiên tai | Text | `LinmTopBar` | cloud | ≥16 · LOOKUP `stormTitle` |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | → `cuc-dbvn` |
| heroPhoto | (storm hero) | Image | Image | asset | `media/bg-storm-hq.jpg` · decorative · **≠** GIS |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | `LinmListRow` | `doc` ↔ `Description` | ≥16 · **no `to`** · `data-placeholder=1` |
| rowDocSub | Các văn bản, chỉ thị… | Text | caption | — | 13 · LOOKUP `stormDocSub` |
| rowForecast | Dự báo | PlaceholderRow | `LinmListRow` | `sun` ↔ `WbSunny` | ≥16 · **no `to`** |
| rowForecastSub | Thông tin dự báo… | Text | caption | — | 13 · LOOKUP `stormForecastSub` |
| rowWork | Hoạt động | PlaceholderRow | `LinmListRow` | `gear` ↔ `Settings` | ≥16 · **no `to`** |
| rowWorkSub | Công tác chuẩn bị… | Text | caption | — | 13 · LOOKUP `stormWorkSub` |
| rowResult | Kết quả | PlaceholderRow | `LinmListRow` | `bars` ↔ `BarChart` | ≥16 · **no `to`** |
| rowResultSub | Tổng hợp, đánh giá… | Text | caption | — | 13 · LOOKUP `stormResultSub` |
| pendingCopy | Chưa có màn hình. | Text | pending caption | — | 13 · LOOKUP `placeholder` · mỗi row |
| rowChevron | › | Chrome | chevron | visual only | **không** = NavLink |
| focusScroll | ?focus=… | Scroll | chrome | — | scroll only |

Toast → `LinmToast`. **Cấm** invent row thứ 5 · **cấm** invent glyph ngoài doc/sun/gear/bars · **cấm** invent `to`.

## 4. States

| State | UI |
|-------|-----|
| default | title + hero + 4 placeholder · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API |
| offline | hub **vẫn mở** sau auth |
| guest | Navigate login `next=/cuc/thien-tai` · **cấm** `alert` |
| tap row* | no-op · toast optional «Chưa có màn hình.» · **cấm** invent route |
| `?focus=stormDoc\|…` | scrollIntoView matching row |
| leave dirty | **N/A** |

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · icon chip |
| Sky deep | `#0B4F8A` | top wash · hero |
| Sky mid | `#2A9AD4` | wash · hero |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | underlay |
| Card | `#FFFFFF` | list rows |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs 13 |
| Pending | `#9A6700` / wash `#FFF4E5` | pendingCopy |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 6. Parity note (iOS ↔ Android)

Cùng copy VN LOOKUP · cùng 4 row id · cùng zones `LAY-STORM`/`PH-HUB`/`#sc-cuc-thien-tai` · cùng auth · cùng focus · cùng hero asset cite · cùng pending.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius / tap ≥44 vs ≥48.

## 7. OUT / cấm

- invent hub / Forecast* API · invent row `to` · listDeferred mount · ERP.* · mfeStdUrl · typed CRUD · Lưu · filter Zone C · export · FAB · gộp twin / rpt-thien-tai · re-scan demo (**GAP-DES-DEMO-RESCAN-01**) · map GIS trên hero

## 8. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-thien-tai` |
| Android | `ui/prototype/android/index.html#sc-cuc-thien-tai` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:42:15.000Z |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| versionGate | ok |
| taskId | `task_755e2468` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
