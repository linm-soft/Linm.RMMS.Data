# Data-analy — real-data bind — web-rmms-ph-report-period

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-period` |
| title | Báo cáo định kỳ — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_9cd486eb` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | — · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/dinh-ky` **deferred** |
| twinRoutes | hub `/hoat-dong/bao-cao` · list twin **deferred** |
| domain | **GAP** — không surface báo cáo định kỳ · **cấm** invent PeriodReport* |
| contentHash | `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T13:20:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` tile `period` **giữ** placeholder + nhãn LOOKUP `reportPeriod` + dòng phụ `placeholder` | Nav → list · mount `/dinh-ky` · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Confirm **no** Live period API (research GAP) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling sudden/stat/chart/journal/inspect · bịa path định kỳ · bind worklogs như định kỳ |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-report-period.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Tuần · nghiệm thu · sổ · report-period = GAP · gần worklogs / maintenance-work-logs | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-report-period` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `ReportHubPage.tsx` · LOOKUP `reportPeriod`/`placeholder` · tile `id=period` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api` | — Live period | **none** | research: Chưa có path định kỳ |
| `api-peer` | `GET report/worklogs` · `GET report/maintenance-work-logs` | cite only | **không** bind như định kỳ |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **không** bind Live P1 |
| `domain-map` | **GAP** slug row | — | **cấm ERP.*** · **cấm** invent |
| `peer` | report-sudden / report-stat / report-chart / report-road / report-inspect · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`reportPeriod` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.period | reportPeriod | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.sudden / stat / chart / journal / inspect | reportSudden… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** invent PeriodReport / PeriodicReport domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/bao-cao/dinh-ky` · bịa GET path · bind `report/worklogs` hoặc `report/maintenance-work-logs` như báo cáo định kỳ.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/worklogs` · BFF `mobile-bff/api/v1/report/worklogs`  
- `GET api/v1/report/maintenance-work-logs` · BFF `mobile-bff/api/v1/report/maintenance-work-logs`  
Research: gần nhất nhưng **không** path định kỳ đủ tờ.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `reportPeriod`/`placeholder` | hardcode VN mới · invent `reportPeriodSub` nếu chưa có trong LOOKUP |
| report-period (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Báo cáo định kỳ (`period` / `reportPeriod`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`reportPeriod` + `placeholder`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/bao-cao` | PASS same `ReportHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling sudden/stat/chart/journal/inspect | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có period-report API · **cấm** invent · **cấm** map worklogs=định kỳ |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T13:20:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
