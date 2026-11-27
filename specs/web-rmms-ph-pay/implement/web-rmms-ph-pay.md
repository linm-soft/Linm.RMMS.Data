# Dev — Implement — web-rmms-ph-pay

> Status: **done** · 2026-11-14 · task `task_5b302580`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-pay` |
| Title | Thanh toán (hub nghiệm thu placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-GUARD / SA) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/nghiem-thu/thanh-toan` · **cấm** Nav từ row pay
- Alias `/web-rmms-ph-pay` → `Navigate` `/cuc/nghiem-thu?focus=acceptPay` (hub-focus)
- Row `pay` / LOOKUP `acceptPay`+`acceptPaySub` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới · peer `accept` Out (giữ Nav list) · bare `/nghiem-thu` Out
- Live HTTP / invent PhPay* / bind `contract/contracts` as pay / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/AcceptHubPage.tsx` | focus=`acceptPay` · `data-zone`/`data-feature=web-rmms-ph-pay` trên row pay · giữ placeholder |
| `src/pages/WebRmmsActivity/HubCards.tsx` | `RowList` focusTitleKey + focusRef + zone/feature (parity TileGrid) |
| `src/pages/WebRmmsActivity/activity.module.css` | `.row[data-focus='1']` highlight |
| `src/pages/WebRmmsPhAccept/paths.ts` | `PAY_ALIAS` / `PAY_HUB_FOCUS` / `payPaths` (FE route only · không invent API) |
| `src/index.tsx` | Route alias `web-rmms-ph-pay` → `/cuc/nghiem-thu?focus=acceptPay` |
| `src/dev/devRoutes.ts` | Dev catalog PH pay (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/nghiem-thu` → `/dang-nhap?next=/cuc/nghiem-thu…`
- Twin hub `/hoat-dong/nghiem-thu` cùng `AcceptHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): `GET …/contract/contracts` ≠ pay
- DOMAIN-MAP ownership Contract · Live deferred · GAP-PH-PAY-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-HUB | done | placeholder · cấm Nav · LOOKUP acceptPay+Sub |
| T-MOUNT | done | alias hub-focus `?focus=acceptPay` · no `/thanh-toan` |
| T-AUTH | done | next=/cuc/nghiem-thu · public keep |
| T-LABEL | done | web-rmms-activity LOOKUP |
| T-NEG | done | no PhPay* · no contracts bind · no write · no Kind B |
| T-PARITY | done | zones PH-HUB/STD/AUTH · phone ≤430 |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-PAY-API — deferred Live · **cấm** invent · **cấm** `/thanh-toan` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
