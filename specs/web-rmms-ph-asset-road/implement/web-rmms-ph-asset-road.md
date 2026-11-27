# Dev — Implement — web-rmms-ph-asset-road

> Status: **done** · 2026-11-14 · task `task_7f069898`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-asset-road` |
| Title | Tuyến đường (hub tài sản placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-GUARD-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-road` |
| contentHash | `sha256:ac3dd792d18d58db01f96750c8ebf6820a4867f36d3affadd0d9557f518d2093` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/tai-san/tuyen` · **cấm** Nav từ tile road
- Alias `/web-rmms-ph-asset-road` → `Navigate` `/cuc/tai-san?focus=assetRoad` (hub-focus)
- Tile `road` / LOOKUP `assetRoad` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới · siblings Out · ≠ ph-net road-routes
- Live HTTP / invent PhAssetRoad* / ERP.* / gán mã type: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/AssetHubPage.tsx` | focus=`assetRoad` · `data-zone`/`data-feature` trên tile road · giữ placeholder |
| `src/pages/WebRmmsActivity/HubCards.tsx` | `HubItem.zone/feature` · `TileGrid` focusTitleKey + focusRef |
| `src/pages/WebRmmsActivity/activity.module.css` | `.tile[data-focus='1']` highlight |
| `src/index.tsx` | Route alias `web-rmms-ph-asset-road` → `/cuc/tai-san?focus=assetRoad` |
| `src/dev/devRoutes.ts` | Dev catalog PH asset-road (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/tai-san` → `/dang-nhap?next=/cuc/tai-san…`
- Twin hub `/hoat-dong/tai-san` cùng `AssetHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD-01 PASS** · no entity · no migration · no BFF invent · no Live bind
- Cite-only (not bound): `GET integration/asset-types` · `GET asset/road-assets`
- DOMAIN-MAP ownership Asset · Live deferred · GAP-PH-ASSET-TYPE-CODE / LIST-API open

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-UI-HUB-01 | done | placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus `?focus=assetRoad` |
| T-UI-AUTH-01 | done | next=/cuc/tai-san |
| T-UI-ALERT-01 | done | no native alert |
| T-UI-UX-01 | done | phone hub |
| T-UI-RESP-01 | done | ≤430 frame |
| T-UI-PROD-01 | done | no Dev badge |
| T-PERM-01 | done | session gate ActivityScreen |
| T-BE-GUARD-01 | done | no Live HTTP · cite only |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API — deferred Live · **cấm** gán mã · **cấm** `/tuyen` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
