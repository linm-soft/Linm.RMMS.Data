# SA — Solution — tai-san-ai (mobile sheet)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| title | [Mobile] Camera AI nhận diện TS · BY-URL `/tai-san/ai` |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_16afc400`) |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design confirm) |
| formPattern | **detect** · Pattern B · CTA luôn bật trừ `detecting` · GPS Acc≤30 / deny on submit |
| stack | `native_dual` |
| Feature Kind | **sheet detect** · BY-URL `/tai-san/ai` · alias `/asset/ai` · web `AssetAiDetectPage` SSOT · **cấm** invent `asset-ai`/`tai-san-ai` controller · Excel · confirm/dismiss on slug |
| domain | **AiVision** (uploads + detect-assets) × **Integration** (road-routes/search) × optional **Patrol** sessions · nearby warn · **không** ERP · **không** Finance `assets` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy |
| peer | cite `asset-ai` / web-rmms-asset-ai / `AssetAiDetectPage` · **cấm** overwrite peer |
| prior · design | **confirmed** · dual `#sc-tai-san-ai` · SCORE **ẩn** detect · `real_view_parity=v1` · `task_cadff34c` |
| prior · po | **confirmed** · `po/requirement.md` · Pattern B · Device AC · CTX closed · `task_0e74d298` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ai-*.md` · BFF live detect/uploads · `task_403daf85` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role SA |
| versionGate | `ok` |
| taskId | `task_16afc400` |
| confirmedBy | agent autoApprove · `task_16afc400` |
| updatedAt | `2026-11-20T05:30:00.000Z` |
| thisAction | **Sheet detect** only · success toast Code → push HITL · cancel/back → hub `tai-san` · **không** gộp HITL confirm/dismiss · **không** list/create road-assets |

**Cấm:** invent `api/v1/asset-ai` / `tai-san-ai` controller · invent DTO fork · Excel/export · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` · DbContext trên BFF · confirm/dismiss on slug · Score% chrome trên detect · `mock://` ImageUrl · gõ tay Lat/Lng · fake 200 offline · native alert · WebView HTML · Write MFE/native ở SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite peer · seed `ROAD_ROUTE_SEED` · POST `detect-assets/batch` · Finance `api/v1/assets` · POST `asset/road-assets` trên CTA P1.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (detect = **no invent offline queue** · fail → toast).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | AiVision DetectAssets + Uploads + optional Nearby · Integration RoadRoutes · optional PatrolSessions |
| API host | `RMMS.Service.Api` AiVision + Integration + Patrol — **DONE** live · **không** endpoint mới |
| BFF mobile | `MobileApiProxyController` catch-all · rewrite `ai-vision/*` · `integration/*` · `patrol/*` |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` · detect auto Create Draft |
| Out of pack | hub `tai-san` · HITL confirm/dismiss (`tai-san-ai-hitl`) · list/create road-assets · map engine · batch detect |

### Route decision

| | Choice |
|--|--------|
| Slug | `tai-san-ai` → **sheet** · zones AA-01…AA-09 · `#sc-tai-san-ai` · guestGate · leave dirty · SCORE OUT |
| App prefix | `mobile-bff/api/v1` |
| App paths | `POST ai-vision/uploads/init` · `PUT ai-vision/uploads/{id}/object` · `POST ai-vision/detect-assets` · `GET integration/road-routes/search` · `GET patrol/sessions` (opt) · `GET ai-vision/asset-candidates/nearby` (opt) |
| Step 4b | **N/A** — detect/uploads **DONE** · **cấm** migration @ SA |
| Rationale | Live BFF AiVision + Integration đủ Pattern B sheet detect — **cấm** invent asset-ai controller |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Upload | AiVision uploads init + object | ImageUrl **required** · **cấm** `mock://` |
| Detect | POST `ai-vision/detect-assets` | `DetectAssetsRequest` · auto Draft · **không** POST asset-candidates riêng trên CTA |
| Routes | GET `integration/road-routes/search` | SearchInput · **no seed** · 0 match → `--` |
| Prefill | GET `patrol/sessions` | optional Route/PatrolTripId · fail → ignore |
| Nearby | GET `ai-vision/asset-candidates/nearby` | Banner soft AA-07 · **không** block P1 |
| GPS | device geolocation | Lat/Lng RO · Acc≤30 + deny on submit · **cấm** gõ tay · BE reject cả 0 |
| Camera/photos | device → uploads | PhotoRow + Camera · bind ImageUrl |
| SCORE | Design | **ẩn** % trên detect · bind HITL · **cấm** hardcode demo % |
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View · **cấm** VM→raw HTTP |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| Kit | LinmTopBar · PhotoRow/Camera · SearchInput · GPS Text · Banner · Primary/Secondary · LeaveConfirm · Toast · Empty · TabBar | Design `kit_missing_confirm=implement_kit` |
| Peer | `asset-ai` / web-rmms-asset-ai cite | **keep separate** · **cấm** overwrite |
| Nav | hub `tai-san` · success → HITL | sibling enqueue **`tai-san-ai-hitl`** |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| Auth | guest → Empty + Đăng nhập · **không** upload/detect | local `hasAccessToken` | sa-implement-gates | guestGate |
| Prefill | optional GET sessions · ignore fail | `patrol/sessions` | ios/android api | AA-06 |
| Route search | SearchInput · no seed | `integration/road-routes/search` | — | AA-05 · ROUTE-01 |
| Media | init → PUT object → ImageUrl | uploads | api-endpoint | MEDIA-01 · **cấm** mock:// |
| Form Pattern B | CTA always enabled trừ `detecting` · validate on submit | local | formPattern detect | banner string[] |
| GPS | acquire on open / retry · Acc≤30 + deny → block submit | device | offline-sync/device | LOOKUP gps* |
| Nearby | soft banner · không block | nearby (opt) | — | AA-07 |
| Submit | uploads (if needed) → POST detect · toast Code · push HITL | `detect-assets` | api-endpoint | keep form on fail · DET-01 |
| SCORE chrome | **ẩn** trên detect | — | design | GAP-MOB-TSAI-SCORE-01 closed |
| Leave dirty | modal DES copy · Ở lại / Thoát | local | — | **cấm** native alert |
| Offline | toast error · **cấm** fake 200 · **cấm** invent outbox queue P1 | — | offline-sync | detect-once |
| Step 4b | **skip** role SA · endpoints DONE | — | — | **cấm** migration here |
| HITL | OUT slug · enqueue sibling | confirm/dismiss | — | HITL-01 |

---

## API contract (app paths · no prefix repeat)

| Method | Path | Zone | Body / query | Response use |
|--------|------|------|--------------|--------------|
| POST | `ai-vision/uploads/init` | AA-03 | upload meta | upload id + token |
| PUT | `ai-vision/uploads/{id}/object` | AA-03 | binary + token | ImageUrl |
| POST | `ai-vision/detect-assets` | AA-08 | `DetectAssetsRequest` | `AssetCandidateDto[]` · Code/Id toast · nav HITL |
| GET | `integration/road-routes/search` | AA-05 | `q` | SearchInput · no seed |
| GET | `patrol/sessions` | AA-06 opt | — | optional Route/PatrolTripId · ignore fail |
| GET | `ai-vision/asset-candidates/nearby` | AA-07 opt | Lat/Lng | soft warn |

### DetectAssetsRequest (write)

| Field | Required | UI | Notes |
|-------|----------|-----|-------|
| `ImageUrl` | **yes** | AA-03 after uploads | **cấm** `mock://` |
| `Lat` / `Lng` | **yes** | AA-04 device | Acc≤30 · BE reject cả 0 · **cấm** gõ tay |
| `RouteId` | **yes** | AA-05 / sessions | resolved SearchInput |
| `RouteLabel` | no | display | |
| `PatrolTripId` | no | AA-06 | session Id |
| `Engine` | no | const | default P1 |
| `HasImage` / `ImageFileName` | no | upload meta | |

### Response `AssetCandidateDto[]` (read · detect)

| Field | UI |
|-------|-----|
| `Code` · `Id` | toast + handoff HITL |
| `AssetClass` | đề xuất (HITL bind) |
| `Score` | **ẩn** trên detect · HITL |
| `RouteLabel` · Km | vị trí text |
| `Lat` · `Lng` | verify |
| `NearbyRisk` | AA-07 soft |

**OUT UI this slug:** confirm/dismiss · GET asset-candidates list/detail · POST road-assets · Excel · batch detect · Score% chrome.

---

## Offline / GPS / media

| Concern | P1 decision |
|---------|-------------|
| Offline submit | Fail toast `error.detect` · giữ form · **cấm** optimistic success |
| Offline lookups | Route search / sessions fail → banner/ignore · **cấm** hardcode routes |
| GPS deny / Acc>30 | Báo lúc submit · LOOKUP gpsDeny / gpsAccuracy · **không** block form open |
| Photos/media | Camera/PhotoRow → uploads init+object → ImageUrl · **cấm** skip upload |
| Media Step 4b | **N/A** — uploads live · **không** GAP invent |

---

## Dev handoff (TL next)

| Track | Slash | Artifact |
|-------|-------|----------|
| Task break | `/agent-team-lead-mobile` | `task/tai-san-ai.md` |
| iOS | `/agent-dev-ios` | `implement/ios.md` |
| Android | `/agent-dev-android` | `implement/android.md` |
| QA | `/agent-qa-mobile` (queued e2e) | `qa/scenarios.md` · CAPTURE |
| Review | `/agent-review-mobile` | `review/findings.md` |

T-* ids: TL owns. Dev: Pattern B · BFF paths trên · dual kit · guest/leave/GPS Acc≤30 · uploads→detect · SCORE ẩn · success→HITL · **cấm** invent controller / confirm on slug / mock://.

Sibling: enqueue **`tai-san-ai-hitl`** (confirm/dismiss OUT).

---

## GAP / open

| Id | Severity | Decision |
|----|----------|----------|
| GAP-MOB-TSAI-SCORE-01 | closed | Score% **ẩn** detect · bind HITL |
| GAP-MOB-TSAI-CTX-01 | closed | PO wrote CTX |
| Sibling HITL | planned | `tai-san-ai-hitl` · confirm/dismiss OUT slug |
| UNCLEAR | none | — |

---

## Confirm gate

| | |
|--|--|
| solution_confirm | **approve** |
| autoApprove | ON → tự confirm · không chờ board |
| DoR | Architecture + API contract + gates + SCORE/HITL chốt · compact written |
| Next | team-lead · roles sau = pending |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T05:30:00.000Z` |
| contentHash | sha256:tsai-sa-20261120a |
| contentHashPrior | sha256:tai-san-ai-control-hint-20261120 |
| versionGate | ok |
| taskId | `task_16afc400` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=ok -->
