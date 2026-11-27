# Data-analy — real-data bind — web-rmms-ph-safety-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-result` |
| title | Kết quả xử lý ATGT — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_ba63eefc` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/incident/incidents` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| productRoute | hub `/cuc/atgt` · list `/cuc/atgt/ket-qua` **deferred** |
| twinRoutes | hub `/hoat-dong/atgt` · list twin **deferred** |
| domain | cite Incident `incident/incidents` (gần nhất · ≠ kết quả xử lý ATGT) · peers `web-rmms-field-reflect` / `web-rmms-incident` · **cấm** invent SafetyResult* |
| contentHash | `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T12:53:08.168Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/atgt` + twin `/hoat-dong/atgt` row `result` **placeholder** + nhãn LOOKUP `safetyResult`/`safetyResultSub` (Dev thêm hàng nếu missing) | Nav → list · mount `/ket-qua` · bind incidents as safety-result · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling `report` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-safety-result.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · safety-result = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-safety-result` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `SafetyHubPage.tsx` · LOOKUP `safetyResult`/`safetyResultSub`/`placeholder` · **chưa** row `id=result` · no `to` when added · `data-placeholder="1"` via HubCards | placeholder **giữ** | row missing → Dev add |
| `api-near` | `GET api/v1/incident/incidents` | — | sự cố · **không** kết quả xử lý ATGT |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind incidents trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/incident/incidents` | — | **cấm** dùng trên MFE này |
| `domain-map` | Incident · peers field-reflect / incident | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-ph-safety-report` cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`safetyResult` · `safetyResultSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.result | safetyResult / safetyResultSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.report | safetyReport / safetyReportSub | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/incident/incidents` như bind kết quả xử lý ATGT · invent SafetyResult domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/atgt/ket-qua`.

**Nearest (cite only — không bind):**  
- `GET api/v1/incident/incidents` · Mobile proxy `GET mobile-bff/api/v1/incident/incidents` (sự cố ≠ kết quả xử lý ATGT)  
- DOMAIN-MAP peers: `web-rmms-field-reflect` · `web-rmms-incident`  
- Web BFF cite: `GET web-bff/api/v1/incident/incidents` (**cấm** client MFE Mobile)

**sourceTables (GAP cite):** `incident/incidents` — **không** đủ form nguồn kết quả xử lý ATGT → `sourceFormReady=no`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `safetyResult`/`safetyResultSub`/`placeholder` | hardcode VN mới |
| incidents (near) | `GET …/incident/incidents` | DOMAIN-MAP Incident peers | bind Live as safety-result |
| safety-result (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Kết quả xử lý ATGT (`result` / `safetyResult`) | PASS (doc) · MFE row missing → Dev add placeholder |
| Giữ placeholder + nhãn tờ (`safetyResult`+`safetyResultSub`) | PASS cite LOOKUP + CTX · Dev render row |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/atgt` | PASS same `SafetyHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling `report` | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có safety-result API · **cấm** incidents=kết quả xử lý ATGT |
| Dev | add row `result` placeholder · no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:53:08.168Z` · `changeScope=edit_page` · `sourceFormReady=no`
