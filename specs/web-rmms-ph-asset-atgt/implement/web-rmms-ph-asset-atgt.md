# Dev — Implement — web-rmms-ph-asset-atgt

> Status: **done** · 2026-11-14 · task `task_c2ae3695`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-asset-atgt` |
| Title | Hệ thống ATGT (hub tài sản placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| contentHash | `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/tai-san/he-thong-atgt` · **cấm** Nav từ tile `atgt`
- Alias `/web-rmms-ph-asset-atgt` → `Navigate` `/cuc/tai-san?focus=assetAtgt` (hub-focus)
- Focus aliases: `assetAtgt` | `atgt` → tile LOOKUP `assetAtgt`
- Tile `atgt` / LOOKUP `assetAtgt`+`assetAtgtSub` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · siblings Out · ≠ ph-net road-routes · ≠ Safety `/cuc/atgt`
- Live HTTP / invent PhAssetAtgt* / ERP.* / gán mã type: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/AssetHubPage.tsx` | focus=`assetAtgt`\|`atgt` · `data-zone`/`data-feature` trên tile atgt · giữ placeholder (no `to`) |
| `src/index.tsx` | Route alias `web-rmms-ph-asset-atgt` → `/cuc/tai-san?focus=assetAtgt` |
| `src/dev/devRoutes.ts` | Dev catalog PH asset-atgt (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/tai-san` → `/dang-nhap?next=/cuc/tai-san…`
- Twin hub `/hoat-dong/tai-san` cùng `AssetHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-01 PASS (skip)** · no entity · no migration · no BFF invent · no Live bind · Step 4b SKIP @ SA/TL
- Cite-only (not bound): `GET integration/asset-types` · `GET asset/road-assets`
- DOMAIN-MAP ownership Asset · Live deferred · GAP-PH-ASSET-TYPE-CODE / LIST-API open

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip · T-BE-01) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-FE-01 | done | placeholder · cấm Nav · data-feature |
| T-FE-02 | done | alias hub-focus `?focus=assetAtgt` |
| T-FE-03 | done | next=/cuc/tai-san · public /cuc keep |
| T-BE-01 | skip | no Live HTTP · cite only · Step 4b skip |
| T-QA-01 | pending | QA role |
| T-RV-01 | pending | Review role |

## Debt / open (handoff QA)

- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API — deferred Live · **cấm** gán mã · **cấm** `/he-thong-atgt` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
