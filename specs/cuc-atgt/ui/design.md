# Design — cuc-atgt (mobile hub · An toàn giao thông)

| Field | Value |
|-------|-------|
| feature | `cuc-atgt` |
| title | [Design] [Mobile] An toàn giao thông |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_e1eaf23f`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmListRow` · ActivityIcon (shield/chart/bars) · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T07:00:00.000Z` |
| taskId | `task_e1eaf23f` |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| hashSkip | **yes** — analy done · contentHash skip · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |
| analyHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-atgt.md` |
| DA | `_data-analy/cuc-atgt-control-hint.md` · `cuc-atgt-real-data.md` · `cuc-atgt-action-tree.md` · `cuc-atgt-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `SafetyHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · PhSafetyResult `paths.ts` · zones `LAY-ATGT` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-atgt/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / invent row `to` / listDeferred / Safety* / ERP.* / typed CRUD / gộp twin / asset ATGT tile / re-scan demo.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · hero decorative + 2 PlaceholderRow (no `to`) |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-ATGT` `#sc-cuc-atgt` `LAY-ATGT` | An toàn giao thông | hero + 2 placeholder · `data-testid=cuc-atgt` |
| `DES-MOB-CUC-ATGT-HUB` `PH-HUB` | Row hub | 2 PlaceholderRow · no NavLink |

### IA lock

```
(entry /cuc/atgt · signed-in required)
  → guest → login next=/cuc/atgt
  → #sc-cuc-atgt DES-MOB-CUC-ATGT LAY-ATGT PH-HUB   ← this pack
  → heroPhoto decorative (bg-safety-hq.jpg) · ≠ map
  → rowReport|rowResult → no-op · pending «Chưa có màn hình.» · cấm invent to
  → ?focus=safetyReport|safetyResult (+ short report/result) → scrollIntoView · không route mới
  → navBack → pop cuc-dbvn (/cuc) · twin → /hoat-dong
  → tabs: none
  → không form / sheet / Lưu / filter Kind B / export FAB
  → twin hoat-dong-atgt = pending_confirm · cấm invent route (GAP-MOB-ACT-06)
  → listDeferred kids = do-not-mount · không enqueue
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | An toàn giao thông | Text | `LinmTopBar` | `shield` | ≥16 · LOOKUP `safetyTitle` |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | → `cuc-dbvn` |
| heroPhoto | (safety hero) | Image | Image | asset | `media/bg-safety-hq.jpg` · decorative · **≠** GIS |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | `LinmListRow` | `chart` blue ↔ `BarChart`/`ShowChart` | ≥16 · **no `to`** · `data-placeholder=1` |
| rowReportSub | Tình hình tai nạn, sự cố, điểm đen, điểm tiềm ẩn TNGT trên các tuyến | Text | caption | — | 13 · LOOKUP `safetyReportSub` |
| rowResult | Kết quả xử lý | PlaceholderRow | `LinmListRow` | `bars` ↔ `BarChart` | ≥16 · **no `to`** |
| rowResultSub | Kết quả khắc phục bất cập hạ tầng, điểm đen, kiến nghị ATGT | Text | caption | — | 13 · LOOKUP `safetyResultSub` |
| pendingCopy | Chưa có màn hình. | Text | pending caption | — | 13 · LOOKUP `placeholder` · mỗi row |
| rowChevron | › | Chrome | chevron | visual only | **không** = NavLink |
| focusScroll | ?focus=… | Scroll | chrome | — | scroll only |

Toast → `LinmToast`. **Cấm** invent row thứ 3 · **cấm** invent glyph ngoài shield/chart/bars · **cấm** invent `to`.

## 4. States

| State | UI |
|-------|-----|
| default | title + hero + 2 placeholder · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API |
| offline | hub **vẫn mở** sau auth |
| guest | Navigate login `next=/cuc/atgt` · **cấm** `alert` |
| tap row* | no-op · toast optional «Chưa có màn hình.» · **cấm** invent route |
| `?focus=safetyReport\|safetyResult` | scrollIntoView matching row |
| leave dirty | **N/A** |

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · icon chip chart |
| Safety deep | `#0A3D6B` | top wash · hero |
| Safety mid | `#1A7AB8` | wash · hero |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | underlay |
| Card | `#FFFFFF` | list rows |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs 13 |
| Pending | `#9A6700` / wash `#FFF4E5` | pendingCopy |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp» · **cấm** GIS chrome trên hero.

## 6. Parity note (iOS ↔ Android)

Cùng copy VN LOOKUP · cùng 2 row id · cùng zones `LAY-ATGT`/`PH-HUB`/`#sc-cuc-atgt` · cùng auth · cùng focus · cùng hero asset cite · cùng pending · cùng icons shield/chart/bars.  
Chrome only: status bar / TopBar vs TopAppBar / corner radius / tap ≥44 vs ≥48.

## 7. OUT / cấm

- invent hub / Safety* API · invent row `to` · listDeferred mount · ERP.* · mfeStdUrl · typed CRUD · Lưu · filter Zone C · export · FAB · gộp twin / asset ATGT tile · re-scan demo (**GAP-DES-DEMO-RESCAN-01**) · map GIS trên hero

## 8. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-atgt` |
| Android | `ui/prototype/android/index.html#sc-cuc-atgt` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T07:00:00.000Z |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| versionGate | ok |
| taskId | `task_e1eaf23f` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
