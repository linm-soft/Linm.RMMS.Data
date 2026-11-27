# SA — Solution — web-rmms-ph-asset-search

> Status: **confirmed** · autoApprove ON · task `task_b1ebf59b` · 2026-11-14T08:15:00.000Z  
> **Cấm** ERP.* · **cấm** invent AssetSearch* · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / Write MFE ở role SA.

| | |
|--|--|
| Feature | `web-rmms-ph-asset-search` |
| Title | Tra cứu, thống kê tài sản — Live road-assets search |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · N/A ERP Modal/Slideout Kind B · no write P1 |
| formType | phone list + detail RO (DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Asset** (`asset`) · resource **`road-assets`** · cite Auth · Gis focus cite · **cấm** invent AssetSearch domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/tai-san/tra-cuu` · detail `/cuc/tai-san/tra-cuu/:id` · alias `/web-rmms-ph-asset-search` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-search/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · Live road-assets · no Excel) |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-asset-search` → **Asset** / `asset` |
| Rationale | Live search/list/detail RO `road-assets` thuộc Asset (peer `web-rmms-asset-list`) · hub wire 1 nút `assetSearch` only — **không** tạo AssetSearch domain |
| Cite peers | Auth session/`dang-nhap` · LOOKUP_STATIC `web-rmms-activity` · Gis `/gis?focus=` cite only · hub `/cuc/tai-san` · twin `/hoat-dong/tai-san` |
| API folder | **reuse** Asset `road-assets` · Mobile.Bff proxy — **no new** controller |
| **Cấm** | invent `api/v1/asset-search/*` · invent AssetSearchController · ERP.* · Web BFF as Mobile client · write/chart APIs P1 · type-filter 6 nút anh em |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-asset-search` | Asset | `asset` · Live `road-assets` search/list/detail RO · hub `assetSearch` → `/cuc/tai-san/tra-cuu` · cite Gis focus · Auth · MFE `Linm.Web.RMMS.Mobile` product `/cuc/tai-san/tra-cuu` · alias `/web-rmms-ph-asset-search` · **cấm** invent AssetSearch* · **cấm** write/chart P1 |

→ resolves **GAP-PH-DOMAIN-MAP**.

## 2. FormMode ↔ API

List(+Detail RO) **không** Create/Edit master form. Modes = hub nav + RO browse + detail RO + auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone ≤430 |
| PH-HUB hub.assetSearch | Button/Nav | — | nav `/cuc/tai-san/tra-cuu` | LOOKUP `assetSearch` · **bỏ** placeholder |
| PH-TWIN hub.twin | Button/Nav | — | twin list nếu hàng có | `/hoat-dong/tai-san/tra-cuu` · cấm nút anh em |
| PH-01 pageTitle | Text RO | — | — | useFormOptions · cấm hardcode VN |
| PH-02 list.search | Text/Search | `GET asset/road-assets?search` | query | Live server search |
| PH-03 list.row | ListRow | same · `page`/`pageSize` | tap → `/:id` | Code/Type/Route RO |
| PH-04 empty | Empty | — | — | empty state |
| PH-05 error.retry | Button | reload GET | — | toast · **cấm** alert |
| PH-10 detail.* | Text RO | `GET asset/road-assets/{id}` | — | hide-null · GPS display-only |
| PH-STD alias | Redirect | — | — | `/web-rmms-ph-asset-search` → product (Design RESOLVED) |
| PH-AUTH auth.gate | Navigate | session | — | no token → `/dang-nhap?next=/cuc/tai-san/tra-cuu` |
| PH-PUBLIC keep | — | — | — | giữ mở `/cuc` + `/cuc/duong-day-nong` |
| map cite | Button/Nav | — | nav `/gis?focus={id}` | **không** MapService trên slug · §D out |
| NOTE-STAT | — | — | — | chart/stat API **Out** P1 · data = list search |

### Live endpoints (HARD — from real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| GET | `mobile-bff/api/v1/asset/road-assets?search&page&pageSize` | Asset | rows → PH-03 · empty PH-04 | **Live** |
| GET | `mobile-bff/api/v1/asset/road-assets/{id}` | Asset | detail.* → PH-10 · hide null | **Live** |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- Map: **nav-only** peer Gis · **không** load geojson trên list/detail.
- **API Mới:** none · **migration:** none · **entity mới:** none · **POST/PUT/DELETE:** none P1.
- Labels: `useFormOptions('web-rmms-activity')` / LOOKUP `assetSearch` · **cấm** hardcode VN.
- GPS: display stored Lat/Lng only · **cấm** `navigator.geolocation` write.

## 3. BFF vs API

| Layer | Role for Search |
|-------|-----------------|
| Mobile.Bff `:5202` | sole FE entry · proxy `asset/road-assets` · auth rewrite (session) |
| RMMS.Service.Api | Asset existing `road-assets` controller — **no new** Search controller |
| web-bff | cite only · **not** Mobile client base |

Fail: 503/network → toast + retry · empty state — **cấm** mock SSOT · **cấm** `window.alert`.

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none (reuse road-assets) |
| EF migration | **skip** (no schema) |
| Step 4b | **skip** at SA · Dev only if Live gap (not expected) |
| parent JSON | n/a |

## 5. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…05 · PH-10 · PH-HUB · PH-TWIN · PH-AUTH · PH-PUBLIC · PH-STD | List(+Detail RO) owns · phone ≤430 |
| DETAIL-ROUTE | product `/cuc/tai-san/tra-cuu/:id` (Design confirmed) |
| HUB | 1 nút `assetSearch` · drop placeholder · twin if row exists |
| REMOVED | write CRUD · chart/stat · type-filter 6 sibling tiles · ERP Kind B |
| GPS | display stored only · map cite `/gis?focus=` only |
| DES-GRID / LinErpListFilterBar / filter-bar-layout-hard | **N/A** phone list |
| Route | product `/cuc/tai-san/tra-cuu` · alias `mfeStdRoute=/web-rmms-ph-asset-search` |

## 6. Gates (autoApprove)

| Gate | Value |
|------|-------|
| TZ | n/a (RO list · no write TZ fields) |
| XCO | n/a |
| SHARE | tenant_keep |
| solution_confirm | **approve** |

## 7. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — DOMAIN-MAP row applied |
| GAP-PH-ROUTE-ALIAS | **resolved Design** — alias → product · Dev mount |
| NOTE-STAT | **CLOSED** P1 — list+search only · chart/stat out |
| NOTE-SUB / NOTE-SCOPE | cite prior · no SA invent |

## 8. Handoff

| Next | Need |
|------|------|
| team_lead | Tasks: hub wire 1 nút · list+search+pager Live · detail RO · auth next= · alias mount · no invent AssetSearch* · no write/chart |
| devSlash | `/agent-dev` |
| qa | e2e queued `/agent-qa*` only |
| sa-compact | `handoff/sa-compact.md` |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` · `writtenAt=2026-11-14T08:15:00.000Z` · `changeScope=edit_page` · `solution_confirm=approve`
