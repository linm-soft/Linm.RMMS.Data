# Solution discovery — toi

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_32e7ec4f` · skillVersion: `2026.11.15.2`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · Auth package rewrite |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · enrich only via AuthProfileEnrichMiddleware |
| Auth | `Linm.Platform.Authentication.Bff` · `GetProfile` · downstream `users/me` |
| DB | **none** this turn — **cấm** assume new table / Schema_* |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi `:500x` / `:5101` · invent `GET toi` / `GET me` RMMS · DbContext trên Mobile.Bff.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Auth profile shell · MeTabPage SSOT · slug `/toi` |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | AuthPrefixRewriteMiddleware → Auth `web-bff/api/v{version}/auth` |
| enrich | AuthProfileEnrichMiddleware → jobTitle* · roleCaps · fullName (RMMS gate) |
| persist | **n/a** — read-only profile · local viewRole · JWT companyId |
| SSOT anti-duplicate | **reuse** login-logout for logout · siblings own endpoints |
| Step 4b / migration | **SKIP** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| S-TOI-01 · DES-MOB-ME · shell view | displayName · orgSignal · views.* · rows me* · loginCta | auth DTO + JWT + local OS/offline | — (no persist) | N/A · demo MeTabPage zone DES-MOB-ME |
| Guest | loginCta | — | — | → login |
| Logout confirm | meLogout | reuse login-logout | — | **cấm** wire turn `toi` as owner |

formPattern: **N/A** (shell list · no submit) · changeScope: **new_page** · packKind: **shell**

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| Text display (displayName) | GET `auth/profile` → fullName / displayName enrich |
| Text + SignalQuality (orgSignal) | JWT/token `companyId` + OS signal · **không** invent org API |
| TileSelect (views.*) | **local** `writeViewRole` · **không** BFF |
| ListRow (meOffline…meInfo) | **nav only** → sibling AC · **cấm** wire sibling API turn `toi` |
| ListRow+Confirm (meLogout) | **reuse** POST `auth/logout` = login-logout |
| Button (loginCta) | guest → login route |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | scalar profile DTO only |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.

### API-01: GET auth/profile

| | |
|--|--|
| Purpose | Shell Tôi — họ tên · roleCaps · jobTitle* (enrich) |
| Permission | `[Authorize]` · JWT |
| Tenant | X-Company-Id / token companyId (display only) |
| Request | none (Bearer) |
| Response | Auth profile + enrich: fullName/displayName · jobTitle* · roleCaps |
| Errors | 401 → guest / loginCta · 5xx toast |
| Form surfaces | S-TOI-01 view only |
| Field map | `displayName` → enrich fullName · `orgSignal.companyId` → JWT · views → local |
| **gates.tz** | n/a |
| **gates.xco** | n/a |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/toi.md` |
| Demo HTML | web MeTabPage · zone `DES-MOB-ME` · **cấm** re-scan (hash skip) |
| Demo JSON | N/A |
| data-import | N/A |
| Sample | `{ "fullName": "…", "roleCaps": […], "jobTitle": "…" }` |
| Migration | **none** |
| BFF SSOT | `_data-analy/toi-bff-endpoints.md` · bffContentHash `sha256:auth-profile-enrich+rewrite` |

### API-02: POST auth/logout — **reuse only**

| | |
|--|--|
| Purpose | Đăng xuất sau Confirm trên `#meLogout` |
| Ownership | **login-logout** · **cấm** gọi turn `toi` as new API owner |
| Permission | `[Authorize]` |
| Request / Response | per login-logout solution |
| Form surfaces | Confirm sheet meLogout |
| Migration | none |
| Note | Document for TL/Dev wiring · reuse existing client |

### OUT of slug `toi` (sibling — **cấm** catalog turn này)

| Method | Path | Owner slug |
|--------|------|------------|
| PUT | `auth/profile` | toi-cap-nhat |
| POST | `auth/change-password` | toi-doi-mat-khau |
| GET/POST | `auth/sessions*` | toi-thiet-bi |
| GET | `integration/feedbacks` | toi-gop-y |
| offline queue / notify badge | local / chrome | luu-tru · thong-bao |

## 4. BFF vs API · tenant

- Decision: **reuse Web Auth BFF** via Mobile.Bff rewrite + enrich · **không** mobile-only API · **không** RMMS list trên shell
- App biết: `{BffBase}/mobile-bff/api/v1` only
- App **không** biết: Auth `:5001` · RMMS `:5101` · Auth package internals
- x-company-id: from token for display · **không** XCO list/cross-read

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| — | — | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | — | — | no datetime form/filter |
| XCO | **n/a** | — | — | profile self only |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | Hub open · row `#meOffline` → sibling `luu-tru` · local queue count · **cấm** invent BFF |
| GPS | **N/A** on slug toi |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| SignalQuality | OS · labels Tốt/TB/Yếu/Mất mạng (PO Device AC) |
| Store (GAP-SA-STORE-01) | Profile = existing Auth · **cấm** localhost/LAN in solution · family `1` → **cấm** claim iPad listing · PrivacyInfo/Play already cover Auth session |
| GAP-MOB-BFF-01 | none — path live URL-MAP `/toi` → GET auth/profile |
| GAP-MOB-ACT-02 | child/sibling actions stay on sibling solutions |

## 6. Risks / unknowns

- UNCLEAR: **none**
- Peer pack `me` kept separate · siblings enqueue pending_confirm only
- **Cấm** invent path · **cấm** fork DTO · **cấm** Write MFE/native ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| confirmedAt | 2026-11-15T03:40:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `toi` · shell |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | shell view → **API-01 GET auth/profile** · logout **reuse API-02** |
| Screens / Pattern / devSlash | S-TOI-01 · Full-screen shell tab · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android prototype paths on STATUS |
| TZ/XCO/SHARE | n/a · n/a · n/a |
| entity / migration | none · Step 4b SKIP |
| BFF vs API | Mobile.Bff Auth rewrite+enrich |
| Open questions | none |
| Next | `/agent-tl-mobile` · task pack T-IOS-* · T-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-15T03:40:00.000Z |
| versionGate | ok |
| analyHash | sha256:3b5c7f6df88c3fb7054c1eb3a309f66fa7b56fb06cecaa878e710e4b0b389d6b |
| bffContentHash | sha256:auth-profile-enrich+rewrite |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=ok -->
