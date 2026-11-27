# Dev — Implement — web-rmms-ph-storm-result

> Status: **done** · 2026-11-14 · task `task_5f113d24`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-storm-result` |
| Title | Kết quả ứng phó thiên tai (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (SA/TL Live none) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| contentHash | `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/thien-tai/ket-qua` · **cấm** Nav từ row `result`
- Alias `/web-rmms-ph-storm-result` → `Navigate` `/cuc/thien-tai?focus=stormResult` (hub-focus)
- Row `result` / LOOKUP `stormResult`+`stormResultSub`+`placeholder` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · sibling doc/forecast/work Out (không chỉnh Nav/API của sibling)
- Live HTTP / invent StormResult* / bind disasters / `rpt-thien-tai` as storm-result / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/StormHubPage.tsx` | focus=`stormResult` · `data-zone`/`data-feature=web-rmms-ph-storm-result` trên row result · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhStormResult/paths.ts` | `STORM_RESULT_ALIAS` / `STORM_RESULT_HUB_FOCUS` / `stormResultPaths` (FE route only · không invent API) |
| `src/index.tsx` | Route alias `web-rmms-ph-storm-result` → `/cuc/thien-tai?focus=stormResult` |
| `src/dev/devRoutes.ts` | Dev catalog PH storm-result (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/thien-tai…` → `/dang-nhap?next=/cuc/thien-tai…`
- Twin hub `/hoat-dong/thien-tai` cùng `StormHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): Report peer `rpt-thien-tai` ≠ storm-result · cấm disasters-as-storm-result
- DOMAIN-MAP ownership Report/`report` · Live deferred · GAP-PH-STORM-RESULT-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub+twin placeholder · cấm Nav · LOOKUP stormResult+Sub+placeholder |
| T-02 | done | alias hub-focus `?focus=stormResult` · no `/ket-qua` |
| T-03 | done | next=/cuc/thien-tai · public keep |
| T-04 | done | web-rmms-activity LOOKUP |
| T-05 | done | no StormResult* · no disasters/rpt bind · no write · no Kind B · Step 4b skip |
| T-06 | done | implement MD + compact → QA |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-STORM-RESULT-API — deferred Live · **cấm** invent · **cấm** `/ket-qua` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
