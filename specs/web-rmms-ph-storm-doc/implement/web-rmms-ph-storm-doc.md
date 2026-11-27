# Dev — Implement — web-rmms-ph-storm-doc

> Status: **done** · 2026-11-14 · task `task_0f51f407`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-storm-doc` |
| Title | Văn bản chỉ đạo (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (SA/TL Live none) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/thien-tai/van-ban` · **cấm** Nav từ row `doc`
- Alias `/web-rmms-ph-storm-doc` → `Navigate` `/cuc/thien-tai?focus=stormDoc` (hub-focus)
- Row `doc` / LOOKUP `stormDoc`+`stormDocSub`+`placeholder` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · sibling forecast/work/result Out (không chỉnh Nav/API)
- Live HTTP / invent StormDoc* / bind `report/official-docs` as storm-doc / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/StormHubPage.tsx` | focus=`stormDoc` · `data-zone`/`data-feature=web-rmms-ph-storm-doc` trên row doc · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhStormDoc/paths.ts` | `STORM_DOC_ALIAS` / `STORM_DOC_HUB_FOCUS` / `stormDocPaths` (FE route only · không invent API) |
| `src/index.tsx` | Route alias `web-rmms-ph-storm-doc` → `/cuc/thien-tai?focus=stormDoc` |
| `src/dev/devRoutes.ts` | Dev catalog PH storm-doc (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/thien-tai…` → `/dang-nhap?next=/cuc/thien-tai…`
- Twin hub `/hoat-dong/thien-tai` cùng `StormHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): `GET …/report/official-docs` ≠ storm-doc
- DOMAIN-MAP ownership Report · Live deferred · GAP-PH-STORM-DOC-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub+twin placeholder · cấm Nav · LOOKUP stormDoc+Sub+placeholder |
| T-02 | done | alias hub-focus `?focus=stormDoc` · no `/van-ban` |
| T-03 | done | next=/cuc/thien-tai · public keep |
| T-04 | done | web-rmms-activity LOOKUP |
| T-05 | done | no StormDoc* · no official-docs bind · no write · no Kind B · Step 4b skip |
| T-06 | done | implement MD + compact → QA |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-STORM-DOC-API — deferred Live · **cấm** invent · **cấm** `/van-ban` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
