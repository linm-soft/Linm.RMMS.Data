# SA — Solution — cuc-nghiem-thu-danh-sach-detail (mobile sheet · Cục nghiệm thu detail RO)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| title | [Mobile] Nghiệm thu — chi tiết (Cục · sheet RO) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_d0578a1b`) |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** `#sc-cuc-nghiem-thu-danh-sach-detail` · `DES-MOB-ACCEPT-DETAIL` · PH-10 · hide-null · **cấm** typed CRUD / Sửa / scores / media / export |
| formPattern | N/A (detail RO · FormMode none · no submit) |
| domain | **Patrol** · `NghiemThuController` · **cấm** invent `api/v1/nghiem-thu-detail` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **catch-all** MobileApiProxy · **cấm** invent NT controller |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-nghiem-thu-danh-sach-detail` · `handoff/design-compact.md` · `task_2b1589a3` · design_confirm approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_aaf283e4` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-nghiem-thu-danh-sach-detail-*.md` · contentHash `sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build / e2e ở SA |
| versionGate | `ok` |
| taskId | `task_d0578a1b` |
| confirmedBy | agent autoApprove · `task_d0578a1b` |
| updatedAt | `2026-11-19T04:45:00.000Z` |
| thisAction | **Sheet RO** `#sc-cuc-nghiem-thu-danh-sach-detail` · PH-10 · GET `patrol/nghiem-thu/{id}` · hide-null 14 fields · emptyMiss/error+retry · back → list · **cấm** write / scores / media UI |

**Cấm:** invent path · typed CRUD · POST/PUT/DELETE · list GET trên detail · init-data · files · scores/media gallery · export · Kind B · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` trực tiếp · DbContext trên BFF · `demoItems` SSOT · Step 4b / migration / e2e / build ở SA · Write MFE/native · fork DTO.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync (detail = error+retry · **cấm** fake 200 / hardcode NT).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `NghiemThuController` `[Route("api/v1/patrol/nghiem-thu")]` · `GetById` `[HttpGet("{id:guid}")]` |
| API downstream | `GET api/v1/patrol/nghiem-thu/{id}` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · catch-all MobileApiProxy → `ApiBase` forward `patrol/nghiem-thu/**` · **cấm** dedicated NT controller |
| App | iOS/Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix · `GET patrol/nghiem-thu/{id}` |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | list GET · init-data · POST/PUT/DELETE · files · scores/media UI · map |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-nghiem-thu-danh-sach-detail` **owns** `/cuc/nghiem-thu/danh-sach/:id` · sheet RO · 1 màn `#sc-cuc-nghiem-thu-danh-sach-detail` |
| Peer web | `AcceptDetailPage` · same resource · mobile = `mobile-bff` |
| App prefix | `mobile-bff/api/v1` |
| App paths P1 | `GET patrol/nghiem-thu/{id}` only |
| Parent | `cuc-nghiem-thu-danh-sach` list row → push detail · back pop list |
| Twin | `hoat-dong-nghiem-thu-danh-sach-detail` = **shared_action reuse** same page · **pending_confirm** · **cấm** auto-start / fork |
| Step 4b | **N/A** — live Signed · không BE align delta · **cấm** `/new-endpoint` |
| Rationale | Live Patrol NT GetById đủ bind hide-null fields · **cấm** invent detail API |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | MobileApiProxy catch-all | **cấm** invent `NghiemThuMobileController` / `CucNghiemThuDetailController` |
| BE HTTP | `NghiemThuController` GET `{id}` | live path per bff table |
| Response DTO | NT detail · fields per bff-endpoints DTO bind | reuse · **cấm** fork mobile DTO |
| Labels | LOOKUP accept.detailTitle · loading · detailMiss | **cấm** invent catalog keys |
| HTTP app | repository / use-case via BFF | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers · guest → login |
| Demo fallback | **không** re-scan demo · fail → error+retry · miss → EmptyChrome · **cấm** `demoItems` / mock NT-* |
| Kit chrome | TopBar · Back · DetailField RO · DateText · EmptyChrome · Progress · Toast | Design dual PH-10 |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Detail load | `GET patrol/nghiem-thu/{id}` | catch-all | `NghiemThuController` GET `{id}` | **PASS** · PH-10 |
| Retry | same | same | same id | **PASS** |
| Auth gate | — | — | local `hasAccessToken` | **không** API |
| Nav back | — | — | local → `cuc-nghiem-thu-danh-sach` | **không** API |
| list / init-data / CRUD / files | — | — | live domain | **OUT** detail P1 |

### Path params (P1 UI)

| Param | Value |
|-------|-------|
| `id` | Guid từ list row / deep link · URL decodeURIComponent · trim · **cấm** dùng Code làm id |

### DTO bind (hide-null)

| Wire | UI |
|------|-----|
| `id` | path / retain |
| `code` | field.code · ẩn null/empty |
| `templateLabel` \|\| `templateType` | field.template · ẩn empty |
| `route` | field.route · ẩn empty |
| `kmFrom`/`kmTo` + chainage | field.km · ẩn nếu không có |
| `status` | field.status · ẩn empty |
| `resultCode` | field.result · ẩn empty |
| `resultNote` | field.resultNote · ẩn empty |
| `inspectedAt` | field.inspectedAt · DateText ICT · ẩn empty |
| `workStartedAt` / `workEndedAt` | field.workStarted / workEnded · ICT · ẩn empty |
| `assigneeName` \|\| `assigneeCode` | field.assignee · ẩn empty |
| `zoneOrgCode` / `vpOrgCode` | field.zone · ẩn empty |
| `fieldInfo` | field.fieldInfo · ẩn empty |
| `note` | field.note · ẩn empty |
| `scores` / `mediaIds` | **OUT** P1 UI (web AcceptDetail không hiện) |
| 404 / miss | EmptyChrome LOOKUP detailMiss · btnRetry |
| network/4xx | error toast LOOKUP + retry |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Patrol nghiem-thu read by id | GET `{id}` | **reuse** |
| Patrol write / list / files | other / sibling | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_display** | DateText RO ICT · **không** form submit | inspectedAt / work* display only |
| XCO | **xco_na** | company filter BE | **cấm** client bypass |
| SHARE | **n/a** | **không** bảng RMMS mới | read-only sheet |
| Offline | **error + retry** | GET fail → error+retry · miss → EmptyChrome | **cấm** fake 200 · **cấm** hardcode NT · **cấm** native alert |
| GPS | **n/a** | — | map:none · Design |
| Camera | **n/a** | — | files/scores OUT |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse live `patrol/nghiem-thu/{id}` |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_display` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T04:45:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** (scores/media OUT UI · **cấm** persist parent `*Json` trên client) |
| Child tables this pack (BE) | **n/a** — read existing Patrol `rmms_nghiem_thu` |
| Client store | recordId path only · **không** persist detail BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET patrol/nghiem-thu/{id}` | BE + Mobile.Bff catch-all | **Giữ** · bind hide-null sheet |
| list / init-data / CRUD / files | domain | **Cấm** trên detail slug |
| scores / mediaIds | domain fields | **Cấm** UI gallery/scores P1 |
| Native `#sc-cuc-nghiem-thu-danh-sach-detail` | Design dual prototype | **DELTA** dual sheet PH-10 |
| Web `AcceptDetailPage` | peer SSOT | same GET · mobile via BFF |
| Twin `hoat-dong-nghiem-thu-danh-sach-detail` | shared_action | **reuse** · pending_confirm · **cấm** fork / auto-start |
| Parent list | `cuc-nghiem-thu-danh-sach` | entry row · back pop |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cuc-nghiem-thu-danh-sach-detail` sheet RO | title · back · 14 DetailField/DateText · loading · emptyMiss · retry · errorToast | GET `patrol/nghiem-thu/{id}` + LOOKUP | **không** form entity · hide-null |

### Field map (ui → dto → store)

| uiField | Zone | dtoField | Wire | Notes |
|---------|------|----------|------|-------|
| pageTitle | NAV | — | LOOKUP accept.detailTitle | TopBar · Chi tiết nghiệm thu |
| navBack | NAV | — | local → list | BackButton `#i-chevron-left` |
| loading | LOADING | — | Progress | Đang tải… |
| empty/retry | EMPTY | — | miss / fail | EmptyChrome · btnRetry |
| code | FIELDS | `code` | GET | Text RO · hide-null |
| template | FIELDS | `templateLabel`\|\|`templateType` | GET | Text RO · hide-null |
| route | FIELDS | `route` | GET | Text RO · hide-null |
| km | FIELDS | `kmFrom`/`kmTo` | GET + chainage | Text RO · hide-null |
| status | FIELDS | `status` | GET | Text RO · hide-null |
| result | FIELDS | `resultCode` | GET | Text RO · hide-null |
| resultNote | FIELDS | `resultNote` | GET | Text RO · hide-null |
| inspectedAt | FIELDS | `inspectedAt` | GET | DateText ICT · hide-null |
| workStarted | FIELDS | `workStartedAt` | GET | DateText ICT · hide-null |
| workEnded | FIELDS | `workEndedAt` | GET | DateText ICT · hide-null |
| assignee | FIELDS | `assigneeName`\|\|`assigneeCode` | GET | Text RO · hide-null |
| zone | FIELDS | `zoneOrgCode`/`vpOrgCode` | GET | Text RO · hide-null |
| fieldInfo | FIELDS | `fieldInfo` | GET | Text RO · hide-null |
| note | FIELDS | `note` | GET | Text RO · hide-null |

**Cấm** invent DTO aggregate · **cấm** bind list/CRUD/files/scores trên slug.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner |
|---------|-------------|--------|
| Entry list row | push detail với `id` | parent `cuc-nghiem-thu-danh-sach` |
| Appear | GET `{id}` | owner |
| Back | pop list | owner |
| Retry | re-GET same id | owner |
| Guest | Navigate login · **không** GET | owner · reuse `dang-nhap` |
| Twin entry | same page · pending_confirm | twin · **cấm** auto-start |

**Cấm** Edit/Save · export · FAB · invent tab · `UIAlert` / `AlertDialog` · scores/media chrome.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-CNTDD-01 | Path = **only** `GET patrol/nghiem-thu/{id}` |
| GAP-F-CNTDD-02 | **Cấm** write / export / scores / media UI / init-data / list GET trên detail |
| GAP-F-CNTDD-03 | hide-null 14 fields · DateText ICT · miss → EmptyChrome |
| GAP-F-CNTDD-04 | Offline/fail → error + retry · **cấm** `demoItems` / fake 200 / mock NT-* |
| GAP-F-CNTDD-05 | BFF = catch-all only · **cấm** invent NT mobile controller |
| GAP-MOB-ACT-01 | 1 action = 1 feature · sheet only · twin shared_action pending_confirm |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** PH-10 · `#sc-cuc-nghiem-thu-danh-sach-detail` |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CucNghiemThuDanhSachDetail/*` | `presentation/feature/cucnghiemthudanhsachdetail/*` |
| Use case | FetchNghiemThuDetail(id) | same |
| Repo | Patrol nghiem-thu via BFF catch-all | same |
| State | recordId · detail · loading/error/emptyMiss | same |
| Shell | AppRouter push từ list `cuc-nghiem-thu-danh-sach` | nav host |
| DI | AppContainer | Hilt |

**Cấm** invent API · ERP.* · mfeStdUrl · mock array SSOT.

### Delta Dev (role sau — không implement turn SA)

1. Dual sheet `#sc-cuc-nghiem-thu-danh-sach-detail` zones NAV/FIELDS/EMPTY/LOADING · kit chrome PH-10.
2. Bind live GET `patrol/nghiem-thu/{id}` · hide-null · ICT dates.
3. EmptyMiss/error/retry · guest → login · **cấm** demoItems / scores/media.
4. Back → list parent · twin share page · **cấm** fork.
5. Verify (Dev): xcodegen + xcodebuild · `assembleDebug` · BFF `dotnet build` — **không** ở SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-nghiem-thu-danh-sach-detail` / **`sheet`** |
| solution_confirm | **approve** |
| BFF | `GET patrol/nghiem-thu/{id}` · catch-all · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL` · `T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL` · `T-BE-*` **n/a** |
| Kit | TopBar · Back · DetailField · DateText · EmptyChrome · Progress · dual Design PH-10 |
| Delta Dev | live GET by id · hide-null · empty/error · **cấm** write/scores/media |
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
| generatedAt | `2026-11-19T04:45:00.000Z` |
| versionGate | ok |
| contentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| bffContentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| realDataHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| taskId | `task_d0578a1b` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
