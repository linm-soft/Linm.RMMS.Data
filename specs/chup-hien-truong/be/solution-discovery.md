# SA — Solution — chup-hien-truong (Chụp hiện trường / VIS)

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| title | [Mobile] Chụp hiện trường · Nhận diện mặt đường |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_ae73f69c`) |
| changeScope | `new_page` · native sheet→screen · BY-URL `/chup-hien-truong` · web VisCapturePage SSOT |
| packKind | **`sheet`** |
| stack | `native_dual` |
| Feature Kind | sheet · `DES-MOB-VIS-CAPTURE` · **≠** overwrite peer `vis-capture` |
| thisAction | **Chụp hiện trường / VIS** only · PhotoRow · GPS Acc≤30 · detect · Gắn/Bỏ qua · **cấm** gộp camera-tuan / anh-vi-tri / phan-anh / cam-patrol |
| domain | **AiVision** detect (+ optional uploads) · **Incident** create · **Patrol** sessions optional · device GPS/camera · **cấm** invent `api/v1/chup-hien-truong` / `ChupHienTruongController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** · `be_repo_confirm=rmms` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · dual proto · GAP-MOB-CHT-DUAL-01 closed · `handoff/design-compact.md` · `task_46222f60` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_b2f1d668` |
| prior · data_analy | **confirmed** · `_data-analy/chup-hien-truong-*` · contentHash `sha256:chup-hien-truong-control-hint-20261120` · bffContentHash `sha256:chup-hien-truong-bff-20261120` · `task_97dad7e8` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` ở role SA |
| versionGate | `rechecked` |
| taskId | `task_ae73f69c` |
| confirmedBy | agent autoApprove · `task_ae73f69c` |
| updatedAt | `2026-11-20T09:40:00.000Z` |
| contentHash | `sha256:chup-hien-truong-sa-sheet-20261120` |
| skillVersion | `2026.11.18.1` |

**Cấm:** invent `api/v1/chup-hien-truong` · invent path ngoài BFF table · clone domain controller trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · system `UIAlert` / `AlertDialog` · fake lat/lng · gõ tay tọa độ · nhận diện on-device · fake HTTP 200 / fake class khi POST fail · Write MFE/native ở role SA · chạy Step 4b / migration / e2e ở role này · overwrite peer `vis-capture` · re-scan demo (`hash skip`).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` |
| Domain | AiVision `AiVisionOpsController.Detect` (+ optional `AiVisionUploadsController`) · Incident `IncidentsController.Create` · Patrol `PatrolSessionsController.GetList` |
| API downstream | `POST ai-vision/detect` **live** · optional uploads · `GET patrol/sessions` live · `POST incident/incidents` live |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · **cấm** URLSession/OkHttp trong View |
| Prefill Loc | live `GET patrol/sessions` filter «Đang tuần» · fail/empty → empty loc label · **cấm** demoLoc · GPS accuracy **vẫn** device |
| GPS | Device CL / Fused · stamp «đã chốt» · gate **AccuracyM ≤ 30** trước detect · deny → `DES-MOB-GPS-DENY` · **chặn** detect + Gắn · **cấm** fake |
| Camera | Still PhotoRow · openCapture vision · `#i-camera` · **không** continuous finder (`camera-tuan` OUT) |
| Detect P1 | `POST ai-vision/detect` body full `DetectAiVisionRequest` · bind `DefectClass` / `Severity` · **cấm** Score % row P1 |
| Attach P1 | `POST incident/incidents` bind `DetectionId` + stamp · toast «Đã gắn sự cố» · **cấm** invent SC khi fail |
| Skip | Local dismiss · **không** API |
| Offline | POST detect/attach fail → queue local · sibling `patrol-offline` · Pattern B banner · **cấm** invent offline path |
| Persist BE mới | Detect body **đã live** · Step 4b **SKIP** role SA · harden engine (nếu Signed) → **pending TL/T-BE** · **cấm** SA migration |
| Peer | `vis-capture` keep wire · share API domain only · **không** overwrite |
| Out of pack | camera-tuan · anh-vi-tri · phan-anh · cam-patrol · detect-assets · edge-sync · files photo-geo · ERP.* · on-device model |

### Route decision

| | Choice |
|--|--------|
| Slug | `chup-hien-truong` → **sheet** · chrome `DES-MOB-VIS-CAPTURE` |
| App prefix | `mobile-bff/api/v1` |
| App path P1 detect | `POST ai-vision/detect` — ImageBase64 + Lat + Lng + AccuracyM + Engine/Note |
| App path P1 optional media | `POST ai-vision/uploads/init` · `PUT …/object` · `POST …/complete` — optional (P1 ưu tiên ImageBase64) |
| App path P1 optional loc | `GET patrol/sessions` |
| App path P1 write | `POST incident/incidents` — Gắn · bind `DetectionId` |
| Downstream | existing controllers · **không** dedicated `ChupHienTruongController` |
| GPS / camera / Skip | Device / local — **không** API |
| Step 4b | **SKIP** (roleOnly=sa · DTO live) · TL may open T-BE harden Detect stub nếu Signed — **cấm** invent path |
| Rationale | BFF table + real-data §B khớp live · GPS gate client · still capture · attach DetectionId · peer vis-capture share domain |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` catch-all | **cấm** `ChupHienTruongController` local trên BFF |
| BE HTTP | `AiVisionOpsController` · uploads · `IncidentsController` · `PatrolSessionsController` | live Detect · live Create · live sessions |
| Response DTO (detect) | `ApiResponse<AiVisionDetectionDto>` | `Id` · `Code` · `DefectClass` · `Score` · `Severity` · `RouteLabel` · `SectionId` · `Lat`·`Lng` · … |
| Request body (detect) | `DetectAiVisionRequest` **live** | `Engine?` · `Note?` · `ImageBase64?` · `Lat?` · `Lng?` · `AccuracyM?` · `VideoRef?` — **không** fork app-only |
| Request body (attach) | `CreateIncidentRequest` live | map từ detection + stamp — bảng dưới |
| HTTP app | reuse `DetectAiVisionUseCase` · `CreateIncidentUseCase` · `FetchPatrolSessionsUseCase` · PhotoRow still | **cấm** raw HTTP trong View |
| Location | `GetCurrentLocationUseCase` · `LocationReading` | allow / deny / unavailable · gate ≤ 30 m |
| Offline queue | `OfflineQueueStore` · `OfflineQueueKind.incident` | enqueue Attach payload · sync qua sibling |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Kit chrome | `LinmTopBar` · SectionLabel · PhotoRow · `LinmListRow` · Badge · `LinmPrimaryButton` · `LinmSecondaryButton` · `LinmToast` | Design kit_missing = none |
| Modals | GPS deny `DES-MOB-GPS-DENY` reuse | **cấm** system alert |
| Surfaces | New feature sheet/screen · entry van-de / incident-list `#i-camera` · AI hub chip | owner slug = `chup-hien-truong` |
| Tabs | Shell Tab giữ · pack `tabs: none` | **cấm** invent tab |

---

## BFF / API contract (SSOT · data_analy `chup-hien-truong-bff-endpoints.md`)

| Action | App path | BFF | Downstream | Live |
|--------|----------|-----|------------|------|
| Optional media init | `POST ai-vision/uploads/init` | proxy | `AiVisionUploadsController.Init` | **PASS** · optional P1 |
| Optional media object | `PUT ai-vision/uploads/{id}/object` | proxy | Put object | **PASS** · optional |
| Optional media complete | `POST ai-vision/uploads/complete` | proxy | Complete | **PASS** · optional |
| Nhận diện sau ảnh + GPS | `POST ai-vision/detect` | proxy | `AiVisionOpsController.Detect` | **PASS** · gate Acc≤30 |
| Optional reload detection | `GET ai-vision/detections/{id}` | proxy | GetById | **PASS** · optional |
| Prefill tuyến / ca | `GET patrol/sessions` | proxy | `PatrolSessionsController.GetList` | **PASS** · optional |
| Gắn sự cố | `POST incident/incidents` | proxy | `IncidentsController.Create` | **PASS** |
| GPS / camera / Skip | — | — | Device / local | **N/A** API |
| Offline / POST fail | — | — | local queue → `patrol-offline` | **không** invent path |
| Invent chup-hien-truong API | dedicated invent | — | — | **cấm invent** |

### Query params (sessions)

`search` · `status` · `route` · `page` · `pageSize`  
Mobile P1: `Status=Đang tuần` · `page=1` · `pageSize=50` · optional `audience=self`.

### Detect request (P1 — live fields)

| Field | Required | Notes |
|-------|----------|-------|
| `Engine` | optional | default `"P1"` từ app |
| `Note` | optional | session / stamp context |
| `ImageBase64` | **yes** sau capture (P1) | still JPEG/PNG base64 từ PhotoRow |
| `Lat` · `Lng` | **yes** khi GPS chốt | device · **cấm** fake |
| `AccuracyM` | **yes** khi GPS chốt | gate client ≤ 30 · request-only |
| `VideoRef` | optional | **không** P1 still |

UI bind **live** `DefectClass` / `Severity` — **cấm** hardcode demo class khi API trả khác.

### Client GPS gate — HARD

| Condition | Behavior |
|-----------|----------|
| GPS deny | Modal `DES-MOB-GPS-DENY` · **không** POST detect · **không** Gắn |
| Chưa chốt / AccuracyM thiếu | Pattern B / toast · **không** POST detect |
| AccuracyM **> 30** | validationBanner · **không** POST detect |
| AccuracyM ≤ 30 + ảnh | POST detect với body đầy đủ |

### Create incident (Gắn sự cố) — map từ detect + stamp

| UI / detect / stamp | → `CreateIncidentRequest` |
|---------------------|---------------------------|
| Phân loại / `DefectClass` | `Title` · `IncidentType` |
| `RouteLabel` / rowLoc | `RouteName` · `KmStart` |
| Detection `Id` | `DetectionId` |
| `Severity` / Mức | `Severity` |
| GPS chốt | `HasGps=true` |
| Note | `Description` optional |
| now | `RequestedAt` UTC |

Toast: **Đã gắn sự cố** (Design SSOT).

### Permissions

| Platform | Need |
|----------|------|
| iOS | Camera · Location When In Use · PrivacyInfo |
| Android | CAMERA · ACCESS_FINE_LOCATION · Play Data safety |

---

## Screen → flow (`#sc-vis-capture`)

1. Entry: van-de / incident-list banner `#i-camera` · AI hub chip `shared_action` → `/chup-hien-truong`
2. Auth: guest → login · **không** call domain
3. Optional: GET `patrol/sessions` → prefill rowLoc
4. PhotoRow capture still → GPS stamp Acc
5. Gate Acc≤30 → POST `ai-vision/detect` → bind rowClass / rowSev
6. Primary **Gắn sự cố** → POST `incident/incidents` · Secondary **Bỏ qua** → local dismiss
7. Offline / fail → Pattern B banner · queue local · **cấm** fake success

### Zones (ids)

`sc-vis-capture` · `sectionPhoto` · `photos` · `rowLoc` · `rowAcc` · `rowClass` · `rowSev` · `btnAttach` · `btnSkip` · `validationBanner` · `gpsDeny`

### Device AC (ids)

`AC-NAV` · `AC-PHOTO` · `AC-GPS` · `AC-GATE` · `AC-DET` · `AC-ATT` · `AC-SKIP` · `AC-OFF` · `AC-KIT` · `AC-BFF`

---

## Tasks (handoff TL)

| Id | Title | Deps | Notes |
|----|-------|------|-------|
| T-CHT-01 | Shell `#sc-vis-capture` · NavTitle · entry `#i-camera` / hub | DES-MOB-VIS-CAPTURE · AC-NAV | iOS+Android |
| T-CHT-02 | PhotoRow still + GPS Acc≤30 · gpsDeny · validationBanner | AC-PHOTO · AC-GPS · AC-GATE · DES-MOB-GPS-DENY | Device |
| T-CHT-03 | POST detect · bind rowClass/rowSev · optional uploads/sessions | AC-DET · AC-BFF | reuse UseCase |
| T-CHT-04 | Gắn sự cố CreateIncident · Skip dismiss · toast | AC-ATT · AC-SKIP | DTO bind DetectionId |
| T-CHT-05 | Pattern B offline queue · fail banners | AC-OFF | local → patrol-offline |
| T-CHT-06 | Wire ApiClient paths only · kit chrome | AC-KIT · AC-BFF | **cấm** invent path |

T-BE: optional harden Detect engine (stub→Signed) — **pending TL** · **không** SA Step 4b.

---

## OUT (cấm)

- invent `api/v1/chup-hien-truong` · dedicated BFF/BE controller · DbContext trên BFF
- ERP.* · mfeStdUrl · overwrite `vis-capture`
- `ai-vision/detect-assets` · `ai-vision/edge-sync` · `files/*` photo-geo · on-device vision
- camera-tuan · anh-vi-tri · phan-anh · cam-patrol
- Fake GPS / fake class / empty ImageBase64 · Step 4b / migration / e2e ở role SA

---

## Confirm gates

| Gate | Result |
|------|--------|
| design_confirm | **PASS** (prior · autoApprove) |
| solution_confirm | **approve** (autoApprove ON) |
| be_repo_confirm | **rmms** |
| kit_missing | **none** |
| Step 4b | **SKIP** (DTO live · roleOnly=sa) |
| e2e | queued `/agent-qa*` only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T09:40:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:chup-hien-truong-sa-sheet-20261120 |
| bffContentHash | sha256:chup-hien-truong-bff-20261120 |
| priorDesignHash | sha256:chup-hien-truong-control-hint-20261120 |
| taskId | `task_ae73f69c` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
