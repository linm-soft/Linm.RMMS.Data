# Solution discovery — toi-ly-trinh

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_c8d03d86` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · Auth NuGet `GetProfile` + `AuthProfileEnrichMiddleware` |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · enrich từ RMMS `integration/users/me` |
| Auth | `ServiceEndpoints:AuthenticationService` → Auth `users/me` (profile) |
| RMMS gate | `ServiceEndpoints:RmmsApi` → `GET api/v1/integration/users/me` → inject `segments` / `confirmations` |
| DB | **none** this turn — **cấm** assume new table / invent `ly-trinh` domain |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi Auth/RMMS host trực tiếp · invent `api/v1/ly-trinh` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · POST trên slug này.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Sheet RO lý trình · slug `/toi/ly-trinh` · MyChainagePage · zone ME-CHAINAGE / DES-MOB-CHAINAGE |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | Auth `GetProfile` `[Authorize]` · enrich middleware inject arrays · Forward JWT (+ `X-Company-Id` nếu shell có) |
| persist | **n/a** — display only · **không** typed CRUD · **không** local invent queue |
| SSOT anti-duplicate | **reuse** profile enrich · CTA nav sibling `xac-nhan-tuyen?cap-nhat=1` · **không** wire POST route-confirm |
| Step 4b / migration | **SKIP** |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE | pageTitle · currentTitle · segment.line · noSpan · historyTitle · confirmation.* · noHistory · updateChainage · toastFail | Auth profile enrich DTO | — (no persist) | N/A · demo=N/A · **cấm** re-scan |
| Empty segment | noSpan | client empty copy | — | GAP-F-TLT-03 |
| Empty history | noHistory | client empty copy | — | — |
| CTA update | updateChainage | client nav only | — | sibling · **OUT POST** |
| Load fail | toastFail | client Toast | — | offline/5xx |

formPattern: **N/A** (2 cards display + primary CTA nav) · changeScope: **new_page** · packKind: **sheet** · thisAction: Sheet ME-CHAINAGE only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle pageTitle | shell title · **không** API field |
| SectionTitle currentTitle / historyTitle | static copy |
| Text segment.line | GET profile → `segments[]` · format **spanLine** (GAP-F-TLT-01): routeCode + kmFrom–kmTo |
| Text empty noSpan | `segments` empty/missing → «Chưa có tuyến…» |
| Text datetime confirmation.when | `confirmations[].confirmedAt` ISO → vi-VN local |
| Text confirmation.meta | span từ routeCode/km* · **hoặc** manager copy khi `isManager` + no route (GAP-F-TLT-04) |
| Text empty noHistory | `confirmations` empty → «Chưa có lần xác nhận.» |
| Button primary updateChainage | **nav** `xac-nhan-tuyen?cap-nhat=1` · **không** API call trên slug |
| Toast toastFail | load fail · **cấm** raw Alert |
| Back | → parent `toi` `#meChainage` |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | profile root `{ data: { … } }` hoặc flat · arrays `segments` / `confirmations` · mirror `roleGate.fromDto` |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/toi-ly-trinh-bff-endpoints.md` · bffContentHash `sha256:tlt-bff-20261119a`

### API-01: GET auth/profile

| | |
|--|--|
| Purpose | Load lý trình hiện tại (`segments`) + lịch sử xác nhận (`confirmations`) |
| Permission | `[Authorize]` · JWT |
| Tenant | self profile · forward `Authorization` · `X-Company-Id` nếu shell có |
| Request | none (Bearer) |
| Response | enrich: `segments[]` (`routeCode` · `kmFrom` · `kmTo`) · `confirmations[]` (`confirmedAt` · `routeCode?` · `kmFrom?` · `kmTo?` · `isManager`) |
| Errors | offline → toastFail · 401 → reuse auth/guest · 5xx toastFail · **không** silent empty pretend |
| Form surfaces | S-TLT-01 · ME-CHAINAGE · segment · confirmation |
| Field map | see §2 · refresh on appear + after return from sibling |
| **gates.tz** | display-only format vi-VN local · **không** form/filter TZ |
| **gates.xco** | forward header only · **không** cross-company read invent |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/toi-ly-trinh.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| data-import | N/A |
| Sample | `{ "segments":[{ "routeCode":"QL1", "kmFrom":12.5, "kmTo":18.0 }], "confirmations":[{ "confirmedAt":"2026-11-01T08:00:00Z", "routeCode":"QL1", "kmFrom":12.5, "kmTo":18.0, "isManager":false }] }` |
| Migration | **none** |
| BFF | Auth `GetProfile` + `AuthProfileEnrichMiddleware` → Auth users/me · RMMS `integration/users/me` inject |

### OUT of slug (cấm catalog / wire turn này)

| Method | Path | Note |
|--------|------|------|
| POST | `integration/users/me/route-confirm` | sibling `xac-nhan-tuyen` · **nav only** từ CTA |
| invent | `api/v1/ly-trinh` / LyTrinhController | **cấm** |
| GET | `gis/chainage` | patrol/map · **OUT** sheet này |
| — | filter / export / typed CRUD | **OUT** |
| PUT | `auth/profile` · change-password · sessions | sibling `toi-*` |

## 4. BFF vs API · tenant

- Decision: **reuse Auth profile + enrich** via Mobile.Bff · **không** mobile-only ly-trinh API · **không** invent RMMS domain
- App biết: `{BffBase}/mobile-bff/api/v1` + Bearer (+ company nếu shell)
- App **không** biết: Auth host · RMMS `:5101` · enrich middleware internals
- x-company-id: forward nếu shell đã có · self-scope profile

## 5. Data model / EF

| Entity | Columns | Migration |
|--------|---------|-----------|
| — | — | **none** · Step 4b **SKIP** |

## 5b. Implement gates (confirm) — REQUIRED

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **display-only** | confirmation.when | format vi-VN local | no form/filter TZ |
| XCO | **forward-only** | GET auth/profile | header nếu shell | no invent cross-read |
| SHARE | **n/a** | — | — | no shared table |

## 5c. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | load → **toastFail** «Không tải được lý trình.» (AC-TLT fail) · **không** invent offline cache/queue cho sheet RO |
| GPS | **N/A** · no GPS/cam trên slug · GIS chainage **OUT** |
| Camera / upload | **N/A** |
| Push targetUrl | **N/A** this turn |
| Token / device | reuse shell Bearer · **không** require X-Device-Id riêng cho profile GET |
| Confirm / Toast | LinmToast dual · **cấm** raw Alert · Confirm N/A (CTA = nav) |
| Store (GAP-SA-STORE-01) | Auth/RMMS existing · **cấm** localhost/LAN in solution · PrivacyInfo/Play cover network Auth |
| GAP-MOB-BFF-01 | none — URL-MAP `/toi/ly-trinh` → GET `auth/profile` live |
| GAP-MOB-ACT-02 | CTA → sibling nav · POST route-confirm stays OUT · DEP-XNT sibling draft |
| MOB-TLT-NAV/DATA | dual iOS+Android · refresh after sibling return · spanLine + manager copy |

## 6. Risks / unknowns

- UNCLEAR: **none**
- Sibling `xac-nhan-tuyen` STATUS draft = **DEP-XNT** note · **không** gộp · CTA vẫn nav (implement sibling riêng)
- Parent `toi` `#meChainage` · back only · **không** gộp shell
- **Cấm** invent path · **cấm** fork DTO · **cấm** Write MFE/native ở role SA

## Confirm

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| be_repo_confirm | rmms |
| Step 4b | SKIP |
| confirmedAt | 2026-11-19T08:15:00.000Z |

## Handoff → Team lead

| Field | Value |
|-------|-------|
| feature / packKind | `toi-ly-trinh` · sheet |
| phase_from / phase_to | sa → team_lead |
| STATUS | confirmed |
| formType / FormMode↔API | sheet RO → **API-01 GET auth/profile** · CTA → nav sibling (OUT POST) |
| Screens / Pattern / devSlash | S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · Full-screen sheet · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · reviewUrlIos/Android = prototype/ios\|android/index.html |
| TZ/XCO/SHARE | display-only · forward-only · n/a |
| entity / migration | none · Step 4b SKIP |
| BFF vs API | Mobile.Bff Auth GetProfile + AuthProfileEnrichMiddleware |
| Open questions | none (DEP-XNT = note · POST/GIS/invent = OUT) |
| Next | `/agent-tl-mobile` · task pack T-IOS-* · T-AND-* · T-BE n/a · e2eQa queued QA |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:15:00.000Z |
| versionGate | ok |
| analyHash | sha256:tlt-ctrl-20261119a |
| bffContentHash | sha256:tlt-bff-20261119a |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
