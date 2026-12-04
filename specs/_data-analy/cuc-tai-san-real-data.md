# Real-data bind — cuc-tai-san (mobile · Hub tài sản Cục)

| | |
|---|---|
| feature | `cuc-tai-san` |
| agent | `agent-data-analy-mobile` |
| packKind | `hub` |
| mode | `feature_context` |
| taskId | `task_8128b914` |
| at | `2026-11-19T01:32:40.000Z` |
| bffAlign | khớp `cuc-tai-san-bff-endpoints.md` · **api none** |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `static` (LOOKUP_STATIC + tiles) | `AssetHubPage.tsx` · `HubCards.tsx` · `lookupStatic.ts` · `paths.ts` · URL-MAP api `—` · CTX `docs/context/features/cuc-tai-san.md` | n/a — luôn có title + 6 tiles + CTA khi signed-in | n/a — không GET |
| `derived` (auth gate) | `hasAccessToken()` → else Navigate login `next=` | — | login fail → `dang-nhap` |
| `derived` (focus) | `URLSearchParams.focus` → scrollIntoView | — | unknown focus → no scroll |
| `api` (sibling only) | CTA → `cuc-tai-san-tra-cuu` GET road-assets | — | — |

**Cấm** invent hub/summary/tile API · in-app `demoItems` làm SSOT list · invent `to` cho placeholder tiles.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP `assetTitle` | **—** | — | yes | gap (native chưa ship) |
| tileRoad | Tuyến đường | HubTile | LOOKUP `assetRoad` | **—** | — | yes | gap |
| tileBridge | Cầu | HubTile | LOOKUP `assetBridge` | **—** | — | yes | gap |
| tileTunnel | Hầm | HubTile | LOOKUP `assetTunnel` | **—** | — | yes | gap |
| tileCulvert | Cống | HubTile | LOOKUP `assetCulvert` | **—** | — | yes | gap |
| tileAtgt | Hệ thống ATGT | HubTile | LOOKUP `assetAtgt` + `assetAtgtSub` | **—** | — | yes | gap |
| tileOther | Tài sản khác | HubTile | LOOKUP `assetOther` + `assetOtherSub` | **—** | — | yes | gap |
| tilePending | Chưa có màn hình. | Text | LOOKUP `placeholder` | **—** | — | yes | gap |
| btnSearch | Tra cứu, thống kê tài sản | NavLink | LOOKUP `assetSearch` | **—** (nav) | — | yes | gap |
| focus | focus query | derived | `—` | **—** | — | yes | gap |

**Không** hàng list/count API — packKind hub static · URL-MAP **api: —**.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ACTIVITY_LOOKUP_STATIC` (web-rmms-activity) | **không** search API · `lookupStatic.ts` / OMS `useFormOptions('web-rmms-activity')` | file cite trên | Dropdown cứng copy lệch web |

## §D — Map / vẽ

`map: none` — không GIS / overlay trên slug này.

## §E — Progress / vòng đời

`progress: none`

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = auth + title + 6 placeholder tiles + search CTA nav» |
| Design | control-map khớp §B · dual · reuse ActivityIcon |
| SA | **không** migration hub · giữ api none · sibling list giữ `asset/road-assets` |
| Dev | **không** mock invent tile routes · bind LOOKUP + nav CTA · auth gate |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng | hub vẫn mở (static) sau auth |
| Chưa token | Navigate login `next=/cuc/tai-san…` |
| Sibling list chưa native | CTA vẫn route đúng slug · blocker theo feature đó |
| Unknown `?focus=` | không scroll · hub vẫn hiện đủ |

## Cấm

| ❌ | ✅ |
|----|-----|
| Invent `GET …/cuc/tai-san` | api none · URL-MAP |
| Invent tile product routes | placeholder parity web |
| Bind GET road-assets trên hub | sibling `cuc-tai-san-tra-cuu` |
| Gộp list/detail / `/tai-san` AssetHub vào slug | 1 action = 1 feature |
| ERP.* · mfeStdUrl | DOMAIN-MAP RMMS only |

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
| versionGate | ok |
| taskId | `task_8128b914` |
| status | done |
