# Solution discovery — tuan-kiem

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_1dae112c` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** `TuanKiemController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolSessionsController` |
| Auth | shell Bearer · roleCaps · menuMode |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/sessions` · `patrol/sessions/start-options` |
| DB | **none** this turn — reuse Patrol sessions · **cấm** new table / invent TuanKiem domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/tuan-kiem/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · FilterBar/export · gộp Activity cuc/hoat-dong · POST/PUT/findings trên hub.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub Tuần kiểm · BY-URL `/tuan-kiem` · alias `/field/tuan-kiem` · `#sc-tuan-kiem` / DES-MOB-TK-HUB · peer `tuan-duong` cite |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol sessions / start-options |
| persist | **không** POST/PUT trên hub · mo-dot / ket-ca / findings = siblings |
| SSOT anti-duplicate | **reuse** live Patrol · peer `tuan-duong` cite · **cấm** overwrite · **≠** Activity |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-TK-HUB · `#sc-tuan-kiem` · inspect-* | pageTitle · hero · btnOpenInspect · assigned · work×6 · active · ended · toast | GET sessions×2 + start-options · OS net | PatrolSession · PatrolStartOptions | N/A · demo=N/A · **cấm** sample · **cấm** re-scan |
| Hero idle / multi | Ca đang kiểm / idle | GET active self | — | live-only · empty=`—` |
| Assigned routes | ListRow | GET start-options | — | fail → ẩn section |
| Work tiles | ×6 nav | **nav only** | — | needSession/pickSession gates |
| Active / ended | CardList / List+badge | GET sessions | PatrolSession | **ẩn** CheckInCount (GAP-TK-CTX-05) |

formPattern: **N/A (hub · không POST trên hub · mo-dot/ket-ca = siblings)** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Tuần kiểm» | shell title · LOOKUP · **không** API field |
| HeroCard active / idle / multi | GET sessions `status=Đang tuần` · `audience=self` · `patrolType=Tuần kiểm` · **ẩn** CheckInCount |
| PrimaryButton «Mở ca / Thêm ca» | nav sibling `tuan-kiem-mo-dot` · **không** POST trên hub |
| ListRow assigned routes | GET `patrol/sessions/start-options` · `patrolType=Tuần kiểm` · tap → mo-dot `{ start }` |
| QuickGrid work ×6 | nav siblings nhom/viec/so/so-line/tan-suat/ket-ca · gate needSession/pickSession |
| CardList active | GET active → tap detail sibling · **cấm** findings GET |
| List ended hôm nay | GET done · fromDate/toDate=today ICT · audience=self\|staff · badge staff\|self |
| Toast dual | loadFail / needSession / pickSession · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | hub = GET only · unwrap → hero + assigned + active + ended |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/tuan-kiem-bff-endpoints.md` · contentHash `sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8`

### API-01: GET patrol/sessions (active self)

| | |
|--|--|
| Purpose | Hydrate hero + active CardList |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query: `patrolType=Tuần kiểm` · `status=Đang tuần` · `audience=self` · `page` · `pageSize` (50) |
| Response | `PatrolSessionDto[]`: Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · FromKm? · ToKm? · CheckInCount · CoveragePercent · Status · OfflineQueued · IsActive · Note? |
| Bind rules | **ẩn** CheckInCount trên UI (GAP-TK-CTX-05) · empty=`[]` → idle hero |
| Errors | offline/5xx → toast loadFail · screen vẫn mở · **cấm** sample |
| Form surfaces | inspect-hero · inspect-active |
| **gates.tz** | display StartedAt/PlannedDate local |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/tuan-kiem.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolSessionsController.GetList` |

### API-02: GET patrol/sessions (ended day)

| | |
|--|--|
| Purpose | Ended hôm nay List+badge |
| Permission | `[Authorize]` · JWT |
| Tenant | self\|staff · forward JWT (+ company) |
| Request | query: `patrolType=Tuần kiểm` · `status` done · `audience` self\|staff · `fromDate`/`toDate`=today ICT · `page` · `pageSize` |
| Response | `PatrolSessionDto[]` (same shape) |
| Errors | toast loadFail · section empty OK · **cấm** mock |
| Form surfaces | inspect-ended |
| Migration | **none** |
| BFF | catch-all → `GetList` |

### API-03: GET patrol/sessions/start-options

| | |
|--|--|
| Purpose | Tuyến giao (assigned ListRow) |
| Permission | `[Authorize]` |
| Request | query: `patrolType=Tuần kiểm` |
| Response | `PatrolStartOptions` — source (`shift`\|`profile`) · items[] { key · routeCode · routeName · chainage? · note? } |
| Errors | fail → ẩn inspect-assigned-routes · **cấm** invent QL.1 |
| Form surfaces | inspect-assigned-routes |
| Migration | **none** |
| BFF | catch-all → start-options |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `api/v1/tuan-kiem/*` · `TuanKiemController` | **cấm** |
| POST | `patrol/sessions` | sibling `tuan-kiem-mo-dot` |
| GET | `patrol/sessions/{id}` | sibling `tuan-kiem-detail` |
| PUT | `patrol/sessions/{id}` (incl. pause) | sibling `tuan-kiem-ket-ca` |
| GET/POST | `patrol/findings*` · book-sign · reviewed-journal-lines | siblings nhom/viec/so* |
| POST | check-ins | sibling `tuan-kiem-diem-tuan` |
| — | Activity inspect list | `cuc-tuan-tuan-kiem*` · **≠** hub |
| — | FilterBar / export / typed CRUD | **OUT** |
| — | ERP.* · Domains/Master | **cấm** |
| — | invent offline queue API | **cấm** |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff catch-all** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| PatrolSession (existing) | cite PatrolSessionDto | **none** · Step 4b **SKIP** |
| PatrolStartOptions (existing) | cite start-options | **none** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-local / write-UTC-ISO** | GET StartedAt/PlannedDate | — | hub display local · no write on hub |
| XCO | **forward-only** | GET sessions · start-options | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → toast loadFail · empty OK · **không** POST trên hub · OfflineQueued badge nếu DTO có · **cấm** invent queue API |
| GPS | **N/A hub** · không block load · diem-tuan sibling owns check-in GPS · **cấm** fake |
| Camera / upload | **N/A** hub · siblings |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · roleCaps |
| Confirm / Toast | dual kit Toast · needSession/pickSession · **cấm** raw Alert |
| Store (GAP-SA-STORE-01) | Patrol existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/tuan-kiem` → patrol proxy live |
| GAP-MOB-ACT-02 | hub GET×2 (sessions variants) + start-options only · siblings **không** gộp |
| GAP-TK-CTX-05 | native **ẩn** CheckInCount · empty=`—` · live DTO only |
| GAP-MOB-TK-HUB-01..05 | PASS design → SA keep · Step 4b N/A |
| NAV / AC | appear live · empty `—` · needSession/pickSession · dual parity · peer tuan-duong cite |
| Kit | LargeTitle · Hero · PrimaryButton · ListRow · QuickGrid · CardList · List+badge · Toast dual |
| Gaps close | NAV · SCR · API · EMPTY · CTA (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| Appear | GET live sessions (active+ended) + start-options → hero/assigned/active/ended · empty `—` / `[]` |
| Open ca | CTA → `tuan-kiem-mo-dot` · **không** POST trên hub |
| Assigned | start-options fail → ẩn section · tap row → mo-dot `{ start }` |
| Work gates | needSession / pickSession → toast · 1 action=1 sibling feature |
| Active → detail | tap CardList → `tuan-kiem-detail` |
| Ended | today ICT · badge staff\|self |
| KPI | **ẩn** CheckInCount (GAP-TK-CTX-05) |
| Offline | toast loadFail · **cấm** fake |
| GPS | N/A hub · không block load |
| Siblings | mo-dot · detail · nhom · viec · so · so-line · ket-ca · diem-tuan · tan-suat · **cấm** invent API |
| dual | iOS + Android parity · kit reuse · peer tuan-duong |
| token | Bearer required |
| no raw alert | Toast only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | InspectHubPage + ApiClient GET sessions×2 + start-options + toast + nav siblings | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (catch-all live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-TK-IOS-01 | iOS hub shell + LargeTitle + kit zones | — | appear · kit |
| T-TK-IOS-02 | iOS GET sessions active+ended + start-options → hero/assigned/active/ended + empty | T-TK-IOS-01 | Appear · EMPTY · GAP-TK-CTX-05 |
| T-TK-IOS-03 | iOS toast loadFail/needSession/pickSession + work gates | T-TK-IOS-02 | Toast · gates |
| T-TK-IOS-04 | iOS nav siblings (mo-dot/detail/work/ket-ca…) | T-TK-IOS-01 | NAV · CTA |
| T-TK-AND-01 | Android hub shell + kit zones | — | appear · kit |
| T-TK-AND-02 | Android GET hydrate + empty + ẩn CheckInCount | T-TK-AND-01 | Appear · EMPTY |
| T-TK-AND-03 | Android toast + work gates | T-TK-AND-02 | Toast · gates |
| T-TK-AND-04 | Android nav siblings | T-TK-AND-01 | NAV · CTA |
| T-TK-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC hub |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings mo-dot/detail/nhom/viec/so/so-line/ket-ca/diem-tuan/tan-suat = pending_confirm · **cấm** start
- Peer `tuan-duong` cite only · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-19T23:00:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `tuan-kiem` · hub |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | hub N/A → API-01..03 · OUT sibling writes |
| Screens / Pattern / devSlash | DES-MOB-TK-HUB · `#sc-tuan-kiem` · inspect-* · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html#sc-tuan-kiem |
| TZ/XCO/SHARE | display-local/write-UTC-ISO · forward-only · n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff catch-all · Patrol sessions/start-options live |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-TK-IOS-* · T-TK-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T23:00:00.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| analyHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| bffContentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| priorDesignHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | confirmed |
| taskId | task_1dae112c |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
