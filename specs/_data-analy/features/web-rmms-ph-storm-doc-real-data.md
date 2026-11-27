# Data-analy — real-data bind — web-rmms-ph-storm-doc

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-doc` |
| title | Văn bản chỉ đạo — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_2a8463b2` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/official-docs` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/van-ban` **deferred** |
| twinRoutes | hub `/hoat-dong/thien-tai` · list twin **deferred** |
| domain | cite Report `report/official-docs` (gần nhất · ≠ storm-doc) · **cấm** invent StormDoc* |
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T10:50:03.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` row `doc` **giữ** placeholder + nhãn LOOKUP `stormDoc`/`stormDocSub` | Nav → list · mount `/van-ban` · bind official-docs as storm-doc · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling forecast/work/result |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-storm-doc.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · storm-doc = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-storm-doc` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `StormHubPage.tsx` · LOOKUP `stormDoc`/`stormDocSub`/`placeholder` · row `id=doc` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/report/official-docs` | — | công văn chung · **không** VB chỉ đạo TT |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind official-docs trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/report/official-docs` | — | **cấm** dùng trên MFE này |
| `domain-map` | Report peers · official-docs | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | storm-forecast / storm-work / storm-result cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`stormDoc` · `stormDocSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.doc | stormDoc / stormDocSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.forecast / work / result | stormForecast… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/report/official-docs` như bind VB chỉ đạo TT · invent StormDoc domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/thien-tai/van-ban`.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/official-docs` · Mobile proxy `GET mobile-bff/api/v1/report/official-docs` (công văn chung ≠ VB chỉ đạo thiên tai)  
- Web BFF cite: `GET web-bff/api/v1/report/official-docs` (**cấm** client MFE Mobile)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `stormDoc`/`stormDocSub`/`placeholder` | hardcode VN mới |
| official-docs (near) | `GET …/report/official-docs` | DOMAIN-MAP Report | bind Live as storm-doc |
| storm-doc (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Văn bản chỉ đạo (`doc` / `stormDoc`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`stormDoc`+`stormDocSub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/thien-tai` | PASS same `StormHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling forecast/work/result | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có storm-doc API · **cấm** official-docs=storm-doc |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T10:50:03.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
