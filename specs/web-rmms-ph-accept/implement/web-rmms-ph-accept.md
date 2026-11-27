# Implement — web-rmms-ph-accept

> Status: **done** · role `dev` · `/agent-dev` · task `task_9317c85d`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T10:20:00.000Z`  
> contentHash: `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-accept` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **wire-only** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1/patrol/nghiem-thu*` · **cấm** invent PhAccept* / ERP.* / Web BFF client |
| productRoute | `/cuc/nghiem-thu/danh-sach` |
| twin | hub `/hoat-dong/nghiem-thu` · list `/hoat-dong/nghiem-thu/danh-sach` |
| mfeStdRoute | `/web-rmms-ph-accept` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| Auth | no token → `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` |

## Summary

Hub `acceptList`/`acceptListSub` (+ twin) bỏ placeholder «Chưa có màn hình.» → Live List(+Detail RO) `GET patrol/nghiem-thu`; alias mount; auth gate; empty/error toast; **no** new BE entity/migration/endpoint; `acceptPay` Leave placeholder; bare `/nghiem-thu` Leave from hub; Field CAM `/nghiem-thu` untouched.

## Tasks done

| id | Result |
|----|--------|
| T-HUB | AcceptHub wire accept `to` → product/twin list · **bỏ** pending · giữ Sub · LOOKUP `web-rmms-activity` · AC-G07 |
| T-MOUNT | Alias `/web-rmms-ph-accept` → `/cuc/nghiem-thu/danh-sach` · detail `/:id` · twin list · **GAP-PH-ROUTE-ALIAS** closed |
| T-LIST | PH-01..05 search + ListRow code/route/status/result + pager · GET nghiem-thu Live · toast · **0** alert/mock · AC-G01..G04/G06 |
| T-DETAIL | PH-10 Text RO NghiemThuDto · GET `{id}` · hide-null · **0** write · AC-G05 |
| T-AUTH | `hasAccessToken` → `ACCEPT_LOGIN` · public `/cuc`+hotline untouched · AC-G09 |
| T-LABEL | LOOKUP acceptList+Sub + page catalog · cấm hardcode VN chrome · AC-G10 |
| T-NEG | no invent PhAccept* · no write · no acceptPay wire · no Kind B · no bare old from hub · no ERP.*/Web BFF |
| T-PARITY | zones PH-00..PH-10 · phone ≤430 · peer PatrolRoad pattern |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhAccept/AcceptListPage.tsx` | NEW — list RO Live |
| `src/pages/WebRmmsPhAccept/AcceptDetailPage.tsx` | NEW — detail RO Live |
| `src/pages/WebRmmsPhAccept/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhAccept/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhAccept/styles.module.css` | NEW — ≤430 |
| `src/pages/WebRmmsActivity/AcceptHubPage.tsx` | wire acceptList · remove placeholder |
| `src/pages/WebRmmsActivity/paths.ts` | acceptList product/twin paths |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH accept group |
| `src/services/patrol/endpoint.ts` | **reuse** `patrolNghiemThuEndpoint` (no invent) |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-accept` → Patrol `nghiem-thu` (already · SA resolved)  
- API mới / Entity / Migration / BFF invent: **none** (SA XCO=n/a · reuse NghiemThu)  
- Mobile.Bff catch-all `MobileApiProxyController` → `api/v1/patrol/nghiem-thu*`  
- Client: `patrolNghiemThuEndpoint.getList` / `getById`  
- Verify: `dotnet build Linm.RMMS.WebService.slnx` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `nghiem-thu-ph` · size warnings only) |
| BE `dotnet build` | **PASS** (0 Warning · 0 Error) |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA  
- Peer `acceptPay` vẫn placeholder — Out (NOTE-PEER-PAY Leave)

## Next

`/agent-qa*` · STATUS step 5 pending · roleOnly stop (**GAP-PKT-ROLE-01**)
