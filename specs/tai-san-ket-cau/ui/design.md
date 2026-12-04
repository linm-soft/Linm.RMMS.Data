# Design — tai-san-ket-cau (mobile hub · Kết cấu hạ tầng)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_48689364`  
> `/agent-design-mobile` · packKind=`hub` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `tai-san-ket-cau` |
| Title | [Mobile] Kết cấu hạ tầng (BY-URL `/tai-san/ket-cau` · alias `/asset/kcht`) |
| Role | `design` |
| thisAction | Hub type-grid only · zones `AK-03`…`AK-06` · `#sc-tai-san-ket-cau` · Live asset-types + client search + tap list |
| peerP1 | `web-rmms-asset-kcht` — cite chrome only · **không** overwrite · **≠** `asset-kcht-dashboard` hang-muc |
| kit_missing_confirm | **N/A** — kit dual sẵn (`LinmTopBar` · `LinmSearchField` · `LinmHubTile` · `LinmAssetKchtPict` · `LinmPrimaryButton` · `LinmToast` · empty) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/ios/index.html#sc-tai-san-ket-cau` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ket-cau/ui/prototype/android/index.html#sc-tai-san-ket-cau` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `AssetKchtPage` zones `AK-*` |
| formPattern | N/A (hub · no submit) |
| analyHash | skip · DA `task_6a952e6b` · contentHash `sha256:tsk6a952e6b+assetKchtPage+asset-types+ak03-06` |
| updatedAt | `2026-11-19T15:30:00.000Z` |
| taskId | `task_48689364` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san-ket-cau.md` |
| DEM | **N/A** · web zones `AK-03`…`AK-06` (hash skip) |
| CH | `_data-analy/tai-san-ket-cau-control-hint.md` |
| RD | `_data-analy/tai-san-ket-cau-real-data.md` §A+§B PASS |
| AT | `_data-analy/tai-san-ket-cau-action-tree.md` |
| BFF | `_data-analy/tai-san-ket-cau-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| WEB | `AssetKchtPage.tsx` · LOOKUP `web-rmms-asset-kcht` · `paths.ts` · `endpoint.ts` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent `asset/kcht` · ERP.* / typed CRUD / FilterBar Kind B / export / FAB / hardcode 32/36 tiles SSOT / gộp hang-muc desktop.

## 1. Pattern

| Surface | Hub scroll · guest EmptyChrome **hoặc** staff search + type-grid Live · **tabs: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | Push từ hub `tai-san` · `LinmTopBar` back+title · Shell Tab **giữ** (home) · **cấm** invent tab |
| Action this slug | Auth gate · GET asset-types · client fold search · tile → `tai-san-danh-sach?type=` (**done**) |
| BFF | `GET integration/asset-types?page=1&pageSize=200` |
| Offline | error + retry + toast · **cấm** fake tiles · **cấm** alert |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-TSKC` `#sc-tai-san-ket-cau` | Kết cấu hạ tầng | guest **hoặc** staff type-grid |
| `AK-03` | search | Tìm loại tài sản… · client fold name/code · **không** re-GET |
| `AK-04` | grid | Live HubTile 2-col · pict + label |
| `AK-05` | empty / error | empty · emptyFilter · error+retry |
| `AK-06` | tile | `typeTile-{code}` → push list `?type={code}` |
| guestGate | Đăng nhập để xem kết cấu hạ tầng. | CTA → `trang-chu` · **không** GET |
| akLoading | Đang tải… | first load inline |

### IA lock

```
Cold / deep-link /tai-san/ket-cau
  guest → akGuestGate + Đăng nhập → trang-chu · không GET · ẩn search/grid
  staff → TopBar back+Kết cấu hạ tầng
    appear → GET asset-types page=1 pageSize=200
    AK-03 search → client fold (không API)
    AK-04 grid Live · AK-06 tap → tai-san-danh-sach?type={code} (done)
    0 types → AK-05 empty · filter 0 → emptyFilter
    GET fail → AK-05 error + retry + toast loadError · cấm hardcode tiles
  back → tai-san
  tabs: none · shell tab giữ · FormMode none
```

**Cấm** invent FAB · FilterBar Kind B · export · CRUD asset-types · invent kcht API.

## 3. Field inventory (kit dual)

| id | VN | Kit dual | SF ↔ Material | Notes |
|----|----|----------|---------------|-------|
| pageTitle | Kết cấu hạ tầng | `LinmTopBar` | — | LOOKUP `title` |
| navBack | Quay lại | `LinmTopBar` Back | chevron.left ↔ ArrowBack | → `tai-san` |
| guestGate | Đăng nhập để xem kết cấu hạ tầng. | EmptyChrome | — | `akGuestGate` |
| guestLogin | Đăng nhập | `LinmPrimaryButton` | — | `akGuestLogin` → `/trang-chu` |
| search | Tìm loại tài sản… | `LinmSearchField` | magnifyingglass ↔ Search | AK-03 · client |
| loading | Đang tải… | Text 13 | — | `akLoading` |
| grid | loại KCHT | Lazy grid | — | AK-04 Live |
| tile | name / code | `LinmHubTile` + `LinmAssetKchtPict` | code→pict | AK-06 `typeTile-{code}` |
| empty | Không có loại… | EmptyChrome | — | LOOKUP `empty` |
| emptyFilter | Không tìm thấy… | EmptyChrome | — | LOOKUP `emptyFilter` |
| error | Không tải được danh sách loại | Text + Button | — | LOOKUP `error` |
| btnRetry | Thử lại | Secondary Button | — | `errorRetry` · re-GET |
| toastLoadErr | Không tải được danh mục loại… | `LinmToast` | — | LOOKUP `loadError` · **cấm** alert |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | topbar · tiles · CTA · pict |
| Deep | `#086A9A` | pict deep accent |
| Sky | `#2A9AD4` | soft accent |
| Surface | `#F2F2F7` | nền iOS |
| Card | `#FFFFFF` | tiles · search field |
| Label | `#1C1C1E` | text |
| Muted | `#8E8E93` | placeholder · caption |

**Cấm** skin CCCD · **cấm** M3 tím indicator ngoài shared_kit.

## 5. States

| State | UI |
|-------|-----|
| guest | gate + CTA · **không** GET |
| loading | «Đang tải…» inline · **cấm** full-screen block |
| types OK | Live grid · search enabled |
| types empty (0) | AK-05 empty |
| filter empty | AK-05 emptyFilter · giữ search |
| GET fail | AK-05 error + retry + toast · **cấm** hardcode 32/36 |
| offline | error path · **cấm** fake tiles |
| leave dirty | N/A |

## 6. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `#sc-tai-san-ket-cau` · `AK-03`…`AK-06` · guestGate · loading · empty/error |
| Form zones | N/A |
| SSOT | control-hint · real-data · PO |
| **reviewUrl** | dual `file://` ở header |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

Board label **`ios/`** · **`android/`** (`GAP-MOB-DES-PFX-01`).  
Prototype modes: Staff (sample Live tiles) · Guest · Empty · Error · search filter · tile tap → toast «nav · danh-sach?type=».

## 7. Cấm

| ❌ | ✅ |
|----|-----|
| mfeStdUrl / start:std / e2e ở role này | dual `file://` prototype |
| invent `asset/kcht` / ERP.* | GET `integration/asset-types` |
| typed CRUD / FilterBar Kind B / export / FAB | hub type-grid + client search |
| hardcode 32/36 tiles SSOT | Live items + filter empty code |
| overwrite web-rmms-asset-kcht / gộp hang-muc | cite peer only |
| re-scan demo HTML | hash skip · GAP-DES-DEMO-RESCAN-01 |
| window.alert / UIAlert / AlertDialog | LinmToast |
| enqueue sibling list | cite `tai-san-danh-sach` **done** |

## 8. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual prototype reviewUrl |
| next | `/agent-sa-mobile` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:30:00.000Z |
| versionGate | ok |
| taskId | `task_48689364` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
