# SA — Solution — cuc-tuan-tuan-duong (mobile list · Tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] [Cục] -> Tuần đường |
| this role | `sa` · `/agent-sa-mobile` |
| status | **confirmed** |
| solution_confirm | **approve** (`autoApprove=ON` · `task_0b0ff9a4`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** push `#sc-cuc-tuan-tuan-duong` `DES-MOB-CTTD` · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| domain | **Patrol** sessions GET list · `patrolType=Tuần đường` · **cấm** invent `api/v1/cuc-tuan-tuan-duong` / `CucTuanTuanDuongController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · `be_repo_confirm` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-cuc-tuan-tuan-duong` · `handoff/design-compact.md` · `task_e5d7a856` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_8c7ea0ef` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-duong-control-hint.md` · `cuc-tuan-tuan-duong-bff-endpoints.md` · `cuc-tuan-tuan-duong-action-tree.md` · `cuc-tuan-tuan-duong-real-data.md` · contentHash `control-hint-20261118` · bffContentHash `sha256:patrol-sessions-proxy-20261118` |
| twin | `hoat-dong-tuan-tuan-duong` = **shared_action reuse** · **cấm** fork / re-enqueue twin |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_0b0ff9a4` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_0b0ff9a4` |
| confirmedBy | agent autoApprove · `task_0b0ff9a4` |
| updatedAt | `2026-11-19T06:40:00.000Z` |
| thisAction | **List Tuần đường** `#sc-cuc-tuan-tuan-duong` only · GET `patrol/sessions?patrolType=Tuần đường` · search · pager size 20 · row tap nav sibling detail · **cấm** embed detail / CRUD / export |

**Cấm:** invent `api/v1/cuc-tuan-tuan-duong` · fork `PatrolSessionDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · gộp sibling detail (`GAP-MOB-ACT-01/02`) · start detail pack trong task này · re-scan demo · Write MFE/native ở role SA · mock rows khi BFF OK (`GAP-MOB-REAL-02`).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios `networking.md` · android `api-client.md` · offline-sync (list = **no write queue** · GET fail → empty/error+retry · **cấm** fake 200).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol · `PatrolSessionsController` · sessions table existing |
| API downstream | `GET api/v1/patrol/sessions` · **required** `patrolType=Tuần đường` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` · path `patrol/*` |
| App | iOS `ApiClient` · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Twin | cùng resource + cùng native surface · owner slug = `cuc-tuan-tuan-duong` |
| Out of pack | GET `{id}` embed · check-ins / plan-points / journal · POST/PUT/DELETE sessions · export · tuan-kiem · ERP |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tuan-tuan-duong` → **list** · 1 màn `#sc-cuc-tuan-tuan-duong` · zones PH-01..05 |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | **chỉ** `GET patrol/sessions?patrolType=Tuần đường&search&page&pageSize=20` (Bearer) |
| Detail drill | row tap → nav-only sibling `cuc-tuan-tuan-duong-detail` · GET `{id}` **không** owner P1 form |
| Step 4b | **N/A** — reuse Signed Patrol sessions live · **cấm** `/new-endpoint` |
| Rationale | Web `PatrolRoadListPage` + BFF proxy đủ · **cấm** invent feature path |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/cuc-tuan-tuan-duong-bff-endpoints.md` · `cuc-tuan-tuan-duong-real-data.md` §B · verify `PatrolSessionsController` + `PatrolSessionDto`.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| List sessions | GET | `patrol/sessions` | `PatrolSessionsController.GetList` | **yes** · `patrolType=Tuần đường` · `page` · `pageSize=20` |
| Search / pager | GET | `patrol/sessions` | same | **yes** · `search` · page reset=1 |
| Nav / chrome | — | — | local | TopBar · empty · retry · **không** API |
| Open detail | GET | `patrol/sessions/{id}` | `GetById` | **sibling** only · **không** embed |

### Query passthrough (list)

| Param | P1 |
|-------|-----|
| `patrolType` | **required** `Tuần đường` |
| `search` | optional · submit PH-02 |
| `page` | default 1 · pager PH-05 |
| `pageSize` | **20** |
| `status` · `route` · `fromDate` · `toDate` · `audience` · `zoneOrgCode` | BE opt · **không** UI filter P1 |

### Response shape (live)

`ApiResponse<PatrolSessionPagedResult>` → `data.items[]` = `PatrolSessionDto`:

| DTO field | UI bind |
|-----------|---------|
| `id` | row key · nav detail |
| `code` | rowCode |
| `routeName` / `route` | rowRoute |
| `status` | rowStatus chip |
| `plannedDate` / `startedAt` | rowDate (ICT · `X-Timezone`) |
| `userDisplayName` / `userName` / `assigneeCode` | rowUser |
| `fromKm` / `toKm` | rowKm |
| `totalCount` / `page` / `totalPages` | pager |

### OUT slug `cuc-tuan-tuan-duong` P1

| Method | Path | Owner |
|--------|------|-------|
| POST/PUT/DELETE | `patrol/sessions*` | OUT list RO |
| GET | `patrol/sessions/{id}` · check-ins · plan-points · journal | detail / field siblings |
| Web | `web-bff/api/v1/patrol/**` | cite only |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| DTO | reuse `PatrolSessionDto` wire · **cấm** fork mobile DTO | map → list row model |
| Kit | `LinmTopBar` · `LinmSearchField` · `LinmListRow` · `LinmBadge`/`Chip` · `LinmIconButton` · `LinmEmptyChrome` · `LinmToast` | Design kit map · **cấm** LinErpListFilterBar / export FAB |
| Persist | no-parent-json-field | list **không** ghi inventory JSON · **không** queue write |
| Twin | shared_action | **cấm** duplicate screen/API fork cho `hoat-dong-tuan-tuan-duong` |
| Tab | in-screen tabs **none** | entry cuc-tuan tile · **cấm** invent segment |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | display date ICT via interceptor · **không** DATE filter form P1 | `/review-timezone-implement` | header `X-Timezone` chung |
| XCO | **xco_na** | list current-company via BE + headers · **không** View catalog GET/{id} | `/implement-view-cross-company` | — |
| SHARE | **n/a** | đọc existing Patrol sessions · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** | GET fail / empty → EmptyState + toast + retry · **cấm** mock rows | offline-sync | screen vẫn mở · `GAP-MOB-REAL-02` |
| GPS | **n/a** | — | — | field siblings |
| Camera | **n/a** | — | — | field siblings |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP listing · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | reuse GET patrol/sessions | — | **cấm** `/new-endpoint` |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T06:40:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — existing Patrol session entities |
| API shape | paged `PatrolSessionDto` scalars |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/patrol/sessions` | BE `PatrolSessionsController` + Mobile.Bff proxy | **Giữ** · app path `patrol/sessions` + `patrolType=Tuần đường` |
| Native `#sc-cuc-tuan-tuan-duong` | **chưa** (DELTA UI) | dual list kit · PH-01..05 |
| Twin `hoat-dong-tuan-tuan-duong` | same component ownership | **reuse** · **cấm** fork |
| Detail sibling | pending separate pack | row tap nav-only · **cấm** embed |
| Feature controller / invent path | **không** | **Cấm** tạo |
| Export / typed CRUD | OUT | **Cấm** P1 |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-tuan-tuan-duong` list | topbar · search · list rows · empty/error · pager | query Patrol sessions + static chrome | `PatrolSession` read-only |

### Field map (ui → dto → store)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| navBack / title | hub / Tuần đường | — | local | PH-01 |
| searchInput | Tìm mã / tuyến / người tuần | `search` | query | PH-02 · page=1 on submit |
| searchBtn | Tìm | — | reload GET | same slug |
| listHost | Danh sách | `items[]` | GET | PH-03 |
| rowCode | Mã | `code` | GET | |
| rowRoute | Tuyến | `routeName`/`route` | GET | |
| rowStatus | Trạng thái | `status` | chip | |
| rowDate | Ngày tuần | `plannedDate`/`startedAt` | ICT | |
| rowUser | Người tuần | displayName/userName/assignee | GET | |
| rowKm | KM | `fromKm`/`toKm` | GET | |
| empty/error/retry | — | — | local + reload | PH-04 · **cấm** mock |
| pager* | Trang {page}/{total} | `page`/`totalPages` | GET | PH-05 · size 20 |
| row tap | → detail | `id` | nav sibling | **không** GET embed P1 |

**Cấm** invent DTO / feature aggregate resource.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| Entry cuc-tuan tile | push `#sc-cuc-tuan-tuan-duong` | `cuc-tuan-tuan-duong` |
| Twin entry | same surface | shared_action · **cấm** enqueue twin |
| Back | pop hub | hub reuse |
| Search / pager | GET same slug | same (`GAP-MOB-ACT-07`) |
| Row tap | nav-only → `cuc-tuan-tuan-duong-detail` | sibling · **không** start trong pack list |
| Export / CRUD | **none** | OUT |

**Cấm** nav stub giả màn detail embed · **cấm** `UIAlert` / `AlertDialog` / `window.alert`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-MOB-BFF-01 | **không** hàng mới — GET `patrol/sessions` live đủ |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock rows khi BFF OK · fail→empty+retry |
| GAP-MOB-ACT-01/02 | **none** child form trên slug · detail = sibling |
| GAP-MOB-ACT-05 | Kit reuse · **cấm** LinErpListFilterBar / export FAB |
| GAP-MOB-ACT-06 | Detail sibling **không** start trong task list |
| GAP-MOB-ACT-07 | Search/pager cùng slug · **không** enqueue |
| GAP-DES-DEMO-RESCAN-01 | Design closed · SA **cấm** re-scan |
| GAP-SA-STORE-01 | **cấm** localhost/LAN listing · family `1` **cấm** iPad |
| Twin ownership | PO closed · shared_action reuse |
| Step 4b / T-BE-* | **N/A** |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CucTuanTuanDuong/*` (hoặc Patrol/RoadList) | `presentation/feature/cuctuantuanduong/*` |
| Use case | `FetchPatrolRoadSessionsUseCase` | same |
| Repo | Patrol sessions repo → `GET patrol/sessions` | same |
| State | items · search · page · totalPages · loading · error | same |
| DI | `AppContainer` wire VM | Hilt ViewModel |
| Shell | cuc-tuan tile → push list · twin reuse | same |
| Offline | appear: try GET → fail/empty → EmptyState+retry · **cấm** demo mock | same |

**Cấm** WebView HTML · watermark Gói · device label · hardcode production thay live khi GET OK.

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| Next | `/agent-team-lead-mobile` · `task/cuc-tuan-tuan-duong.md` |
| Must | dual iOS+Android · GET bind §B · twin reuse · pager 20 · empty/error+retry · nav detail sibling only |
| Must not | invent API · ERP · mfeStdUrl · embed detail · CRUD/export · mock rows · Step 4b |
| Artifacts | `be/solution-discovery.md` · `handoff/sa-compact.md` |
| solution_confirm | **approve** |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-duong-sa-20261119 |
| bffContentHash | sha256:patrol-sessions-proxy-20261118 |
| taskId | `task_0b0ff9a4` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
