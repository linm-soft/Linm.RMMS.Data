# Solution discovery — tuan-duong

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_568c4ead` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** `TuanDuongController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolSessionsController` + check-ins |
| Auth | shell Bearer · roleCaps · menuMode · ordinaryPatrol |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/sessions` · `patrol/check-ins` · `patrol/sessions/start-options` |
| DB | **none** this turn — reuse Patrol sessions/check-ins · **cấm** new table / invent TuanDuong domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/tuan-duong/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · FilterBar/export · gộp Activity cuc/hoat-dong.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub Tuần đường · BY-URL `/tuan-duong` · alias `/field/tuan-duong` · `#sc-tuan-duong` / DES-MOB-TD-HUB · peer `patrol-home` cite |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol sessions / check-ins |
| persist | POST begin-shift only on hub · ket-ca / check-in POST = siblings |
| SSOT anti-duplicate | **reuse** live Patrol · peer `patrol-home` cite · **cấm** overwrite · **≠** Activity |
| Step 4b / migration | **SKIP** — endpoints **DONE** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-TD-HUB · `#sc-tuan-duong` · patrol-* | pageTitle · navSync · segment · hero · startOptions · btnOpenSession · pin/checkIn/map · kpi · today · quick · staff · toast | GET sessions+check-ins+start-options · POST begin-shift · local offline · OS net · GPS pin | PatrolSession · CheckIn | N/A · demo=N/A · **cấm** sample · **cấm** re-scan |
| Hero empty | empty + mở ca | GET no active | — | live-only |
| Begin-shift write | startOptions ListRow | GET options → POST sessions | PatrolSession | 409 → toast reuse + reload |
| Offline | badge pendingCount | local store | — | **cấm** invent queue API |
| GPS pin | btnPinHere | device GPS | — | **không** block load · handoff sibling |

formPattern: **N/A (hub · POST begin-shift only · mo-ca/ket-ca = siblings)** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Tuần đường» | shell title · LOOKUP · **không** API field |
| IconButton Lưu trữ + badge | nav `luu-tru` · badge = local offlineQueue pendingCount |
| Segment Tuần đường / Chấm công | idx0 owner · idx1 → `cham-cong` · **không** API |
| HeroCard + Progress + Signal | GET sessions active · Signal = OS net 4 mức · **cấm** «Có mạng» sample |
| ListRow start-options | GET start-options → POST begin-shift |
| PrimaryButton «Mở ca» | nav sibling `tuan-duong-mo-ca` · **không** POST form full trên hub |
| btnPinHere / CheckIn / Map | GPS handoff / nav siblings · **không** POST check-in trên hub |
| KpiStrip 3 KPI | derived từ sessions active · empty=`—` |
| today List expand | GET sessions + check-ins · tap → detail sibling |
| quick ListRow | roleCaps → sibling routes |
| staff Search+List | GET sessions audience=`staff` · **ẩn** nếu ordinaryPatrol |
| Toast dual | loadFail / startFail / checkInFail · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | POST begin-shift → `PatrolSessionDto` · list GET unwrap → hero + KPI + today |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/tuan-duong-bff-endpoints.md` · contentHash `sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68`

### API-01: GET patrol/sessions

| | |
|--|--|
| Purpose | Hydrate hero active · KPI · today session rows · staff list |
| Permission | `[Authorize]` · JWT |
| Tenant | self / company forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query: `audience` (`self`\|`staff`) · `search?` · `status?` · `fromDate`/`toDate` · `page` · `pageSize` (50) · `patrolType?` · `route?` |
| Response | `PatrolSessionDto[]`: Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · CheckInCount · CoveragePercent · Status · OfflineQueued · IsActive · Note? |
| Errors | offline/5xx → toast loadFail · screen vẫn mở · empty=`[]` live · **cấm** sample |
| Form surfaces | hero · kpi · today · staff |
| Field map | hero ← Status Đang tuần · kpi ← derived · today ← PlannedDate=today · staff ← audience=staff |
| **gates.tz** | display StartedAt/PlannedDate local · POST body UTC/ISO |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/tuan-duong.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolSessionsController.GetList` |

### API-02: GET patrol/check-ins

| | |
|--|--|
| Purpose | Hôm nay điểm tuần groups + load-more |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward JWT (+ company) |
| Request | query: `day` · `audience=self` · `page` · `pageSize` (20) · `search?` · `route?` |
| Response | check-in search items (session + checkIn id · route · times) |
| Errors | toast checkInFail · today partial OK · **cấm** mock |
| Form surfaces | today expand groups |
| Migration | **none** |
| BFF | catch-all → check-ins search |

### API-03: GET patrol/sessions/start-options

| | |
|--|--|
| Purpose | Tuyến bắt đầu ca (ListRow) |
| Permission | `[Authorize]` |
| Request | query: `patrolType?` |
| Response | `PatrolStartOptions` — source · items[] { key · routeCode · note? } |
| Errors | fail → empty list (ẩn start section) · **cấm** invent QL.1 |
| Form surfaces | startOptions |
| Migration | **none** |
| BFF | catch-all → start-options |

### API-04: POST patrol/sessions (begin-shift)

| | |
|--|--|
| Purpose | Bắt đầu ca nhanh từ hub |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward JWT (+ company) |
| Request | body: UserName (loadDefaultPatrolActor · trống → toast noActor) · Route/RouteCode (start-option · **cấm** invent) · PatrolType=`Tuần đường`/PATROL_TYPE_ROAD · Status=Đang tuần · PlannedDate=today ICT · StartedAt=now ISO · CheckInCount=0 · CoveragePercent=0 · OfflineQueued=false · Note? (+ optional GPS encode) · AssigneeCode? |
| Response | `PatrolSessionDto` |
| Errors | 409 → toast reuse · reload GET · network → toast startFail · **cấm** fake success |
| Form surfaces | startOptions CTA · after success → detail sibling / refresh |
| Migration | **none** |
| BFF | catch-all → `Create` |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| invent | `api/v1/tuan-duong/*` · `TuanDuongController` | **cấm** |
| POST | check-ins trên hub | sibling `tuan-duong-diem-tuan*` |
| PUT | `patrol/sessions/{id}` kết ca | sibling `tuan-duong-ket-ca` |
| GET | `patrol/sessions/{id}` | sibling `tuan-duong-detail` |
| — | FilterBar / export / typed CRUD | **OUT** |
| — | ERP.* · Domains/Master · Activity cuc | **cấm** |
| — | invent offline queue API | **cấm** — local store badge only |

## 4. BFF vs API · tenant

- Decision: **reuse Mobile.Bff catch-all** · **không** mobile-only invent · **không** new RMMS controller
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: RMMS `:5101` · controller internals
- x-company-id: forward nếu shell đã có

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| PatrolSession (existing) | cite PatrolSessionDto | **none** · Step 4b **SKIP** |
| CheckIn (existing) | cite check-in search item | **none** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-local / write-UTC-ISO** | GET StartedAt/PlannedDate · POST StartedAt | — | hero/list local · body ISO |
| XCO | **forward-only** | GET/POST sessions · check-ins | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | GET fail → toast · empty OK · POST begin-shift → **block** + toast · badge = local pendingCount · **cấm** invent queue API |
| GPS | pin handoff lat/lng · **không** block hub load · optional encode Note on begin-shift · **cấm** fake GPS · deny → toast/modal không POST check-in (sibling owns) |
| Camera / upload | **N/A** hub · siblings camera-tuan / phan-anh |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · roleCaps · ordinaryPatrol ẩn staff |
| Confirm / Toast | dual kit Toast · busy=saving begin-shift · **cấm** raw Alert |
| Store (GAP-SA-STORE-01) | Patrol existing · **cấm** localhost/LAN in solution |
| GAP-MOB-BFF-01 | none — BY-URL `/tuan-duong` → patrol proxy live |
| GAP-MOB-ACT-02 | hub GET×3 + POST begin-shift only · siblings **không** gộp |
| GAP-MOB-TD-HUB-01..05 | PASS design → SA keep · Step 4b N/A |
| NAV / AC | appear live · empty `—` · begin-shift §B · GPS không block load · dual parity · peer patrol-home cite |
| Kit | LargeTitle · Segment · Hero+Progress+Signal · KpiStrip · ListRow · Search · Toast dual · IconButton badge |
| Gaps close | NAV · SCR · API · EMPTY · CTA (design PASS → SA keeps) |

## 6. Validation / AC map (ids)

| AC | Rule |
|----|------|
| Appear | GET live sessions+check-ins+start-options → hero/KPI/today · empty `—` / `[]` |
| Begin-shift | POST §B · success → refresh / detail · 409 toast reuse |
| Offline | badge local · POST block + toast · **cấm** fake |
| GPS | pin không block load · no check-in POST trên hub |
| Staff | ẩn ordinaryPatrol · GET audience=staff |
| Segment | idx0 owner · idx1 → cham-cong |
| Siblings | mo-ca · diem-tuan* · detail · lich-su · ket-ca · ban-do · phan-anh · camera · giam-sat · luu-tru · tuan-kiem · **cấm** invent API |
| dual | iOS + Android parity · kit reuse · peer patrol-home |
| token | Bearer required |
| no raw alert | Toast only |

## 7. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | PatrolHubPage + ApiClient GET×3/POST + offline badge + GPS pin + nav siblings | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (catch-all live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 8. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-TD-IOS-01 | iOS hub shell + LargeTitle + segment + kit zones | — | appear · kit |
| T-TD-IOS-02 | iOS GET sessions+check-ins+start-options → hero/KPI/today/staff + empty | T-TD-IOS-01 | Appear · EMPTY |
| T-TD-IOS-03 | iOS POST begin-shift + toast/409 + offline badge | T-TD-IOS-02 | Begin-shift · OFF |
| T-TD-IOS-04 | iOS nav siblings + GPS pin + seg cham-cong | T-TD-IOS-01 | NAV · GPS |
| T-TD-AND-01 | Android hub shell + kit zones | — | appear · kit |
| T-TD-AND-02 | Android GET hydrate + empty | T-TD-AND-01 | Appear · EMPTY |
| T-TD-AND-03 | Android POST begin-shift + toast/409 + offline badge | T-TD-AND-02 | Begin-shift · OFF |
| T-TD-AND-04 | Android nav siblings + GPS pin + seg | T-TD-AND-01 | NAV · GPS |
| T-TD-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | AC hub |
| T-BE | n/a | — | Step 4b SKIP |

## 9. Risks / OUT

- UNCLEAR: **none**
- Siblings mo-ca/diem-tuan*/session-diem-tuan/detail/lich-su/ket-ca/cham-cong/ban-do-tuan/phan-anh/camera-tuan/giam-sat/luu-tru/tuan-kiem = pending_confirm · **cấm** start
- Peer `patrol-home` cite only · **cấm** overwrite · **≠** Activity
- **Cấm** invent path · **cấm** ERP.* · **cấm** Write MFE/native ở role SA · **cấm** e2e / yarn build / start:std ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| confirmedAt | 2026-11-20T03:50:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `tuan-duong` · hub |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | hub N/A → API-01..04 · OUT sibling writes |
| Screens / Pattern / devSlash | DES-MOB-TD-HUB · `#sc-tuan-duong` · patrol-* · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html#sc-tuan-duong |
| TZ/XCO/SHARE | display-local/write-UTC-ISO · forward-only · n/a |
| entity / migration | none new · Step 4b SKIP |
| BFF vs API | Mobile.Bff catch-all · Patrol sessions/check-ins live |
| Open questions | none |
| Next | `/agent-tl-mobile` · T-TD-IOS-* · T-TD-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:50:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| analyHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| bffContentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| priorDesignHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | confirmed |
| taskId | task_568c4ead |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
