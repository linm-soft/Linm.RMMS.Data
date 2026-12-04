# SA — Solution — cuc-tuan-tuan-kiem (mobile list · Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem` |
| title | [Mobile] [Cục] -> Tuần kiểm |
| this role | `sa` · `/agent-sa-mobile` |
| status | **confirmed** |
| solution_confirm | **approve** (`autoApprove=ON` · `task_d6559b25`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** push `#sc-cuc-tuan-tuan-kiem` `DES-MOB-CTTK` · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| domain | **Patrol** sessions + findings + reviewed-journal-lines · `patrolType=Tuần kiểm` · **cấm** invent `api/v1/cuc-tuan-tuan-kiem` / `CucTuanTuanKiemController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · `be_repo_confirm` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-cuc-tuan-tuan-kiem` · `handoff/design-compact.md` · `task_8e3dd5cf` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_d85dab9f` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-kiem-control-hint.md` · `cuc-tuan-tuan-kiem-bff-endpoints.md` · `cuc-tuan-tuan-kiem-action-tree.md` · `cuc-tuan-tuan-kiem-real-data.md` · contentHash `control-hint-20261119` · bffContentHash `sha256:patrol-findings-sessions-proxy-20261119` |
| twin | `hoat-dong-tuan-tuan-kiem` = **shared_action reuse** · **cấm** fork / re-enqueue twin |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_d6559b25` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_d6559b25` |
| confirmedBy | agent autoApprove · `task_d6559b25` |
| updatedAt | `2026-11-19T02:17:00.000Z` |
| thisAction | **List Tuần kiểm** `#sc-cuc-tuan-tuan-kiem` only · session gate · GET sessions + findings + reviewed-journal-lines · client haystack · pager size 20 · finding tap nav sibling detail · **cấm** embed detail / CRUD / export / findings-without-session |

**Cấm:** invent `api/v1/cuc-tuan-tuan-kiem` · fork `PatrolFindingDto` / `PatrolSessionDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · gộp sibling detail (`GAP-MOB-ACT-01/02`) · start detail pack trong task này · re-scan demo · Write MFE/native ở role SA · mock rows khi BFF OK (`GAP-MOB-REAL-02`) · GET findings thiếu `sessionId`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios `networking.md` · android `api-client.md` · offline-sync (list = **no write queue** · GET fail → empty/error+retry · **cấm** fake 200).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol · `PatrolSessionsController` · `PatrolFindingsController` · existing tables |
| API downstream | `GET api/v1/patrol/sessions` · `GET api/v1/patrol/findings` · `GET api/v1/patrol/sessions/{id}/reviewed-journal-lines` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` · path `patrol/*` |
| App | iOS `ApiClient` · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Twin | cùng resource + cùng native surface · owner slug = `cuc-tuan-tuan-kiem` |
| Out of pack | POST/PUT/DELETE findings/sessions · export · findings GET without sessionId · ERP · invent feature path |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tuan-tuan-kiem` → **list** · 1 màn `#sc-cuc-tuan-tuan-kiem` · zones PH-00..05 |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET patrol/sessions?patrolType=Tuần kiểm` · `GET patrol/findings?sessionId=` · `GET patrol/sessions/{sessionId}/reviewed-journal-lines` (Bearer) |
| Session gate | **HARD** — **cấm** findings GET khi chưa có `sessionId` · show needSession |
| Detail drill | finding row tap → nav-only sibling `cuc-tuan-tuan-kiem-detail` · GET `{id}` **không** owner P1 form · journal **static** |
| Step 4b | **N/A** — reuse Signed Patrol live · **cấm** `/new-endpoint` |
| Rationale | Web `PatrolInspectListPage` + BFF proxy đủ · **cấm** invent feature path |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/cuc-tuan-tuan-kiem-bff-endpoints.md` · `cuc-tuan-tuan-kiem-real-data.md` §B · verify `PatrolSessionsController` + `PatrolFindingsController`.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| Picker sessions | GET | `patrol/sessions` | `PatrolSessionsController.GetList` | **yes** · `patrolType=Tuần kiểm` · page · pageSize=50 |
| List findings | GET | `patrol/findings` | `PatrolFindingsController.GetList` | **yes** · `sessionId` **required** · page · pageSize=20 |
| Journal lines | GET | `patrol/sessions/{sessionId}/reviewed-journal-lines` | sessions reviewed lines | **yes** · PH-03 static |
| Search / pager | GET | `patrol/findings` | same | **yes** · client haystack PH-02 · pager PH-05 · page reset=1 on search |
| Nav / chrome | — | — | local | TopBar · needSession · empty · retry · **không** API |
| Open detail | GET | `patrol/findings/{id}` | `GetById` | **sibling** only · **không** embed |

### Query passthrough

| Path | Param | P1 |
|------|-------|-----|
| `patrol/sessions` | `patrolType` | **required** `Tuần kiểm` |
| `patrol/sessions` | `page` / `pageSize` | picker · pageSize **50** |
| `patrol/findings` | `sessionId` | **required** · session gate |
| `patrol/findings` | `page` / `pageSize` | default page=1 · pageSize **20** |
| `patrol/findings` | search server | **không** P1 — client haystack on loaded page/items |
| `…/reviewed-journal-lines` | path `sessionId` | required |

### Response shape (live)

| Wire | UI bind |
|------|---------|
| `PatrolSessionDto.id` | picker value · sessionId gate |
| `code` · `routeName`/`route` · `plannedDate`/`startedAt` | picker label |
| `PatrolFindingDto.id` | row key · nav detail |
| `code` | rowCode |
| `hangMuc` / `findingKind` | rowHangMuc / rowKind |
| `status` | rowStatus chip |
| `kmFrom` / `kmTo` / `sessionRoute` | rowKm |
| `dueAt` | rowDue (ICT · `X-Timezone`) |
| `totalCount` / `page` / `totalPages` | pager (findings) |
| `PatrolJournalLineDto.id` | journal row key |
| `kind` / `narrative` / `review` / `at` / `kmText` | journal fields |

### OUT slug `cuc-tuan-tuan-kiem` P1

| Method | Path | Owner |
|--------|------|-------|
| POST/PUT/DELETE | `patrol/findings*` · recheck · feedback · assign | OUT list RO |
| POST/PUT/DELETE | `patrol/sessions*` · book-sign | OUT · field/hub siblings |
| GET | `patrol/findings` **không** sessionId | **cấm** surface này |
| GET | `patrol/findings/{id}` embed | detail sibling only |
| Web | `web-bff/api/v1/patrol/**` | cite only |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| DTO | reuse `PatrolSessionDto` · `PatrolFindingDto` · journal line wire · **cấm** fork | map → list/journal row model |
| Kit | `LinmTopBar` · `LinmSelect`/`Picker` · `LinmSearchField` · `LinmListRow` · `LinmBadge`/`Chip` · `LinmIconButton` · `LinmEmptyChrome` · `LinmToast` | Design kit map · **cấm** LinErpListFilterBar / export FAB |
| Persist | no-parent-json-field | list **không** ghi inventory JSON · **không** queue write |
| Twin | shared_action | **cấm** duplicate screen/API fork cho `hoat-dong-tuan-tuan-kiem` |
| Tab | in-screen tabs **none** | entry cuc-tuan tile · **cấm** invent segment |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | display dueAt / at ICT via interceptor · **không** DATE filter form P1 | `/review-timezone-implement` | header `X-Timezone` chung |
| XCO | **xco_na** | list current-company via BE + headers · **không** View catalog GET/{id} | `/implement-view-cross-company` | — |
| SHARE | **n/a** | đọc existing Patrol entities · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** | GET fail / empty → EmptyState + toast + retry · **cấm** mock rows | offline-sync | screen vẫn mở · `GAP-MOB-REAL-02` |
| GPS | **n/a** | — | — | field siblings |
| Camera | **n/a** | — | — | field siblings |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP listing · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | reuse GET patrol sessions/findings/journal | — | **cấm** `/new-endpoint` |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T02:17:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — existing Patrol session/finding/journal entities |
| API shape | paged sessions + findings + journal line scalars |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/patrol/sessions` | BE + Mobile.Bff proxy | **Giữ** · `patrolType=Tuần kiểm` · picker pageSize 50 |
| `GET …/patrol/findings` | BE + Mobile.Bff proxy | **Giữ** · `sessionId` required · pageSize 20 |
| `GET …/reviewed-journal-lines` | BE + Mobile.Bff proxy | **Giữ** · PH-03 static |
| Native `#sc-cuc-tuan-tuan-kiem` | **chưa** (DELTA UI) | dual list kit · PH-00..05 · session gate |
| Twin `hoat-dong-tuan-tuan-kiem` | same component ownership | **reuse** · **cấm** fork |
| Detail sibling | pending separate pack | finding tap nav-only · **cấm** embed |
| Feature controller / invent path | **không** | **Cấm** tạo |
| Export / typed CRUD | OUT | **Cấm** P1 |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-tuan-tuan-kiem` list | topbar · session picker · search · findings · journal · empty/error · pager | query Patrol + static chrome | `PatrolSession` / `PatrolFinding` / journal RO |

### Field map (ui → dto → store)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| navBack / title | hub / Tuần kiểm | — | local | PH-00 |
| sessionPicker | Phiên tuần kiểm | `PatrolSessionDto` | GET sessions | PH-01 · auto-select nếu 1 · gate |
| searchInput | Tìm mã / hạng mục / loại | client haystack | local filter | PH-02 · gated · page=1 |
| searchBtn | Tìm | — | filter + page=1 | same slug |
| listHost | Phát hiện | `items[]` findings | GET | PH-02 · sessionId required |
| rowCode | Mã | `code` | GET | |
| rowHangMuc | Hạng mục | `hangMuc` | GET | |
| rowKind | Loại | `findingKind` | chip | |
| rowStatus | Status | `status` | chip | |
| rowKm | KM | `kmFrom`/`kmTo`/`sessionRoute` | GET | |
| rowDue | Hạn xử lý | `dueAt` | ICT | |
| journalHost | Nhật ký đã duyệt | journal lines | GET | PH-03 · **static** · no tap detail P1 |
| need/empty/error/retry | copies | — | local + reload | PH-04 · **cấm** mock |
| pager* | Trang {page}/{total} | `page`/`totalPages` | GET findings | PH-05 · size 20 |
| finding row tap | → detail | `id` | nav sibling | **không** GET embed P1 |

**Cấm** invent DTO / feature aggregate resource.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| Entry cuc-tuan tile | push `#sc-cuc-tuan-tuan-kiem` | `cuc-tuan-tuan-kiem` |
| Twin entry | same surface | shared_action · **cấm** enqueue twin |
| Back | pop hub | hub reuse (`cuc-tuan`) |
| Session change | clear findings/journal · reload GET gated | same |
| Search / pager | client haystack + GET page same slug | same (`GAP-MOB-ACT-07`) |
| Finding row tap | nav-only → `cuc-tuan-tuan-kiem-detail` | sibling · **không** start trong pack list |
| Journal row | **static** · no nav P1 | same |
| Export / CRUD | **none** | OUT |

**Cấm** nav stub giả màn detail embed · **cấm** `UIAlert` / `AlertDialog` / `window.alert`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-MOB-BFF-01 | **không** hàng mới — GET sessions + findings + reviewed-journal-lines live đủ |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock rows khi BFF OK · fail→empty+retry |
| GAP-MOB-ACT-01/02 | **none** child form trên slug · detail = sibling |
| GAP-MOB-ACT-05 | Kit reuse · **cấm** LinErpListFilterBar / export FAB |
| GAP-MOB-ACT-06 | Detail sibling **không** start trong task list |
| GAP-MOB-ACT-07 | Search/pager cùng slug · **không** enqueue |
| SESSION-01 | session gate HARD · needSession khi thiếu sessionId |
| GAP-DES-DEMO-RESCAN-01 | Design closed · SA **cấm** re-scan |
| GAP-SA-STORE-01 | **cấm** localhost/LAN listing · family `1` **cấm** iPad |
| Twin ownership | PO closed · shared_action reuse |
| Step 4b / T-BE-* | **N/A** |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CucTuanTuanKiem/*` (hoặc Patrol/InspectList) | `presentation/feature/cuctuantuankiem/*` |
| Use case | `FetchPatrolInspectSessionsUseCase` · `FetchPatrolFindingsUseCase` · `FetchReviewedJournalLinesUseCase` | same |
| Repo | Patrol sessions/findings/journal → BFF `patrol/*` | same |
| State | sessionId · sessions · findings · journal · search · page · totalPages · loading · error · needSession | same |
| DI | `AppContainer` wire VM | Hilt ViewModel |
| Shell | cuc-tuan tile → push list · twin reuse | same |
| Offline | appear: try GET sessions → pick → findings+journal · fail/empty → EmptyState+retry · **cấm** demo mock | same |

**Cấm** WebView HTML · watermark Gói · device label · hardcode production thay live khi GET OK.

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| Next | `/agent-team-lead-mobile` · `task/cuc-tuan-tuan-kiem.md` |
| Must | dual iOS+Android · GET bind §B · session gate · twin reuse · pager 20 · empty/error+retry · nav detail sibling only · journal static |
| Must not | invent API · ERP · mfeStdUrl · findings-without-session · embed detail · CRUD/export · mock rows · Step 4b |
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
| generatedAt | `2026-11-19T02:17:00.000Z` |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-sa-20261119 |
| bffContentHash | sha256:patrol-findings-sessions-proxy-20261119 |
| taskId | `task_d6559b25` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
