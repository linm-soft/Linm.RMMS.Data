# SA — Solution — web-rmms-ph-accept

> Status: **confirmed** · autoApprove ON · task `task_6287e944` · 2026-11-14T10:02:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhAccept* · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / Write MFE ở role SA · **cấm** web-bff client base · **cấm** start:std.

| | |
|--|--|
| Feature | `web-rmms-ph-accept` |
| Title | Nghiệm thu — Live patrol nghiem-thu list |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · N/A ERP Modal/Slideout · N/A Kind B · no write P1 |
| formType | phone list + detail RO (DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Patrol** (`patrol`) · resource **`nghiem-thu`** · cite Auth · peer `web-rmms-nghiem-thu` · **cấm** invent PhAccept domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/nghiem-thu/danh-sach` · alias `/web-rmms-ph-accept` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-accept/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · Live nghiem-thu · no Excel) |
| peer | `web-rmms-nghiem-thu` (list+create+detail) · DOMAIN-MAP `nghiem-thu` · Auth `dang-nhap` |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-accept` → **Patrol** / `patrol` |
| Rationale | Live surface = reuse `patrol/nghiem-thu` GET list + GET/{id} RO · hub wire 1 nút `accept` only — **không** tạo PhAccept domain/controller · write/create/media = peer NT **out** |
| Cite peers | DOMAIN-MAP `nghiem-thu` · `web-rmms-nghiem-thu` · Auth · LOOKUP_STATIC `web-rmms-activity` |
| API folder | **reuse** Patrol nghiem-thu controller · Mobile.Bff proxy catch-all — **no new** controller/entity |
| **Cấm** | invent `api/v1/ph-accept/*` · invent PhAcceptController · ERP.* · Web BFF as Mobile client · POST/PUT/DELETE P1 · acceptPay · bare `/nghiem-thu` từ hub |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-accept` | Patrol | `patrol` · Live `nghiem-thu` GET list+detail RO · hub accept → `/cuc/nghiem-thu/danh-sach` · alias `/web-rmms-ph-accept` · MFE `Linm.Web.RMMS.Mobile` · cite peer `web-rmms-nghiem-thu` · **cấm** invent PhAccept* · **cấm** POST/PUT/DELETE P1 · migration skip |

→ resolves **GAP-PH-DOMAIN-MAP**.

## 2. FormMode ↔ API

List(+Detail RO) **không** Create/Edit master form. Modes = hub nav + RO browse + detail RO + auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.accept | Button/Nav | — | route `/cuc/nghiem-thu/danh-sach` | acceptList/Sub · **remove** placeholder on wired row |
| PH-TWIN hub.twin | Button/Nav | — | `/hoat-dong/nghiem-thu/danh-sach` nếu hàng có | same LOOKUP · **cấm** acceptPay |
| PH-01 list.search | Text/Search | `GET …/patrol/nghiem-thu?search` | query | Live |
| PH-02 list.row | ListRow | list item | tap → detail | code/route/status/result RO |
| PH-03 list.status | Badge RO | item.Status | — | draft/in_progress/done/cancelled (peer) |
| PH-04 list.result | Badge RO | item.ResultCode | — | pass/fail/deduct (peer) |
| PH-05 list.pager | Pager | `page`/`pageSize` | query | Live |
| PH-05b empty / error.retry | Empty+Button | reload GET | — | toast · **cấm** alert · **cấm** mock SSOT |
| PH-10 detail.* | Text RO | `GET …/patrol/nghiem-thu/{id}` | — | NghiemThuDto RO |
| PH-STD | alias redirect | — | → product | GAP-PH-ROUTE-ALIAS RESOLVED (Design) |
| PH-AUTH auth.gate | Navigate | session / JWT | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` | |
| PH-PUBLIC | — | — | — | keep `/cuc` + `/cuc/duong-day-nong` public |

### Live endpoints (HARD — real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| GET | `mobile-bff/api/v1/patrol/nghiem-thu?search&page&pageSize` | Patrol nghiem-thu | rows → PH-02 · empty PH-05b | **Live** |
| GET | `mobile-bff/api/v1/patrol/nghiem-thu/{id}` | Patrol nghiem-thu | detail.* → PH-10 | **Live** |

Query cite (optional reuse, no invent): `status` · `result` filters — chỉ khi UI đã có control (P1: search+pager đủ).

### Field bind (FormMode ↔ DTO — cite §B)

| uiField | GET field / query | Write |
|---------|-------------------|-------|
| hub.accept | — (nav product) | — |
| hub.pay | — | **OUT** |
| list.search | query `search` | — |
| list.code | code | — |
| list.route | route / routeName | — |
| list.status | Status | — |
| list.result | ResultCode | — |
| list.inspectedAt | inspectedAt | — |
| list.pager | page / pageSize | — |
| detail.* | NghiemThuDto RO | — |
| auth.gate | session | next= path |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- **API Mới:** none · **migration:** none · **entity mới:** none · **Step 4b:** skip at SA.
- Labels: `useFormOptions('web-rmms-activity')` / LOOKUP `acceptList`+`acceptListSub` · **cấm** hardcode VN.
- Fail: toast · **cấm** `window.alert` · **cấm** mock SSOT.
- GPS/Map: **out** trên slug này.
- Write CRUD/media: **out** P1 · peer `web-rmms-nghiem-thu`.

### API-01: GET /api/v1/patrol/nghiem-thu (reuse — no new)

| | |
|--|--|
| Purpose | Phone list Nghiệm thu + search + pager RO |
| Permission | authenticated JWT (auth.gate) |
| Tenant | X-Company-Id via BFF rewrite |
| Request | `search` · `page` · `pageSize` (+ optional status/result cite) |
| Response | items code/route/Status/ResultCode/inspectedAt (+ pager meta) |
| Errors | 401 → auth.gate · 503/network → toast retry |

### API-02: GET /api/v1/patrol/nghiem-thu/{id} (reuse — no new)

| | |
|--|--|
| Purpose | Detail RO NghiemThuDto |
| Permission | authenticated JWT |
| Response | full DTO RO · back list |
| Errors | 404 empty/not-found · 401 → auth |

## 3. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy `patrol/nghiem-thu*` · auth rewrite |
| RMMS.Service.Api | existing Patrol nghiem-thu — **no new** PhAccept controller |
| web-bff | cite only · **not** Mobile client base |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none (reuse Patrol nghiem-thu entity) |
| EF migration | **skip** |
| Step 4b | **skip** at SA · Dev only if Live gap (not expected) |
| Local | none · no offline queue on this page |

## 5. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…PH-10 · PH-HUB · PH-TWIN · PH-STD · PH-AUTH · PH-PUBLIC | phone 430 · edit_page wire |
| Entry | hub `/cuc/nghiem-thu` 1 nút accept · twin `/hoat-dong/nghiem-thu` nếu hàng · **cấm** acceptPay · **cấm** bare `/nghiem-thu` từ hub |
| Route | product `/cuc/nghiem-thu/danh-sach` · `/:id` · alias `/web-rmms-ph-accept` → product (Design RESOLVED · Dev mount) |
| DES-GRID / LinErpListFilterBar | **N/A** phone list |
| Out | POST/PUT/DELETE nghiem-thu · invent PhAccept* · GPS/map · ERP · Web BFF · native edits · acceptPay |

## 6. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — slug → Patrol · nghiem-thu Live · DOMAIN-MAP row applied |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** (Design) · **carry Dev** mount alias→product |
| NOTE-PEER-PAY | **CLOSED** Design · Leave — cấm acceptPay |
| NOTE-OLD-ROUTE | **CLOSED** Design · Leave — bare `/nghiem-thu` out từ hub |
| NOTE-PEER-WRITE | **CLOSED** Design · Leave — write = peer NT out |
| NOTE-SCOPE | **CLOSED** edit_page Mobile |
| GAP-BFF-MOBILE | **HARD** — Mobile.Bff only · **cấm** web-bff client |

## 7. Handoff

| Next | Need |
|------|------|
| team_lead | Tasks: hub wire 1 nút · list Live GET + search/pager · detail RO · auth next= · alias mount · no invent · no write · no acceptPay |
| devSlash | `/agent-dev` |
| qaSlash | `/agent-qa` (E2E queued — e2eQa ON) |

## Version meta

`skillVersion=2026.09.05.03` · `contentHash=sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` · `solution_confirm=approve` · `writtenAt=2026-11-14T10:02:00.000Z` · `taskId=task_6287e944` · `changeScope=edit_page`
