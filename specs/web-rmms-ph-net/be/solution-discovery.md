# SA — Solution — web-rmms-ph-net

> Status: **confirmed** · autoApprove ON · task `task_a46cfcd2` · 2026-11-14T04:20:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhNet* · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / Write MFE ở role SA.

| | |
|--|--|
| Feature | `web-rmms-ph-net` |
| Title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý — Live road-routes |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · N/A ERP Modal/Slideout Kind B · no write P1 |
| formType | phone list + detail RO (DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Integration** (`integration`) · resource **`road-routes`** · cite Auth · **cấm** invent PhNet domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/mang-luoi` · alias `/web-rmms-ph-net` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · Live road-routes · no Excel) |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-net` → **Integration** / `integration` |
| Rationale | Live list+detail RO `road-routes` thuộc Integration (peer `road-route`) · hub wire InfoHub only — **không** tạo PhNet domain |
| Cite peers | Auth session/`dang-nhap` · LOOKUP_STATIC `web-rmms-cuc-public` · peer patrol/asset `listRoadRoutes` cite · Gis map **out** (§D) |
| API folder | **reuse** Integration `road-routes` · Mobile.Bff `RoadRoutesMobileController` · **no new** controller |
| **Cấm** | invent `api/v1/ph-net/*` · invent PhNetController · ERP.* · Web BFF as Mobile client · write APIs P1 |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-net` | Integration | `integration` · Live `road-routes` search/list/detail RO · cite Auth · MFE `Linm.Web.RMMS.Mobile` product `/cuc/mang-luoi` · alias `/web-rmms-ph-net` · **cấm** invent PhNet* · migration skip |

→ resolves **GAP-PH-DOMAIN-MAP**.

## 2. FormMode ↔ API

List(+Detail RO) **không** Create/Edit master form. Modes = hub nav + RO browse + detail RO + auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.net | Button/Nav | — | route `/cuc/mang-luoi` | net/netSub · **remove** wait on wired row |
| PH-01 list.search | Text/Search | `GET …/road-routes/search?search` | query | Live |
| PH-02 list.row | ListRow | search/list item | tap → detail | Code/Name/RouteKind/RoadClass RO |
| PH-03 list.pager | Pager | `page`/`pageSize` | query | Live |
| PH-04 empty | Empty+Button | — | — | empty state |
| PH-05 error.retry | Button | reload GET | — | toast · **cấm** alert |
| PH-10 detail.* | Text RO | `GET …/road-routes/{id}` | — | DTO RO · back list |
| PH-AUTH auth.gate | Navigate | session / JWT | `/dang-nhap?next=/cuc/mang-luoi` | |
| PH-PUBLIC | — | — | — | keep `/cuc` + `/cuc/duong-day-nong` public |
| `/hoat-dong` | — | — | — | **no** PH-net button · no-op |

### Live endpoints (HARD — real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| GET | `mobile-bff/api/v1/integration/road-routes/search?search&page&pageSize` | Integration | rows → list.row · empty PH-04 | **Live** |
| GET | `mobile-bff/api/v1/integration/road-routes` | Integration | optional list RO | **Live** |
| GET | `mobile-bff/api/v1/integration/road-routes/{id}` | Integration | detail.* → PH-10 | **Live** |

### API-01: GET /api/v1/integration/road-routes/search (reuse — no new)

| | |
|--|--|
| Purpose | Phone list search + pager RO |
| Permission | authenticated JWT (auth.gate) |
| Tenant | X-Company-Id via BFF rewrite |
| Request | `search` · `page` · `pageSize` query |
| Response | items Code/Name/RouteKind/RoadClass (+ pager meta) |
| Errors | 401 → auth.gate · 503/network → toast retry |
| Form surfaces | list.search · list.row · list.pager |
| Field map | §B uiField → DTO RO · **no** persist |
| Migration | **none** |
| gates.tz | n/a |
| gates.xco | n/a |
| gates.shared | tenant_keep |

### API-02: GET /api/v1/integration/road-routes/{id} (reuse — no new)

| | |
|--|--|
| Purpose | Detail RO DTO |
| Permission | authenticated JWT |
| Request | `{id}` path |
| Response | RoadRoute DTO RO |
| Form surfaces | detail.* |
| Migration | **none** |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- **API Mới:** none · **migration:** none · **entity mới:** none · **POST/PUT/DELETE:** none P1.
- Labels: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC · **cấm** hardcode VN.
- Filter bar / DES-GRID / reportToolbar: **N/A** phone list.
- Map/GPS: **out** · cite `/ban-do` only · **cấm** invent map on slug.

## 3. BFF vs API

| Layer | Role for PH-net |
|-------|-----------------|
| Mobile.Bff `:5202` | sole FE entry · proxy `integration/road-routes*` · auth rewrite |
| RMMS.Service.Api | Integration existing road-routes — **no new** PhNet controller |
| web-bff | cite only · **not** Mobile client base |

Fail: 503/network → toast + retry · empty state — **cấm** mock SSOT · **cấm** `window.alert`.

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none (reuse RoadRoute / Integration) |
| EF migration | **skip** (no schema) |
| Step 4b | **skip** at SA · Dev only if Live gap (not expected) |

## 5. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…05 · PH-10 · PH-HUB · PH-AUTH · PH-PUBLIC | List(+Detail RO) · phone 430 |
| Hub wire | InfoHub `net`/`netSub` → `/cuc/mang-luoi` · **bỏ** wait · `/hoat-dong` no-op |
| DETAIL | GET `{id}` RO · back list |
| Auth | session · else `/dang-nhap?next=/cuc/mang-luoi` · public `/cuc`+hotline giữ |
| DES-GRID / LinErpListFilterBar | **N/A** |
| Route | product `/cuc/mang-luoi` · alias `/web-rmms-ph-net` (GAP-PH-ROUTE-ALIAS → Dev mount) |
| **Cấm** | invent PhNet* · write CRUD · GPS/map · native · mock list |

## 6. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — DOMAIN-MAP row added → Integration |
| GAP-PH-ROUTE-ALIAS | **Design chốt** alias→product · **Dev mount** |
| NOTE-HOAT-DONG · NOTE-SCOPE | **CLOSED** prior (accepted) |

## 7. Handoff

| Next | Need |
|------|------|
| team_lead | Tasks: hub wire net · CucPublic list(+detail) Live GET · auth next= · pager · empty/error toast · mount alias |
| devSlash | `/agent-dev` |
| qa | Hub nav · search/list/detail RO · auth gate · phone 430 · E2E queued `/agent-qa*` |

## Version meta

`skillVersion=2026.09.05.03` · `contentHash=sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` · `solution_confirm=approve` · `writtenAt=2026-11-14T04:20:00.000Z` · `changeScope=edit_page`
