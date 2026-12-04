# SA — Solution — cuc-tuan-tuan-kiem-detail (mobile sheet · Chi tiết phát hiện)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| title | [Mobile] [Cục] -> Chi tiết phát hiện tuần kiểm |
| this role | `sa` · `/agent-sa-mobile` |
| status | **confirmed** |
| solution_confirm | **approve** (`autoApprove=ON` · `task_b0d2b6f3`) |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **sheet** push `#sc-cuc-tuan-tuan-kiem-detail` `DES-MOB-PATROL-INSPECT-DETAIL` · PH-10 · **cấm** Kind A–G web / Lin* form / Report / `mfeStdUrl` |
| domain | **Patrol** · `PatrolFindingsController.GetById` · **cấm** invent `api/v1/cuc-tuan-tuan-kiem-detail` / `CucTuanTuanKiemDetailController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · `be_repo_confirm` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-cuc-tuan-tuan-kiem-detail` · `handoff/design-compact.md` · `task_8b7188a3` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_1de4bf04` · AC-CTTKD-01..10 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-kiem-detail-control-hint.md` · `cuc-tuan-tuan-kiem-detail-bff-endpoints.md` · `cuc-tuan-tuan-kiem-detail-action-tree.md` · `cuc-tuan-tuan-kiem-detail-real-data.md` · contentHash `sha256:cttkd-detail-analy-20261119-024147` · bffContentHash `sha256:patrol-findings-getbyid-20261119` |
| twin | `hoat-dong-tuan-tuan-kiem-detail` = **shared_action reuse** same surface · pending_confirm · **cấm** fork DTO / auto-start twin |
| parent | list `cuc-tuan-tuan-kiem` row → `patrolInspectDetailPath` · back pop list |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` · skillVersion `2026.11.18.1` · rulesVersion `2026.11.15.2` |
| requestSource | run packet `task_b0d2b6f3` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_b0d2b6f3` |
| confirmedBy | agent autoApprove · `task_b0d2b6f3` |
| updatedAt | `2026-11-19T03:00:00.000Z` |
| thisAction | **Sheet RO detail** `#sc-cuc-tuan-tuan-kiem-detail` only · GET `patrol/findings/{id}` · hide-null 11 fields · empty/error+retry · auth gate · back → list · **cấm** write/recheck/export/pinMap/embed list |

**Cấm:** invent `api/v1/cuc-tuan-tuan-kiem-detail` · fork `PatrolFindingDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · gộp sibling list (`GAP-MOB-ACT-01/02`) · start twin pack trong task này · re-scan demo · Write MFE/native ở role SA · mock detail khi BFF OK (`GAP-MOB-REAL-02`) · POST/PUT/DELETE / recheck trên slug · filler `—` khi null (hide-null HARD).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios `networking.md` · android `api-client.md` · offline-sync (sheet = **no write queue** · GET fail → empty/error+retry · **cấm** fake 200).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol · `PatrolFindingsController` · existing tables · **không** bảng mới |
| API downstream | `GET api/v1/patrol/findings/{id}` · `[HttpGet("{id:guid}")]` live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` · path `patrol/*` |
| App | iOS `ApiClient` · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Twin | cùng resource + cùng native surface · owner slug = `cuc-tuan-tuan-kiem-detail` |
| Out of pack | POST/PUT/DELETE findings · recheck · feedback · assign · list GET · export · pinMap · ERP · invent feature path |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tuan-tuan-kiem-detail` → **sheet** · 1 màn `#sc-cuc-tuan-tuan-kiem-detail` · zone PH-10 |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET patrol/findings/{id}` (Bearer) · path `:id` Guid · decodeURIComponent · trim · thiếu id → **không** GET · show emptyMiss |
| FormPattern | **N/A** — sheet RO · no submit |
| Entry | list `cuc-tuan-tuan-kiem` / twin list row → nav-only · **không** embed list |
| Back | pop → `patrolInspectListBase` (`/cuc/tuan/tuan-kiem` \| twin) |
| Step 4b | **N/A** — reuse Signed `GetById` live · **cấm** `/new-endpoint` |
| Rationale | Web `PatrolInspectDetailPage` + BFF proxy đủ · **cấm** invent feature path |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/cuc-tuan-tuan-kiem-detail-bff-endpoints.md` · `cuc-tuan-tuan-kiem-detail-real-data.md` §B · verify `PatrolFindingsController.GetById`.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| Detail load | GET | `patrol/findings/{id}` | `PatrolFindingsController.GetById` | **yes** · Guid id |
| Retry | GET | `patrol/findings/{id}` | same | **yes** · empty/error UI |
| Auth gate | — | — | local | `hasAccessToken` · **không** API |
| Nav back | — | — | local nav | list base · **không** API |

### Path params

| Param | P1 |
|-------|-----|
| `id` | Guid finding id từ list row / deep link · URL decode + trim · thiếu → **không** GET |

### Response shape (live · hide-null)

| Wire | UI bind |
|------|---------|
| `PatrolFindingDto.id` | path key |
| `code` | field.code |
| `findingKind` | field.findingKind |
| `status` | field.status (raw display) |
| `hangMuc` | field.hangMuc |
| `kmFrom` / `kmTo` | field.km derived (+ `sessionRoute` context) |
| `side` | field.side |
| `scope` | field.scope |
| `source` | field.source |
| `sessionRoute` | field.sessionRoute |
| `dueAt` | field.dueAt ICT (`X-Timezone`) |
| `description` | field.description |

**Hide-null HARD:** null/empty/blank → **không** render field · **cấm** invent `—` filler.

### OUT slug `cuc-tuan-tuan-kiem-detail` P1

| Method | Path | Owner |
|--------|------|-------|
| POST/PUT/DELETE | `patrol/findings*` · recheck · feedback · assign | OUT sheet RO |
| GET | `patrol/findings` (list) | sibling list `cuc-tuan-tuan-kiem` |
| GET | `patrol/sessions*` · journal | list siblings |
| Web | `web-bff/api/v1/patrol/**` | cite only |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` interceptor |
| DTO | reuse `PatrolFindingDto` · **cấm** fork | map → detail field model |
| Kit | `LinmTopBar` · DetailField RO · `LinmEmptyChrome` · `LinmToast` · retry Button · Progress | Design kit · **cấm** LinErp form / export FAB / map |
| Persist | no-parent-json-field | sheet **không** ghi inventory JSON · **không** queue write |
| Twin | shared_action | **cấm** duplicate screen/API fork cho `hoat-dong-tuan-tuan-kiem-detail` |
| Tab | in-screen tabs **none** | map **none** · pinMap OUT |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | display `dueAt` ICT via interceptor · **không** DATE filter form | `/review-timezone-implement` | header `X-Timezone` chung |
| XCO | **xco_na** | detail current-company via BE + headers · **không** View catalog GET/{id} | `/implement-view-cross-company` | — |
| SHARE | **n/a** | đọc existing PatrolFinding · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** | GET fail / 404 / null → EmptyChrome + toast + retry · **cấm** mock detail | offline-sync | screen vẫn mở · `GAP-MOB-REAL-02` |
| GPS | **n/a** | — | — | field siblings / map OUT |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên sheet | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP listing · family `1` **cấm** iPad claim |
| Step 4b | **N/A** | reuse GET `patrol/findings/{id}` | — | **cấm** `/new-endpoint` |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T03:00:00.000Z`.

---

## Persist gate (no-parent-json-field)

| Concern | Decision |
|---------|----------|
| Write queue | **none** — sheet RO |
| Local cache | optional last-good GET for offline display · **không** invent fields · miss → emptyMiss |
| Parent JSON | **cấm** embed list inventory / findings array vào detail payload |

---

## Dual native surfaces (P1)

| Surface | Zone | Bind |
|---------|------|------|
| TopBar | NAV | title `Chi tiết phát hiện` · Back `#i-chevron-left` |
| Fields | FIELDS | 11 DetailField RO · hide-null · km derived · dueAt ICT |
| Loading | LOADING | `Đang tải…` |
| Empty / Error | EMPTY | `Không tìm thấy phát hiện.` · toast `Không tải được dữ liệu tuần kiểm.` · `Thử lại` |
| Map | — | **none** · pinMap OUT |

Chrome labels iOS = Android (VN) · design dual proto · `data-testid=cuc-tuan-tuan-kiem-detail`.

---

## Task hints → team-lead (ids only · TL expands)

| Id | Scope |
|----|-------|
| T-IOS-CTTKD-01 | Sheet screen · ApiClient GET · hide-null · empty/retry · back |
| T-AND-CTTKD-01 | Same dual · Retrofit GET · same chrome |
| T-SHARED-CTTKD-01 | Twin reuse same VC/Activity · **cấm** fork |
| T-BE-* | **n/a** — Step 4b N/A |

---

## DoR / DoD

| Gate | Status |
|------|--------|
| Prior data_analy / po / design confirmed + compact | **PASS** |
| BFF path cited · no invent | **PASS** |
| Offline / GPS gates decided | **PASS** (offline no-write · GPS n/a) |
| solution_confirm | **approve** (autoApprove) |
| sa-compact written ≤5KB | **PASS** |
| Write MFE/native / Step 4b / e2e | **cấm** this role |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T03:00:00.000Z` |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-sa-solution-20261119-030000 |
| priorDesignHash | sha256:cttkd-detail-design-20261119-025500 |
| priorAnalyHash | sha256:cttkd-detail-analy-20261119-024147 |
| bffContentHash | sha256:patrol-findings-getbyid-20261119 |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` |
| taskId | `task_b0d2b6f3` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
