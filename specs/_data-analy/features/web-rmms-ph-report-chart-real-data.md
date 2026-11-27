# Data-analy — real-data bind — web-rmms-ph-report-chart

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-chart` |
| title | Biểu đồ, phân tích — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_b86954fc` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | — · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/bieu-do` **deferred** |
| twinRoutes | hub `/hoat-dong/bao-cao` · list twin **deferred** |
| domain | **GAP** — không surface biểu đồ · **cấm** invent ChartReport* |
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T14:55:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` tile `chart` **giữ** placeholder + nhãn LOOKUP `reportChart` + dòng phụ `placeholder` | Nav → list · mount `/bieu-do` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Confirm **no** Live chart API (research GAP) · auth `next=` · giữ public `/cuc`+hotline | Mock chart/list · hardcode VN/số · đụng sibling period/sudden/stat/journal/inspect · bịa path biểu đồ · bind maintenance-summary như biểu đồ |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-report-chart.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Tuần · nghiệm thu · sổ · report-chart = GAP · Không có API biểu đồ · cùng số với report-stat | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-report-chart` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `ReportHubPage.tsx` · LOOKUP `reportChart`/`placeholder` · tile `id=chart` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api` | — Live chart | **none** | research: Không có API biểu đồ |
| `api-peer` | `GET report/maintenance-summary` · optional `GET report/assets` | cite only | **không** bind như biểu đồ · peer Live = `web-rmms-ph-report-stat` |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **không** bind Live P1 |
| `domain-map` | **GAP** slug row · peers period/sudden/stat | — | **cấm ERP.*** · **cấm** invent |
| `peer` | report-stat / report-period / report-sudden · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`reportChart` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.chart | reportChart | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.period / sudden / stat / journal / inspect | reportPeriod… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* / chart.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** invent ChartReport / AnalyticsChart domain · ERP.* · Web BFF · mock chart · write APIs · mở `/cuc/bao-cao/bieu-do` · bịa GET path · hardcode số · bind `report/maintenance-summary` hoặc `report/assets` như biểu đồ/phân tích.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/maintenance-summary` · BFF `mobile-bff/api/v1/report/maintenance-summary`  
- `GET api/v1/report/assets` · BFF `mobile-bff/api/v1/report/assets`  
Research/CTX: cùng số với report-stat nếu aggregate, nhưng **không** API biểu đồ · **không** chart series — giữ placeholder.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `reportChart`/`placeholder` | hardcode VN mới · invent `reportChartSub` nếu chưa có trong LOOKUP |
| report-chart (missing) | — | — | invent chart series/list DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| chart engine | **none P1** — không mount chart lib / series |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile · **cấm** fake chart data |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Biểu đồ, phân tích (`chart` / `reportChart`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`reportChart` + `placeholder`) | PASS cite MFE + CTX |
| Live chart bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/bao-cao` | PASS same `ReportHubPage` |
| Mock / demo SSOT / hardcode số | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling period/sudden/stat/journal/inspect | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có chart-report API · **cấm** invent · **cấm** map summary=biểu đồ |
| Dev | no Nav · no list/chart mount · no invent · no touch sibling · no hardcode số |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T14:55:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
