# Real-data bind — hoat-dong-tai-san (mobile · Hub tài sản Activity)

| | |
|---|---|
| feature | `hoat-dong-tai-san` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_419bf0c9` |
| at | `2026-11-20T08:06:10.000Z` |
| status | **confirmed** |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · **api none** trên slug |
| bffAlign | khớp `hoat-dong-tai-san-bff-endpoints.md` · **api none** |

Skill: GAP-MOB-REAL-01 · GAP-MOB-HDTS-HUB-* · GAP-LAY-HUB-7

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + tiles) | `AssetHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · URL-MAP api `—` · CTX | n/a — luôn có title + 6 tiles + CTA khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate login `next=` | — | login fail → `dang-nhap` |
| `derived` (focus) | `URLSearchParams.focus` → scrollIntoView | — | unknown focus → no scroll |
| `api` (sibling only) | CTA → `hoat-dong-tai-san-tra-cuu` GET road-assets | — | blocker theo sibling |

**Cấm** invent hub/summary/tile API · in-app `demoItems` làm SSOT list · invent `to` cho placeholder tiles · fake badge count.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP `assetTitle` | **—** | — | yes | gap |
| tileRoad | Tuyến đường | HubTile | LOOKUP `assetRoad` | **—** | — | yes | gap |
| tileBridge | Cầu | HubTile | LOOKUP `assetBridge` | **—** | — | yes | gap |
| tileTunnel | Hầm | HubTile | LOOKUP `assetTunnel` | **—** | — | yes | gap |
| tileCulvert | Cống | HubTile | LOOKUP `assetCulvert` | **—** | — | yes | gap |
| tileAtgt | Hệ thống ATGT | HubTile | LOOKUP `assetAtgt` + `assetAtgtSub` | **—** | — | yes | gap |
| tileOther | Tài sản khác | HubTile | LOOKUP `assetOther` + `assetOtherSub` | **—** | — | yes | gap |
| tilePending | Chưa có màn hình. | Text | LOOKUP `placeholder` | **—** | — | yes | gap |
| btnSearch | Tra cứu, thống kê tài sản | NavLink | LOOKUP `assetSearch` | **—** (nav twin) | — | yes | gap |
| focus | focus query | derived | `—` | **—** | — | yes | gap |
| guestGate | (redirect) | Navigate | auth | **—** | next=path+search | yes | gap |

**Không** hàng list/count API — packKind hub static · URL-MAP **api: —**.  
§B path **khớp** `hoat-dong-tai-san-bff-endpoints.md` — **không** invent hub API.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS | file cite trên | Dropdown cứng copy lệch web |
| ActivityIcon names | closed | layers · road · bridge · tunnel · pipe · cone · house · search | invent glyph |

## §D — Map / vẽ

`map: none` — không GIS / overlay trên slug này.

## §E — Progress / vòng đời

`progress: none` — không workflow state trên hub.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + title + 6 placeholder tiles + search CTA nav» · AC auth gate |
| Design | control-map khớp §B · dual · reuse ActivityIcon · reviewUrl |
| SA | **không** migration hub · giữ api none · sibling list giữ `asset/road-assets` |
| Dev iOS+Android | **không** mock invent tile routes · bind LOOKUP + nav CTA twin · auth parity |

## Demo rows (Design SSOT only — **cấm** ship fallback)

| Field | Value |
|-------|-------|
| Title | Quản lý tài sản kết cấu hạ tầng |
| Tiles | 6 · order road→bridge→tunnel→culvert→atgt→other · placeholder |
| Search | Tra cứu, thống kê tài sản → `/hoat-dong/tai-san/tra-cuu` |
| Guest | redirect login |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở sau auth (static) |
| Chưa token | Navigate login · **không** partial hub |
| Sibling list chưa native | CTA route đúng slug · blocker feature đó |
| Unknown `?focus=` | không scroll · hub vẫn hiện đủ |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/hoat-dong/tai-san` / hub-summary | api none · URL-MAP |
| Invent tile product routes | placeholder parity web |
| Bind GET road-assets trên hub | sibling `hoat-dong-tai-san-tra-cuu` |
| Gộp list/detail / `/tai-san` AssetHub / overwrite `cuc-tai-san` | 1 action = 1 feature |
| Row trên `hoat-dong` root | GAP-LAY-HUB-7 |
| Excel / FilterBar / export | pack hub none |
| Watermark «bản Gói N» | — |
| ERP.* · mfeStdUrl | DOMAIN-MAP RMMS only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T08:06:10.000Z` |
| taskId | `task_419bf0c9` |
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |
| status | done |
