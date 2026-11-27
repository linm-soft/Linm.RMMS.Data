# SA — Solution — web-rmms-ph-patrol-inspect

> Status: **confirmed** · autoApprove ON · task `task_fd2ffc38` · 2026-11-14T09:45:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhPatrolInspect* · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / Write MFE ở role SA · **cấm** web-bff client base · **cấm** start:std · **cấm** findings-without-session.

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-inspect` |
| Title | Tuần kiểm — Live patrol findings |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · N/A ERP Modal/Slideout · N/A Kind B · no write P1 |
| formType | phone list + detail RO + session picker (DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Patrol** (`patrol`) · resource **`findings`** + cite **`sessions`** picker + **`reviewed-journal-lines`** · cite Auth · **cấm** invent PhPatrolInspect domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/tuan/tuan-kiem` · alias `/web-rmms-ph-patrol-inspect` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · Live findings · no Excel) |
| peer | `web-rmms-ph-patrol-road` (sessions RO twin) · `web-rmms-mobile-c` / `web-rmms-cam-finding` (findings write peer **out**) · `patrolFindingsEndpoint` · `getReviewedJournalLines` |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-patrol-inspect` → **Patrol** / `patrol` |
| Rationale | Live surface = reuse `patrol/findings` GET list+`{id}` RO · `patrol/sessions?patrolType=Tuần kiểm` picker (sessionId **required**) · `patrol/sessions/{id}/reviewed-journal-lines` RO · hub wire 1 nút only — **không** tạo PhPatrolInspect domain/controller |
| Cite peers | DOMAIN-MAP `patrol` · `web-rmms-ph-patrol-road` · mobile-c / cam-finding (write **out**) · Auth `dang-nhap` · LOOKUP_STATIC `web-rmms-activity` |
| API folder | **reuse** PatrolFindingsController · PatrolSessionsController (+ reviewed-journal-lines) · Mobile.Bff proxy catch-all — **no new** controller/entity |
| **Cấm** | invent `api/v1/ph-patrol-inspect/*` · invent PhPatrolInspectController · ERP.* · Web BFF as Mobile client · write APIs P1 · peer road nút · bare `/tuan-kiem` từ hub · findings without sessionId |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-patrol-inspect` | Patrol | `patrol` · Live `findings` GET list+detail RO · `sessions` picker `patrolType=Tuần kiểm` · `reviewed-journal-lines` · MFE `Linm.Web.RMMS.Mobile` product `/cuc/tuan/tuan-kiem` · alias `/web-rmms-ph-patrol-inspect` · **cấm** invent PhPatrolInspect* · migration skip |

→ resolves **GAP-PH-DOMAIN-MAP**.

## 2. FormMode ↔ API

List(+Detail RO) **không** Create/Edit master form. Modes = hub nav + session picker + RO findings browse + journal RO + detail RO + auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.patrolInspect | Button/Nav | — | route `/cuc/tuan/tuan-kiem` | patrolInspect/Sub · **remove** placeholder on wired row |
| PH-TWIN hub.twin | Button/Nav | — | `/hoat-dong/tuan/tuan-kiem` nếu hàng có | same LOOKUP · **cấm** peer road |
| PH-01 session.picker | Select/List | `GET …/patrol/sessions?patrolType=Tuần kiểm` | → `sessionId` | **required before** findings · GAP-PH-SESSION-ID RESOLVED Design |
| PH-02 list.search | Text/Search | optional query cite FindingListQuery | keep sessionId | Live |
| PH-03 list.sessionId | Query **required** | `?sessionId=` | — | **cấm** findings-without-session |
| PH-04 list.row | ListRow | list item | tap → detail | code/kind/status/km/hangMuc/dueAt RO |
| PH-05 list.pager | Pager | `page`/`pageSize` | query | Live |
| PH-06 journal.lines | ListRow RO | `GET …/patrol/sessions/{id}/reviewed-journal-lines` | — | same sessionId |
| PH-10 detail.* | Text RO | `GET …/patrol/findings/{id}` | — | PatrolFindingDto RO |
| PH-STD | alias redirect | — | → product | GAP-PH-ROUTE-ALIAS RESOLVED (Design) |
| PH-AUTH auth.gate | Navigate | session / JWT | `/dang-nhap?next=/cuc/tuan/tuan-kiem` | |
| PH-PUBLIC | — | — | — | keep `/cuc` + `/cuc/duong-day-nong` public |
| empty / error.retry | Empty+Button | reload GET | — | toast · **cấm** alert · **cấm** mock SSOT |

### Live endpoints (HARD — real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| GET | `mobile-bff/api/v1/patrol/sessions?patrolType=Tuần kiểm&search&page&pageSize` | Patrol sessions | picker → PH-01 · sessionId | **Live** |
| GET | `mobile-bff/api/v1/patrol/findings?sessionId={id}&page&pageSize` (+ opt `status`·`route`·`findingKind`) | Patrol findings | rows → PH-04 · empty | **Live** |
| GET | `mobile-bff/api/v1/patrol/sessions/{id}/reviewed-journal-lines` | Patrol sessions | journal → PH-06 | **Live** |
| GET | `mobile-bff/api/v1/patrol/findings/{id}` | Patrol findings | detail.* → PH-10 | **Live** |

### Field bind (FormMode ↔ DTO — cite §B)

| uiField | GET field / query | Write |
|---------|-------------------|-------|
| hub.patrolInspect | — (nav product) | — |
| session.picker | sessions list · → sessionId | — |
| list.sessionId | query `sessionId` **required** | — |
| list.search | query search/status/route/findingKind (cite) | — |
| list.code | code | — |
| list.findingKind | findingKind | — |
| list.status | status | — |
| list.km | kmFrom / kmTo | — |
| list.hangMuc | hangMuc | — |
| list.dueAt | dueAt | — |
| list.pager | page / pageSize | — |
| journal.lines | reviewed-journal-lines items | — |
| detail.* | PatrolFindingDto RO | — |
| auth.gate | session | next= path |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- **API Mới:** none · **migration:** none · **entity mới:** none · **Step 4b:** skip at SA.
- Labels: `useFormOptions('web-rmms-activity')` / LOOKUP `patrolInspect`+`patrolInspectSub` · **cấm** hardcode VN.
- Fail: toast · **cấm** `window.alert` · **cấm** mock SSOT.
- GPS/Map: **out** trên slug này · write create/update/recheck/feedback/sign = peer out.

### API-01: GET /api/v1/patrol/sessions (reuse — picker)

| | |
|--|--|
| Purpose | Picker đợt Tuần kiểm → sessionId |
| Permission | authenticated JWT (auth.gate) |
| Tenant | X-Company-Id via BFF rewrite |
| Request | `patrolType=Tuần kiểm` · `search` · `page` · `pageSize` |
| Response | session rows → PH-01 |
| Errors | 401 → auth.gate · 503/network → toast retry |

### API-02: GET /api/v1/patrol/findings (reuse — no new)

| | |
|--|--|
| Purpose | Phone list findings RO theo session |
| Permission | authenticated JWT |
| Request | `sessionId` **required** · `page` · `pageSize` (+ optional cite) |
| Response | items code/findingKind/status/kmFrom/kmTo/hangMuc/dueAt (+ pager) |
| Errors | 401 → auth · missing sessionId = UI block (không gọi) · 503 → toast |

### API-03: GET /api/v1/patrol/sessions/{id}/reviewed-journal-lines (reuse)

| | |
|--|--|
| Purpose | Journal lines RO cùng session |
| Permission | authenticated JWT |
| Response | reviewed lines → PH-06 |
| Errors | 401 · 404 empty |

### API-04: GET /api/v1/patrol/findings/{id} (reuse — no new)

| | |
|--|--|
| Purpose | Detail RO PatrolFindingDto |
| Permission | authenticated JWT |
| Response | full DTO RO · back list |
| Errors | 404 · 401 → auth |

## 3. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy `patrol/findings*` · `patrol/sessions*` · auth rewrite |
| RMMS.Service.Api | existing Patrol findings + sessions + reviewed-journal-lines — **no new** PhPatrolInspect controller |
| web-bff | cite only · **not** Mobile client base |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none (reuse Patrol findings + sessions + journal entities) |
| EF migration | **skip** |
| Step 4b | **skip** at SA · Dev only if Live gap (not expected) |
| Local | none · no offline queue on this page |

## 5. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…PH-10 · PH-HUB · PH-TWIN · PH-STD · PH-AUTH · PH-PUBLIC | phone 430 · edit_page wire |
| Entry | hub `/cuc/tuan` 1 nút inspect · twin `/hoat-dong/tuan` nếu hàng · **cấm** peer road · **cấm** bare old `/tuan-kiem` từ hub |
| Route | product `/cuc/tuan/tuan-kiem` · `/:id` · alias `/web-rmms-ph-patrol-inspect` → product (Design RESOLVED · Dev mount) |
| Session gate | picker trước · **cấm** findings-without-session |
| DES-GRID / LinErpListFilterBar | **N/A** phone list |
| Out | POST/PUT/DELETE findings · invent PhPatrolInspect* · GPS/map · ERP · Web BFF · native edits |

## 6. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — slug → Patrol · findings+journal+sessions picker Live · DOMAIN-MAP row applied |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** (Design) · **carry Dev** mount alias→product |
| GAP-PH-SESSION-ID | **RESOLVED** (Design) · **carry Dev** picker-first |
| NOTE-PEER-ROAD | **Leave** — cấm nút anh em |
| NOTE-OLD-ROUTE | **Leave** — bare `/tuan-kiem` out từ hub |
| NOTE-WRITE | **Leave** — write P1 out |
| NOTE-SCOPE | **closed** edit_page Mobile |
| GAP-BFF-MOBILE | **HARD** — Mobile.Bff only · **cấm** web-bff client |

## 7. Handoff

| Next | Need |
|------|------|
| team_lead | Tasks: hub wire 1 nút · picker sessions · findings Live GET + journal + detail RO · auth next= · alias mount · no invent · no write · sessionId required |
| devSlash | `/agent-dev` |
| qaSlash | `/agent-qa` (E2E queued — e2eQa ON) |

## Version meta

`skillVersion=2026.09.05.03` · `contentHash=sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` · `solution_confirm=approve` · `writtenAt=2026-11-14T09:45:00.000Z` · `taskId=task_fd2ffc38` · `changeScope=edit_page`
