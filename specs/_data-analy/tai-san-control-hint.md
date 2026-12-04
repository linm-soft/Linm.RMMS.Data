# Control hint — tai-san (mobile · Hub Tài sản `/tai-san`)

| | |
|---|---|
| feature | `tai-san` |
| title | Tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_75549978` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT zones `AH-02`…`AH-07` |
| ctx | `docs/context/features/tai-san.md` · peer cite `asset-hub.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetHub/AssetHubPage.tsx` |
| webRoute | `/tai-san` · alias `/asset` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T13:03:13.000Z` |
| thisAction | **Hub `/tai-san` only** · wallet Live + 5 tiles + rowGis + AH-07 Draft · **cấm** typed CRUD · **cấm** gộp Activity `/cuc/tai-san` |

**Cấm:** invent `api/v1/asset-hub` · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · overwrite peer `asset-hub` / `cuc-tai-san`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tai-san-bff-endpoints.md`](tai-san-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tai-san-action-tree.md`](tai-san-action-tree.md) | 7 tree + share |
| [`tai-san-real-data.md`](tai-san-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetHubPage.tsx` · `data-zone=AH-02`…`AH-07` · LOOKUP `ASSET_HUB_LOOKUP_STATIC` |
| Endpoint | `services/assetHub/endpoint.ts` · road-routes/search · asset-types · asset-candidates Draft |
| Paths | `paths.ts` · kcht/list/collect/ai/hitl/adjust/gis(`/ban-do`) · home `/trang-chu` |
| Entry | shell / `trang-chu` · native alias `/asset` |
| URL-MAP | `/tai-san` · slug `tai-san` · kind **hub** · APIs 3 GET |
| BY-URL | `tai-san` · hub · yes |
| Peer | `asset-hub` mobile P1 chrome cite only |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + AssetHubPage) | Surface |
|----|---------|----------------------------|---------|
| GAP-MOB-TS-HUB-01 | slug specs draft | Native route `/tai-san` · same hub RO | screen |
| GAP-MOB-TS-HUB-02 | — | 3 GET wallet+candidates · **cấm** invent hub ctrl | BFF |
| GAP-MOB-TS-HUB-03 | — | tiles → BY-URL siblings · rowGis → `ban-do` done | nav |
| GAP-MOB-TS-HUB-04 | — | **cấm** typed CRUD / FilterBar / export trên hub | pack |

**OUT:** invent hub API · ERP.* · mfeStdUrl · gộp list/sheet sibling · gộp Activity AssetHub · overwrite `asset-hub` artifacts.

## UI control — `#sc-tai-san` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Tài sản | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `title` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `trang-chu` |
| btnReload | Làm mới | IconButton | 16 | shell header | `id=reload` · disable !auth/loading |
| guestGate | Đăng nhập để mở Tài sản. | EmptyChrome | 16 | empty | `ahGuestGate` |
| guestLogin | Đăng nhập | PrimaryButton | ≥16 | CTA | `ahGuestLogin` → `/trang-chu` |
| loading | Đang tải… | Text | 13 | status | `ahLoading` |
| walletEyebrow | Hồ sơ tài sản | Text | 12 | `LinmWalletCard` | AH-02 |
| walletTitle | (route label) | Text | ≥16 | wallet | AH-03 · Live / `—` |
| walletSub | {count} loại tài sản | Text | 13 | wallet | AH-04 · fmt LOOKUP |
| secLookup | Tra cứu | SectionLabel | 13 | `LinmSectionLabel` | |
| tileKcht | Kết cấu hạ tầng | HubTile | ≥16 | `LinmHubTile` | → `tai-san-ket-cau` |
| tileList | Danh sách | HubTile | ≥16 | `LinmHubTile` | → `tai-san-danh-sach` |
| secCollect | Thu thập | SectionLabel | 13 | section | |
| tileCollect | Thêm thủ công | HubTile | ≥16 | `LinmHubTile` | → `tai-san-thu-thap` |
| tileAi | Nhận diện ảnh | HubTile | ≥16 | `LinmHubTile` | → `tai-san-ai` |
| secManage | Quản lý | SectionLabel | 13 | section | |
| tileAdjust | Cập nhật / bớt | HubTile | ≥16 | `LinmHubTile` | → `tai-san-dieu-chinh` |
| rowGis | Xem bản đồ | ListRow | ≥16 | `LinmListRow` | AH-06 → `ban-do` |
| pendingTitle | Chờ xác nhận nhận diện | SectionLabel | 13 | AH-07 | ẩn khi 0 Draft |
| pendingItem | {class} — Bản nháp | ListRow | ≥16 | AH-07 | → `tai-san-ai-hitl` |
| pendingCta | Xem danh sách chờ | PrimaryButton | ≥16 | AH-07 | → `tai-san-ai` |
| toastLoadErr | Không tải wallet… | Toast | 13–16 | Toast | **cấm** alert |
| toastCandErr | Không tải danh sách chờ AI… | Toast | 13–16 | Toast | |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Tài sản | Text | * | LOOKUP | shell |
| wallet.eyebrow | Hồ sơ tài sản | Text | * | LOOKUP | |
| walletTitle | route / — | Text | * | GET road-routes/search | GAP-F-TS-01 |
| walletSub | count fmt | Text | * | GET asset-types totalCount | GAP-F-TS-02 |
| tiles.* | 5 tiles | HubTile | * | LOOKUP + paths | nav sibling |
| rowGis | Xem bản đồ | ListRow | * | paths.gis | cite `ban-do` done |
| candidates[] | Draft rows | ListRow | | GET asset-candidates | hide empty |
| reload | Làm mới | IconButton | * | shell | re-load |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface hub · không segment. Shell Tab giữ. Entry từ `trang-chu` / deep-link `/tai-san`.

## § Demo dual

demo **N/A**. Dual parity web `AssetHubPage` / zones AH-* / LOOKUP `web-rmms-asset-hub`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Trang chủ | **same** | |
| Title | Tài sản | **same** | |
| Reload | Làm mới | **same** | header |
| Wallet | eyebrow · title · sub | **same** | Live |
| Tiles | 5 hub tiles + hints | **same** | |
| Row GIS | Xem bản đồ | **same** | |
| AH-07 | pending list + CTA | **same** | empty ẩn |

**Cấm** invent FAB / export / FilterBar trên hub.

## § Filter / toolbar (hub pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent Kind B |
| Toolbar export | **không** | **cấm** invent export |
| Toolbar | reload only | shell header reload |
| Grid Kind B | hub tiles · không DES-GRID CRUD | giữ tiles + row + pending |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | sibling collect/ai/map |
| camera | no | sibling `tai-san-ai` |
| offline | hub vẫn mở sau auth | wallet fail → placeholder + toast · **không** block tiles |
| map | no (hub) | sibling `ban-do` |
| biometric | no | |
| push | no | |
| token | **required** | guest → gate · CTA `/trang-chu` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | `ahGuestGate` + Đăng nhập → `/trang-chu` · **không** GET |
| Appear signed-in | load wallet + candidates · tiles luôn hiện |
| Wallet fail | title `—` · sub loadError · toast · tiles vẫn nav |
| Candidates fail | list rỗng · toast nếu wallet OK |
| Candidates empty | ẩn AH-07 |
| Tap tile / row / pending | push sibling slug · **không** implement sibling turn này |
| Reload | re-GET 3 calls |
| Back | pop → `trang-chu` |

## UNCLEAR

| ID | Field | Note |
|----|-------|------|
| GAP-F-TS-01 | walletTitle | first search row parity web · PO **không** bịa org API |
| GAP-F-TS-02 | walletSub count | Live totalCount · demo «32» chỉ LOOKUP peer |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:03:13.000Z |
| versionGate | ok |
| taskId | `task_75549978` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
