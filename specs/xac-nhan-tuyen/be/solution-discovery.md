# Solution discovery — xac-nhan-tuyen

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_f529b81d` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · Auth NuGet `GetProfile` + `AuthProfileEnrichMiddleware` · `IntegrationCatalogMobileController.ConfirmRoute` · `RoadRoutesMobileController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Integration** |
| Auth | `ServiceEndpoints:AuthenticationService` → Auth `users/me` (profile) |
| RMMS | `ServiceEndpoints:RmmsApi` → `POST api/v1/integration/users/me/route-confirm` · `GET …/users/me` · `GET …/road-routes/search` |
| DB | **none** this turn — **cấm** assume new table / invent `xac-nhan-tuyen` domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi Auth/RMMS host trực tiếp · invent `api/v1/xac-nhan-tuyen` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Sheet write confirm · slug `/xac-nhan-tuyen` · RouteConfirmPage · zone ROUTE-CONFIRM / DES-MOB-ROUTE-CONFIRM |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | Auth GetProfile + enrich · ConfirmRoute forward · road-routes/search forward · JWT (+ `X-Company-Id` nếu shell) |
| persist | POST route-confirm → RMMS Integration · **không** local invent queue · offline = block save |
| SSOT anti-duplicate | **reuse** URL-MAP + BFF live · sibling `toi-ly-trinh` RO only · **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM | pageTitle · lead · isManager · routeHint · route.* · add/remove · save · formError | Auth enrich + Integration POST + road-routes search | — (no new EF) | N/A · demo=N/A · **cấm** re-scan |
| Manager empty | isManager=true · segments=[] | POST body | — | AC manager optional |
| Locate | route.locate | client GPS → km hint | — | optional · fail soft |
| Save fail | formError | client / API | — | GAP-F-XNT-01 · **cấm** fake success |

formPattern: **multi-row RouteChainage + manager checkbox + primary confirm** · changeScope: **new_page** · packKind: **sheet** · thisAction: Sheet ROUTE-CONFIRM only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle pageTitle | shell title · query `cap-nhat` → «Cập nhật» vs «Xác nhận» · **không** API field |
| Text lead | static copy |
| Checkbox isManager | POST `isManager` · hydrate `isDeclaredManager` |
| Text hint routeHint | `routeRequired` → needOne / managerHint |
| Search route.routeCode | GET `integration/road-routes/search` → select `routeCode` |
| Number kmFrom / kmTo | segment · validate kmOrder |
| Button locate | GPS optional → fill km · soft fail |
| Button add/remove | client rows · filled rows only on POST |
| Button primary save | POST `integration/users/me/route-confirm` |
| Text error formError | validation / API · dual kit · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | POST `{ isManager, segments:[{ routeCode, kmFrom, kmTo }] }` · response role-gate/profile DTO unwrap `{ data }` → refresh `needsRouteConfirm=false` |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/xac-nhan-tuyen-bff-endpoints.md` · bffContentHash `sha256:xnt-bff-20261119a`

### API-01: GET auth/profile

| | |
|--|--|
| Purpose | Hydrate form: segments · manager · routeRequired · needsRouteConfirm |
| Permission | `[Authorize]` · JWT |
| Tenant | self profile · forward `Authorization` · `X-Company-Id` nếu shell |
| Request | none (Bearer) |
| Response | `segments[]` (`routeCode` · `kmFrom` · `kmTo`) · `isDeclaredManager` · `routeRequired` · `routeConfirmedAt?` · `needsRouteConfirm` |
| Errors | offline/5xx → formError · 401 → auth/guest · **không** silent empty pretend |
| Form surfaces | S-XNT-01 · ROUTE-CONFIRM · hydrate |
| Field map | see §2 · entry shell `needsRouteConfirm` · sibling `toi-ly-trinh?cap-nhat=1` |
| **gates.tz** | n/a form · display only if show confirmedAt |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/xac-nhan-tuyen.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | Auth `GetProfile` + `AuthProfileEnrichMiddleware` |

### API-02: POST integration/users/me/route-confirm

| | |
|--|--|
| Purpose | Confirm / update route segments + manager flag |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward JWT (+ company) |
| Request | `{ isManager: bool, segments: [{ routeCode, kmFrom, kmTo }] }` · filled rows only |
| Response | role-gate / profile DTO → `publishRoleGateProfile` · `needsRouteConfirm=false` |
| Errors | validation client first · 4xx/5xx/offline → formError · **cấm** fake success / local invent queue |
| Form surfaces | save primary |
| Nav after success | `!updating` → `/trang-chu` · `updating` (`cap-nhat=1`) → `/toi/ly-trinh` · hide tab bar |
| Migration | **none** |
| BFF | `IntegrationCatalogMobileController.ConfirmRoute` → RMMS `ConfirmMyRouteAsync` |

### API-03: GET integration/road-routes/search

| | |
|--|--|
| Purpose | Lookup tuyến for Search `route.routeCode` |
| Permission | `[Authorize]` · JWT |
| Request | query search (per BFF/RoadRoutesMobileController · ROAD_ROUTE_LOOKUP_CONFIG) |
| Response | route list → pick `routeCode` |
| Errors | soft fail search empty · **không** block form hydrate |
| Form surfaces | route.routeCode Search |
| Migration | **none** |
| BFF | `RoadRoutesMobileController` → RMMS `road-routes/search` |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `api/v1/xac-nhan-tuyen` / XacNhanTuyenController | **cấm** |
| — | filter / export / typed CRUD | **OUT** |
| PUT | `auth/profile` · change-password · sessions · me/profile | sibling `toi-*` |
| — | ERP.* · Domains/Master | **cấm** |
| GIS draw | map polyline | **OUT** sheet này |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff live endpoints** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: Auth host · RMMS `:5101` · ConfirmRoute / enrich internals
- x-company-id: forward nếu shell đã có · self-scope

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| — | — | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** (form) | optional confirmedAt display | — | no form/filter TZ |
| XCO | **forward-only** | GET/POST profile · search | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | hydrate fail → formError · save → **block** + formError · **không** invent offline POST queue |
| GPS | **optional** · `route.locate` · soft fail · **không** required for POST |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · **không** require X-Device-Id riêng |
| Confirm / Toast | formError dual kit · busy on save · **cấm** raw Alert · Leave N/A (sheet gate) |
| Store (GAP-SA-STORE-01) | Auth/RMMS existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — URL-MAP `/xac-nhan-tuyen` → POST route-confirm live |
| GAP-MOB-ACT-02 | sheet confirm write only · sibling `toi-ly-trinh` **không** gộp |
| NAV / AC | AC-XNT-01..12 · needOne/needRoute/kmOrder · manager empty OK · dual iOS+Android |
| Kit | LinmLargeTitle/TopBar · LinmCheckbox · RouteChainage shared · LinmPrimaryButton · formError dual (KIT-01) |
| DEP-XNT | closes when this sheet ships · sibling RO stays RO |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| AC-XNT hydrate | GET profile → segments + isDeclaredManager + routeRequired |
| needOne / needRoute | `routeRequired` && !manager → ≥1 filled segment |
| kmOrder | kmFrom ≤ kmTo per row |
| manager empty | isManager=true · segments=[] OK |
| nav modes | !updating → trang-chu · updating → toi/ly-trinh · tabBar hidden |
| POST fail | formError · **cấm** fake success |
| add/remove | client rows |
| search + locate | road-routes/search · GPS optional soft fail |
| OFF-01 | offline block save |
| KIT-01 | dual kit components |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | Screen ROUTE-CONFIRM + ApiClient + GPS soft + nav modes | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (endpoints live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-XNT-IOS-01 | iOS ROUTE-CONFIRM form + GET hydrate | — | hydrate · kit |
| T-XNT-IOS-02 | iOS RouteChainage search + GPS + add/remove | T-XNT-IOS-01 | search · locate · rows |
| T-XNT-IOS-03 | iOS POST confirm + validation + nav modes | T-XNT-IOS-01 | AC-XNT · OFF |
| T-XNT-AND-01 | Android ROUTE-CONFIRM form + GET hydrate | — | hydrate · kit |
| T-XNT-AND-02 | Android RouteChainage search + GPS + add/remove | T-XNT-AND-01 | search · locate · rows |
| T-XNT-AND-03 | Android POST confirm + validation + nav modes | T-XNT-AND-01 | AC-XNT · OFF |
| T-XNT-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | all AC |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Sibling `toi-ly-trinh` RO · DEP-XNT closes on ship · **không** gộp POST vào sibling
- Shell entry `needsRouteConfirm` · hide tab bar · **không** invent slug API
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-19T16:45:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `xac-nhan-tuyen` · sheet |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | sheet write confirm → API-01 GET · API-02 POST · API-03 search |
| Screens / Pattern / devSlash | S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · multi-row RouteChainage · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html |
| TZ/XCO/SHARE | n/a · forward-only · n/a |
| entity / migration | none · Step 4b SKIP |
| BFF vs API | Mobile.Bff reuse · ConfirmRoute + GetProfile enrich + road-routes/search |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-XNT-IOS-* · T-XNT-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-sa-sol-20261119a |
| analyHash | sha256:xnt-hint-20261119a |
| bffContentHash | sha256:xnt-bff-20261119a |
| priorDesignHash | sha256:xnt-hint-20261119a |
| status | confirmed |
| taskId | task_f529b81d |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
