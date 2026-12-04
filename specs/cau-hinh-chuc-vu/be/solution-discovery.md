# Solution discovery — cau-hinh-chuc-vu

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_b5eb0014` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `JobTitlesMobileController` (`IntegrationCatalogMobileController.cs`) |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Integration** |
| Auth | JWT via BFF · gate `isLinmSoftSession` (toi entry `#meChucVu` · else → `/web-rmms-role-gate`) |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/integration/job-titles/**` |
| DB | **none** this turn — **cấm** invent `cau-hinh-chuc-vu` domain / Master `/mas/chuc-vu` |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi Auth/RMMS host trực tiếp · invent `api/v1/cau-hinh-chuc-vu` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · DELETE CTA / export.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Sheet list+in-page form · slug `/cau-hinh-chuc-vu` · ChucVuConfigPage SSOT · zone DES-MOB-CHUC-VU / RG-02 |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | `JobTitlesMobileController` forward GET init-data · GET/POST/PUT job-titles · JWT (+ `X-Company-Id` nếu shell) |
| persist | POST create / PUT update → RMMS Integration · **không** local invent table · offline = block save |
| SSOT anti-duplicate | **reuse** URL-MAP + BFF live · peers toi / role-gate / job-title (cite) / xac-nhan-tuyen (flag consumer) · **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** · BFF/WebService **no change** this SA turn |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-CHUC-VU · RG-02 · listPane | pageTitle · search · btnBack · btnAdd · row.* (code·name·views·badge) | GET list + init-data views | JobTitle catalog | N/A · demo=N/A · **cấm** re-scan |
| formPane · EMPTY_FORM (add) | code · name · enable/default matrix · requireRouteConfirm · allowUserDataAccess · userDataAccess · isActive · save/cancel · formError | POST body · init-data views | same | code required create |
| formPane · edit | name · enable/default · flags · isActive · carry titleGroup+packageHint · save/cancel · formError | PUT body · row hydrate | same | code create-only (immutable) · **không** gửi code PUT |
| Save fail | formError | client / API | — | needName/Code/Default/Access · **cấm** fake success |

formPattern: **search list + add/edit form** · changeScope: **new_page** · packKind: **sheet** · thisAction: Sheet RG-02 only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle pageTitle | shell title «Cấu hình chức vụ» · **không** API field |
| Text search | GET `integration/job-titles?search=` |
| Button btnBack | nav → toi · **không** API |
| Button btnAdd | EMPTY_FORM client · **không** API |
| List row.* | GET items → press edit hydrate |
| Checkbox enable / Radio default | init-data `views[]` → `enabledViewCodes[]` · `viewCode` |
| Checkbox requireRouteConfirm | POST/PUT `requireRouteConfirm` |
| Checkbox allowUserDataAccess · Select userDataAccess | POST/PUT · allow=false → `userDataAccess=None` |
| Checkbox isActive · Text code/name | create: code+name · edit: name only · isActive |
| Button save | POST create · PUT `{id}` update |
| Button cancel | clear form / back list · **không** API |
| Text error formError | validation / API · dual kit · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | POST `{ code, name, viewCode, enabledViewCodes, requireRouteConfirm, allowUserDataAccess, userDataAccess, isActive }` · PUT `{ name, titleGroup, packageHint, viewCode, enabledViewCodes, requireRouteConfirm, allowUserDataAccess, userDataAccess, isActive }` · unwrap `{ data }` / items |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/cau-hinh-chuc-vu-bff-endpoints.md` · bffContentHash `sha256:chuc-vu-bff-20261119a` · analyHash `sha256:chuc-vu-analy-20261119a`

### API-01: GET integration/job-titles/init-data

| | |
|--|--|
| Purpose | Load view options for Enable/Default matrix |
| Permission | `[Authorize]` · JWT · LinmSoft session gate (UI) |
| Tenant | forward `Authorization` · `X-Company-Id` nếu shell |
| Request | none |
| Response | `views[]` / `Views[]` → `{ value, label }` |
| Errors | offline/5xx → formError · 401 → auth · **không** silent empty pretend matrix |
| Form surfaces | DES-MOB-CHUC-VU · formPane enable/default |
| Field map | `views[].value` → enable set / default radio |
| **gates.tz** | n/a |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/cau-hinh-chuc-vu.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | `JobTitlesMobileController` init-data |

### API-02: GET integration/job-titles

| | |
|--|--|
| Purpose | List / search chức vụ |
| Permission | `[Authorize]` · JWT |
| Tenant | forward JWT (+ company) |
| Request | query `search` · `page=1` · `pageSize=200` |
| Response | `items[]` · fields: `id` · `code` · `name` · `viewCode` · `enabledViewCodes` · `titleGroup` · `packageHint` · `requireRouteConfirm` · `allowUserDataAccess` · `userDataAccess` · `isActive` |
| Errors | offline/5xx → list error · **không** fake rows |
| Form surfaces | listPane · row press → edit hydrate |
| Field map | row.code/name/views · badge Đã ẩn when `!isActive` · carry titleGroup+packageHint for PUT |
| **gates.tz** | n/a |
| **gates.xco** | forward only |
| **gates.shared** | n/a |
| Migration | **none** |
| BFF | same controller list |

### API-03: POST integration/job-titles

| | |
|--|--|
| Purpose | Create chức vụ |
| Permission | `[Authorize]` · JWT · LinmSoft |
| Tenant | forward JWT (+ company) |
| Request | `{ code, name, viewCode, enabledViewCodes, requireRouteConfirm, allowUserDataAccess, userDataAccess, isActive }` · trim code/name · allow=false → userDataAccess=`None` |
| Response | created item / `{ data }` |
| Errors | validation needName/Code/Default/Access · API fail → formError · **cấm** fake success |
| Form surfaces | formPane EMPTY_FORM · save |
| Field map | see §2 add |
| **gates.tz** | n/a |
| **gates.xco** | forward only |
| **gates.shared** | n/a |
| Migration | **none** |
| BFF | same controller create |

### API-04: PUT integration/job-titles/{id}

| | |
|--|--|
| Purpose | Update chức vụ |
| Permission | `[Authorize]` · JWT · LinmSoft |
| Tenant | forward JWT (+ company) |
| Request | `{ name, titleGroup, packageHint, viewCode, enabledViewCodes, requireRouteConfirm, allowUserDataAccess, userDataAccess, isActive }` · **không** gửi `code` |
| Response | updated item / `{ data }` |
| Errors | same validation · fail → formError |
| Form surfaces | formPane edit · save |
| Field map | carry titleGroup+packageHint from list row (hidden) |
| **gates.tz** | n/a |
| **gates.xco** | forward only |
| **gates.shared** | n/a |
| Migration | **none** |
| BFF | same controller update |

### OUT (có trên BFF/URL-MAP — **không** wire CTA)

| Method | Path | Note |
|--------|------|------|
| GET | `integration/job-titles/{id}` | web list→form · native hydrate từ list |
| DELETE | `integration/job-titles/{id}` | **OUT** native CTA |
| GET | `public/.../job-titles` | register · **OUT** |
| — | invent `cau-hinh-chuc-vu` · ERP.* · Master `/mas/chuc-vu` · export | **OUT** |

## 4. Mobile constraints

| Concern | Decision |
|---------|----------|
| offline | block save + formError · list show last error / empty — **cấm** queue offline invent |
| GPS | **n/a** this feature |
| kit | dual iOS+Android · LargeTitle/TopBar · search · list row · checkbox/radio · picker · text · primary/ghost · inline error |
| tabBar | **hidden** on this sheet |
| gate | `isLinmSoftSession` else navigate `/web-rmms-role-gate` |
| entry / back | toi `#meChucVu` · btnBack → toi |
| success | save OK → refresh list · stay on sheet / clear EMPTY_FORM |
| dual | AC-CV dual · real_view_parity=v1 |

## 5. Tasks for Team Lead (ids)

| id | lane | summary |
|----|------|---------|
| T-CV-IOS-01 | iOS | Sheet RG-02 list+search+row · gate · nav toi |
| T-CV-IOS-02 | iOS | Form add/edit · Enable/Default · flags · POST/PUT · formError · carry PUT |
| T-CV-IOS-03 | iOS | Offline block · code create-only · dual kit |
| T-CV-AND-01 | Android | Same list+search+gate |
| T-CV-AND-02 | Android | Same form POST/PUT · formError |
| T-CV-AND-03 | Android | Offline · dual parity |
| T-BE | BFF/RMMS | **n/a** — reuse JobTitlesMobileController · Step 4b SKIP |
| T-CV-QA-01 | QA | queued e2eQa · AC-CV-01..17 · **cấm** run e2e ở SA |

## 6. Confirm gate

| Gate | Result |
|------|--------|
| design_confirm | approve (prior) |
| solution_confirm | **approve** (autoApprove ON) |
| be_repo_confirm | rmms |
| Step 4b / migration | SKIP |
| open questions | none |
| DoR SA | **PASS** |

## Full paths

- bff: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-bff-endpoints.md`
- control-hint: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-control-hint.md`
- real-data: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cau-hinh-chuc-vu-real-data.md`
- design-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/design-compact.md`
- ctx: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cau-hinh-chuc-vu.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md`
