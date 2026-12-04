# BFF endpoints — chup-hien-truong (mobile · Chụp hiện trường / VIS)

| | |
|---|---|
| feature | `chup-hien-truong` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · AiVision · Incident · Patrol |
| source | CTX `chup-hien-truong.md` · URL-MAP `VisCapturePage` · peer `vis-capture` · `AiVisionOpsController` · uploads · `IncidentsController` · `#sc-vis-capture` |
| **cấm** | invent `api/v1/chup-hien-truong` · ERP.* · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | AiVision · Incident · Patrol | **Không** — proxy rewrite |
| Dedicated ChupHienTruongController | **không** | **cấm invent** |

## Table — `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Optional media init | POST | `ai-vision/uploads/init` | proxy | `AiVisionUploadsController.Init` | URL-MAP · live | optional |
| Optional media object | PUT | `ai-vision/uploads/{id}/object` | proxy | Put object | live | optional |
| Optional media complete | POST | `ai-vision/uploads/complete` | proxy | Complete | live | optional |
| Nhận diện sau ảnh + GPS | POST | `ai-vision/detect` | proxy | `AiVisionOpsController.Detect` | CTX · live DTO | gate Acc≤30 |
| Optional reload detection | GET | `ai-vision/detections/{id}` | proxy | GetById | DOMAIN-MAP | optional |
| Prefill tuyến / ca (loc) | GET | `patrol/sessions` | proxy | `PatrolSessionsController.GetList` | optional | filter Đang tuần |
| Gắn sự cố | POST | `incident/incidents` | proxy | `IncidentsController.Create` | CTX · live | bind DetectionId |
| GPS chốt / accuracy | — | — | — | Device CL / Fused | gate ≤ 30 m | **không** API |
| Camera capture | — | — | — | Device camera | PhotoRow | **không** API |
| Bỏ qua | — | — | — | local UI | dismiss | **không** API |
| Offline queue | — | — | — | local → `patrol-offline` | | **không** invent path |

## Query (sessions)

`search` · `status` · `route` · `page` · `pageSize`  
Mobile P1 optional: `Status=Đang tuần` · `page=1` · `pageSize=50`.

## DTO bind (live)

### Detect request

`DetectAiVisionRequest`: `Engine?` · `Note?` · `ImageBase64?` · `Lat?` · `Lng?` · `AccuracyM?` · `VideoRef?`  
→ `AiVisionDetectionDto`: `Id` · `Code` · `DefectClass` · `Score` · `Severity` · `Lat` · `Lng` · `RouteLabel` · `SectionId` · `IncidentCode` · …

P1 client: **chỉ** POST khi có GPS và `AccuracyM ≤ 30`.

### Create incident (Gắn sự cố)

`CreateIncidentRequest`: `Title` · `RouteName` · `IncidentType` · `Status` · `Severity?` · `KmStart?` · `KmEnd?` · `DetectionId?` · `Description?` · `HasGps` · `RequestedAt` · …

| UI / detect | → Create body |
|-------------|----------------|
| DefectClass / Phân loại | `Title` · `IncidentType` |
| RouteLabel / rowLoc | `RouteName` · `KmStart` |
| Detection `Id` | `DetectionId` |
| Severity / Mức | `Severity` |
| GPS chốt | `HasGps=true` |

**Cấm** app fork DTO khác BFF table.

## Có trên domain — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| POST | `ai-vision/detect-assets` | `tai-san-ai` / HITL — **OUT** |
| POST | `ai-vision/its/detect` | ITS — **OUT** |
| POST | `ai-vision/edge-sync` | `camera-tuan` — **OUT** |
| Full | `files/*` photo-geo purpose | `anh-vi-tri` — **OUT** |
| Screen | finder `camera-tuan` · form `phan-anh` | siblings — **OUT** |

## Verify live

| Check | Result |
|-------|--------|
| `POST api/v1/ai-vision/detect` | **Live** |
| `POST api/v1/ai-vision/uploads/init` | **Live** |
| `PUT api/v1/ai-vision/uploads/{id}/object` | **Live** |
| `GET api/v1/ai-vision/detections/{id}` | **Live** |
| `GET api/v1/patrol/sessions` | **Live** |
| `POST api/v1/incident/incidents` | **Live** |
| `api/v1/chup-hien-truong` | **không** — **cấm invent** |

## Step 4b

**Pending SA** nếu Signed: harden detect — **cấm** data-analy chạy migration / Step 4b (roleOnly).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T02:28:17.000Z` |
| versionGate | rechecked |
| contentHash | sha256:chup-hien-truong-bff-20261120 |
| bffContentHash | sha256:chup-hien-truong-bff-20261120 |
| taskId | `task_97dad7e8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
