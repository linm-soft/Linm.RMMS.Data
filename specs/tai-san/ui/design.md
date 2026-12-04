# Design — tai-san (mobile hub · Tài sản)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_dbab16ca`  
> `/agent-design-mobile` · packKind=`hub` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `tai-san` |
| Title | [Mobile] Tài sản (BY-URL `/tai-san` · alias `/asset`) |
| Role | `design` |
| thisAction | Hub only · zones `AH-02`…`AH-07` · `#sc-tai-san` · wallet Live + 5 tiles + rowGis + AH-07 |
| peerP1 | `asset-hub` — cite chrome only · **không** overwrite · **≠** `cuc-tai-san` Activity |
| kit_missing_confirm | **N/A** — kit dual sẵn (`LinmTopBar` · `LinmWalletCard` · `LinmSectionLabel` · `LinmHubTile` · `LinmListRow` · `LinmPrimaryButton` · `LinmToast` · empty) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `AssetHubPage` zones `AH-*` |
| formPattern | N/A (hub · no submit) |
| analyHash | skip · DA `task_75549978` · contentHash gate |
| updatedAt | `2026-11-19T13:20:00.000Z` |
| taskId | `task_dbab16ca` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/tai-san.md` |
| DEM | **N/A** · web zones `AH-02`…`AH-07` (hash skip) |
| CH | `_data-analy/tai-san-control-hint.md` |
| RD | `_data-analy/tai-san-real-data.md` §A+§B PASS |
| AT | `_data-analy/tai-san-action-tree.md` |
| BFF | `_data-analy/tai-san-bff-endpoints.md` |
| PO | `po/requirement.md` · `handoff/po-compact.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |
| WEB | `AssetHubPage.tsx` · LOOKUP `web-rmms-asset-hub` · `paths.ts` · `endpoint.ts` |

**Cấm** `mfeStdUrl` / `yarn start:std` / invent `asset-hub` ctrl / ERP.* / typed CRUD / FilterBar / export / FAB / gộp `cuc-tai-san`.

## 1. Pattern

| Surface | Hub scroll · guest EmptyChrome **hoặc** staff wallet+tiles+row+AH-07 · **tabs: none** in-page |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | Push từ `trang-chu` · `LinmTopBar` back+title+reload · Shell Tab **giữ** (home) · **cấm** invent tab |
| Action this slug | Auth gate · Live wallet 2 GET · Draft candidates · 5 tiles toast sibling · rowGis **nav** `ban-do` |
| BFF | `GET integration/road-routes/search` · `GET integration/asset-types` · `GET ai-vision/asset-candidates?status=Draft` |
| Offline | Hub **mở** (sau auth) · toast · tiles vẫn nav · **cấm** full-screen block |

## 2. Screens / DES-MOB-*

| DES / zone | Tên VN | CTA / hành vi |
|------------|--------|---------------|
| `DES-MOB-TS` `#sc-tai-san` | Tài sản | guest **hoặc** staff hub |
| `AH-02` | walletEyebrow | Hồ sơ tài sản |
| `AH-03` | walletTitle | first route / `—` (GAP-F-TS-01) |
| `AH-04` | walletSub | Live `{count} loại tài sản` (GAP-F-TS-02) |
| secLookup / tiles | Tra cứu | tileKcht · tileList → toast |
| secCollect / tiles | Thu thập | tileCollect · tileAi → toast |
| secManage / tiles | Quản lý | tileAdjust → toast |
| `AH-06` | rowGis | **nav** → `ban-do` done |
| `AH-07` | pending* | Draft>0 · toast HITL / AI · ẩn khi 0 |
| guestGate | Đăng nhập để mở Tài sản. | CTA → `trang-chu` · **không** GET |

### IA lock

```
Cold / deep-link /tai-san
  guest → guestGate + Đăng nhập → trang-chu · không GET · ẩn wallet/tiles/AH-07
  staff → TopBar back+Tài sản+reload
    appear parallel: road-routes/search · asset-types · asset-candidates Draft
    wallet Live (AH-02..04) · tiles luôn hiện
    tap tile / pending* → LinmToast đúng nhãn VN (pending_confirm · GAP-MOB-ACT-06)
    tap rowGis → push ban-do (done)
    wallet/cand fail → toast · placeholder / ẩn AH-07 · hub mở
    reload → re-GET 3 · disable !auth/loading
  back → trang-chu
  tabs: none · shell tab giữ
```

**Cấm** invent FAB · FilterBar · export · CRUD road-assets trên hub · start sibling queue.

## 3. Field inventory (kit dual)

| id | VN | Kit dual | SF ↔ Material | Notes |
|----|----|----------|---------------|-------|
| pageTitle | Tài sản | `LinmTopBar` | — | LOOKUP |
| navBack | Trang chủ | `LinmTopBar` Back | chevron.left ↔ ArrowBack | → trang-chu |
| btnReload | Làm mới | IconButton | arrow.clockwise ↔ Refresh | re-GET 3 |
| guestGate | Đăng nhập để mở Tài sản. | EmptyChrome | — | ahGuestGate |
| guestLogin | Đăng nhập | `LinmPrimaryButton` | — | → trang-chu |
| loading | Đang tải… | Text 13 | — | ahLoading · **cấm** full-screen block |
| walletEyebrow | Hồ sơ tài sản | `LinmWalletCard` | — | AH-02 |
| walletTitle | route / — | `LinmWalletCard` | — | AH-03 Live |
| walletSub | {n} loại tài sản | `LinmWalletCard` | — | AH-04 Live totalCount |
| secLookup | Tra cứu | `LinmSectionLabel` | — | |
| tileKcht | Kết cấu hạ tầng | `LinmHubTile` | building.2 ↔ Apartment | toast |
| tileList | Danh sách | `LinmHubTile` | list.bullet ↔ List | toast |
| secCollect | Thu thập | `LinmSectionLabel` | — | |
| tileCollect | Thêm thủ công | `LinmHubTile` | plus.circle ↔ Add | toast |
| tileAi | Nhận diện ảnh | `LinmHubTile` | camera ↔ PhotoCamera | toast |
| secManage | Quản lý | `LinmSectionLabel` | — | |
| tileAdjust | Cập nhật / bớt | `LinmHubTile` | pencil ↔ Edit | toast |
| rowGis | Xem bản đồ | `LinmListRow` | map ↔ Map | AH-06 nav ban-do |
| pendingTitle | Chờ xác nhận nhận diện | SectionLabel | — | AH-07 |
| pendingItem | {class} — Bản nháp | `LinmListRow` | — | toast HITL |
| pendingCta | Xem danh sách chờ | `LinmPrimaryButton` | — | toast Nhận diện ảnh |
| toast.* | load/cand err | `LinmToast` | — | **cấm** alert |

## 4. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | topbar · tiles · CTA |
| Deep | `#086A9A` | wallet gradient start |
| Sky | `#2A9AD4` | wallet end |
| Surface | `#F2F2F7` | nền iOS |
| Card | `#FFFFFF` | tiles · rows |
| Label | `#1C1C1E` | text |
| Muted | `#8E8E93` | section · caption |

**Cấm** skin CCCD · **cấm** M3 tím indicator ngoài shared_kit.

## 5. States

| State | UI |
|-------|-----|
| guest | gate + CTA · **không** GET |
| loading | «Đang tải…» inline · tiles skeleton OK · **cấm** full-screen block |
| wallet OK | Live title + count |
| wallet fail | title `—` · sub loadError · toast · tiles nav |
| candidates empty | **ẩn** AH-07 |
| candidates fail | [] + toast (nếu wallet OK) · hub mở |
| offline | hub mở · toast · tiles nav |
| leave dirty | N/A |

## 6. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Zones | `#sc-tai-san` · `AH-02`…`AH-07` · guestGate |
| Form zones | N/A |
| SSOT | control-hint · real-data · PO |
| **reviewUrl** | dual `file://` ở header |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

Board label **`ios/`** · **`android/`** (`GAP-MOB-DES-PFX-01`).  
Prototype: `#guest` → gate · default staff + AH-07 sample · tile tap → toast · `#row-gis` → toast «nav · ban-do».

## 7. Cấm

| ❌ | ✅ |
|----|-----|
| mfeStdUrl / start:std / e2e ở role này | dual `file://` prototype |
| invent asset-hub / ERP.* | 3 GET URL-MAP |
| typed CRUD / FilterBar / export / FAB | hub tiles + row + AH-07 |
| hardcode wallet «32» | Live totalCount |
| invent org wallet API | first road-routes row / `—` |
| start pending_confirm sibling | toast VN · ban-do nav thật |
| overwrite asset-hub / gộp cuc-tai-san | cite peer only |
| re-scan demo HTML | hash skip · GAP-DES-DEMO-RESCAN-01 |
| window.alert / UIAlert / AlertDialog | LinmToast |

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
| generatedAt | 2026-11-19T13:20:00.000Z |
| versionGate | ok |
| taskId | `task_dbab16ca` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
