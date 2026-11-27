# Dev — Implement — web-rmms-ph-asset-tunnel

> Status: **done** · 2026-11-14 · task `task_25535c97`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-asset-tunnel` |
| Title | Hầm (hub tài sản placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-tunnel` |
| contentHash | `sha256:fd468497e5a6e25afa78b3fb9dff4bb12055d07e5a482130b016da49c52f8450` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/tai-san/ham` · **cấm** Nav từ tile tunnel
- Alias `/web-rmms-ph-asset-tunnel` → `Navigate` `/cuc/tai-san?focus=assetTunnel` (hub-focus)
- Focus aliases: `assetTunnel` | `tunnel` → tile LOOKUP `assetTunnel`
- Tile `tunnel` / LOOKUP `assetTunnel` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới · siblings Out · ≠ ph-net road-routes
- Live HTTP / invent PhAssetTunnel* / ERP.* / gán mã type: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/AssetHubPage.tsx` | focus=`assetTunnel`\|`tunnel` · `data-zone`/`data-feature` trên tile tunnel · giữ placeholder (no `to`) |
| `src/index.tsx` | Route alias `web-rmms-ph-asset-tunnel` → `/cuc/tai-san?focus=assetTunnel` |
| `src/dev/devRoutes.ts` | Dev catalog PH asset-tunnel (hub + alias + focus + twin) |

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
| T-UI-MOUNT-01 | done | alias hub-focus `?focus=assetTunnel` |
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

- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API — deferred Live · **cấm** gán mã · **cấm** `/ham` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
