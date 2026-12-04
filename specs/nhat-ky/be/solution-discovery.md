# Solution discovery — nhat-ky

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_465e9bf3` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** `NhatKyController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolSessionsController.GetList` |
| Auth | shell Bearer · roleCaps · menuMode |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/sessions` |
| DB | **none** this turn — reuse Patrol sessions · **cấm** new table / invent NhatKy domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/nhat-ky/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · FilterBar/export · typed CRUD · journal-lines trên hub · gộp `cong-viec-nhat-ky` / `rpt-nhat-ky-*`.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub Sổ nhật ký · BY-URL `/nhat-ky` · `#sc-nhat-ky` / DES-MOB-NK-HUB / TD-04 · peer `web-rmms-cam-journal` cite |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol sessions |
| persist | **none** on hub — GET resolve only · journal POST/PUT = siblings |
| SSOT anti-duplicate | **reuse** live Patrol · peer cam-journal cite · **cấm** overwrite · **≠** cong-viec-nhat-ky |
| Step 4b / migration | **SKIP** — Signed GET sessions **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-NK-HUB · `#sc-nhat-ky` · TD-04 | pageTitle · loading · emptyTitle/Body · btnBackPatrol · sessionPick · loadError | GET sessions · client pick · local nav · OS net | PatrolSession | N/A · demo=N/A · **cấm** sample · **cấm** re-scan |
| Empty | empty + CTA tuần đường | GET ok · 0 road | — | live-only |
| Hit redirect | silent replace | GET ok · pick Id | PatrolSession | → `nhat-ky-session` |
| Error / offline | banner/toast · optional retry | catch / OS offline | — | **cấm** fake session |

formPattern: **N/A (hub resolver · journal POST/PUT = siblings)** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Sổ nhật ký» | shell title · LOOKUP · **không** API field |
| Loading «Đang tải…» | local · GET in-flight |
| Empty title/body | derived no road after GET · **không** invent session |
| PrimaryButton «Về tuần đường» | nav `tuan-duong` · **không** POST |
| sessionPick (hidden) | GET sessions → first `patrolType=Tuần đường` → replace `nhat-ky-session` |
| Error «Không tải được ca» | catch 4xx/5xx/offline · optional retry GET · **cấm** fake redirect |
| list / form / export | **OUT** — siblings |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GET unwrap → pick Id · else empty · **no write** |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/nhat-ky-bff-endpoints.md` · contentHash `sha256:nhat-ky-bff-20261120`

### API-01: GET patrol/sessions

| | |
|--|--|
| Purpose | Resolve active road session for hub redirect / empty |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query: `status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50` |
| Response | `PatrolSessionDto[]`: Id · PatrolType · Status · Code? · Route? · UserName? · IsActive? · … |
| Client pick | first item where `patrolType === Tuần đường` (PATROL_TYPE_ROAD) |
| Errors | offline/4xx/5xx → loadError + toast · **không** redirect · **cấm** sample |
| Form surfaces | loading · empty · error · sessionPick handoff |
| Field map | sessionPick.id ← Id of first road · empty ← 0 road after filter |
| **gates.tz** | n/a display on hub (no date bind) · downstream dates if shown later = local |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/nhat-ky.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolSessionsController.GetList` |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `api/v1/nhat-ky/*` · `NhatKyController` | **cấm** |
| GET | `patrol/sessions/{id}` | sibling `nhat-ky-session` |
| GET | `patrol/sessions/{id}/journal-lines` | sibling `nhat-ky-session` |
| GET/POST/PUT | `patrol/journal-lines` · `…/{id}` | siblings `nhat-ky-moi` / `nhat-ky-line` |
| POST | `patrol/sessions` begin-shift | `tuan-duong` / mo-ca |
| — | FilterBar / export / typed CRUD | **OUT** |
| — | ERP.* · Domains/Master · cong-viec-nhat-ky · rpt-nhat-ky-* | **cấm** |
| — | invent offline queue API / fake session | **cấm** |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff catch-all** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| PatrolSession (existing) | cite PatrolSessionDto | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a hub** (no date surface) · later siblings display-local/write-UTC-ISO | GET sessions | — | hub không bind date |
| XCO | **forward-only** | GET sessions | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → toast + error/empty · **không** fake active session · **cấm** invent queue API |
| GPS | **N/A** hub (`map: none`) · siblings own GPS if any |
| Camera / upload | **N/A** hub · siblings |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · roleCaps |
| Confirm / Toast | dual kit Toast/Error · busy=loading GET · **cấm** raw Alert |
| Store (GAP-SA-STORE-01) | Patrol existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/nhat-ky` → patrol proxy live |
| GAP-MOB-ACT-02 | hub GET×1 resolve only · siblings **không** gộp |
| GAP-MOB-NK-HUB-01..06 | PASS design → SA keep · Step 4b N/A |
| NAV / AC | appear live GET · hit replace · empty CTA · error no fake · dual parity · peer cam-journal cite |
| Kit | LargeTitle · Loading · Empty · PrimaryButton · Error/Toast dual |
| Gaps close | NAV · SCR · API · EMPTY · CTA (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| AC-NK-01..10 | dual iOS+Android · live GET · no fake · no ERP · kit Linm |
| Appear | GET live sessions → loading then hit/empty/error |
| Hit | pick road → replace `nhat-ky-session` |
| Empty | 0 road → empty + CTA `tuan-duong` · **không** POST |
| Error | 4xx/5xx/offline → banner · optional retry · **cấm** fake |
| Offline | toast · **không** invent session |
| Siblings | nhat-ky-session / moi / line · tuan-duong(CTA) · **cấm** invent API |
| dual | iOS + Android parity · kit reuse · peer cam-journal |
| token | Bearer required |
| no raw alert | Toast/Error only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | JournalEntryPage hub + ApiClient GET sessions + pick/nav + empty/error | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (catch-all live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-NK-IOS-01 | iOS hub shell + LargeTitle + Loading/Empty/Error kit | — | appear · kit |
| T-NK-IOS-02 | iOS GET sessions → pick road / empty / error + retry | T-NK-IOS-01 | Appear · EMPTY · ERR |
| T-NK-IOS-03 | iOS hit replace nhat-ky-session + CTA tuan-duong | T-NK-IOS-02 | NAV · Hit |
| T-NK-AND-01 | Android hub shell + kit zones | — | appear · kit |
| T-NK-AND-02 | Android GET hydrate + empty/error | T-NK-AND-01 | Appear · EMPTY · ERR |
| T-NK-AND-03 | Android hit replace + CTA tuan-duong | T-NK-AND-02 | NAV · Hit |
| T-NK-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC-NK-01..10 |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings nhat-ky-session / nhat-ky-moi / nhat-ky-line / tuan-duong(CTA) = pending_confirm · **cấm** start
- Peer `web-rmms-cam-journal` cite only · **cấm** overwrite · **≠** cong-viec-nhat-ky / rpt-nhat-ky-*
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-20T08:05:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `nhat-ky` · hub |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | hub N/A → API-01 GET only · OUT sibling writes |
| Screens / Pattern / devSlash | DES-MOB-NK-HUB · `#sc-nhat-ky` · TD-04 · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html#sc-nhat-ky |
| TZ/XCO/SHARE | n/a hub / forward-only / n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff catch-all · Patrol sessions live |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-NK-IOS-* · T-NK-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T08:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-control-hint-20261120 |
| analyHash | sha256:nhat-ky-control-hint-20261120 |
| bffContentHash | sha256:nhat-ky-bff-20261120 |
| priorDesignHash | sha256:nhat-ky-control-hint-20261120 |
| status | confirmed |
| taskId | task_465e9bf3 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
