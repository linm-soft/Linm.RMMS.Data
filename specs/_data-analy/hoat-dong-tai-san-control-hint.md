# Control hint — hoat-dong-tai-san (mobile · Hub tài sản Activity `/hoat-dong/tai-san`)

| | |
|---|---|
| feature | `hoat-dong-tai-san` |
| title | Quản lý tài sản kết cấu hạ tầng |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · BY-URL · URL-MAP) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_419bf0c9` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetHubPage.tsx` (lazy `ActivityAssetPage`) zones `LAY-ASSET` · `PH-HUB` |
| ctx | `docs/context/features/hoat-dong-tai-san.md` · peer cite `cuc-tai-san.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/AssetHubPage.tsx` |
| webRoute | `/hoat-dong/tai-san` · twin `/cuc/tai-san` |
| webCommit | `42ad9f632b3884143505b2b32e1c5cfa824715ab` (SCREEN-HISTORY) |
| byUrl | `BY-URL.md` · `hoat-dong-tai-san` · hub · yes |
| urlMap | `URL-MAP.md` · `ActivityAssetPage` · **api: —** |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T08:06:10.000Z` |
| thisAction | **Hub `/hoat-dong/tai-san` only** · 6 placeholder tiles + assetSearch CTA · **cấm** invent tile routes / gộp tra-cuu body / typed CRUD · **cấm** gộp `/tai-san` WebRmmsAssetHub |

**Cấm:** invent API hub · invent `to` cho 6 tile placeholder · ERP.* · Domains/Master · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · FilterBar/export · overwrite peer `cuc-tai-san` · Step 4b / MIG ở role này.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`hoat-dong-tai-san-bff-endpoints.md`](hoat-dong-tai-san-bff-endpoints.md) | 6 BFF · **không invent** |
| [`hoat-dong-tai-san-real-data.md`](hoat-dong-tai-san-real-data.md) | 6b real-data |
| [`hoat-dong-tai-san-action-tree.md`](hoat-dong-tai-san-action-tree.md) | 7 tree + share |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetHubPage.tsx` · `data-zone=LAY-ASSET` · `data-zone-hub=PH-HUB` · `ASSET_TILES` + search link |
| Hub chrome | `HubCards.tsx` · `ActivityScreen` · `TileGrid` · auth `hasAccessToken` · back `useActivityBase` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `activityPaths.asset` · `WebRmmsPhAssetSearch/paths.ts` `assetSearchListBase` → twin |
| Entry | deep-link `/hoat-dong/tai-san` · **không** row trên `hoat-dong` root (GAP-LAY-HUB-7) |
| URL-MAP | `/hoat-dong/tai-san` · slug `hoat-dong-tai-san` · kind **hub** · **api: —** |
| BY-URL | `hoat-dong-tai-san` · hub · yes |
| Peer | `cuc-tai-san` · same `AssetHubPage` · **cite only** |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + AssetHubPage) | Surface |
|----|---------|----------------------------|---------|
| GAP-MOB-HDTS-HUB-01 | slug specs draft · CTX missing → filled | Native route `/hoat-dong/tai-san` · same hub RO | screen |
| GAP-MOB-HDTS-HUB-02 | — | **api none** · LOOKUP + tiles + CTA · **cấm** invent hub API | BFF |
| GAP-MOB-HDTS-HUB-03 | — | **cấm** invent routes 6 placeholder tiles | pack |
| GAP-MOB-HDTS-HUB-04 | — | CTA only → `hoat-dong-tai-san-tra-cuu` pending_confirm | nav |
| GAP-MOB-HDTS-HUB-05 | GAP-LAY-HUB-7 | **không** row trên `hoat-dong` root · owner riêng | pack |
| GAP-MOB-HDTS-AUTH-01 | web guest redirect | Native auth gate · next current path+search | auth |
| GAP-MOB-HDTS-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |

**OUT:** invent hub API · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail · invent PH asset-* screens · overwrite `cuc-tai-san` · gộp `/tai-san` AssetHub.

**Reuse:** ActivityIcon kit · shell TopBar · `dang-nhap` auth · LOOKUP keys web · peer chrome parity `cuc-tai-san`.

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Hub screen | `#sc-hoat-dong-tai-san` · `LAY-ASSET` | packKind=`hub` |
| — | In-page tabs | `tabs: none` | Shell tab host active |
| — | Filter bar | `filter: none` | **cấm** invent Kind B |
| — | Toolbar | `toolbar: none` | title shell only · **không** reload API |
| — | Toolbar export | `export: none` | pack hub · **cấm invent** |

## UI control — `#sc-hoat-dong-tai-san` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `assetTitle` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `hoat-dong` (`/hoat-dong`) |
| tileRoad | Tuyến đường | HubTile display | ≥16 | `LinmHubTile` | `data-field=road` · placeholder · **không** nav |
| tileBridge | Cầu | HubTile display | ≥16 | `LinmHubTile` | `bridge` · placeholder |
| tileTunnel | Hầm | HubTile display | ≥16 | `LinmHubTile` | `tunnel` · placeholder |
| tileCulvert | Cống | HubTile display | ≥16 | `LinmHubTile` | `culvert` · placeholder |
| tileAtgt | Hệ thống ATGT | HubTile display | ≥16 | `LinmHubTile` | sub LOOKUP `assetAtgtSub` · placeholder |
| tileOther | Tài sản khác | HubTile display | ≥16 | `LinmHubTile` | sub LOOKUP `assetOtherSub` · placeholder |
| tilePending | Chưa có màn hình. | Text | 13 | caption | LOOKUP `placeholder` · mọi tile thiếu `to` |
| focusScroll | (query) | Scroll | — | chrome | `?focus=` → scrollIntoView · **không** route mới |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA / NavLink | ≥16 | primary row / search link | `data-field=assetSearch` → `hoat-dong-tai-san-tra-cuu` · icon search |
| guestRedirect | (auth) | Navigate | — | `dang-nhap` | guest · **không** render hub |
| shellTabs | (tab bar) | ShellTabs | 13 | `ShellTabBar` | shared_kit · **cấm** enqueue |

### Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Quản lý tài sản kết cấu hạ tầng | Text | * | LOOKUP `assetTitle` | |
| tiles[].title | 6 loại | HubTile | * | LOOKUP keys | static |
| tiles[].sub | ATGT / khác | Text | | LOOKUP | chỉ atgt + other |
| tiles[].pending | Chưa có màn hình. | Text | * | LOOKUP `placeholder` | no `to` |
| assetSearch | Tra cứu, thống kê tài sản | NavLink | * | LOOKUP + paths twin | only live CTA |
| focus | focus query | derived | | URLSearchParams | scroll only |

## § Demo dual

demo **N/A**. Dual parity web `AssetHubPage` / zones `LAY-ASSET` / `PH-HUB` / LOOKUP `web-rmms-activity`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Title | LOOKUP assetTitle | **same** | |
| Tiles | 6 · order road→…→other | **same** | placeholder |
| Search CTA | twin list | **same** | |
| Auth guest | → đăng nhập | **same** next | |
| Back | → `hoat-dong` | **same** | |

**Cấm** invent FAB / export / FilterBar / tile `to` không có trên web.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | sibling list / map |
| Camera | no | |
| Offline | **yes** (sau auth) | static hub · **không** cần BFF |
| Map | no | |
| Biometric | no | |
| Push | no | |
| JWT | **required** | guest → login · **không** GET |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `next=` current path+search · **không** hiện hub |
| Appear signed-in | Title + 6 tiles placeholder + search CTA · **không** GET |
| Tap placeholder tile | no-op display (article) |
| Tap assetSearch | push `hoat-dong-tai-san-tra-cuu` |
| `?focus=` | scroll tile khớp key |
| Sibling chưa native | CTA vẫn route đúng slug · blocker theo feature đó |
| Back | pop → `hoat-dong` |
| Leave dirty | N/A (không form) |

## UNCLEAR

**none** — web + URL-MAP `api: —` + BY-URL hub chốt · CTA twin list URL-MAP đã có · peer `cuc-tai-san` done · CTX filled this turn.

## Handoff → PO

DoD: màn mở = auth + LOOKUP title + 6 placeholder tiles + search CTA nav · dual Design · **không** API trên slug · **không** invent tile product screens P1.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T08:06:10.000Z` |
| versionGate | ok |
| taskId | `task_419bf0c9` |
| status | done |
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
