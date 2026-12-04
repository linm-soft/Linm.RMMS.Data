# Data-analy — real-data bind — web-rmms-ph-pay

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-pay` |
| title | Thanh toán — **GAP** (giữ placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_01c58f87` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/contract/contracts` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| productRoute | hub `/cuc/nghiem-thu` · list `/cuc/nghiem-thu/thanh-toan` **deferred** |
| twinRoutes | hub `/hoat-dong/nghiem-thu` · list twin **deferred** |
| domain | cite Contract `contract/contracts` (gần nhất · ≠ pay) · **cấm** invent PhPay* |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T10:18:21.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |
| sourceFormReady | `no` |

## § Scope

| In | Out |
|----|-----|
| Confirm hub `/cuc/nghiem-thu` + twin `/hoat-dong/nghiem-thu` row `pay` **giữ** placeholder + nhãn LOOKUP `acceptPay`/`acceptPaySub` | Nav → list · mount `/thanh-toan` · bind contracts as pay · invent controller · ERP.* · Web BFF · native · POST/PUT/DELETE |
| Cite nearest API as **GAP evidence** (không bind Live) · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · đụng sibling `accept` / placeholder khác |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-pay.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Chưa có API · pay = GAP | — | — |
| `rag` | `docs/context/_rag/parts.json` `feature:web-rmms-ph-pay` · index-only | — | rawPath null |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `AcceptHubPage.tsx` · LOOKUP `acceptPay`/`acceptPaySub`/`placeholder` · row `id=pay` · no `to` · `data-placeholder="1"` | placeholder **giữ** | — |
| `api-near` | `GET api/v1/contract/contracts` · `ContractsController` | — | hợp đồng · **không** hồ sơ/KL/thanh toán |
| `bff` | Mobile.Bff `:5202` · proxy `mobile-bff/api/v1/**` | — | **cấm** bind contracts trên slug này P1 |
| `bff-web-cite` | `web-bff/api/v1/contract/contracts` · `ContractsBffController` | — | **cấm** dùng trên MFE này |
| `domain-map` | Contract `contract` · peers contract/inventory/kcht | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-ph-accept` cùng hub · **khác scope** | — | không đụng · không copy Live |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`acceptPay` · `acceptPaySub` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |
| `live-bind` | — | **none P1** | `sourceFormReady=no` |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.pay | acceptPay / acceptPaySub | Placeholder | LOOKUP_STATIC | — | **giữ** `data-placeholder="1"` · **không** route | yes | n/a |
| hub.placeholder | placeholder | Text RO | LOOKUP_STATIC | — | **giữ** dòng phụ «Chưa có màn hình.» | yes | n/a |
| hub.accept | acceptList / Sub | — | LOOKUP_STATIC | — | **OUT** · peer | yes | n/a |
| list.* | — | — | — | **none P1** | — | — | — |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=` khi surface cần auth | yes | n/a |

**Live path (HARD):** **none** trên slug này P1.  
**Cấm:** `GET …/contract/contracts` như bind thanh toán · invent PhPay domain · ERP.* · Web BFF · mock list · write APIs · mở `/cuc/nghiem-thu/thanh-toan`.

**Nearest (cite only — không bind):**  
- `GET api/v1/contract/contracts` · Mobile proxy `GET mobile-bff/api/v1/contract/contracts` (hợp đồng ≠ thanh toán hồ sơ/KL)  
- Web BFF cite: `GET web-bff/api/v1/contract/contracts` (**cấm** client MFE Mobile)

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `acceptPay`/`acceptPaySub`/`placeholder` | hardcode VN mới |
| contracts (near) | `GET …/contract/contracts` | DOMAIN-MAP Contract | bind Live as pay |
| pay (missing) | — | — | invent list/detail DTO |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Thanh toán (`pay` / `acceptPay`) | PASS (doc) |
| Giữ placeholder + nhãn tờ (`acceptPay`+`acceptPaySub`) | PASS cite MFE + CTX |
| Live list bind | **FAIL / N/A** — GAP · `sourceFormReady=no` |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/nghiem-thu` | PASS same `AcceptHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write APIs | **Out** P1 |
| Sibling `accept` | **Out** — không đụng |
| progress: | **none** |

## Handoff

| Role | Dùng |
|------|------|
| PO | GAP giữ placeholder · no demo · 1 nút · sourceFormReady=no |
| Design | zones PH-* · hub placeholder · reviewUrl |
| SA | DOMAIN-MAP khi có pay API · **cấm** contracts=pay |
| Dev | no Nav · no list mount · no invent · no touch accept |
| QA | placeholder + labels · next= · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T10:18:21.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
