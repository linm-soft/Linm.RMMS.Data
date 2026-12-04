# Solution discovery — van-de

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_b0043a3c` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` (incident/** · patrol/**) · `IntegrationCatalogMobileController` (road-routes · Order=-1) · **no** feature invent controller |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Incident** · `IncidentsController` · Integration road-routes · optional Patrol |
| Auth | shell Bearer · forward JWT (+ `X-Company-Id` nếu shell) |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/incident/incidents` · `api/v1/integration/road-routes/search` · optional `patrol/sessions` · `patrol/findings` |
| DB | **none** this turn — reuse Incident schema live · **cấm** new table / invent `api/v1/van-de` |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/van-de` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · export · POST create/close/assign trên slug list · overwrite peer `incident-list` / `web-rmms-incident`.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Quản lý vấn đề · BY-URL `/van-de` · INC-L / DES-MOB-VD-LIST · data-feature cite peers incident-list · web-rmms-incident |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT → Incident GetList · road-routes dedicated · optional patrol |
| persist | **read-only list** · filter client→query · **không** invent offline write queue |
| SSOT anti-duplicate | **reuse** live Incident · peer cite only · siblings moi/detail/checklist/trao-doi **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** · Signed list |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| INC-L · DES-MOB-VD-LIST | pageTitle · btnFilter · btnChecklist · segment · chips · orgBand · banner.vis · card.* · fabCreate · filter.sheet · EmptyChrome · Toast | GET list + optional road-routes + local nav | IncidentDto page | N/A · demo=N/A · **cấm** mock · **cấm** re-scan |
| Empty / error / offline | empty · error+retry · offline toast | network | — | live-only `[]` |
| Map segment | embed peer ban-do | peer Gis | — | **cấm** invent GeoJSON |
| Filter sheet Apply | search/status/severity/type/route/dates/group/km* | query → GET | — | persist local prefs |

formPattern: **N/A** (list + filter sheet/chips/orgBand · no write on slug) · changeScope: **new_page** · packKind: **list** · thisAction: List INC-L only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Quản lý vấn đề» | shell title · INCIDENT_LOOKUP_STATIC · **không** API field |
| Toolbar btnFilter | open filter.sheet · **không** API until Apply |
| Toolbar btnChecklist | write-nav → `van-de-checklist` · **không** API list |
| Segment Danh sách / Bản đồ | idx list owner · map = embed peer ban-do · **cấm** invent map API |
| Chips status/severity | `status` · `severity` query · defaults open · high/medium |
| orgBand summary/group | page.`summary` · `group` query |
| banner.vis «Nhận diện sự cố» | write-nav → `van-de-moi` · **không** POST |
| card.* title/type/place/person/status/gps/org | IncidentDto bind · tap → `van-de-detail` |
| fabCreate | write-nav → `van-de-moi` · **không** POST |
| filter.sheet search/route/kind/dates/Today/Apply | query params · road-routes search for route pick |
| Toast dual / EmptyChrome | API/network · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GET page → `IncidentDto[]` + `summary` · filter = query scalars |
| Migration | **không** Schema_* · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/van-de-bff-endpoints.md` · bffContentHash `sha256:van-de-analy-20261119`

### API-01: GET incident/incidents

| | |
|--|--|
| Purpose | Load INC-L cards · orgBand · filter Apply / chips / reload |
| Permission | `[Authorize]` · JWT |
| Tenant | forward `Authorization` · `X-Company-Id` nếu shell |
| Request | `page=1` · `pageSize=50` · optional: `search` (≤120) · `status` · `severity` · `incidentType` · `routeName` · `fromDate`/`toDate` (ICT default today) · `group` · `kmFrom`/`kmTo` (session scope only) |
| Response | page items `IncidentDto`: `Id` · `Title`/`Code` · `IncidentType`/`Code` · `Description` · `RouteName`/`RouteCode`/`KmStart`/`KmEnd` · `ReporterName*` · `ReporterPhone` · `RequestedAt`/`CreatedAt` · `HasGps` · `Status` · `MediaIds` · `KhuName`/`VanPhongName`/`PhongName` · page.`summary` |
| Errors | offline/5xx → toast + error chrome + retry · empty=`[]` live · **cấm** mock |
| Form surfaces | INC-L cards · orgBand · chips · filter Apply |
| Field map | card title←Title\|\|Code · type←IncidentType · place←Route+km · person←Reporter* · status←Status · gps chip←HasGps · org←Khu/VP/Phong · datetime ICT prefer RequestedAt |
| **gates.tz** | display RequestedAt/CreatedAt local ICT · filter dates ICT · **không** write UTC body (GET only) |
| **gates.xco** | forward header only · **cấm** invent company query |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/van-de.md` · peers incident-list · web-rmms-incident |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `IncidentsController.GetList` |

### API-02: GET integration/road-routes/search

| | |
|--|--|
| Purpose | Route picker in filter.sheet |
| Permission | `[Authorize]` |
| Request | search query (cite IntegrationCatalog) |
| Response | route options → bind `routeName` on Apply |
| Form surfaces | filter.sheet route |
| Migration | **none** |
| BFF | `IntegrationCatalogMobileController` Order=-1 |

### API-03: GET patrol/sessions/{sessionId} (optional)

| | |
|--|--|
| Purpose | Session scope when deep-link `?sessionId=` |
| Permission | `[Authorize]` |
| Request | path sessionId |
| Form surfaces | optional km*/session banner · **không** P1 CTA invent |
| Migration | **none** |
| BFF | catch-all → Patrol |

### API-04: GET patrol/findings?sessionId=&page=1&pageSize=50 (optional)

| | |
|--|--|
| Purpose | Link findings → incidentId when session scoped |
| Permission | `[Authorize]` |
| Form surfaces | optional · **không** gộp into list CRUD |
| Migration | **none** |
| BFF | catch-all → Patrol |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `api/v1/van-de` · ERP.* | **cấm** |
| POST | `incident/incidents` · `…/close` · `…/assign` · messages | siblings / peers |
| GET | `incident/incidents/{id}` · `…/init-data` | detail / create · **OUT** list UI |
| — | export / Excel / invent GeoJSON map | **OUT** |
| — | gộp siblings moi/detail/checklist/trao-doi | **cấm** start |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff** catch-all + road-routes dedicated · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| Incident (existing) | cite IncidentDto · live schema | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-local / filter-ICT** | GET datetime · fromDate/toDate | — | list local · GET only |
| XCO | **forward-only** | GET list · road-routes | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=display_local` · `sa_xco_gate=forward_only` · `sa_shared_table=share_na` · `solution_confirm=approve` · `be_repo_confirm=rmms`.

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → toast + error/retry · empty OK · **không** invent offline list SSOT cache · **không** write queue |
| GPS | **display only** HasGps chip · map = peer embed · **không** require GPS để load list · **cấm** fake GPS |
| Camera / upload | **N/A** list |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · guest → toast/banner · **không** require X-Device-Id riêng |
| Confirm / Toast | dual kit Toast · EmptyChrome · **cấm** raw Alert |
| Filter persist | local prefs sheet+chips · Apply → GET |
| Store (GAP-SA-STORE-01) | Incident existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/van-de` → incident/incidents live |
| GAP-MOB-ACT-02 | list + filter only · write-nav siblings **không** gộp |
| NAV / AC | AC-VD-01..16 · appear live · empty/error/offline · filter persist · map embed · FAB/nav · dual · token · no raw alert |
| Kit | LargeTitle/TopBar · Segment · chips · orgBand · list card · FAB · bottom sheet · EmptyChrome · Toast dual |
| Gaps close | NAV · SCR · API · EMPTY · FILTER (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| AC-VD appear | GET live → cards · orgBand · empty `[]` |
| Filter | chips + sheet Apply persist · refetch GET |
| Map | segment → peer ban-do embed · **cấm** invent |
| FAB / banner / checklist | push siblings · **cấm** invent POST |
| Card tap | → van-de-detail |
| Offline/error | toast + retry · **cấm** mock |
| dual | iOS + Android parity · kit reuse |
| token | Bearer required · guest → toast/banner |
| no raw alert | Toast / EmptyChrome only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | INC-L shell + filter + GET bind + nav siblings + map embed | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (proxy + road-routes live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-VD-IOS-01 | iOS INC-L shell + LargeTitle + segment + kit | — | appear · kit |
| T-VD-IOS-02 | iOS GET list → cards + orgBand + empty/error | T-VD-IOS-01 | AC-VD appear · EMPTY |
| T-VD-IOS-03 | iOS filter sheet+chips persist + road-routes | T-VD-IOS-02 | FILTER |
| T-VD-IOS-04 | iOS nav FAB/banner/checklist/detail + map peer | T-VD-IOS-01 | NAV · MAP |
| T-VD-AND-01 | Android INC-L shell + segment + kit | — | appear · kit |
| T-VD-AND-02 | Android GET list → cards + orgBand + empty/error | T-VD-AND-01 | AC-VD appear · EMPTY |
| T-VD-AND-03 | Android filter sheet+chips + road-routes | T-VD-AND-02 | FILTER |
| T-VD-AND-04 | Android nav FAB/banner/checklist/detail + map peer | T-VD-AND-01 | NAV · MAP |
| T-VD-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC-VD-01..16 |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings `van-de-moi` · `van-de-detail` · `van-de-checklist` · `van-de-trao-doi` = pending_confirm · **cấm** start
- Map = embed peer `ban-do` · **cấm** invent GeoJSON
- Export / POST create/close/assign = **OUT** list slug
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-20T00:42:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `van-de` · list |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | list N/A → API-01 GET · API-02 road-routes · API-03/04 optional patrol |
| Screens / Pattern / devSlash | INC-L · DES-MOB-VD-LIST · filter sheet+chips+orgBand · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html#INC-L |
| TZ/XCO/SHARE | display-local/filter-ICT · forward-only · n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff proxy + road-routes · Incident live |
| Open questions | none · GAP-F-VD-04 siblings pending_confirm |
| Next | `/agent-tl-mobile` · T-VD-IOS-* · T-VD-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-sa-sol-20261120 |
| analyHash | sha256:van-de-analy-20261119 |
| bffContentHash | sha256:van-de-analy-20261119 |
| priorDesignHash | sha256:van-de-design-20261120 |
| status | confirmed |
| taskId | task_b0043a3c |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
