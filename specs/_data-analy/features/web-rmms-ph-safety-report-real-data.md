# Data-analy — real-data bind — web-rmms-ph-safety-report

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-report` |
| title | Báo cáo An toàn giao thông — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_ecf6bfc5` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/traffic-accidents` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| productRoute | hub `/cuc/atgt` · list `/cuc/atgt/bao-cao` **deferred** |
| twinRoutes | hub `/hoat-dong/atgt` · list twin **deferred** |
| domain | cite Report `report/traffic-accidents` (gần nhất · ≠ ATGT tờ) · DOMAIN peer `rpt-tngt` · **cấm** invent SafetyReport* |
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T12:31:10.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/atgt` + twin `/hoat-dong/atgt` row `report` **giữ** placeholder + nhãn LOOKUP `safetyReport`/`safetyReportSub` | Nav → list · mount `/bao-cao` · bind traffic-accidents as ATGT tờ · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling `result` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-safety-report.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · safety-report = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-safety-report` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `SafetyHubPage.tsx` · LOOKUP `safetyReport`/`safetyReportSub`/`placeholder` · row `id=report` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/report/traffic-accidents` · export `…/traffic-accidents/export` | — | TNGT · **không** báo cáo ATGT đủ tờ |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind traffic-accidents trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/report/traffic-accidents` | — | **cấm** dùng trên MFE này |
| `domain-map` | Report · peer `rpt-tngt` · traffic-accidents | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-ph-safety-result` cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`safetyReport` · `safetyReportSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.report | safetyReport / safetyReportSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.result | safetyResult / safetyResultSub | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/report/traffic-accidents` như bind báo cáo ATGT tờ · invent SafetyReport domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/atgt/bao-cao`.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/traffic-accidents` · Mobile proxy `GET mobile-bff/api/v1/report/traffic-accidents` (TNGT ≠ báo cáo ATGT đủ tờ)  
- `GET …/traffic-accidents/export` (CSV TNGT — cite only)  
- Web BFF cite: `GET web-bff/api/v1/report/traffic-accidents` (**cấm** client MFE Mobile)  
- DOMAIN-MAP peer: `rpt-tngt`

**sourceTables (GAP cite):** `report/traffic-accidents` — **không** đủ form nguồn ATGT tờ → `sourceFormReady=no`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `safetyReport`/`safetyReportSub`/`placeholder` | hardcode VN mới |
| traffic-accidents (near) | `GET …/report/traffic-accidents` | DOMAIN-MAP `rpt-tngt` | bind Live as safety-report ATGT |
| safety-report ATGT (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Báo cáo An toàn giao thông (`report` / `safetyReport`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`safetyReport`+`safetyReportSub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/atgt` | PASS same `SafetyHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling `result` | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có safety-report ATGT API · **cấm** traffic-accidents=ATGT tờ |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:31:10.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
