# Solution discovery — dot-tuan

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_daafadf6` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` · **no** `DotTuanController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolSessionsController` |
| Auth | shell Bearer · roleCaps · menuMode |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/sessions` |
| DB | **none** this turn — reuse Patrol sessions · **cấm** new table / invent DotTuan domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/dot-tuan/*` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · FilterBar/export · PUT/POST trên hub · gộp Activity cuc/hoat-dong · mock session.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Hub WaveD «Kết ca» · BY-URL `/dot-tuan` · `#sc-dot-tuan` / DES-MOB-DT-HUB · peer `tuan-duong` + `web-rmms-mobile-d` cite |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT (+ `X-Company-Id` nếu shell) → Patrol sessions GetList |
| persist | **none trên hub** · ket-ca / petitions / tuần kiểm = siblings |
| SSOT anti-duplicate | **reuse** live Patrol · peer `tuan-duong` cite · **cấm** overwrite · **≠** Activity |
| Step 4b / migration | **SKIP** — endpoints **DONE** · không endpoint mới |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| DES-MOB-DT-HUB · `#sc-dot-tuan` · card.* · btn* | pageTitle · loading/error/empty · card(code/status/route/chainage) · btnClose · btnPetitions · btnInspect · toast.loadFail | GET sessions active self · client filter road · OS net | PatrolSession | N/A · demo=N/A · **cấm** sample · **cấm** re-scan |
| Empty | empty + CTA siblings ẩn/disabled theo DoD | GET no road active | — | live-only |
| Offline / fail | Banner/Toast loadFail · screen mở | OS net · 5xx | — | **cấm** invent queue API · **cấm** fake card |
| GPS | N/A hub RO | — | — | **không** block load · GPS thuộc siblings (ket-ca/check-in) |

formPattern: **N/A (hub RO · không PUT/POST trên hub · ket-ca / petitions = siblings)** · changeScope: **new_page** · packKind: **hub** · thisAction: Hub only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| NavTitle «Kết ca» · Back→tuan-duong | shell title · LOOKUP · **không** API field |
| Status/Banner/Empty boot | GET sessions → loading / empty / fail · **cấm** fake |
| card.code / status / route / chainage | `PatrolSessionDto` RO Text/Chip · pick road active |
| PrimaryButton «Kết ca / bàn giao / tạm dừng» | nav sibling `tuan-duong-ket-ca` · **không** PUT sessions trên hub |
| SecondaryButton «Sổ kiến nghị» | nav sibling `kien-nghi` · **không** GET/POST petitions trên hub |
| SecondaryButton «Tuần kiểm…» | nav sibling `tuan-kiem` · **không** gộp inspect API |
| Toast «Không tải ca» | loadFail · **cấm** raw Alert |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GET list unwrap → pick road active → card RO · **no write body** |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/dot-tuan-bff-endpoints.md` · contentHash `sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74`

### API-01: GET patrol/sessions

| | |
|--|--|
| Purpose | Resolve active road ca · hydrate card.* · empty nếu không có |
| Permission | `[Authorize]` · JWT |
| Tenant | self · forward `Authorization` · `X-Company-Id` nếu shell |
| Request | query: `status=Đang tuần` (`PATROL_STATUS_ACTIVE`) · `audience=self` · `page=1` · `pageSize=50` · optional `patrolType=Tuần đường` nếu BE hỗ trợ |
| Client filter | `items.find(x => x.patrolType === PATROL_TYPE_ROAD)` · null → empty (web parity) |
| Response | `PatrolSessionDto[]`: Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · Status · IsPaused? · IsActive · Note? · CheckInCount · CoveragePercent · OfflineQueued |
| Card map | code ← Code · status ← Status (+ IsPaused) · route ← Route/RouteCode · chainage ← derived coverage/check-in display RO (DTO fields only · **cấm** invent field) |
| Errors | offline/5xx → toast.loadFail · screen vẫn mở · empty=`[]` live · **cấm** sample / mock card |
| Form surfaces | card.* · loading/empty/error |
| **gates.tz** | display StartedAt/PlannedDate local · **no** POST body |
| **gates.xco** | forward header only |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/dot-tuan.md` |
| Demo HTML | N/A · hashSkip yes · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolSessionsController.GetList` |

### APIs **không** bind trên hub (siblings)

| Method | Path | Owner feature |
|--------|------|---------------|
| PUT | `patrol/sessions/{id}` | `tuan-duong-ket-ca` |
| GET\|POST | `patrol/petitions*` | `kien-nghi` / `kien-nghi-moi` / `kien-nghi-detail` |
| GET | `patrol/sessions` (inspect/staff/history) | `tuan-kiem` / `tuan-duong*` |
| * | Activity lists | `cuc-*` / `hoat-dong-*` |

## 4. Native dual · offline · GPS

| Concern | Decision |
|---------|----------|
| iOS | Feature module WaveD hub · route `/dot-tuan` · e2e sim 6.9" (QA) |
| Android | Same zones · route `/dot-tuan` · e2e emulator (QA) |
| Offline | OS net fail → Banner/Toast loadFail · **không** invent offline-queue API trên hub · OfflineQueued DTO RO only |
| GPS | **N/A** hub RO · GPS/check-in thuộc siblings |
| Deep link | `/dot-tuan` · Back → `tuan-duong` |
| Peer cite | `tuan-duong` shell/kit · `web-rmms-mobile-d` WaveD · **cấm** overwrite peer |

## 5. Gaps / OUT

| Id | Note |
|----|------|
| GAP-MOB-DT-HUB-01..05 | Design PASS · SA: bind GET only · no invent |
| GAP-MOB-DT-PEER-01 | Peer cite only · ≠ Activity |
| OUT | invent DotTuanController · ERP.* · mfeStdUrl · PUT/POST/petitions trên hub · gộp Activity · mock session · Step 4b |

Sibling enqueue (pending_confirm): `tuan-duong-ket-ca` · `kien-nghi` · `kien-nghi-moi` · `kien-nghi-detail` · `tuan-kiem`

## 6. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** (autoApprove=ON) |
| be_repo_confirm | rmms (`Linm.RMMS.WebService`) |
| step4b | **N/A** |
| e2eQa | ON · queued `/agent-qa*` only |
| next | `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:20:00.000Z |
| versionGate | ok |
| analyHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| bffHash | sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74 |
| designHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| contentHash | sha256:pending-write |
| status | confirmed |
| taskId | task_daafadf6 |
