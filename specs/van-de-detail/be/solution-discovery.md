# SA — Solution — van-de-detail (Chi tiết sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| title | [Mobile] [Incident] -> Chi tiết sự cố |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_3b88c331`) |
| changeScope | `new_page` |
| packKind | **`sheet`** · `#INC-D` / `DES-MOB-INC-DETAIL` · BY-URL `/van-de/:id` · **cấm** bottom-sheet hub · **cấm** overwrite `incident-detail` |
| stack | `native_dual` |
| Feature Kind | **sheet** · entry van-de card/icon · after van-de-moi · read-only detail + close + peer CTAs |
| thisAction | **Chi tiết sự cố** only · GET by id · POST close · peer nav · **cấm** typed CRUD / export / invent `api/v1/van-de*` |
| domain | **Incident** · **File** (optional photos) · **cấm** invent `VanDeDetailController` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_31b5fa63` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_15461d83` |
| prior · data_analy | **confirmed** · `_data-analy/van-de-detail-*.md` · contentHash `sha256:van-de-detail-control-hint-20261120` · bffContentHash `sha256:van-de-detail-bff-20261120` |
| peer | `incident-detail` / web-rmms-incident keep · siblings `van-de-trao-doi` · `uoc-luong` · `cong-viec` nav only — **không** overwrite / enqueue |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role SA |
| versionGate | `first-write` |
| taskId | `task_3b88c331` |
| confirmedBy | agent autoApprove · `task_3b88c331` |
| updatedAt | `2026-11-20T11:25:00.000Z` |

**Cấm:** invent `api/v1/van-de*` · invent path ngoài BFF table · clone domain controller trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · system `UIAlert` / `AlertDialog` · fake GPS / invent LatLng · POST assign trên detail CTA · Write MFE/native ở role SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite incident-detail.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` |
| Domain | Incident (GetById · Close) · File optional object for gallery |
| API downstream | existing `IncidentsController` — **không** dedicated VanDeDetail* |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` · File proxy optional |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · **cấm** raw URLSession/OkHttp trong View |
| Sheet | `#INC-D` · hero + rows + photos RO + peer CTAs + close · owns chrome «Chi tiết sự cố» |
| GPS | Bind `HasGps`/`Lat`/`Lng` from DTO only · tap → `van-de?view=map&focus=` · **cấm** fake · **GAP-MOB-VDD-GPS-01 → Dev** |
| Camera / media | Gallery RO · `MediaIds` + optional `GET files/{id}/object` · pins sidecar · **cấm** capture/upload trên slug |
| Offline | Cache last GET payload (read) · queue `POST …/close` when offline · toast sync · **cấm** fake 200 |
| Persist BE mới | **không** — reuse GetById + CloseIncidentRequest live · Step 4b **N/A** |
| Sibling | van-de (list/map) · van-de-moi · van-de-trao-doi / uoc-luong / cong-viec **nav only** · incident-detail **keep** |
| Out of pack | invent van-de API · assign POST · PUT/DELETE · export · checklist/chat forms · mfeStdUrl · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `van-de-detail` → **sheet** · owner `#INC-D` / `DES-MOB-INC-DETAIL` · web `/van-de/:id` · IncidentDetailPage |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET incident/incidents/{id}` · `POST incident/incidents/{id}/close` · optional `GET files/{id}/object` |
| Peer nav | local only — `van-de-trao-doi?id=` · `uoc-luong?incidentId=` · `cong-viec?…&mode=assign` · back `van-de` |
| Step 4b | **N/A** — không endpoint/migration mới · gaps = client wire + roleCaps + GPS bind |
| Rationale | BFF table + real-data khớp live Incident GetById/Close · peer CTAs = nav · DUAL-01 Design closed |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` | **cấm** `VanDeDetailController` local |
| BE HTTP | Incidents GetById · Close · File object opt | **cấm** invent van-de path |
| Bind DTO | `IncidentDto` live | Code · Status · Title · IncidentType · Route* · Km* · Severity · HasGps/Lat/Lng · Reporter* · RequestedAt · Checks · Description · ResolvedOnSite · MediaIds · Pins |
| Close body | `CloseIncidentRequest.Note` opt | empty OK · disable when Status closed/completed |
| Assign CTA | nav `cong-viec` only | **cấm** POST `…/assign` trên detail · **GAP-MOB-VDD-ROLE-01 → Dev** (roleCaps hide/disable) |
| GPS | DTO only · map-focus parent | **GAP-MOB-VDD-GPS-01 → Dev** · **cấm** invent coords |
| Photos | RO gallery | optional File object · **cấm** upload/edit trên slug |
| HTTP app | UseCases + ApiClient | **cấm** raw HTTP trong View |
| Offline queue | `OfflineQueueStore` · Close | sync sibling offline pattern |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Kit | LargeTitle · Text · Badge · ListRow · Gallery · PeerButton · Textarea · Primary · loadError · empty404 | kit_missing Design **none** |
| Modals | loadError banner+retry · empty404 | **cấm** system alert |
| Surfaces | Full screen sheet · **cấm** bottom-sheet packKind |
| Tabs | Shell Tab incident active | **cấm** invent (`GAP-TAB-01`) |
| Dual | iOS + Android same zones | **GAP-MOB-VDD-DUAL-01** Design **closed** |
| Peer pack | incident-detail · van-de · van-de-moi | **keep** · **không** overwrite |

---

## BFF / API contract (from analy BFF table)

| Action / zone | Method | App path | BFF | Downstream | Gap |
|---------------|--------|----------|-----|------------|-----|
| Load chi tiết | GET | `incident/incidents/{id}` | proxy | `IncidentsController.GetById` | **CLOSED** live |
| Đóng sự cố | POST | `incident/incidents/{id}/close` | proxy | `Close` · `CloseIncidentRequest` | **CLOSED** wire |
| Photo object (opt) | GET | `files/{id}/object` | proxy/File | File | optional |
| Nav Trao đổi | — | — | — | local nav | **không** API |
| Nav Ước lượng | — | — | — | local nav | **không** API |
| Nav Giao việc | — | — | — | local nav | **không** POST assign |
| GPS → map focus | — | — | — | local nav | **không** API |
| Nav back list | — | — | — | local nav | **không** API |

**OUT (cấm invent / gọi trên slug):** `api/v1/van-de*` · ERP.* · PUT/DELETE incidents · POST assign · comments/messages · list/create · Excel/export.

### DTO bind (zones)

| Field | Zone |
|-------|------|
| `Id` | route / nav key |
| `Code` · `Status` | `#hero` |
| `Title` · `IncidentType` · `RouteName`/`RouteCode` · `KmStart`/`KmEnd` · `Severity` | `#rows` |
| `HasGps` · `Lat` · `Lng` | `#rows` rowGps · map-focus |
| `ReporterName` · `ReporterPhone` · `RequestedAt`/`CreatedAt` · `Checks[]` · `Description` · `ResolvedOnSite`/`OnSiteResult` | `#rows` |
| `MediaIds` · `Pins` | `#detail.photos` |

---

## Offline / GPS / store

| Topic | Decision |
|-------|----------|
| Offline read | Cache last successful GET by id · show stale + banner when reconnect fail |
| Offline close | Queue POST close · disable double-submit · toast when synced · **cấm** optimistic fake closed without queue |
| GPS | Bind only when `HasGps` + Lat/Lng present · else hide/disable map CTA (`?nogps=1` proto) · **cấm** fake |
| Privacy / store | Location used only for display/nav focus from server coords · no new device GPS capture on this sheet · PrivacyInfo / Play Data safety unchanged vs peer detail (`GAP-SA-STORE-01`) |

---

## Gaps → Dev / TL

| GAP | Owner | Note |
|-----|-------|------|
| GAP-MOB-VDD-DUAL-01 | Design | **closed** (dual proto + reviewUrl) |
| GAP-MOB-VDD-ROLE-01 | Dev | roleCaps close/assign · hide/disable when no cap (`?nocaps=1`) |
| GAP-MOB-VDD-GPS-01 | Dev | no fake coords · map-focus only when DTO has GPS |
| GET fail / 404 | Dev | `#loadError` banner+retry · `#empty404` |
| Close when closed | Dev | disable `#detail.close` / note when Status closed/completed (`?closed=1`) |

Step 4b / migration / new BE endpoint: **N/A**.

---

## Tasks (ids for TL)

| id | scope | note |
|----|-------|------|
| T-VDD-IOS-01 | iOS sheet `#INC-D` | bind GET · zones Design |
| T-VDD-IOS-02 | iOS close + offline queue | POST close · roleCaps |
| T-VDD-IOS-03 | iOS peer nav + GPS | chat/estimate/assign · map-focus · no fake |
| T-VDD-AND-01 | Android sheet | same contract dual |
| T-VDD-AND-02 | Android close + offline | same |
| T-VDD-AND-03 | Android peer nav + GPS | same |
| T-VDD-QA-01 | QA | AC-01…10 · e2e-qa-mobile · Maestro |
| T-BE | — | **n/a** · Step 4b N/A |

---

## Confirm gate

| Gate | Result |
|------|--------|
| Design confirmed | **PASS** · dual + reviewUrl · design-compact |
| BFF table matches | **PASS** · GetById + Close + File opt · no invent |
| Offline / GPS | **PASS** (contract) · ROLE/GPS wire → Dev |
| Step 4b | **N/A** |
| solution_confirm | **approve** (autoApprove ON) |
| next | **team-lead** · `/agent-team-lead-mobile` · e2e queued QA |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:25:00.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-detail-sa-sol-20261120 |
| bffContentHash | sha256:van-de-detail-bff-20261120 |
| priorDesignHash | sha256:van-de-detail-control-hint-20261120 |
| taskId | `task_3b88c331` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
