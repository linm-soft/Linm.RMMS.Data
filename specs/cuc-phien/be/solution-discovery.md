# SA — Solution — cuc-phien (mobile · Tuần kiểm list)

> Status: **confirmed** (`solution_confirm=approve` · autopilot · autoApprove=ON · `task_03ab7ffb`)  
> Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync  
> **SA detail:** `sa-api-form-data.md` · handoff-compact · list-form-quality-gates (mobile_list_readonly)

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| title | [Mobile] Tuần kiểm (phiên) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_03ab7ffb`) |
| changeScope | `new_page` (native) · web `CucInspectListPage` live |
| packKind | **`list`** |
| formPattern | **N/A** (read-only list · no submit) |
| stack | `native_dual` |
| Feature Kind | **list** · `DES-MOB-CUC-PHIEN` `#sc-cuc-phien` · `data-testid=cuc-inspect` · **cấm** Kind B invent / LinErpListFilterBar / export / FAB |
| domain | **Patrol** · `PatrolSessionsController` · **cấm ERP.*** · **cấm** invent `api/v1/cuc-phien` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_6d56c8c9` · dual reviewUrl |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_66ddccab` |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_870db933` · contentHash `sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d` · bffContentHash `sha256:patrol-sessions-proxy-passthrough-list` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` ở SA |
| versionGate | `rechecked` · skillVersion `2026.11.15.2` · rulesVersion `2026.11.15.2` |
| taskId | `task_03ab7ffb` |
| confirmedBy | agent autoApprove · `task_03ab7ffb` |
| updatedAt | `2026-11-18T16:00:00.000Z` |
| thisAction | **List Tuần kiểm** only · entry `cuc-van-hanh` tile inspect · query `zone`/`from`/`to` · **cấm** gộp sibling |

**Cấm:** invent path / mobile-only DTO fork · parent JSON · ERP.* · `mfeStdUrl` · `yarn start:std` · demoItems SSOT · status chip P1 · POST/PUT/DELETE trên slug · app `:5101` / `:5001` · `localhost`/LAN trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · Write MFE/native ở SA · Step 4b / migration / e2e turn này · re-scan demo.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol · `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` |
| BFF mobile | `MobileApiProxyController` catch-all · **không** dedicated Mobile PatrolSessionsController |
| Web peer | `web-bff/api/v1/patrol/sessions` · mobile = **cùng resource** qua `mobile-bff` proxy |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | detail `GET patrol/sessions/{id}` · POST mở đợt (`tuan-kiem-mo-dot`) · sổ / findings siblings · **cấm** enqueue submit trên list (`GAP-MOB-ACT-02/07`) |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-phien` → **list** · 1 màn `#sc-cuc-phien` |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET patrol/sessions` |
| Downstream | `PatrolSessionsController` GET list |
| Query P1 | `patrolType=Tuần kiểm` · `zoneOrgCode` · `fromDate` · `toDate` · `page` · `pageSize=500` · max **20** pages (web SSOT) |
| Optional BE (không P1 UI) | `search` · `status` · `route` · `audience` |
| Step 4b | **N/A** — reuse Signed live endpoints · **cấm** migration |
| Rationale | URL-MAP `/cuc/phien` · analy BFF table PASS · Design mobile_list_readonly · **cấm** invent |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Sessions list | `PatrolSessionsController` | **cấm** clone / invent `cuc-phien` controller |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · VM → Repository/UseCase |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| Labels | LOOKUP `dash.inspect` · `route.empty` · `loadError` · `retry` | **cấm** hardcode lệch web |
| Persist | no-parent-json-field | list **không** ghi · **không** parent JSON |
| Demo | **cấm** in-app `demoItems` SSOT | empty/error chrome only · states `?empty=1` · `?fail=1` proto |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | Dates = **query passthrough** từ entry URL (`from`/`to`) · **không** date picker edit trên list | `/review-timezone-implement` | header `X-Timezone` interceptor chung · **không** TZ bounds UI P1 |
| XCO | **xco_na** | **không** GET/{id} View trên slug | `/implement-view-cross-company` | list tenant filter server |
| SHARE | **share_na** | **không** bảng mới | `/implement-shared-table` | schema Patrol **DONE** |
| Offline | **error + retry** · **no queue** | GET fail → error chrome · **cấm** hardcode list | offline-sync | read-only · **cấm** fake 200 |
| GPS | **n/a** | — | — | PO Device AC |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP trong listing · family `1` **cấm** claim iPad |

AskQuestion (autoApprove=ON · không chờ board): `be_repo_confirm=RMMS.WebService` · `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-18T16:00:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | Patrol session scalars (`code` · `route` · `plannedDate`) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/patrol/sessions` | `PatrolSessionsController` + Mobile.Bff proxy | **Giữ** · query passthrough web SSOT |
| `GET …/patrol/sessions/{id}` | live | **Không gọi** (web owner không row-nav) |
| `POST …/patrol/sessions` | live | **Không gọi** — sibling `tuan-kiem-mo-dot` |
| Findings / journal lines | live | **Không gọi** trên slug |
| Native `#sc-cuc-phien` | **MISSING** | **DELTA UI** iOS + Android list kit · wire entry query · **không** DELTA API |
| Status / coveragePercent | DTO live | **OUT** UI P1 (web không render) · **cấm** invent chip |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-phien` list | title · filterZone (RO query) · rows · empty/error/retry | query + GET `patrol/sessions` + LOOKUP chrome | Patrol session (read) · **không** write |

### Field map (ui → dto → wire)

| uiField | Label VN | controlHint | dtoField | Wire | Notes |
|---------|----------|-------------|----------|------|-------|
| title | Tuần kiểm | Text | — | LOOKUP `dash.inspect` | static chrome |
| filterZone | khu · kỳ | QueryParams RO | `zoneOrgCode` · `fromDate` · `toDate` | entry query `zone`/`from`/`to` | strip `khu:` · upper · **không** API filter bar riêng |
| rowTitle | mã / tuyến | Text ≥16 | `code` \|\| `route` | GET items | fallback như web |
| rowMeta | tuyến · ngày KH | Text 13 | `route` · `plannedDate` | GET items | DateText display |
| empty | Chưa có đoạn tuyến… | EmptyChrome | — | 0 items | LOOKUP `route.empty` |
| errorMsg | Không tải được số liệu. | Text | — | fail | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | — | re-GET | LOOKUP `retry` |
| status chip | — | — | `status` / `coveragePercent` | **OUT** | **cấm** P1 |

**Missing query** (`zone`/`from`/`to`): error + retry · **không** GET · items=[].

**Cấm** invent DTO / write field / FAB create.

---

## API catalog

Base app: `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Permission: Bearer user JWT (proxy forward).  
Tenant: `X-Company-Id` từ session.  
Errors: network/4xx → error chrome + retry · **cấm** native alert block · **cấm** demoItems fallback.

### API-01: GET patrol/sessions

| | |
|--|--|
| Purpose | List phiên Tuần kiểm theo khu + kỳ |
| Permission | Bearer · proxy |
| Tenant | `X-Company-Id` · companyCode session |
| BFF | `MobileApiProxyController` → `api/v1/patrol/sessions` |
| Downstream | `PatrolSessionsController` GET |
| Request (query) | `patrolType`=`Tuần kiểm` · `zoneOrgCode` (string) · `fromDate` · `toDate` · `page` (1..N) · `pageSize`=`500` |
| Pagination | loop max **20** pages như web `CUC_INSPECT_PAGE_SIZE` |
| Response | paged items · bind `code` · `route` · `plannedDate` (scalars) |
| Errors | thiếu query → UI error **không** gọi · 4xx/5xx/offline → `loadError` + retry |
| Form surfaces | list only · **không** create/edit/view/import |
| Field map | § Form data trên |
| Context | `docs/context/features/cuc-phien.md` |
| Demo | N/A mobile · proto `ui/prototype/{ios,android}/index.html#sc-cuc-phien` · `?empty=1` · `?fail=1` |
| data-import | **n/a** (không Excel) |
| Sample row | `{ code, route, plannedDate }` từ live Patrol |
| Migration | **none** |
| gates.tz | n/a (passthrough) |
| gates.xco | n/a |
| gates.shared | n/a |

**Retry:** cùng API-01 · cùng query.

**Nav back:** local → `cuc-van-hanh` · **không** API.

---

## Gaps checklist

| Gap | Decision |
|-----|----------|
| Offline | error + retry · no queue |
| GPS | n/a |
| Camera upload | n/a |
| Push `targetUrl` | n/a |
| GAP-MOB-BFF-01 | **closed** — proxy path live · analy table PASS |
| GAP-SA-STORE-01 | **ok** — no localhost/LAN in solution |
| Sibling enqueue | **none** (GAP-MOB-ACT-06/07) |

---

## Handoff → Team lead

| | |
|--|--|
| nextRole | `team_lead` · `/agent-team-lead-mobile` |
| APIs | `API-01` GET `patrol/sessions` only |
| T-BE-* | **n/a** |
| Dev | `/agent-dev-ios` + `/agent-dev-android` · dual list · wire query · **cấm** demoItems |
| Step 4b | **Skip** |
| e2eQa | queued → `/agent-qa*` only |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:00:00.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| bffContentHash | sha256:patrol-sessions-proxy-passthrough-list |
| solution_confirm | approve |
| taskId | task_03ab7ffb |
