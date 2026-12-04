# Solution discovery — phat-hien

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_f42fc010` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** `PhatHienController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolSessionsController` |
| Auth | shell Bearer · guest → login · roleCaps / menuMode |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/sessions` |
| DB | **none** this turn — reuse Patrol sessions · **cấm** new table / invent PhatHien domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/phat-hien/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · FilterBar/export · findings CRUD / journal / session write trên hub · hardcode sessionId · fake session.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub Phiếu phát hiện · BY-URL `/phat-hien` · FindingEntryPage SSOT · `#sc-phat-hien` / DES-MOB-PH-HUB / TK-02 · peer `tuan-kiem` · `web-rmms-cam-finding` cite |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol sessions |
| persist | **không** POST/PUT/DELETE trên hub · findings/journal/session write = child peers |
| resolve | GET active inspect → first `patrolType=Tuần kiểm` → **nav replace** `/phat-hien/{sessionId}` · empty → CTA `/tuan-kiem` |
| SSOT anti-duplicate | **reuse** live Patrol · **cấm** invent resource · children enqueue riêng |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-PH-HUB · `#sc-phat-hien` · TK-02 | pageTitle · loading · emptyTitle+hint · btnToInspect · errorText · guestLogin · resolve.sessionId | GET sessions · OS net · auth gate | PatrolSession (id only) | N/A · demo=N/A · **cấm** sample · **cấm** re-scan · **cấm** fake session |

formPattern: **N/A (hub · không in-page list/form · GET → replace list · empty CTA · guest login)** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub resolve only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Phiếu phát hiện» | shell title · LOOKUP · **không** API field |
| Loading «Đang tải…» | in-flight GET sessions |
| Empty «Chưa có đợt» + hint | GET items empty / no inspect match · **cấm** fake |
| PrimaryButton «Về tuần kiểm» | nav `/tuan-kiem` · **không** API |
| Text error | GET fail / 5xx / offline → toast/inline · **cấm** raw Alert-only |
| Nav replace sessionId | first item `patrolType=Tuần kiểm` · `id` → `/phat-hien/{id}` |
| PrimaryButton «Đăng nhập» | !auth · shell login · **không** GET sessions |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | hub = GET only · unwrap → resolve id **or** empty |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/phat-hien-bff-endpoints.md` · contentHash `sha256:phat-hien-bff-hub-20261120a`

### API-01: GET patrol/sessions (active self · resolve)

| | |
|--|--|
| Purpose | Resolve first active inspect session → nav replace list peer |
| Permission | `[Authorize]` · JWT · guest blocked trước GET |
| Tenant | self · forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query: `status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50` · (**OUT UI P1** optional `patrolType` query — web filters client-side) |
| Response | `items[]`/`Items[]`: `id` (guid) · `patrolType` · `status` · other session fields **OUT hub** (không render list) |
| Bind rules | client filter `patrolType=Tuần kiểm` (`PATROL_TYPE_INSPECT`) · **first match** → replace `/phat-hien/{id}` · no match / empty → Empty + btnToInspect · **cấm** hardcode sessionId · **cấm** multi-pick |
| Errors | offline/5xx → errorText · **cấm** sample · **cấm** invent queue API · screen vẫn mở empty/error |
| Form surfaces | loading · empty · error · resolve.sessionId |
| **gates.tz** | n/a hub (no date display P1) |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/phat-hien.md` · peer `web-rmms-cam-finding.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolSessionsController.GetList` |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| GET | `patrol/sessions/{id}` | peer `phat-hien-session` |
| GET/POST/PUT | `patrol/findings` · `patrol/findings/{id}` | peers moi/sua/detail/session |
| GET | `patrol/journal-lines/{id}` | peer `phat-hien-review` |
| POST/PUT/DELETE | `patrol/sessions` | peer `tuan-kiem` (+ siblings) |
| — | invent `api/v1/phat-hien/*` | **cấm** |
| Web | `web-bff/api/v1/patrol/**` | cite only · **cấm** base native |

## 4. Offline / GPS / dual

| Concern | Decision |
|---------|----------|
| Offline | GET fail → error state · **không** invent offline queue · **không** cached fake session |
| GPS | **N/A** hub · không block load · geo trên child findings peers |
| Dual | iOS 6.9" + Android emulator · same BFF contract · `real_view_parity=v1` |
| Auth | guest → guestLogin · **cấm** GET khi !auth |
| Forward | `?status=` (nếu có) forward tới list peer sau resolve |

## 5. Gaps / DoR

| Gap | Status |
|-----|--------|
| GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01 | PASS (design) · SA binds API-01 only |
| GAP-MOB-PH-CTX-01 | closed (PO) |
| Step 4b / migration | **N/A SKIP** |
| Invent API / ERP / mfeStdUrl | **PASS cấm** |
| solution_confirm | **approve** (autoApprove ON) |

### DoR checklist

- [x] Ownership BFF + RMMS Patrol · be_repo_confirm=rmms  
- [x] API-01 only · OUT peers listed  
- [x] controlHint → bind (no invent)  
- [x] Offline/GPS notes  
- [x] Prior design/po/data_analy confirmed · hash cite  
- [x] **Cấm** Write MFE/native · **cấm** e2e this role  

## 6. Handoff next

| Next | Slash |
|------|-------|
| Team-lead | `/agent-tl-mobile` |
| Dev | `/agent-dev-ios` + `/agent-dev-android` |
| QA e2e | queued `/agent-qa*` only · **cấm** e2e/start:std ở SA |

Peers enqueue (không start SA): `phat-hien-session` · `phat-hien-moi` · `phat-hien-review` · `phat-hien-sua` · `phat-hien-detail`

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-sa-hub-20261120a |
| bffContentHash | sha256:phat-hien-bff-hub-20261120a |
| priorDesignHash | sha256:phat-hien-des-hub-20261120a |
| analyHash | sha256:phat-hien-ctrl-hub-20261120a |
| status | confirmed |
| solution_confirm | approve |
| be_repo_confirm | rmms |
| autoApprove | ON |
| e2eQa | ON (queued QA) |
| taskId | task_f42fc010 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok contentHash=sha256:phat-hien-sa-hub-20261120a -->
