# Dev — Implement — web-rmms-ph-storm-forecast

> Status: **done** · 2026-11-14 · task `task_11f75b72`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-storm-forecast` |
| Title | Dự báo (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (SA/TL Live none) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/thien-tai/du-bao` · **cấm** Nav từ row `forecast`
- Alias `/web-rmms-ph-storm-forecast` → `Navigate` `/cuc/thien-tai?focus=stormForecast` (hub-focus)
- Row `forecast` / LOOKUP `stormForecast`+`stormForecastSub`+`placeholder` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Labels LOOKUP `web-rmms-activity` · sibling doc/work/result Out (không chỉnh Nav/API)
- Live HTTP / invent Forecast* / bind disasters / `rpt-thien-tai` as forecast / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/StormHubPage.tsx` | focus=`stormForecast` · `data-zone`/`data-feature=web-rmms-ph-storm-forecast` trên row forecast · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhStormForecast/paths.ts` | `STORM_FORECAST_ALIAS` / `STORM_FORECAST_HUB_FOCUS` / `stormForecastPaths` (FE route only · không invent API) |
| `src/index.tsx` | Route alias `web-rmms-ph-storm-forecast` → `/cuc/thien-tai?focus=stormForecast` |
| `src/dev/devRoutes.ts` | Dev catalog PH storm-forecast (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/thien-tai…` → `/dang-nhap?next=/cuc/thien-tai…`
- Twin hub `/hoat-dong/thien-tai` cùng `StormHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-GUARD PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): Report peer `rpt-thien-tai` ≠ forecast · cấm disasters-as-forecast
- DOMAIN-MAP ownership Report/`report` · Live deferred · GAP-PH-STORM-FORECAST-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub+twin placeholder · cấm Nav · LOOKUP stormForecast+Sub+placeholder |
| T-02 | done | alias hub-focus `?focus=stormForecast` · no `/du-bao` |
| T-03 | done | next=/cuc/thien-tai · public keep |
| T-04 | done | web-rmms-activity LOOKUP |
| T-05 | done | no Forecast* · no disasters/rpt bind · no write · no Kind B · Step 4b skip |
| T-06 | done | implement MD + compact → QA |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-STORM-FORECAST-API — deferred Live · **cấm** invent · **cấm** `/du-bao` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
