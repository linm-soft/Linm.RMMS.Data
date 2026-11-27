# Data-analy — real-data bind — web-rmms-ph-storm-forecast

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-forecast` |
| title | Dự báo — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_2c45a980` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | — · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/du-bao` **deferred** |
| twinRoutes | hub `/hoat-dong/thien-tai` · list twin **deferred** |
| domain | **GAP** — không surface dự báo · **cấm** invent Forecast* |
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T11:20:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` row `forecast` **giữ** placeholder + nhãn LOOKUP `stormForecast`/`stormForecastSub` | Nav → list · mount `/du-bao` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Confirm **no** Live API (research GAP) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling doc/work/result · bịa path dự báo |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-storm-forecast.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · storm-forecast = GAP · **không** API dự báo | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-storm-forecast` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `StormHubPage.tsx` · LOOKUP `stormForecast`/`stormForecastSub`/`placeholder` · row `id=forecast` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api` | — | **none** | research: Không có API dự báo |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **không** bind Live P1 |
| `domain-map` | **GAP** slug row | — | **cấm ERP.*** · **cấm** invent |
| `peer` | storm-doc / storm-work / storm-result cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`stormForecast` · `stormForecastSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.forecast | stormForecast / stormForecastSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.doc / work / result | stormDoc… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** invent Forecast / Weather / StormAlert domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/thien-tai/du-bao` · bịa GET path.

**Nearest (cite only — không bind):**  
- Research: **không** có API gần đúng việc dự báo (khác storm-work/result gần `report/disasters` · **không** áp cho forecast).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `stormForecast`/`stormForecastSub`/`placeholder` | hardcode VN mới |
| storm-forecast (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Dự báo (`forecast` / `stormForecast`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`stormForecast`+`stormForecastSub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/thien-tai` | PASS same `StormHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling doc/work/result | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có storm-forecast API · **cấm** invent |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T11:20:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
