# Design — hoat-dong-tuan (mobile hub · Tuần đường / Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tuan` |
| title | [Design] [Mobile] Hoạt động Tuần đường và Tuần kiểm đường bộ |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_d31c1140`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmHubTile` · ActivityIcon tools · media `bg-patrol-a/b` · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-20T10:20:00.000Z` |
| taskId | `task_d31c1140` |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| hashSkip | **yes** — analy done · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |
| twinCite | `cuc-tuan` (done · share `PatrolActivityPage` · **không** overwrite) |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/hoat-dong-tuan.md` |
| DA | `_data-analy/hoat-dong-tuan-control-hint.md` · `hoat-dong-tuan-real-data.md` · `hoat-dong-tuan-action-tree.md` · `hoat-dong-tuan-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `PatrolActivityPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · zones `LAY-PAT` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| TWIN | `cuc-tuan` design/proto (share page · cite only) |
| DEM | `specs/hoat-dong-tuan/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / ERP.* / invent tile 3+ / gộp list `/tuan-duong` `/tuan-kiem` / typed CRUD / overwrite twin.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · title + **đúng 2** HubTile (ShotList) · media decorative |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP + assets) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-HDTU` `#sc-hoat-dong-tuan` `LAY-PAT` | Hoạt động Tuần đường và Tuần kiểm đường bộ | 2 tiles · zone hub `PH-HUB` |
| `DES-MOB-HDTU-HUB` `PH-HUB` | ShotList 2 cửa | tileRoad · tileInspect |
| `DES-MOB-HDTU-TILE-ROAD` | Tuần đường | push `hoat-dong-tuan-tuan-duong` · pic `a` |
| `DES-MOB-HDTU-TILE-INSPECT` | Tuần kiểm | push `hoat-dong-tuan-tuan-kiem` · pic `b` |

### IA lock

```
(entry /hoat-dong/tuan · signed-in required · twin /cuc/tuan)
  → guest → login next=/hoat-dong/tuan
  → #sc-hoat-dong-tuan DES-MOB-HDTU LAY-PAT PH-HUB   ← this pack
  → tileRoad → push hoat-dong-tuan-tuan-duong (pending_confirm · cấm auto start)
  → tileInspect → push hoat-dong-tuan-tuan-kiem (pending_confirm · cấm auto start)
  → navBack → pop hoat-dong (/hoat-dong)
  → tabs: none
  → không form / sheet / Lưu / FAB / filter / export
  → twin cuc-tuan = done · cite share · không overwrite
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | Text | `LinmTopBar` | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| tileRoad | Tuần đường | HubTile / NavLink | `LinmHubTile` | tools / pic `a` | ≥16 |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường, xử lý hư hỏng, đảm bảo giao thông | Text | caption | — | 13 |
| tileRoadMedia | bg-patrol-a | Image | decorative media | — | card bg · `map:none` |
| tileInspect | Tuần kiểm | HubTile / NavLink | `LinmHubTile` | tools / pic `b` | ≥16 |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng, chất lượng công tác quản lý, bảo trì đường bộ | Text | caption | — | 13 |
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
| Zones | `LAY-PAT` · `PH-HUB` · `#sc-hoat-dong-tuan` · tileRoad · tileInspect · navBack |
| Form zones | N/A (hub) |
| SSOT | control-hint · real-data §A+§B · PO Screens |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan` |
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
| Guest | Navigate login `next=/hoat-dong/tuan` |
| Appear signed-in | Title + 2 tiles · **không** GET |
| Tap tileRoad | push `hoat-dong-tuan-tuan-duong` |
| Tap tileInspect | push `hoat-dong-tuan-tuan-kiem` |
| Back | pop → `hoat-dong` |
| Offline | hub vẫn mở sau auth |
| Sibling pending | route đúng slug · **cấm** auto start siblings |

## 7. OUT / GAP

| ID | Rule |
|----|------|
| GAP-DES-DEMO-RESCAN-01 | **cấm** re-scan demo / crawl CTX · hash skip |
| GAP-MOB-HDTU-HUB-02 | api none · LOOKUP + 2 live tiles |
| GAP-MOB-HDTU-HUB-03 | **cấm** invent tile ngoài 2 `to` web |
| GAP-MOB-HDTU-SIB-01 | sibling list pending_confirm · cấm auto start |
| GAP-MOB-HDTU-TWIN-01 | cite share `cuc-tuan` · **không** overwrite |
| OUT | invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T10:20:00.000Z |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| versionGate | ok |
| taskId | `task_d31c1140` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
