# SA — Solution — cuc-nghiem-thu-danh-sach (mobile list · Cục nghiệm thu)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| title | [Mobile] Nghiệm thu — danh sách |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_887d50e1`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list RO** `#sc-cuc-nghiem-thu-danh-sach` · search · cards · pager · **cấm** Kind B / FAB / typed CRUD |
| formPattern | N/A (list RO · FormMode none) |
| domain | **Patrol** · `NghiemThuController` · **cấm** invent `api/v1/nghiem-thu` root / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **catch-all** MobileApiProxy · **cấm** invent NT controller |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-nghiem-thu-danh-sach` · `handoff/design-compact.md` · `task_ea4e7af0` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_55b3d3ce` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-nghiem-thu-danh-sach-*.md` · contentHash `sha256:5a79ecf10d966ec2…` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_887d50e1` |
| confirmedBy | agent autoApprove · `task_887d50e1` |
| updatedAt | `2026-11-19T04:00:00.000Z` |
| thisAction | **List RO** `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05 · GET `patrol/nghiem-thu` (?search&page&pageSize=20) · cards code/route/status/result/km · empty/error/retry · pager · **cấm** Kind B / export / FAB / GET `{id}` on list |

**Cấm:** invent path · typed CRUD · GET `{id}` / init-data / files trên list · Kind B status/result filter · export · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` trực tiếp · DbContext trên BFF · `demoItems` SSOT · Step 4b / migration / e2e / build ở SA · Write MFE/native.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync (list = error+retry · **cấm** fake 200 / hardcode list).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` |
| API downstream | `GET api/v1/patrol/nghiem-thu` · query `search` · `page` · `pageSize` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · catch-all MobileApiProxy → `ApiBase` forward `patrol/nghiem-thu/**` · **cấm** dedicated NT controller |
| App | iOS/Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix · `GET patrol/nghiem-thu` |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | GET `{id}` · init-data · POST/PUT/DELETE · files · Kind B filters · map pin |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-nghiem-thu-danh-sach` **owns** `/cuc/nghiem-thu/danh-sach` · list RO · 1 màn `#sc-cuc-nghiem-thu-danh-sach` |
| Peer web | `AcceptListPage` · same resource · mobile = `mobile-bff` |
| App prefix | `mobile-bff/api/v1` |
| App paths P1 | `GET patrol/nghiem-thu?search&page&pageSize=20` |
| Twin | `hoat-dong-nghiem-thu-danh-sach` = **shared_action reuse** · **cấm** fork chrome/API |
| Step 4b | **N/A** — live Signed · không BE align delta · **cấm** `/new-endpoint` |
| Rationale | Live Patrol NT list đủ bind search + cards + pager · **cấm** invent list API |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | MobileApiProxy catch-all | **cấm** invent `NghiemThuMobileController` / `CucNghiemThuController` |
| BE HTTP | `NghiemThuController` GET list | live path per bff table |
| Response DTO | NT list item · `id` · `code` · `route` · `status` · `resultCode` · `kmFrom`/`kmTo` | reuse · **cấm** fork mobile DTO |
| Labels | LOOKUP `ACCEPT_LOOKUP_STATIC` · `accept.title` · chainage helper | **cấm** invent catalog keys |
| HTTP app | repository / use-case via BFF | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers · guest → login |
| Demo fallback | **không** re-scan demo · fail → error+retry · **cấm** `demoItems` |
| Kit chrome | TopBar · Search · List cards · Chip · EmptyChrome · Pagination · Back | Design dual PH-01..05 |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| NT list | `GET patrol/nghiem-thu` | catch-all | `NghiemThuController` GET | **PASS** |
| Search submit | same | same | same · `search` + page=1 | **PASS** · PH-02 |
| Pager | same | same | same · `page` / `pageSize=20` | **PASS** · PH-05 |
| Retry | same | same | same | **PASS** · PH-04 |
| Auth gate | — | — | local `hasAccessToken` | **không** API |
| Nav back | — | — | local → hub `cuc-nghiem-thu` | **không** API |
| Row → detail | — | — | nav sibling | GET `{id}` trên **detail** slug |
| GET `{id}` / init-data / CRUD / files | — | — | live domain | **OUT** list P1 |

### Query params (P1 UI)

| Param | Value |
|-------|-------|
| `search` | trim draft · optional |
| `page` | 1..N |
| `pageSize` | **20** (web `PAGE_SIZE` · AcceptListPage) |

**Cấm bind P1 UI:** `status=` · `resultCode=` · `templateType=` · Kind B chips (domain optional — **không** phone Kind B).

### DTO bind

| Wire | UI |
|------|-----|
| `id` | row tap → detail sibling |
| `code` | card Mã · ẩn nếu empty |
| `route` \|\| `code` \|\| `—` | card title |
| `status` | Chip · ẩn nếu empty |
| `resultCode` | Chip · ẩn nếu empty |
| `kmFrom`/`kmTo` + route | `KM: {chainageKmOnly…}` · ẩn nếu không có |
| `page` / `total` (pager meta) | `Trang {page}/{total}` |
| 0 items | EmptyChrome LOOKUP empty |
| network/4xx | error LOOKUP + retry |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Patrol nghiem-thu read | GET list | **reuse** |
| Patrol write / detail GET by id | sibling / other | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_na** | GET list — **không** form date | no date field P1 |
| XCO | **xco_na** | company filter BE | **cấm** client bypass |
| SHARE | **n/a** | **không** bảng RMMS mới | read-only list |
| Offline | **error + retry** | GET fail → PH-04 | **cấm** fake 200 · **cấm** hardcode list · **cấm** native alert |
| GPS | **n/a** | — | map:none · detail sibling |
| Camera | **n/a** | — | files OUT list |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse live `patrol/nghiem-thu` |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T04:00:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Patrol `rmms_nghiem_thu` |
| Client store | search draft · page = local UI · **không** persist list BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET patrol/nghiem-thu` | BE + Mobile.Bff catch-all | **Giữ** · bind list + search + pager |
| Optional BE filters status/result/… | domain optional | **Cấm** Kind B UI P1 |
| `GET …/{id}` · init-data · CRUD · files | domain | **Cấm** trên list slug |
| Native `#sc-cuc-nghiem-thu-danh-sach` | Design dual prototype | **DELTA** dual list PH-01..05 |
| Web `AcceptListPage` | peer SSOT | same query · mobile via BFF |
| Twin `hoat-dong-nghiem-thu-danh-sach` | shared_action | **reuse** · **cấm** fork |
| Siblings detail / hoạt động | pending_confirm | **không** implement turn này |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-nghiem-thu-danh-sach` list RO | title · search · cards · pager · empty/error/retry · back | GET `patrol/nghiem-thu` + LOOKUP | **không** form entity |

### Field map (ui → dto → store)

| uiField | Zone | dtoField | Wire | Notes |
|---------|------|----------|------|-------|
| pageTitle | PH-01 | — | LOOKUP `accept.title` | TopBar ≥16 · Nghiệm thu |
| navBack | PH-01 | — | local → `cuc-nghiem-thu` | BackButton |
| search | PH-02 | query `search` | GET | SearchText · submit page=1 |
| searchBtn | PH-02 | — | local submit | Button Tìm |
| items[].code | PH-03 | `code` | GET | Text · ẩn empty |
| items[].route | PH-03 | `route`\|\|`code` | GET | Text title |
| items[].status | PH-03 | `status` | GET | Chip · ẩn empty |
| items[].result | PH-03 | `resultCode` | GET | Chip · ẩn empty |
| items[].km | PH-03 | `kmFrom`/`kmTo` | GET + chainage | Text · ẩn empty |
| empty/error/retry | PH-04 | — | empty / fail / re-GET | EmptyChrome · Text · Button |
| pager | PH-05 | page/total | GET `page`/`pageSize=20` | Pagination |

**Cấm** invent DTO aggregate / list path · **cấm** bind GET `{id}` trên row list (detail = sibling).

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner |
|---------|-------------|--------|
| Entry hub `cuc-nghiem-thu` → list | push `#sc-cuc-nghiem-thu-danh-sach` | owner slug |
| Back | pop hub | owner |
| Appear | GET list page=1 pageSize=20 | owner |
| Search submit | GET search + page=1 | owner |
| Pager | GET page ±1 · size 20 | owner |
| Retry | re-GET same query | owner |
| Guest | Navigate login · **không** GET | owner |
| Row tap → detail | nav sibling `cuc-nghiem-thu-danh-sach-detail` | **sibling** · **cấm** GET `{id}` trên list |

**Cấm** FAB · export · Kind B chips · invent tab · `UIAlert` / `AlertDialog`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-CNT-01 | Path = **only** `GET patrol/nghiem-thu` · query search/page/pageSize=20 |
| GAP-F-CNT-02 | **Cấm** Kind B status/result · export · FAB · CRUD trên list |
| GAP-F-CNT-03 | GET `{id}` / init-data / files = **OUT** list · detail sibling |
| GAP-F-CNT-04 | Offline/fail → empty/error + retry · **cấm** `demoItems` / fake 200 |
| GAP-F-CNT-05 | BFF = catch-all only · **cấm** invent NT mobile controller |
| GAP-MOB-ACT-01 | 1 action = 1 feature · list only · siblings pending_confirm · twin shared_action |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** PH-01..05 · `#sc-cuc-nghiem-thu-danh-sach` |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CucNghiemThuDanhSach/*` | `presentation/feature/cucnghiemthudanhsach/*` |
| Use case | FetchNghiemThuList(search,page,pageSize) | same |
| Repo | Patrol nghiem-thu via BFF catch-all | same |
| State | searchDraft · page · items · loading/error/empty | same |
| Shell | AppRouter push từ hub `cuc-nghiem-thu` | nav host |
| DI | AppContainer | Hilt |

**Cấm** invent API · ERP.* · mfeStdUrl · mock array SSOT.

### Delta Dev (role sau — không implement turn SA)

1. Dual list `#sc-cuc-nghiem-thu-danh-sach` zones PH-01..05 · kit chrome.
2. Bind live GET `patrol/nghiem-thu` · search · pager pageSize=20.
3. Empty/error/retry · guest → login · **cấm** demoItems.
4. Row nav detail = sibling only · **cấm** GET `{id}` trên list.
5. Twin `hoat-dong-nghiem-thu-danh-sach` = shared_action · **cấm** fork.
6. Verify (Dev): xcodegen + xcodebuild · `assembleDebug` · BFF `dotnet build` — **không** ở SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-nghiem-thu-danh-sach` / **`list`** |
| solution_confirm | **approve** |
| BFF | `GET patrol/nghiem-thu` · catch-all · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-CUC-NGHIEM-THU-DANH-SACH` · `T-AND-CUC-NGHIEM-THU-DANH-SACH` · `T-BE-*` **n/a** |
| Kit | TopBar · Search · cards · Chip · EmptyChrome · Pagination · dual Design |
| Delta Dev | live list bind · search+pager · empty/error · **cấm** Kind B/CRUD/`{id}` |
| Verify (Dev) | iOS xcodegen/xcodebuild · Android assembleDebug · BFF dotnet build |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T04:00:00.000Z` |
| versionGate | ok |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| bffContentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| realDataHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| taskId | `task_887d50e1` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
