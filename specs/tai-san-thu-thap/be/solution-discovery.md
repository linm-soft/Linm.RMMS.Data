# SA — Solution — tai-san-thu-thap (mobile sheet)

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| title | [Mobile] Thêm tài sản thủ công · BY-URL `/tai-san/thu-thap` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_62588555`) |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design confirm) |
| formPattern | **create** · Pattern B · CTA luôn bật trừ `saving` · GPS deny on submit |
| stack | `native_dual` |
| Feature Kind | **sheet create** · BY-URL `/tai-san/thu-thap` · alias `/asset/collect` · web `AssetCollectPage` SSOT · **cấm** invent `CollectController` / Excel / list GET trên form UI |
| domain | **Asset** (`road-assets` create + init) × **Integration** (asset-types · road-routes/search) · optional **Patrol** sessions prefill · **không** ERP · **không** Finance `assets` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| peer | cite `asset-collect` / web AssetCollectPage · **cấm** overwrite peer |
| prior · design | **confirmed** · dual `#sc-tai-san-thu-thap` · `real_view_parity=v1` · `task_25073dec` |
| prior · po | **confirmed** · `po/requirement.md` · Pattern B · Device AC · `task_b3f27fac` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-thu-thap-*.md` · BFF live create · `task_0f3a9d7f` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| versionGate | `ok` |
| taskId | `task_62588555` |
| confirmedBy | agent autoApprove · `task_62588555` |
| updatedAt | `2026-11-19T20:10:00.000Z` |
| thisAction | **Sheet create** only · success/cancel → hub `tai-san` · **không** gộp list/AI/adjust · media POST = GAP P1 |

**Cấm:** invent `CollectController` / `POST api/v1/asset-collect` · invent media POST path P1 · Excel/export · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` · DbContext trên BFF · fork DTO mobile-only · list GET trên form UI · gõ tay Lat/Lng · fake 200 offline · native alert · WebView HTML · Write MFE/native ở SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite peer `asset-collect` · seed `ROAD_ROUTE_SEED` · Finance `api/v1/assets`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (create = **no invent offline queue** · fail → toast).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Asset `RoadAssetsController` create+init · Integration catalogs · optional Patrol |
| API host | `RMMS.Service.Api` Asset + Integration — **DONE** live · **không** endpoint mới |
| BFF mobile | `RoadAssetsMobileController` GET init + `[HttpPost]` · Integration proxy · Patrol opt |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | hub `tai-san` · list/AI/adjust/HITL · map engine · media upload (GAP) |

### Route decision

| | Choice |
|--|--------|
| Slug | `tai-san-thu-thap` → **sheet** · zones AC-02…AC-10 · `#sc-tai-san-thu-thap` · guestGate · leave dirty |
| App prefix | `mobile-bff/api/v1` |
| App paths | `GET asset/road-assets/init-data` · `GET integration/asset-types` · `GET integration/road-routes/search` · `GET patrol/sessions` (opt) · `POST asset/road-assets` (`Source=manual`) |
| Step 4b | **N/A create** — reuse Signed endpoints · media GAP optional later (không block Dev P1) |
| Rationale | Live BFF create + catalogs đủ Pattern B sheet — **cấm** invent CollectController |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Create | `RoadAssetsMobileController` POST | body `CreateRoadAssetRequest` · `Source=manual` · Code server `TS-yyyyMMdd-nnn` |
| Init status | GET `asset/road-assets/init-data` | default `tot` · fallback `STATUS_FALLBACK` |
| Types | GET `integration/asset-types` | Select AC-03 |
| Routes | GET `integration/road-routes/search` | SearchInput · **no seed** · 0 match → `--` |
| Prefill | GET `patrol/sessions` | optional Route/Km · fail → ignore |
| GPS | device geolocation | Lat/Lng RO · deny on submit · **cấm** gõ tay |
| Photos | device local | UI ≥1 · media POST **GAP-MOB-ASSET-COLLECT-MEDIA-01** |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Kit | LinmTopBar · TextField · Select · SearchInput · PhotoRow · Banner · Primary/Secondary · LeaveConfirm · Toast | Design `kit_missing_confirm=implement_kit` |
| Peer | `asset-collect` cite | **keep separate** · **cấm** overwrite |
| Nav | hub `tai-san` | success toast + cancel/back · sibling enqueue **none** |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| Auth | guest → Empty + Đăng nhập · **không** GET/POST | local `hasAccessToken` | sa-implement-gates | acGuestGate |
| Load catalogs | parallel GET init + types · routes on search | 3–4 GET | ios/android api | fail → `error.loadLookups` + retry |
| Form Pattern B | CTA always enabled trừ `saving` · validate on submit | local | formPattern create | banner string[] |
| GPS | acquire on open / retry · deny → block submit | device | offline-sync/device | LOOKUP gps* |
| Photos | local pick ≥1 · **không** upload P1 | device | — | media GAP |
| Submit | POST create · toast `Đã tạo {code}` · nav hub | POST `asset/road-assets` | api-endpoint | keep form on fail |
| Leave dirty | modal DES copy · Ở lại / Thoát | local | — | **cấm** native alert |
| Offline | toast error · **cấm** fake 200 · **cấm** invent outbox queue P1 | — | offline-sync | create-once |
| Step 4b | **skip** role SA · media optional later | — | — | **cấm** migration here |

---

## API contract (app paths · no prefix repeat)

| Method | Path | Zone | Body / query | Response use |
|--------|------|------|--------------|--------------|
| GET | `asset/road-assets/init-data` | AC-06 | — | statuses · default `tot` |
| GET | `integration/asset-types` | AC-03 | — | Select options |
| GET | `integration/road-routes/search` | AC-04 | `q` | SearchInput · no seed |
| GET | `patrol/sessions` | prefill opt | — | optional Route/Km · ignore fail |
| POST | `asset/road-assets` | AC-09 | `CreateRoadAssetRequest` | `code` toast · nav hub |

### CreateRoadAssetRequest (write)

| Field | Required | UI | Notes |
|-------|----------|-----|-------|
| `Name` | * | AC-02 | trim |
| `Type` | * | AC-03 | catalog code |
| `Route` | * | AC-04 | resolved · missing display `--` |
| `KmFrom` | * | AC-05 | |
| `KmTo` | | AC-05 | optional null |
| `Status` | * | AC-06 | default `tot` |
| `Lat` / `Lng` | * UI | AC-07 | device only |
| `Source` | * | const | **`manual`** |

**OUT UI:** GET list `asset/road-assets` · detail/PUT/DELETE · summary-by-type · media POST · Excel.

---

## Offline / GPS / media

| Concern | P1 decision |
|---------|-------------|
| Offline submit | Fail toast `error.create` · giữ form · **cấm** optimistic success |
| Offline catalogs | Fail `error.loadLookups` · status fallback ok · **cấm** hardcode types/routes |
| GPS deny | Báo lúc submit · LOOKUP `gpsDeny` / `error.gpsRequired` · **không** block form open |
| Photos | Local only · require ≥1 UI · **không** bind media API · GAP documented |
| Media Step 4b | **Pending later** · không block TL/Dev sheet create · **không** enqueue sibling media feature |

---

## Dev handoff (TL next)

| Track | Slash | Artifact |
|-------|-------|----------|
| Task break | `/agent-team-lead-mobile` | `task/tai-san-thu-thap.md` |
| iOS | `/agent-dev-ios` | `implement/ios.md` |
| Android | `/agent-dev-android` | `implement/android.md` |
| QA | `/agent-qa-mobile` (queued e2e) | `qa/scenarios.md` · CAPTURE |
| Review | `/agent-review-mobile` | `review/findings.md` |

T-* ids: TL owns. Dev: Pattern B · BFF paths trên · dual kit · guest/leave/GPS/photos local · **cấm** mock SSOT / invent CollectController.

---

## GAP / open

| Id | Severity | Decision |
|----|----------|----------|
| GAP-MOB-ASSET-COLLECT-MEDIA-01 | P1 documented | Photos local only · media POST MISSING · optional Step 4b later · **không** block SA/TL/Dev create |
| UNCLEAR | none | — |

---

## Confirm gate

| | |
|--|--|
| solution_confirm | **approve** |
| autoApprove | ON → tự confirm · không chờ board |
| DoR | Architecture + API contract + gates + GAP media chốt · compact written |
| Next | team-lead · roles sau = pending |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T20:10:00.000Z` |
| contentHash | sha256:tstt-sa-20261119a |
| contentHashPrior | sha256:tstt-ch-20261119a |
| versionGate | ok |
| taskId | `task_62588555` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=ok -->
