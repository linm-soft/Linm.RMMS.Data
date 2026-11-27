# SA — Solution — web-rmms-ph-patrol-road

> Status: **confirmed** · autoApprove ON · task `task_38d55fe1` · 2026-11-14T08:50:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhPatrolRoad* · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / Write MFE ở role SA · **cấm** web-bff client base · **cấm** start:std.

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-road` |
| Title | Tuần đường — Live patrol sessions |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile List(+Detail RO) · phone ≤430 · N/A ERP Modal/Slideout · N/A Kind B · no write P1 |
| formType | phone list + detail RO (DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Patrol** (`patrol`) · resource **`sessions`** · cite Auth · **cấm** invent PhPatrolRoad domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc/tuan/tuan-duong` · alias `/web-rmms-ph-patrol-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · Live sessions · no Excel) |
| peer | `web-rmms-field` (GET sessions badge) · `web-rmms-mobile-a` · `patrolSessionsEndpoint` |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-patrol-road` → **Patrol** / `patrol` |
| Rationale | Live surface = reuse `patrol/sessions` GET list + GET/{id} RO · filter `patrolType=Tuần đường` (AllowedPatrolTypes) · hub wire 1 nút only — **không** tạo PhPatrolRoad domain/controller |
| Cite peers | DOMAIN-MAP `patrol` · `web-rmms-field` · mobile-a History · Auth `dang-nhap` · LOOKUP_STATIC `web-rmms-activity` |
| API folder | **reuse** PatrolSessionsController · Mobile.Bff proxy catch-all — **no new** controller/entity |
| **Cấm** | invent `api/v1/ph-patrol-road/*` · invent PhPatrolRoadController · ERP.* · Web BFF as Mobile client · write APIs P1 · peer inspect nút · bare `/tuan-duong` từ hub |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-patrol-road` | Patrol | `patrol` · Live `sessions` GET list+detail RO · `patrolType=Tuần đường` · MFE `Linm.Web.RMMS.Mobile` product `/cuc/tuan/tuan-duong` · alias `/web-rmms-ph-patrol-road` · **cấm** invent PhPatrolRoad* · migration skip |

→ resolves **GAP-PH-DOMAIN-MAP**.

## 2. FormMode ↔ API

List(+Detail RO) **không** Create/Edit master form. Modes = hub nav + RO browse + detail RO + auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.patrolRoad | Button/Nav | — | route `/cuc/tuan/tuan-duong` | patrolRoad/Sub · **remove** placeholder on wired row |
| PH-TWIN hub.twin | Button/Nav | — | `/hoat-dong/tuan/tuan-duong` nếu hàng có | same LOOKUP · **cấm** peer inspect |
| PH-01 list.search | Text/Search | `GET …/patrol/sessions?search` | query | Live |
| PH-02 list.patrolType | Query fixed | `?patrolType=Tuần đường` | — | AllowedPatrolTypes · **cấm** invent type |
| PH-03 list.row | ListRow | list item | tap → detail | code/route/status/date/user RO |
| PH-04 list.pager | Pager | `page`/`pageSize` | query | Live |
| PH-05 empty / error.retry | Empty+Button | reload GET | — | toast · **cấm** alert · **cấm** mock SSOT |
| PH-10 detail.* | Text RO | `GET …/patrol/sessions/{id}` | — | PatrolSessionDto RO |
| PH-STD | alias redirect | — | → product | GAP-PH-ROUTE-ALIAS RESOLVED (Design) |
| PH-AUTH auth.gate | Navigate | session / JWT | `/dang-nhap?next=/cuc/tuan/tuan-duong` | |
| PH-PUBLIC | — | — | — | keep `/cuc` + `/cuc/duong-day-nong` public |

### Live endpoints (HARD — real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| GET | `mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` | Patrol sessions | rows → PH-03 · empty PH-05 | **Live** |
| GET | `mobile-bff/api/v1/patrol/sessions/{id}` | Patrol sessions | detail.* → PH-10 | **Live** |

Query cite (optional reuse, no invent): `status` · `route` · `fromDate` · `toDate` · `audience` · `zoneOrgCode` — chỉ khi UI đã có control (P1: search+pager+patrolType đủ).

### Field bind (FormMode ↔ DTO — cite §B)

| uiField | GET field / query | Write |
|---------|-------------------|-------|
| hub.patrolRoad | — (nav product) | — |
| list.search | query `search` | — |
| list.patrolType | query `patrolType=Tuần đường` | — |
| list.code | code | — |
| list.route | route / routeName | — |
| list.status | status | — |
| list.plannedDate | plannedDate | — |
| list.user | userDisplayName | — |
| list.pager | page / pageSize | — |
| detail.* | PatrolSessionDto RO | — |
| auth.gate | session | next= path |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- **API Mới:** none · **migration:** none · **entity mới:** none · **Step 4b:** skip at SA.
- Labels: `useFormOptions('web-rmms-activity')` / LOOKUP `patrolRoad`+`patrolRoadSub` · **cấm** hardcode VN.
- Fail: toast · **cấm** `window.alert` · **cấm** mock SSOT.
- GPS/Map: **out** trên slug này (peer map/check-in cite only).

### API-01: GET /api/v1/patrol/sessions (reuse — no new)

| | |
|--|--|
| Purpose | Phone list Tuần đường + search + pager RO |
| Permission | authenticated JWT (auth.gate) |
| Tenant | X-Company-Id via BFF rewrite |
| Request | `patrolType=Tuần đường` · `search` · `page` · `pageSize` (+ optional cite) |
| Response | items code/route/status/plannedDate/userDisplayName (+ pager meta) |
| Errors | 401 → auth.gate · 503/network → toast retry |

### API-02: GET /api/v1/patrol/sessions/{id} (reuse — no new)

| | |
|--|--|
| Purpose | Detail RO PatrolSessionDto |
| Permission | authenticated JWT |
| Response | full DTO RO · back list |
| Errors | 404 empty/not-found · 401 → auth |

## 3. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy `patrol/sessions*` · auth rewrite |
| RMMS.Service.Api | existing Patrol sessions — **no new** PhPatrolRoad controller |
| web-bff | cite only · **not** Mobile client base |

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none (reuse Patrol sessions entity) |
| EF migration | **skip** |
| Step 4b | **skip** at SA · Dev only if Live gap (not expected) |
| Local | none · no offline queue on this page |

## 5. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| PH-00…PH-10 · PH-HUB · PH-TWIN · PH-STD · PH-AUTH · PH-PUBLIC | phone 430 · edit_page wire |
| Entry | hub `/cuc/tuan` 1 nút road · twin `/hoat-dong/tuan` nếu hàng · **cấm** peer inspect · **cấm** bare old `/tuan-duong` từ hub |
| Route | product `/cuc/tuan/tuan-duong` · `/:id` · alias `/web-rmms-ph-patrol-road` → product (Design RESOLVED · Dev mount) |
| DES-GRID / LinErpListFilterBar | **N/A** phone list |
| Out | POST/PUT/DELETE sessions · invent PhPatrolRoad* · GPS/map · ERP · Web BFF · native edits |

## 6. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **resolved** — slug → Patrol · sessions Live · DOMAIN-MAP row applied |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** (Design) · **carry Dev** mount alias→product |
| NOTE-PEER-INSPECT | **Leave** — cấm nút anh em |
| NOTE-OLD-ROUTE | **Leave** — bare `/tuan-duong` out từ hub |
| NOTE-SCOPE | **closed** edit_page Mobile |
| GAP-BFF-MOBILE | **HARD** — Mobile.Bff only · **cấm** web-bff client |

## 7. Handoff

| Next | Need |
|------|------|
| team_lead | Tasks: hub wire 1 nút · list Live GET + search/pager · detail RO · auth next= · alias mount · no invent · no write |
| devSlash | `/agent-dev` |
| qaSlash | `/agent-qa` (E2E queued — e2eQa ON) |

## Version meta

`skillVersion=2026.09.05.03` · `contentHash=sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` · `solution_confirm=approve` · `writtenAt=2026-11-14T08:50:00.000Z` · `taskId=task_38d55fe1` · `changeScope=edit_page`
