# Dev — Implement — web-rmms-ph-storm-work

> Status: **done** · 2026-11-14 · task `task_aa531278`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-storm-work` |
| Title | Hoạt động / ứng phó (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (SA/TL Live none) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/thien-tai/ung-pho` · **cấm** Nav từ row `work`
- Alias `/web-rmms-ph-storm-work` → `Navigate` `/cuc/thien-tai?focus=stormWork` (hub-focus)
- Row `work` / LOOKUP `stormWork`+`stormWorkSub`+`placeholder` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · sibling doc/forecast/result Out (không chỉnh Nav/API của sibling)
- Live HTTP / invent StormWork* / bind disasters / `rpt-thien-tai` as storm-work / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/StormHubPage.tsx` | focus=`stormWork` · `data-zone`/`data-feature=web-rmms-ph-storm-work` trên row work · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhStormWork/paths.ts` | `STORM_WORK_ALIAS` / `STORM_WORK_HUB_FOCUS` / `stormWorkPaths` (FE route only · không invent API) |
| `src/index.tsx` | Route alias `web-rmms-ph-storm-work` → `/cuc/thien-tai?focus=stormWork` |
| `src/dev/devRoutes.ts` | Dev catalog PH storm-work (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/thien-tai…` → `/dang-nhap?next=/cuc/thien-tai…`
- Twin hub `/hoat-dong/thien-tai` cùng `StormHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): Report peer `rpt-thien-tai` ≠ storm-work · cấm disasters-as-storm-work
- DOMAIN-MAP ownership Report/`report` · Live deferred · GAP-PH-STORM-WORK-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub+twin placeholder · cấm Nav · LOOKUP stormWork+Sub+placeholder |
| T-02 | done | alias hub-focus `?focus=stormWork` · no `/ung-pho` |
| T-03 | done | next=/cuc/thien-tai · public keep |
| T-04 | done | web-rmms-activity LOOKUP |
| T-05 | done | no StormWork* · no disasters/rpt bind · no write · no Kind B · Step 4b skip |
| T-06 | done | implement MD + compact → QA |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-STORM-WORK-API — deferred Live · **cấm** invent · **cấm** `/ung-pho` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
