# Design — cuc-tai-san (mobile hub · Quản lý tài sản KCHT)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san` |
| title | [Design] [Mobile] Quản lý tài sản kết cấu hạ tầng |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_dd86f308`) |
| packKind | **`hub`** (PO confirm · data-analy) |
| changeScope | `new_page` |
| formPattern | **N/A** (hub · no form) |
| kit_missing_confirm | **N/A** — reuse `LinmTopBar` · `LinmHubTile` · ActivityIcon · HubCTA / search link · `LinmToast` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native | `ui/html-to-native-map.md` |
| updatedAt | `2026-11-19T01:40:00.000Z` |
| taskId | `task_dd86f308` |
| contentHash | sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522 |
| hashSkip | **yes** — analy done · contentHash skip · **cấm** re-scan DemoRoot (**GAP-DES-DEMO-RESCAN-01**) |
| analyHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |

## 0. Context & sources

| ID | Path |
|----|------|
| CTX | `docs/context/features/cuc-tai-san.md` |
| DA | `_data-analy/cuc-tai-san-control-hint.md` · `cuc-tai-san-real-data.md` · `cuc-tai-san-action-tree.md` · `cuc-tai-san-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| WEB SSOT | `AssetHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · zones `LAY-ASSET` · `PH-HUB` (cite only · **không** crawl DemoRoot) |
| DEM | `specs/cuc-tai-san/ui/prototype/{ios,android}/index.html` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent hub API / invent tile `to` / ERP.* / typed CRUD / gộp `cuc-tai-san-tra-cuu` body / gộp `/tai-san` AssetHub.

## 1. Pattern

| Surface | Full-screen hub · **không** Modal/Sheet · **không** tab content |
| Action this slug | Auth gate · title + 6 HubTile placeholder + assetSearch CTA |
| Frame | iOS 390×844 · Android 412×915 |
| BFF | **none** · URL-MAP `api: —` · Step 4b **N/A** |
| Offline | Hub **mở** sau auth (static LOOKUP) |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-CUC-TAI-SAN` `#sc-cuc-tai-san` `LAY-ASSET` | Quản lý tài sản kết cấu hạ tầng | 6 tiles + search CTA · `data-testid=cuc-tai-san` |
| `DES-MOB-CUC-TAI-SAN-HUB` `PH-HUB` | Tile grid | tileRoad…tileOther · pending caption · **không** nav |
| `DES-MOB-CUC-TAI-SAN-CTA` | Tra cứu | `btnSearch` → `cuc-tai-san-tra-cuu` |

### IA lock

```
(entry /cuc/tai-san · signed-in required)
  → guest → login next=/cuc/tai-san…
  → #sc-cuc-tai-san DES-MOB-CUC-TAI-SAN LAY-ASSET PH-HUB   ← this pack
  → tileRoad|Bridge|Tunnel|Culvert|Atgt|Other → no-op display (placeholder)
  → btnSearch (data-field=assetSearch) → push cuc-tai-san-tra-cuu
  → ?focus= → scroll tile khớp key · không route mới
  → navBack → pop cuc-dbvn (/cuc) · twin → /hoat-dong
  → tabs: none
  → không form / sheet / Lưu / filter Kind B / export FAB
  → twin hoat-dong-tai-san = pending_confirm · cấm invent route (GAP-MOB-ACT-06)
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | SF ↔ Material | Type / pad |
|-------|----|-------------|----------|---------------|------------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | `LinmTopBar` | — | ≥16 |
| navBack | Quay lại | BackButton | `LinmTopBar` back | `chevron.left` ↔ `ArrowBack` | — |
| tileRoad | Tuyến đường | HubTile | `LinmHubTile` | road | ≥16 · `data-field=road` |
| tileBridge | Cầu | HubTile | `LinmHubTile` | bridge | ≥16 · `bridge` |
| tileTunnel | Hầm | HubTile | `LinmHubTile` | tunnel | ≥16 · `tunnel` |
| tileCulvert | Cống | HubTile | `LinmHubTile` | culvert | ≥16 · `culvert` |
| tileAtgt | Hệ thống ATGT | HubTile | `LinmHubTile` | shield | ≥16 · sub LOOKUP |
| tileAtgtSub | (LOOKUP assetAtgtSub) | Text | caption | — | 13 |
| tileOther | Tài sản khác | HubTile | `LinmHubTile` | other | ≥16 · sub LOOKUP |
| tileOtherSub | (LOOKUP assetOtherSub) | Text | caption | — | 13 |
| tilePending | Chưa có màn hình. | Text | caption | — | 13 · mọi tile thiếu `to` |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA / NavLink | primary row | `magnifyingglass` ↔ `Search` | ≥16 · `data-field=assetSearch` |
| focusScroll | ?focus= | Scroll | chrome | — | scroll only |

## 4. States

| State | UI |
|-------|-----|
| default | title + 6 tiles pending + search CTA · **không** GET |
| loading | N/A appear (static) · **cấm** full-screen spinner block |
| empty | N/A — luôn có LOOKUP khi signed-in |
| error | N/A hub API |
| offline | hub **vẫn mở** sau auth |
| guest | Navigate login `next=/cuc/tai-san…` · **cấm** `alert` |
| tap placeholder | no-op · toast optional «Chưa có màn hình.» · **cấm** invent route |
| tap assetSearch | push `cuc-tai-san-tra-cuu` |
| leave dirty | **N/A** |

## 5. OUT / cấm

- invent hub / tile product API · invent `to` 6 tiles · ERP.* · mfeStdUrl · typed CRUD · Lưu · filter Zone C · export · FAB · gộp list/detail · re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 6. Board / review

| Platform | Path |
|----------|------|
| iOS | `ui/prototype/ios/index.html#sc-cuc-tai-san` |
| Android | `ui/prototype/android/index.html#sc-cuc-tai-san` |

`design_confirm=approve` · autoApprove=ON · next role = SA (pending · **GAP-PKT-ROLE-01**).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:40:00.000Z |
| contentHash | sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522 |
| versionGate | ok |
| taskId | `task_dd86f308` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
