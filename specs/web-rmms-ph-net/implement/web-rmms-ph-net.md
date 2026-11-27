# Implement — web-rmms-ph-net

> Status: **done** · `task_a2292506` · roleOnly=`dev` · autoApprove=ON · writtenAt=`2026-11-14T04:50:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e`

| | |
|--|--|
| Feature | `web-rmms-ph-net` |
| Role | `dev` · `/agent-dev` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) ≤430 · no write P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + Mobile.Bff :5202 · Integration `road-routes` |
| productRoute | `/cuc/mang-luoi` |
| mfeStdRoute / Url | `/web-rmms-ph-net` → `http://localhost:9301/web-rmms-ph-net` |
| entity/migration | **none** · Step 4b **skip** (SA) |
| build | MFE `yarn build` **PASS** · BE `dotnet build` **PASS** |

## Done (T-*)

| id | Result |
|----|--------|
| T-UI-HUB-01 | InfoHub `net`/`netSub` → `InAppLink` `/cuc/mang-luoi` · **bỏ wait** |
| T-UI-MOUNT-01 | Alias `/web-rmms-ph-net` → Navigate `/cuc/mang-luoi` · GAP-PH-ROUTE-ALIAS **closed** |
| T-UI-LIST-01 | `NetListPage` Text + ListRow Code/Name/Kind/Class + pager · Live GET list(search) |
| T-UI-EMPTY-01 | Empty + retry · error `dispatchAppToast` · **cấm** `window.alert` |
| T-UI-DETAIL-01 | `NetDetailPage` Text RO · GET `{id}` · back list |
| T-UI-AUTH-01 | No token → `/dang-nhap?next=/cuc/mang-luoi` · public `/cuc`+hotline giữ |
| T-UI-ALERT-01 | Toast only |
| T-UI-UX-01 | Phone list(+detail) · no ERP Modal/Slideout |
| T-UI-RESP-01 | `max-width: 430` on list/detail body |
| T-UI-PROD-01 | No Dev/P1/demo badge on UI |
| T-PERM-01 | Session gate on `/cuc/mang-luoi*` · no invent PhNet perm |
| T-BE-RO-01 | Client `mobile-bff/api/v1/integration/road-routes*` only · write OUT · no invent PhNet* |
| T-QA-* | **queued** `/agent-qa*` · **cấm** e2e ở Dev |

## Files (MFE)

- `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` — hub wire
- `src/pages/WebRmmsCucPublic/NetListPage.tsx` — list
- `src/pages/WebRmmsCucPublic/NetDetailPage.tsx` — detail RO
- `src/pages/WebRmmsCucPublic/paths.ts` · `lookupStatic.ts` · `styles.module.css`
- `src/services/phNet/*` — Mobile.Bff client RO
- `src/index.tsx` — routes `cuc/mang-luoi` · `cuc/mang-luoi/:id` · alias `web-rmms-ph-net`

## APIs (Live KEEP)

| Mode | Call |
|------|------|
| list/search | `GET …/mobile-bff/api/v1/integration/road-routes?search&page&pageSize` (Id+pager; SA optional list) |
| search RO | `GET …/road-routes/search` (client `fetchSearch` available) |
| detail | `GET …/road-routes/{id}` RO |
| write | **OUT** |

## BE / Step 4b

- DOMAIN-MAP row `web-rmms-ph-net` → Integration · **no** new entity/migration/BFF invent
- Mobile.Bff `RoadRoutesMobileController` already forwards list/search/{id}
- Web BFF / ERP.* **unused**

## Debt / notes

- Kind B DES-GRID / filterBar / CRUD = **N/A**
- `/hoat-dong` PH-net = **no-op** (no button)
- E2E / start:std = **QA only**

## Next

- `/agent-qa*` · `qa/scenarios.md` · e2eQa queued
