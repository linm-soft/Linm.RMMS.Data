# SA — Solution — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Mobile] [Cục] → Chi tiết tuyến (mạng lưới) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_cd50b533`) |
| changeScope | `new_page` (native dual · web NetDetailPage live RO) |
| packKind | **`sheet`** |
| stack | `native_dual` |
| Feature Kind | **sheet detail RO** · `DES-MOB-CUC-NET-DETAIL` · `#sc-cuc-mang-luoi-detail` · **cấm** write / list / export trên slug |
| thisAction | **Chi tiết tuyến** only · entry list `cuc-mang-luoi` row → `netDetail(id)` · **cấm** gộp list/search/write (`GAP-MOB-ACT-02`) |
| domain | Integration · `RoadRoutesController` · entity `RoadRouteEntity` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` **approve** · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` **approve** |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` **approve** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadRoutesMobileController.GetById` |
| prior · design | **confirmed** · dual reviewUrl · `real_view_parity=v1` · `task_e3e789c1` · compact `handoff/design-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `task_9e2ce60a` · compact `handoff/po-compact.md` |
| prior · data_analy | **confirmed** · control-hint · real-data · bff-endpoints · action-tree · contentHash `sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9` · compact `handoff/data_analy-compact.md` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA (sau Dev) · **cấm** `yarn e2e*` / `yarn start:std` / `mfeStdUrl` / Step 4b / migration ở role SA |
| versionGate | `ok` |
| taskId | `task_cd50b533` |
| confirmedBy | agent autoApprove · `task_cd50b533` |
| updatedAt | `2026-11-18T17:29:49.000Z` |

**Cấm:** invent path khác `integration/road-routes/{id}` · invent write/list/search/init trên slug detail · fork DTO · assume bảng mới · app gọi `:500x` / `:5101` · ERP.* · `mfeStdUrl` · parent `*Json` · localhost / LAN IP trong solution (`GAP-SA-STORE-01`) · Write MFE/native ở role SA · Step 4b / migration / e2e · re-scan demo (hash skip).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety · typography-web-mobile · tab-index-analy-review.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| Domain | Integration · `RoadRoutesController` GET `{id:guid}` |
| API downstream | `api/v1/integration/road-routes/{id}` · DTO scalars `code` · `name` · `routeKind` · `roadClass` · `parentCode`/`parentName` · `notes` |
| Models / DTO | reuse existing RoadRoute detail DTO · **cấm** fork mobile-only shape |
| Persistence | `RoadRouteEntity` **đã có** · migration **none** · Step 4b **N/A** |
| BFF mobile | `RoadRoutesMobileController.GetById` → forward domain GET · **cấm** invent controller/path |
| Web peer | `/cuc/mang-luoi/:id` · `NetDetailPage` · `phNetEndpoint.fetchById` — cùng resource |
| App | iOS SwiftUI + Android Compose · `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Entry | list `cuc-mang-luoi` row id → push `#sc-cuc-mang-luoi-detail` |
| GPS | **n/a** — không request / bind |
| Camera | **n/a** |
| Offline | RO detail · **không** enqueue write · miss/network → EmptyChrome + `btnRetry` re-GET · optional last-good cache **không** bắt buộc P1 |
| Push | **n/a** · deep link `targetUrl` nếu có = mở detail(id) cùng GET |
| Sibling | list owner `cuc-mang-luoi` · **cấm** re-own list/search/write |
| Out of pack | POST/PUT/DELETE · list/search/init-data · export · map · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-mang-luoi-detail` → sheet detail RO · `DES-MOB-CUC-NET-DETAIL` · `PH-10` |
| App path | `GET integration/road-routes/{id}` |
| Downstream | `GET api/v1/integration/road-routes/{id}` |
| Dedicated Mobile.Bff | **có sẵn** `RoadRoutesMobileController.GetById` · **cấm invent** alternate |
| Step 4b / migration | **N/A** — endpoint + entity live |
| Rationale | DA BFF table + URL-MAP + web peer đã live · RO only |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `RoadRoutesMobileController` | forward only · **cấm** DbContext trên BFF |
| HTTP app | ApiClient / repository | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | JWT + `X-Company-Id` |
| Kit | `LinmTopBar` · `LinmDetailField` · EmptyChrome · Toast · Progress | typography label 13 / value ≥16 · empty string → `—` |
| Tabs | `tabs: none` · **cấm** invent tab (`GAP-TAB-01`) |
| Store | không claim GPS/camera/account-delete mới trên slug | **cấm** localhost / LAN · family `1` **cấm** iPad listing claim (`GAP-SA-STORE-01`) |
| Persist | scalars only | **cấm** parent JSON (`GAP-SA-JSON-01/02`) |

---

## 2. Form data analysis

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| `#sc-cuc-mang-luoi-detail` · View (RO) | code · name · routeKind · roadClass · parent (cond) · notes (cond) | master (read) | `RoadRouteEntity` | **none** — **cấm** demoItems / hardcode |
| Empty / Retry / Loading / Toast | emptyMiss · btnRetry · loading · toast | derived UI | — | local copy / API message |
| Nav | title · navBack | local | — | pop → list |

controlHint → API: toàn bộ **Text (RO)** → scalar GET DTO · **không** Dropdown/SearchInput trên detail · **cấm** invent init-data.

---

## 3. API catalog

Base app: `{BffBase}/mobile-bff/api/v1` · Base domain: `api/v1/`

### API-01: GET /api/v1/integration/road-routes/{id}

| | |
|--|--|
| Purpose | Load chi tiết 1 tuyến theo Guid id (sheet RO) |
| Permission | JWT authenticated · Integration road-routes read (reuse web) |
| Tenant | `X-Company-Id` · companyCode từ session |
| Request | path `id:guid` (URL encode) · **không** body |
| Response | DTO: `code` · `name` · `routeKind` · `roadClass` · `parentCode` · `parentName` · `notes` (+ fields BE có sẵn; UI P1 chỉ bind §B) |
| Errors | 401 → login `next=/cuc/mang-luoi` · 404/null → emptyMiss + retry · 5xx/network → toast + empty + retry · 422 n/a (no write) |
| Form surfaces | view only (`#sc-cuc-mang-luoi-detail`) · Retry = same GET |
| Field map | `code`→`code` · `name`→`name` · `routeKind`→`routeKind` · `roadClass`→`roadClass` · `parent`→`parentCode`/`parentName` (hide nếu cả trống) · `notes`→`notes` (hide nếu trống) · empty string UI → `—` |
| **gates.tz** | n/a — không DateTime filter/form |
| **gates.xco** | get_only — đọc theo id + tenant header |
| **gates.shared** | inherit entity SHARE (RoadRoute) — **không** đổi quyết định |
| **Context docs** | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-mang-luoi-detail.md` |
| **Demo HTML** | N/A mobile · peer web NetDetailPage `PH-10` · zone `#sc-cuc-mang-luoi-detail` |
| **Demo JSON** | **cấm** — bind API thật |
| **data-import** | n/a (không Excel trên detail) |
| Sample | 1 row Guid từ list `cuc-mang-luoi` |
| Migration | **none** |

**OUT slug (owner khác):** GET list/search/init · POST/PUT/DELETE — **cấm** bind trên detail P1.

---

## 4. BFF vs API · tenant

| Decision | Value |
|----------|-------|
| App → BFF | `GET integration/road-routes/{id}` |
| BFF → Domain | `GET api/v1/integration/road-routes/{id}` |
| New BFF endpoint | **không** |
| x-company-id | bắt buộc trên mọi call (session) |
| Mobile-only API | **cấm** nếu web đã live (đã live) |

---

## 5. Data model / EF

| Entity | Columns (UI bind) | Migration |
|--------|-------------------|-----------|
| `RoadRouteEntity` | code · name · routeKind · roadClass · parent* · notes | **none** — đã có |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a (header scalars only) |
| API shape | scalars on header · **không** `lines:[]` trên detail P1 |

---

## 5b. Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | — | `/review-timezone-implement` | không datetime UI |
| XCO | **get_only** | API-01 view | `/implement-view-cross-company` | read + tenant |
| SHARE | **inherit** | `RoadRouteEntity` | `/implement-shared-table` | không đổi SHARE entity |

autoApprove=ON → gates **confirmed** cùng `solution_confirm`.

---

## 6. Gaps / mobile

| Gap | Decision |
|-----|----------|
| Offline | RO · empty + retry · không write queue |
| GPS / camera | n/a |
| Push targetUrl | optional deep link → same GET |
| GAP-MOB-BFF-01 | **none** — GetById live |
| Store | không permission mới · PrivacyInfo/Play **không** claim mới trên slug |

## 7. Risks / unknowns

- none (Design confirmed · UNCLEAR none · BFF path verified analy)

---

## Confirm

`solution_confirm` = **approve** (autoApprove=ON · `task_cd50b533`) · **cấm** Dev trước confirmed — **PASS**.

---

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-mang-luoi-detail` · `sheet` |
| phase_from / phase_to | sa → team_lead |
| STATUS | solution **confirmed** |
| API ids | **API-01** only |
| Form↔API | View RO ↔ GET by id · Retry = GET · **OUT** write/list |
| Gates | TZ=n/a · XCO=get_only · SHARE=inherit |
| Context · Demo · data-import | CTX path · demo N/A · DI n/a |
| Migrations | **none** · Step 4b **N/A** |
| Screens / Pattern / devSlash | `#sc-cuc-mang-luoi-detail` · Sheet detail RO · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | peerStdUrl= — · dual reviewUrl iOS/Android `#sc-cuc-mang-luoi-detail` |
| Open questions | none |
| Next | `/agent-team-lead` · **cấm** start trong task này (GAP-PKT-ROLE-01) |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:29:49.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-mang-luoi-detail-sa-solution-20261118 |
| analyContentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
