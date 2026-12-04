# BFF endpoints — trang-chu (mobile hub · `/trang-chu`)

| | |
|---|---|
| feature | `trang-chu` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `Linm.Platform.Authentication.Bff` (rewrite) |
| packageRoute | `web-bff/api/v{version}/auth` · `AuthPrefixRewriteMiddleware` |
| enrich | `AuthProfileEnrichMiddleware` — jobTitle* · roleCaps · fullName |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` |
| domainApi | `ApiBase` → `RMMS.Service.Api` (integration + notification proxy) |
| source | CTX `trang-chu.md` · URL-MAP `HomePage` · `assetHub/endpoint.ts` · `shell/chrome.ts` · `auth/roleGate.ts` |
| **cấm** | invent path · app gọi `:500x` / `:5101` · clone AuthController · `api/v1/home` · ERP.* |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Auth package | Auth BFF `GetProfile` | Không — rewrite + enrich |
| Notification | proxy `notification/overview` | Có — path prefix |
| Integration | proxy road-routes / asset-types | Có — path prefix |
| HomeController | **không** | — |

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Hub — tên / roleCaps | GET | `auth/profile` | Auth NuGet `GetProfile` + rewrite + **AuthProfileEnrichMiddleware** | Auth `users/me` · enrich RMMS gate | URL-MAP · HomePage/StaffHero · roleGate | — |
| Prefetch notify / loadError | GET | `notification/overview` | proxy catch-all | Notification domain | URL-MAP · `fetchNotificationOverviewLive` | badge UI owner shell/`thong-bao` |
| Wallet title | GET | `integration/road-routes/search` | proxy | Integration road-routes | `assetHubEndpoint.fetchWalletRouteTitle` · page=1 pageSize=1 | — |
| Wallet subtitle count | GET | `integration/asset-types` | proxy | Integration asset-types | `fetchAssetTypeCount` · `totalCount` | — |
| Org pill | — | — | — | JWT `companyId` | `readAccessTokenProfile` | **không invent** org API |
| Signal | — | — | — | OS net | StaffHero | **cấm** «Có mạng» |
| Guest FAQ/privacy | — | — | — | static lookup | GuestHome | **không** BFF |
| Sibling tiles / quick | — | theo sibling | proxy | DOMAIN-MAP peers | paths.ts | **cấm** gọi turn hub |

## Có trên BFF — **không** thuộc slug `trang-chu`

| Method | Path | Ghi |
|--------|------|-----|
| GET | `notification/inbox` | list owner `thong-bao` |
| PUT | `auth/profile` | `toi-cap-nhat` |
| POST | `auth/logout` | `dang-nhap` / `login-logout` |
| GET | `asset/*` · `patrol/*` · `incident/*` · `maintenance/*` | sibling packs |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/trang-chu` | `GET /notification/overview` · `GET /integration/road-routes/search` · `GET /integration/asset-types` |
| HomePage staff effect | overview + wallet parallel · toast on fail |
| Mobile.Bff `HomeController` / `TrangChuController` | **không** |
| RMMS `api/v1/home` / wallet controller | **không** |

## Cấm

- App biết Auth `:5001` / RMMS `:5101`  
- DbContext trên Mobile.Bff  
- Invent `GET home` / org-unit để fill role  
- ERP.* / Domains/Master

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:43:32.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
