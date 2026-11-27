# Data-analy — real-data bind — web-rmms-ph-storm-work

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-work` |
| title | Hoạt động phòng chống thiên tai — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_7c29f6a3` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/report/disasters` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| productRoute | hub `/cuc/thien-tai` · list `/cuc/thien-tai/ung-pho` **deferred** |
| twinRoutes | hub `/hoat-dong/thien-tai` · list twin **deferred** |
| domain | cite Report `report/disasters` / `rpt-thien-tai` (gần nhất · ≠ storm-work) · **cấm** invent StormWork* |
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T11:42:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` row `work` **giữ** placeholder + nhãn LOOKUP `stormWork`/`stormWorkSub` | Nav → list · mount `/ung-pho` · bind disasters as storm-work · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling doc/forecast/result |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-storm-work.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · storm-work = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-storm-work` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `StormHubPage.tsx` · LOOKUP `stormWork`/`stormWorkSub`/`placeholder` · row `id=work` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/report/disasters` | — | báo cáo đã ghi · **không** hoạt động ứng phó |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind disasters trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/report/disasters` | — | **cấm** dùng trên MFE này |
| `domain-map` | `rpt-thien-tai` · Report peers · disasters | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | storm-doc / storm-forecast / storm-result cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`stormWork` · `stormWorkSub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.work | stormWork / stormWorkSub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.doc / forecast / result | stormDoc… | — | LOOKUP_STATIC | — | **OUT** · sibling | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/report/disasters` như bind hoạt động ứng phó · invent StormWork domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/thien-tai/ung-pho`.

**Nearest (cite only — không bind):**  
- `GET api/v1/report/disasters` · Mobile proxy `GET mobile-bff/api/v1/report/disasters` (báo cáo đã ghi ≠ hoạt động ứng phó)  
- DOMAIN-MAP peer `rpt-thien-tai` (Report)  
- Web BFF cite: `GET web-bff/api/v1/report/disasters` (**cấm** client MFE Mobile)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `stormWork`/`stormWorkSub`/`placeholder` | hardcode VN mới |
| disasters (near) | `GET …/report/disasters` | DOMAIN-MAP Report / `rpt-thien-tai` | bind Live as storm-work |
| storm-work (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Hoạt động (`work` / `stormWork`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`stormWork`+`stormWorkSub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/thien-tai` | PASS same `StormHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling doc/forecast/result | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có storm-work API · **cấm** disasters=storm-work |
| Dev | no Nav · no list mount · no invent · no touch sibling |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T11:42:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
