# Solution discovery — toi-thiet-bi

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_f1352c71` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `AuthSessionsController` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · same Auth API surface (no RMMS devices domain) |
| Auth | `ServiceEndpoints:AuthenticationService` → `api/v1/users/me/sessions*` |
| DB | **none** this turn — **cấm** assume new table / Schema_* / invent devices RMMS |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi Auth `:500x` · invent `api/v1/devices` · DbContext trên Mobile.Bff · Write MFE/native ở role SA.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Auth device sessions · slug `/toi/thiet-bi` · MyDevicesPage · zone ME-DEVICES |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | `AuthSessionsController` `[Authorize]` · route `…/auth` · ForwardAsync JWT + `X-Device-Id` + `X-Client-User-Agent` |
| persist | **n/a** — list + revoke · no typed CRUD · no local session store invent |
| SSOT anti-duplicate | **reuse** login-logout when revoke **current** device · OUT revoke-all UI |
| Step 4b / migration | **SKIP** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES list | pageTitle · devicesHint · device.* · deviceLogout | Auth sessions DTO | — (no persist) | N/A · demo=N/A · **cấm** re-scan |
| Confirm revoke | confirmRevoke | client Confirm kit | — | **cấm** raw alert |
| Toast OK | toastOk | client Toast | — | after revoke OK |
| Current device revoke | deviceLogout when isCurrent | **reuse** login-logout | — | clear token → login |

formPattern: **N/A** (list + revoke confirm) · changeScope: **new_page** · packKind: **list** · thisAction: List thiết bị only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle pageTitle | shell title · **không** API field |
| Text meta devicesHint | static copy · GAP-F-TTB-01 native adapt |
| Text device.label | GET sessions → `label` · fallback «Thiết bị» |
| Badge device.isCurrent | GET → `isCurrent` · ẩn nếu false |
| Text datetime signedInAt | GET → `signedInAt` ISO → dd/MM/yyyy HH:mm local |
| Text datetime lastSeenAt | GET → `lastSeenAt` ISO → local |
| Button danger+Confirm deviceLogout | POST `auth/sessions/{deviceId}/revoke` · body `{}` |
| Confirm confirmRevoke | kit only · **cấm** raw alert |
| Toast toastOk | client after 2xx |
| ipAddress / revokeAll | **OUT** · **cấm** bind UI · revoke-all exists BFF only |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | session row scalars only · array root hoặc `{ data: [] }` mirror `sessions.ts` `asRows` |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/toi-thiet-bi-bff-endpoints.md` · bffContentHash `sha256:auth-sessions-forward`

### API-01: GET auth/sessions

| | |
|--|--|
| Purpose | List thiết bị đăng nhập của user hiện tại |
| Permission | `[Authorize]` · JWT |
| Tenant | self sessions only · **không** XCO cross-read |
| Request | none (Bearer) · headers: `Authorization` · **bắt buộc** `X-Device-Id` · `X-Client-User-Agent` (BFF forward) |
| Response | rows: `deviceId` · `label` · `signedInAt` · `lastSeenAt` · `isCurrent` · (`ipAddress` ignore UI) |
| Errors | offline → error surface · 401 → reuse auth/guest · 5xx toast |
| Form surfaces | S-TTB-01 · ME-DEVICES list |
| Field map | see §2 · key = `deviceId` |
| **gates.tz** | display-only format local · **không** form/filter TZ |
| **gates.xco** | n/a |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/toi-thiet-bi.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| data-import | N/A |
| Sample | `[{ "deviceId":"…", "label":"iPhone", "signedInAt":"…", "lastSeenAt":"…", "isCurrent":true }]` |
| Migration | **none** |
| BFF | `AuthSessionsController.List` → Auth `api/v1/users/me/sessions` |

### API-02: POST auth/sessions/{deviceId}/revoke

| | |
|--|--|
| Purpose | Đăng xuất **một** thiết bị sau Confirm |
| Permission | `[Authorize]` · JWT |
| Request | path `deviceId` · body `{}` · same headers as list |
| Response | 2xx → toastOk · refresh list; if `isCurrent` → **reuse** login-logout (clear Keychain/token → login) |
| Errors | offline → error · 4xx/5xx toast · **không** silent |
| Form surfaces | confirmRevoke → deviceLogout |
| Migration | **none** |
| BFF | `AuthSessionsController.Revoke` → Auth `…/sessions/{deviceId}/revoke` |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| POST | `auth/sessions/revoke-all` | BFF exists · **OUT UI** |
| — | `ipAddress` bind | **OUT** |
| invent | RMMS `DevicesController` / `api/v1/devices` | **cấm** |
| GET/PUT | `auth/profile` · change-password | sibling `toi` / `toi-cap-nhat` / `toi-doi-mat-khau` |
| POST | `auth/logout` | **reuse** login-logout when revoke current only |

## 4. BFF vs API · tenant

- Decision: **reuse Auth sessions** via Mobile.Bff `AuthSessionsController` · **không** mobile-only API · **không** RMMS devices
- App biết: `{BffBase}/mobile-bff/api/v1` + `X-Device-Id` (Keychain/secure store)
- App **không** biết: Auth host · RMMS `:5101` · controller internals
- x-company-id: n/a for sessions self-scope

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| — | — | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-only** | signedInAt · lastSeenAt | format local dd/MM/yyyy HH:mm | no form/filter TZ |
| XCO | **n/a** | — | — | self sessions |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | load/revoke → **error surface** (PO Device AC) · **không** invent offline queue for sessions |
| GPS | **N/A** · no GPS/cam |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| Token / device | Keychain (iOS) / secure store (Android) + header `X-Device-Id` required |
| Confirm / Toast | kit dual · type ≥13/16 · **cấm** raw alert |
| Store (GAP-SA-STORE-01) | Auth sessions existing · **cấm** localhost/LAN in solution · PrivacyInfo/Play cover Auth session |
| GAP-MOB-BFF-01 | none — URL-MAP `/toi/thiet-bi` → GET/POST auth/sessions* live |
| GAP-MOB-ACT-02 | revoke current → reuse login-logout · revoke-all stays OUT |

## 6. Risks / unknowns

- UNCLEAR: **none**
- Parent `toi` `#meDevices` · back only · **không** gộp shell
- **Cấm** invent path · **cấm** fork DTO · **cấm** Write MFE/native ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| confirmedAt | 2026-11-19T07:28:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `toi-thiet-bi` · list |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | list view → **API-01 GET auth/sessions** · revoke → **API-02 POST …/revoke** · current → reuse logout |
| Screens / Pattern / devSlash | S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · Full-screen list · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android on STATUS |
| TZ/XCO/SHARE | display-only · n/a · n/a |
| entity / migration | none · Step 4b SKIP |
| BFF vs API | Mobile.Bff AuthSessions forward |
| Open questions | none (revoke-all / ipAddress UI = OUT) |
| Next | `/agent-tl-mobile` · task pack T-IOS-* · T-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:28:00.000Z |
| versionGate | ok |
| analyHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| bffContentHash | sha256:auth-sessions-forward |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
