# Dev — Implement — web-rmms-ph-asset-culvert

> Status: **done** · 2026-11-14 · task `task_f3cfe5ff`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-asset-culvert` |
| Title | Cống (hub tài sản placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-culvert` |
| contentHash | `sha256:90887af7f8d6bca1abfb72d134d6028d71bb0783580c98efc656e699796559f1` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/tai-san/cong` · **cấm** Nav từ tile culvert
- Alias `/web-rmms-ph-asset-culvert` → `Navigate` `/cuc/tai-san?focus=assetCulvert` (hub-focus)
- Focus aliases: `assetCulvert` | `culvert` → tile LOOKUP `assetCulvert`
- Tile `culvert` / LOOKUP `assetCulvert` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới · siblings Out · ≠ ph-net road-routes
- Live HTTP / invent PhAssetCulvert* / ERP.* / gán mã type: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/AssetHubPage.tsx` | focus=`assetCulvert`\|`culvert` · `data-zone`/`data-feature` trên tile culvert · giữ placeholder (no `to`) |
| `src/index.tsx` | Route alias `web-rmms-ph-asset-culvert` → `/cuc/tai-san?focus=assetCulvert` |
| `src/dev/devRoutes.ts` | Dev catalog PH asset-culvert (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/tai-san` → `/dang-nhap?next=/cuc/tai-san…`
- Twin hub `/hoat-dong/tai-san` cùng `AssetHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-NONE-01 PASS** · no entity · no migration · no BFF invent · no Live bind · Step 4b SKIP @ SA/TL
- Cite-only (not bound): `GET integration/asset-types` · `GET asset/road-assets`
- DOMAIN-MAP ownership Asset · Live deferred · GAP-PH-ASSET-TYPE-CODE / LIST-API open

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL · T-BE-NONE-01) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-UI-HUB-01 | done | placeholder · cấm Nav · data-feature |
| T-UI-MOUNT-01 | done | alias hub-focus `?focus=assetCulvert` |
| T-UI-PLACE-01 | done | Text RO dòng phụ LOOKUP placeholder |
| T-UI-AUTH-01 | done | next=/cuc/tai-san |
| T-UI-ALERT-01 | done | no native alert |
| T-UI-UX-01 | done | phone hub |
| T-UI-RESP-01 | done | ≤430 frame |
| T-UI-PROD-01 | done | no Dev badge |
| T-PERM-01 | done | session gate ActivityScreen |
| T-BE-NONE-01 | done | no Live HTTP · cite only · Step 4b skip |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API — deferred Live · **cấm** gán mã · **cấm** `/cong` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
