# BFF endpoints — anh-vi-tri (Mobile · Ảnh vị trí)

| | |
|---|---|
| feature | `anh-vi-tri` |
| bff | `Linm.RMMS.Mobile.Bff` · File NuGet + `MobileApiProxyController` |
| prefix | `mobile-bff/api/v1` |
| downstream | FileService · RMMS AiVision · Incident · Patrol |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` · task `task_ad656dda` |
| source | CTX `anh-vi-tri.md` · URL-MAP PhotoGeoPage · peer `photo-geo-capture` · `mobile-bff-file` |
| **cấm** | invent `api/v1/anh-vi-tri*` / `api/v1/photo-geo*` · client `objectKey` · resign URL img src · app `:5101` / `:5018` · ERP.* · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.  
Tọa độ vật thể = **on-device** (+ HITL) — BFF chỉ file + payload Signed sẵn.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / sheet | iOS + Android · BY-URL `anh-vi-tri` | Có — files + optional detect/incident |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host `:5202` |
| File NuGet | `Linm.Platform.FileService.Bff` | **Không** — rewrite `mobile-bff`→`web-bff` files |
| Domain API | FileService · AiVision · Incident · Patrol | **Không** — proxy |
| Dedicated AnhViTriController | **không** | **cấm invent** |

## Table — sheet capture · File + optional domain

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Init upload | POST | `files/init` | File NuGet | FileService init | CTX · peer file | **CLOSED** · purpose=`photo-geo-capture` |
| PUT bytes | PUT | `files/{uploadId}/object` | same | object store | JPEG+EXIF | **CLOSED** |
| Commit | POST | `files/commit` | same | → `attachmentId` | domain persist guid | **CLOSED** |
| Preview | GET | `files/{id}/object` | JWT | bytes | FILE-ATT-09 | reuse file preview |
| Detect optional | POST | `ai-vision/detect` | proxy | `DetectAiVisionRequest` Lat·Lng | object **HITL** | GAP-PGC-DETECT-01 |
| Prefill tuyến | GET | `patrol/sessions` | proxy | PatrolSessions | Route/Km toast | optional · live-only |
| Gắn sự cố (host) | POST | `incident/incidents` | proxy | Create · `MediaIds` · `HasGps` | host | GAP-PGC-BE-01 no object cols |
| GPS / IMU / gim / distance | — | — | — | Device on-device | sidecar | **không** API |
| Map HITL | — | — | — | reuse ban-do / ban-do-tuan | drag pin | **không** invent map path |

## Init body (P1)

| Field | P1 |
|-------|-----|
| `purpose` | **`photo-geo-capture`** |
| `product` | `rmms` |
| `fileName` | device name |
| `contentType` | `image/jpeg` |
| `sizeBytes` | byte length |

Object key SSOT (BE gen — **cấm** client set):

```
{tmp|data}/{appId}/{yyyy}/{companyId}/{featureId}/{uploadId}.{ext}
```

## Detect request (optional · sau HITL)

`DetectAiVisionRequest`: `Lat?` · `Lng?` · `AccuracyM?` · `ImageBase64?` · `Note?` · …  
P1: Lat/Lng = **object confirmed** · **cấm** photographer GPS · **cấm** thêm ObjectLat đến SA Signed · confidence > 30 m → **không** POST detect.

## Incident bind (host · không cột object)

| UI / pack out | → Create body |
|---------------|---------------|
| `attachmentId` | `MediaIds` CSV |
| GPS available | `HasGps=true` |
| object lat/lng | **sidecar / SA** · GAP-PGC-BE-01 · **cấm** invent field analy |

## Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/anh-vi-tri*` / `api/v1/photo-geo*` | **cấm invent** |
| * | client-chosen `objectKey` | FILE-ATT-08 |
| * | resign URL làm img src | FILE-ATT-09 |
| * | ERP.* / Domains/Master | **cấm** |

## Verify (Dev/QA — **cấm** data_analy chạy)

```bash
# 401/422 OK · 404 = route missing
curl -s -o /dev/null -w "%{http_code}\n" \
  -X POST http://localhost:5202/mobile-bff/api/v1/files/init \
  -H "Content-Type: application/json" -d '{}'
```

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:07:23.000Z |
| versionGate | first-write |
| contentHash | sha256:anh-vi-tri-bff-20261120 |
| ctxHash | sha256:anh-vi-tri-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
