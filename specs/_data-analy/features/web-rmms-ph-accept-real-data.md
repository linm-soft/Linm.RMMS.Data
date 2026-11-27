# Data-analy — real-data bind — web-rmms-ph-accept

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-accept` |
| title | Nghiệm thu — Live patrol nghiem-thu list |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_4957fb6a` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| productRoute | `/cuc/nghiem-thu/danh-sach` |
| hubRoute | `/cuc/nghiem-thu` |
| domain | Patrol `patrol/nghiem-thu` · cite Auth · peer `web-rmms-nghiem-thu` · **cấm** invent PhAccept* |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T09:48:53.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/nghiem-thu` hàng `accept` → list `/cuc/nghiem-thu/danh-sach` · twin `/hoat-dong/nghiem-thu` nếu có · Live GET nghiem-thu list/detail RO | Nút `acceptPay` / placeholder khác · ERP.* · Web BFF · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `acceptList`/`acceptListSub` · bỏ pending trên hàng đã wire · auth `next=` · giữ `/cuc`+hotline | Mock list · hardcode VN · invent PhAcceptController · bare `/nghiem-thu` từ hub |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-accept.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | accept → nghiem-thu |
| `mfe` | `AcceptHubPage` · `HubCards.RowList` · activity lookup/paths | placeholder → wire | — |
| `api` | `GET patrol/nghiem-thu` · optional `GET …/{id}` | empty state | toast retry · **cấm** alert |
| `bff` | Mobile.Bff `:5202` · `MobileApiProxyController` → `api/v1/patrol/nghiem-thu` | 503 | retry |
| `domain-map` | Patrol `patrol` · `nghiem-thu` · `web-rmms-nghiem-thu` | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `web-rmms-nghiem-thu` real-data · list Status/ResultCode | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` | — | hardcode VN |
| `rag` | `parts.json` `feature:web-rmms-ph-accept` | index-only | — |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.accept | acceptList / acceptListSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/nghiem-thu/danh-sach` | yes | n/a |
| hub.wait | placeholder | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| hub.pay | acceptPay / Sub | — | LOOKUP_STATIC | — | **OUT** · không wire | yes | n/a |
| hub.twin | same keys | Button/Nav | LOOKUP_STATIC | — | `/hoat-dong/nghiem-thu/danh-sach` nếu twin | yes | n/a |
| list.search | search | Text/Search | copy | `…/patrol/nghiem-thu?search` | — | yes | n/a |
| list.code | code | Text RO | — | list item | — | yes | n/a |
| list.route | route / routeName | Text RO | — | list item | — | yes | n/a |
| list.status | status | Badge RO | LOOKUP_STATIC | item.Status | — | yes | n/a |
| list.result | resultCode | Badge RO | LOOKUP_STATIC | item.ResultCode | — | yes | n/a |
| list.inspectedAt | inspectedAt | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | NghiemThuDto RO | Text RO | — | `GET …/patrol/nghiem-thu/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` | yes | n/a |

**Live path (HARD):** `GET http://localhost:5202/mobile-bff/api/v1/patrol/nghiem-thu`  
Query cite peer/controller: `search` · `page` · `pageSize` · status/result filters nếu API đã có (không invent).  
**Cấm** invent PhAccept domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** POST/PUT/DELETE trên slug này (create/update/media = peer `web-rmms-nghiem-thu` out).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `acceptList`/`acceptListSub` | hardcode VN mới |
| nghiem-thu list | `GET mobile-bff/api/v1/patrol/nghiem-thu` | DOMAIN-MAP nghiem-thu · peer | invent list DTO |
| nghiem-thu detail | `GET …/patrol/nghiem-thu/{id}` | same · RO only | invent detail path · write CTA |
| Status | draft/in_progress/done/cancelled | peer SCREENS | invent codes |
| ResultCode | pass/fail/deduct | peer SCREENS | invent codes |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này · peer Gis cite only |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile · **cấm** GPS bắt buộc |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút Nghiệm thu (`accept`) | PASS (doc) |
| Live GET patrol/nghiem-thu (+ optional {id} RO) | PASS cite API+BFF+peer |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD / media / GPS form | **Out** P1 · peer NT |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Patrol row `web-rmms-ph-accept` |
| Dev | wire + Live GET · no invent controller · **cấm** acceptPay |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T09:48:53.000Z` · `changeScope=edit_page`
