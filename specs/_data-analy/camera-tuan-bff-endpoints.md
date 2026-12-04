# BFF endpoints — camera-tuan (mobile · Camera tuần đường)

| | |
|---|---|
| feature | `camera-tuan` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → RMMS.Service.Api · Patrol · AiVision · Incident · Files |
| changeScope | `new_page` · task `task_e84b2caf` |
| packKind | `sheet` |
| source | CTX `camera-tuan.md` · `CamPatrolPage` · URL-MAP `/camera-tuan` · DOMAIN-MAP Patrol/AiVision/Incident |
| **cấm** | invent `api/v1/camera-tuan` · ERP.* · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## § Delta Current vs New

| Item | Current | New |
|------|---------|-----|
| Paths | Web MFE đã gọi Mobile.Bff | Native **reuse** cùng `{resource}` · **không** invent |
| Detect body | `ImageBase64` / edge evidence | DoD: non-null frame/evidence · fail toast |
| Step 4b | DTO live | **SKIP** data_analy |

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | Patrol · AiVision · Incident · Files | **Không** — proxy rewrite |
| Dedicated CameraTuanController | **không** | **cấm invent** |

## Table — `#sc-cam-patrol` · CP-01

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Prefill ca / tuyến stamp | GET | `patrol/sessions` | proxy | Patrol sessions | CTX · URL-MAP | filter Đang tuần · audience=self |
| Km stamp optional | GET | `patrol/sessions/{id}/check-ins` | proxy | check-ins | CamPatrol endpoint | optional |
| Detect server | POST | `ai-vision/detect` | proxy | AiVisionOps.Detect | CTX · ImageBase64* | FRAME-01 |
| Edge ONNX hit sync | POST | `ai-vision/edge-sync` | proxy | edge-sync | web CamPatrol | EDGE-01 |
| Detection by id | GET | `ai-vision/detections/{id}` | proxy | GetById | DOMAIN-MAP | optional |
| Confirm tạo sự cố | POST | `incident/incidents` | proxy | Incidents.Create | CTX | DetectionId · HasGps |
| Upload evidence | POST/PUT | `files` (init/commit per FileService) | proxy | Files | URL-MAP | when sheet attach |
| GPS stamp | — | — | — | Device | finder | **không** API |
| Camera / file frame | — | — | — | Device | finder | local → base64 |
| Skip / dismiss | — | — | — | local UI | toast | **không** API |
| Offline queue | — | — | — | local | offline banner | **cấm** invent |

## Query (sessions)

`status=Đang tuần` · `audience=self` · `page=1` · `pageSize=20` — first active `isActive≠false`.

## DTO bind (live)

### Detect (`DetectAiVisionRequest`)

| Field | P1 camera-tuan |
|-------|----------------|
| `Engine?` | `"P1"` |
| `Note?` | route stamp |
| `ImageBase64?` | **DoD non-null** khi server detect |
| `Lat?` · `Lng?` · `AccuracyM?` | GPS chốt Acc≤30 |
| `VideoRef?` | optional file/video |

Response `AiVisionDetectionDto`: `Id` · `Code` · `DefectClass` · `Score` · `Severity` · `Lat` · `Lng` · `RouteLabel` · …

### Edge sync (`EdgeTrafficAssetRequest`)

`eventId` · `assetType` · `severity` · `confidence` · `latitude` · `longitude` · `evidence` · `detectedAt` → detection DTO.

### Create incident

`CreateIncidentRequest`: `Title` · `RouteName` · `IncidentType` · `Status` · `Severity?` · `KmStart?` · `DetectionId?` · `Description?` · `HasGps` · `RequestedAt` · MediaIds via `/files`.

| UI / detect | → Create body |
|-------------|----------------|
| DefectClass / class label | `Title` · `IncidentType` |
| RouteLabel / stamp | `RouteName` |
| Km stamp | `KmStart` |
| Detection `Id` | `DetectionId` |
| GPS chốt | `HasGps=true` |

**Cấm** app fork DTO khác BFF table.

## Có trên domain — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| CRUD | `cameras*` | `camera-connect` / `cam-view` — **OUT** |
| POST | `ai-vision/detect-assets` | `tai-san-ai` — **OUT** |
| Form | `phan-anh` / field-reflect | sibling — **OUT** |

## Verify live

| Check | Result |
|-------|--------|
| `GET api/v1/patrol/sessions` | **Live** |
| `POST api/v1/ai-vision/detect` | **Live** |
| `POST api/v1/ai-vision/edge-sync` | **Live** (web) |
| `GET api/v1/ai-vision/detections/{id}` | **Live** |
| `POST api/v1/incident/incidents` | **Live** |
| `/files` | **Live** |
| `api/v1/camera-tuan` | **không** — **cấm invent** |

## Step 4b

**SKIP** data_analy / roleOnly — DTO live. Migration **n/a**.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T01:25:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:camera-tuan-bff-20261120 |
| bffContentHash | sha256:camera-tuan-bff-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
