# Design — cuc-tuan (mobile hub · Tuần đường / Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan` |
| title | [Design] [Mobile] Hoạt động Tuần đường và Tuần kiểm đường bộ |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_9b671d64`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmHubTile` · ActivityIcon tools · media `bg-patrol-a/b` · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T03:25:00.000Z` |
| taskId | `task_9b671d64` |
| contentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-tuan.md` |
| DA | `_data-analy/cuc-tuan-control-hint.md` · `cuc-tuan-real-data.md` · `cuc-tuan-action-tree.md` · `cuc-tuan-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `PatrolActivityPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · zones `LAY-PAT` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-tuan/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / ERP.* / invent tile 3+ / gộp list `/tuan-duong` `/tuan-kiem` / typed CRUD.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · title + **đúng 2** HubTile (ShotList) · media decorative |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-TUAN` `#sc-cuc-tuan` `LAY-PAT` | Hoạt động Tuần đường và Tuần kiểm đường bộ | 2 tiles · zone hub `PH-HUB` |
| `DES-MOB-CUC-TUAN-HUB` `PH-HUB` | ShotList 2 cửa | tileRoad · tileInspect |
| `DES-MOB-CUC-TUAN-TILE-ROAD` | Tuần đường | push `cuc-tuan-tuan-duong` · pic `a` |
| `DES-MOB-CUC-TUAN-TILE-INSPECT` | Tuần kiểm | push `cuc-tuan-tuan-kiem` · pic `b` |

### IA lock

```
(entry /cuc/tuan · signed-in required · twin /hoat-dong/tuan)
  → guest → login next=/cuc/tuan… (twin next theo path)
  → #sc-cuc-tuan DES-MOB-CUC-TUAN LAY-PAT PH-HUB   ← this pack
  → tileRoad → push cuc-tuan-tuan-duong (done sibling)
  → tileInspect → push cuc-tuan-tuan-kiem (done sibling)
  → navBack → pop cuc-dbvn (/cuc/tuan) · twin → /hoat-dong
  → tabs: none
  → không form / sheet / Lưu / FAB / filter / export
  → twin hoat-dong-tuan = pending_confirm · cấm auto start
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | `LinmTopBar` | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| tileRoad | Tuần đường | HubTile / NavLink | `LinmHubTile` | tools / pic `a` | ≥16 |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | Text | caption | — | 13 |
| tileRoadMedia | bg-patrol-a | Image | decorative media | — | card bg · `map:none` |
| tileInspect | Tuần kiểm | HubTile / NavLink | `LinmHubTile` | tools / pic `b` | ≥16 |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | Text | caption | — | 13 |
| tileInspectMedia | bg-patrol-b | Image | decorative media | — | card bg · `map:none` |
| tileChevron | › | Chrome | chevron | `chevron.right` ↔ `ChevronRight` | — |

Toast → `LinmToast`. **Cấm** invent tile thứ 3 · **cấm** invent FAB · **cấm** GIS trên media.

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | accent · tile wash |
| Sky deep | `#0B4F8A` | top / media wash |
| Sky mid | `#2A9AD4` | media wash |
| Surface iOS | `#F2F2F7` | underlay |
| Surface Android | `#F2F2F7` / M3 `#FFFBFE` chrome OK | underlay |
| Card | `#FFFFFF` | tile card |
| Label | `#1C1C1E` | titles ≥16 |
| Caption | `#8E8E93` / `#79747E` | subs 13 |

**Cấm** skin đỏ CCCD · **cấm** M3 tím invent · **cấm** watermark Gói / «gen realapp».

## 5. Parity note (iOS ↔ Android)

| Item | iOS | Android |
|------|-----|---------|
| LOOKUP copy VN | **cùng** | **cùng** |
| 2 tiles + auth + media a/b | **cùng** | **cùng** |
| Frame | 390×844 | 412×915 |
| Tile chrome | HIG card / ShotList | M3 elevated card OK |
| Icons / media | SF + bg-patrol | Material + same media motif |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `LAY-PAT` · `PH-HUB` · `#sc-cuc-tuan` · tileRoad · tileInspect · navBack |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/ios/index.html#sc-cuc-tuan` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan/ui/prototype/android/index.html#sc-cuc-tuan` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[TopBar] navBack · pageTitle ≥16
[PH-HUB] tileRoad (media a · title · sub · ›) · tileInspect (media b · title · sub · ›)
[Chrome] toast · tabs content = none · cấm FAB / filter / export
```

## 6. Behavior

| Case | UI |
|------|-----|
| Guest | Navigate login `next=` current path+search |
| Appear signed-in | Title + 2 tiles · **không** GET |
| Tap tileRoad | push `cuc-tuan-tuan-duong` |
| Tap tileInspect | push `cuc-tuan-tuan-kiem` |
| Back | pop → `cuc-dbvn` / twin `/hoat-dong` |
| Offline | hub vẫn mở sau auth |
| Twin pending | route đúng slug · **cấm** auto start `hoat-dong-tuan` |

## 7. OUT / GAP

| ID | Rule |
|----|------|
| GAP-DES-DEMO-RESCAN-01 | **cấm** re-scan demo / crawl CTX · hash skip |
| GAP-MOB-CTU-HUB-02 | api none · LOOKUP + 2 live tiles |
| GAP-MOB-CTU-HUB-03 | **cấm** invent tile ngoài 2 `to` web |
| OUT | invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:25:00.000Z |
| contentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| versionGate | ok |
| taskId | `task_9b671d64` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
