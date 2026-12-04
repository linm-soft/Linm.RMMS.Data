# BFF endpoints — xac-nhan-tuyen (sheet · `/xac-nhan-tuyen`)

| | |
|---|---|
| feature | `xac-nhan-tuyen` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| controller | `IntegrationCatalogMobileController` users · Auth NuGet `GetProfile` + enrich |
| downstreamRmms | DOMAIN **Integration** · `POST api/v1/integration/users/me/route-confirm` · `GET …/users/me` · `GET …/road-routes/search` |
| cite | CTX `xac-nhan-tuyen.md` · URL-MAP `RouteConfirmPage` · `roleGate.confirmMyRoute` · `AppUsersController.ConfirmRoute` |
| **cấm** | invent path · app gọi Auth/RMMS host trực tiếp · ERP.* · Domains/Master · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Profile GET | Auth rewrite + enrich | Không — forward JWT |
| Confirm POST | `integration/users` forward | **Không** — chỉ path BFF |
| Route search | `integration/road-routes` | **Không** |

Nguồn: URL-MAP → POST `integration/users/me/route-confirm` · hydrate GET `auth/profile`. **Cấm** bịa `api/v1/xac-nhan-tuyen`.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Hydrate form | GET | `auth/profile` | Auth `GetProfile` + `AuthProfileEnrichMiddleware` | Auth `users/me` · RMMS `integration/users/me` | `useRoleGateProfile` · RouteConfirmPage | — |
| Confirm / update | POST | `integration/users/me/route-confirm` | `IntegrationCatalogMobileController.ConfirmRoute` | RMMS `api/v1/integration/users/me/route-confirm` · `ConfirmMyRouteAsync` | URL-MAP · `confirmMyRoute` | — |
| Lookup tuyến | GET | `integration/road-routes/search` | `RoadRoutesMobileController` | RMMS `api/v1/integration/road-routes/search` | `RouteChainageField` · `ROAD_ROUTE_LOOKUP_CONFIG` | — |
| Headers | — | — | forward `Authorization` · `X-Company-Id` | Auth + RmmsApi | middleware | app gửi Bearer (+ company) |

## Request / response bind

### POST `integration/users/me/route-confirm`

| Field | Type | UI |
|-------|------|-----|
| `isManager` | bool | checkbox «Tôi là quản lý» |
| `segments` | array | filled rows only |
| `segments[].routeCode` | string | search value |
| `segments[].kmFrom` | number | Từ km |
| `segments[].kmTo` | number | Đến km |

Response: role-gate / profile DTO (unwrap `{ data }`) → `publishRoleGateProfile` · refresh segments / `needsRouteConfirm=false`.

### GET `auth/profile` (hydrate)

| Field | Type | UI |
|-------|------|-----|
| `segments[]` | array | prefill rows |
| `segments[].routeCode` · `kmFrom` · `kmTo` | string / number | chainage |
| `isDeclaredManager` | bool | checkbox |
| `routeRequired` | bool | hint + validation |
| `routeConfirmedAt` | string? | hydrate gate |
| `needsRouteConfirm` | bool | shell entry (OUT wire trên slug) |

## Có trên BFF / URL-MAP — **không** thuộc write chính

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/users/me` | raw RMMS · app dùng enrich qua `auth/profile` |
| PUT | `integration/users/me/profile` | `toi-cap-nhat` |
| GET | `auth/sessions` | `toi-thiet-bi` |
| POST | `auth/change-password` | `toi-doi-mat-khau` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/xac-nhan-tuyen` | POST `/integration/users/me/route-confirm` |
| BFF `[HttpPost("me/route-confirm")]` | forward RMMS Integration |
| Web `confirmMyRoute` | body `{ isManager, segments }` |
| Invent xac-nhan-tuyen controller | **không** |
| ERP.* / Domains/Master | **cấm** |

## Cấm

- App biết Auth / RmmsApi host trực tiếp  
- Invent RMMS xac-nhan-tuyen domain  
- Wire GIS draw / typed CRUD master trên turn này  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:16:52.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-bff-20261119a |
| status | done |
| taskId | task_2831f496 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
