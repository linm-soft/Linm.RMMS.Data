# Control hint — cuc-tai-san (mobile · Cục · Hub tài sản)

| | |
|---|---|
| feature | `cuc-tai-san` |
| title | Quản lý tài sản kết cấu hạ tầng |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_8128b914` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetHubPage.tsx` (lazy `ActivityAssetPage`) zones `LAY-ASSET` · `PH-HUB` |
| ctx | `docs/context/features/cuc-tai-san.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/AssetHubPage.tsx` |
| webRoute | `/cuc/tai-san` · twin `/hoat-dong/tai-san` |
| webCommit | `42ad9f632b3884143505b2b32e1c5cfa824715ab` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T01:32:40.000Z` |
| thisAction | **Hub `/cuc/tai-san` only** · 6 placeholder tiles + assetSearch CTA · **cấm** invent tile routes / gộp tra-cuu body / typed CRUD |

**Cấm:** invent API hub · invent `to` cho 6 tile placeholder · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · gộp `WebRmmsAssetHub` `/tai-san`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tai-san-bff-endpoints.md`](cuc-tai-san-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tai-san-action-tree.md`](cuc-tai-san-action-tree.md) | 7 tree + share |
| [`cuc-tai-san-real-data.md`](cuc-tai-san-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetHubPage.tsx` · `data-zone=LAY-ASSET` · `data-zone-hub=PH-HUB` · `ASSET_TILES` + search link |
| Hub chrome | `HubCards.tsx` · `ActivityScreen` · `TileGrid` · auth `hasAccessToken` · back `useActivityBase` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `activityPaths.cucAsset` / `assetSearch` · `WebRmmsPhAssetSearch/paths.ts` `assetSearchListBase` |
| Entry parent | `cuc-thong-tin` rowWorks · deep-link `/cuc/tai-san` · twin `/hoat-dong/tai-san` |
| URL-MAP | `/cuc/tai-san` · slug `cuc-tai-san` · kind **hub** · **api: —** |
| BY-URL | `cuc-tai-san` · hub · yes |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + AssetHubPage) | Surface |
|----|---------|----------------------------|---------|
| GAP-MOB-CTS-HUB-01 | slug specs draft | Native route `/cuc/tai-san` · same hub RO | screen |
| GAP-MOB-CTS-HUB-02 | — | api none · LOOKUP + tiles + CTA | BFF |
| GAP-MOB-CTS-HUB-03 | — | **cấm** invent routes 6 placeholder tiles | pack |
| GAP-MOB-CTS-HUB-04 | — | CTA only → `cuc-tai-san-tra-cuu` (đã analy) | nav |

**OUT:** invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail · invent PH asset-* screens từ tile id.

## UI control — `#sc-cuc-tai-san` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `assetTitle` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `cuc-dbvn` (`/cuc/tai-san`) · twin → `/hoat-dong` |
| tileRoad | Tuyến đường | HubTile display | ≥16 | `LinmHubTile` | `data-field=road` · placeholder · **không** nav |
| tileBridge | Cầu | HubTile display | ≥16 | `LinmHubTile` | `bridge` · placeholder |
| tileTunnel | Hầm | HubTile display | ≥16 | `LinmHubTile` | `tunnel` · placeholder |
| tileCulvert | Cống | HubTile display | ≥16 | `LinmHubTile` | `culvert` · placeholder |
| tileAtgt | Hệ thống ATGT | HubTile display | ≥16 | `LinmHubTile` | sub LOOKUP `assetAtgtSub` · placeholder |
| tileOther | Tài sản khác | HubTile display | ≥16 | `LinmHubTile` | sub LOOKUP `assetOtherSub` · placeholder |
| tilePending | Chưa có màn hình. | Text | 13 | caption | LOOKUP `placeholder` · mọi tile thiếu `to` |
| focusScroll | (query) | Scroll | — | chrome | `?focus=` → scrollIntoView · **không** route mới |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA / NavLink | ≥16 | primary row / search link | `data-field=assetSearch` → `cuc-tai-san-tra-cuu` · icon search |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Quản lý tài sản kết cấu hạ tầng | Text | * | LOOKUP `assetTitle` | |
| tiles[].title | 6 loại | HubTile | * | LOOKUP keys | static |
| tiles[].sub | ATGT / khác | Text | | LOOKUP | chỉ atgt + other |
| tiles[].pending | Chưa có màn hình. | Text | * | LOOKUP `placeholder` | no `to` |
| assetSearch | Tra cứu, thống kê tài sản | NavLink | * | LOOKUP + paths | only live CTA |
| focus | focus query | derived | | URLSearchParams | scroll only |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface hub · không segment. Entry từ `cuc-thong-tin` / deep-link / twin.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zones `LAY-ASSET` / `PH-HUB` / `#sc-cuc-tai-san` · cùng 6 tile + pending · cùng search CTA · cùng auth gate · cùng icons ActivityIcon. **Cấm** invent FAB / export / tile `to` không có trên web.

## § Filter / toolbar (hub pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent Kind B |
| Toolbar export | **không** | **cấm** invent export |
| Grid Kind B | TileGrid hub · không DES-GRID CRUD | giữ hub tiles + CTA |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → `/dang-nhap?next=/cuc/tai-san…` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `next=` current path+search |
| Appear signed-in | Title + 6 tiles placeholder + search CTA · **không** GET |
| Tap placeholder tile | no-op display (article) |
| Tap assetSearch | push `cuc-tai-san-tra-cuu` (hoặc twin list khi `/hoat-dong`) |
| `?focus=` | scroll tile khớp key |
| Back | pop → `cuc-dbvn` / `/hoat-dong` |
| Leave dirty | N/A (không form write) |

## UNCLEAR

**none** — web page + URL-MAP `api: —` chốt hub static · CTA → URL-MAP list · 6 tile placeholder không invent route.

## Handoff → PO

- packKind=`hub` · formPattern=N/A · AC = auth + LOOKUP title + 6 placeholder tiles + search CTA nav
- sibling `cuc-tai-san-tra-cuu` = **done** (cite) · twin `hoat-dong-tai-san` = pending_confirm (GAP-MOB-ACT-06)
- **cấm** AC Lưu/submit · **cấm** invent tile product screens P1

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:32:40.000Z |
| contentHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |
| sources | AssetHubPage.tsx · HubCards.tsx · lookupStatic.ts · paths.ts · URL-MAP `/cuc/tai-san` |
| versionGate | ok |
| taskId | `task_8128b914` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
