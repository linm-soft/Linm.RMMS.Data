# Data-analy — real-data bind — web-rmms-ph-storm-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-result` |
| title | Kết quả phòng chống thiên tai — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_5d70868e` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/disasters` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/ket-qua` **deferred** |
| twinRoutes | hub `/hoat-dong/thien-tai` · list twin **deferred** |
| domain | cite Report `report/disasters` / `rpt-thien-tai` (gần nhất · ≠ storm-result) · **cấm** invent StormResult* |
| contentHash | `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T12:12:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` row `result` **giữ** placeholder + nhãn LOOKUP `stormResult`/`stormResultSub` | Nav → list · mount `/ket-qua` · bind disasters as storm-result · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling doc/forecast/work |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-storm-result.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · storm-result = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-storm-result` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `StormHubPage.tsx` · LOOKUP `stormResult`/`stormResultSub`/`placeholder` · row `id=result` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/report/disasters` | — | báo cáo disasters · **không** bảng kết quả ứng phó riêng |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind disasters trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/report/disasters` | — | **cấm** dùng trên MFE này |
| `domain-map` | `rpt-thien-tai` · Report peers · disasters | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | storm-doc / storm-forecast / storm-work cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`stormResult` · `stormResultSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.result | stormResult / stormResultSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.doc / forecast / work | stormDoc… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/report/disasters` như bind kết quả ứng phó · invent StormResult domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/thien-tai/ket-qua`.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/disasters` · Mobile proxy `GET mobile-bff/api/v1/report/disasters` (báo cáo disasters ≠ kết quả ứng phó riêng)  
- DOMAIN-MAP peer `rpt-thien-tai` (Report)  
- Web BFF cite: `GET web-bff/api/v1/report/disasters` (**cấm** client MFE Mobile)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `stormResult`/`stormResultSub`/`placeholder` | hardcode VN mới |
| disasters (near) | `GET …/report/disasters` | DOMAIN-MAP Report / `rpt-thien-tai` | bind Live as storm-result |
| storm-result (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Kết quả (`result` / `stormResult`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`stormResult`+`stormResultSub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/thien-tai` | PASS same `StormHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling doc/forecast/work | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có storm-result API · **cấm** disasters=storm-result |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:12:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
