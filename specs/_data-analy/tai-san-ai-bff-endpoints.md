# BFF endpoints — tai-san-ai (Camera AI `/tai-san/ai`)

| | |
|---|---|
| feature | `tai-san-ai` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · AiVision · Integration · Patrol |
| source | URL-MAP `/tai-san/ai` · `AssetAiDetectPage` · peer `asset-ai-bff-endpoints.md` · CTX peers |
| **cấm** | invent `api/v1/asset-ai` · `api/v1/tai-san-ai` · Finance `api/v1/assets` · ERP.* · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào

| Tầng | Repo / package | App biết? |
|------|----------------|-----------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | AiVision / Integration / Patrol | **Không** — proxy rewrite |
| Dedicated TaiSanAiController | **không** | **cấm invent** |

## Table — form AA-01…09 · `#sc-tai-san-ai`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Prefill tuyến (optional) | GET | `patrol/sessions` | proxy | PatrolSessions | ca Đang tuần | AA-06 |
| Resolve tuyến | GET | `integration/road-routes/search` | proxy | RoadRoutes | RouteId * | AA-05 · ROUTE-01 |
| Upload frame init | POST | `ai-vision/uploads/init` | proxy | AiVisionUploads.Init | ImageUrl | MEDIA-01 |
| Upload object | PUT | `ai-vision/uploads/{id}/object` | proxy | uploads Object | token query | MEDIA-01 |
| Detect → Draft | POST | `ai-vision/detect-assets` | proxy | AiVisionDetectAssets.Detect | DetectAssetsRequest | AA-08 · DET-01 |
| Nearby warn (optional) | GET | `ai-vision/asset-candidates/nearby` | proxy | candidates Nearby | dedupe | AA-07 |
| GPS chốt | — | — | — | Device CL / Fused | Lat/Lng * | **không** API |
| Camera | — | — | — | Device camera | PhotoRow | **không** API |
| Nav HITL | — | — | — | local nav | → `tai-san-ai-hitl` + Id | HITL-01 |
| Nav back / Hủy | — | — | — | local nav | → `tai-san` | **không** API |

## DTO bind — `DetectAssetsRequest` → POST `ai-vision/detect-assets`

| Wire | Required | UI / nguồn |
|------|----------|------------|
| `ImageUrl` | **yes** | sau uploads · **cấm** `mock://` |
| `Lat` · `Lng` | **yes** | GPS · BE reject cả 0 |
| `RouteId` | **yes** | SearchInput / sessions |
| `RouteLabel` | no | display |
| `PatrolTripId` | no | session Id |
| `Engine` | no | default P1 |
| `HasImage` · `ImageFileName` | no | upload meta |

### Response `AssetCandidateDto[]`

| Field | UI |
|-------|-----|
| `AssetClass` | loại đề xuất (bind / HITL) |
| `Score` | độ tin cậy · Design chốt ẩn % |
| `RouteLabel` · Km | vị trí text |
| `Code` · `Id` | toast · handoff HITL |
| `Lat` · `Lng` | verify |
| `NearbyRisk` | AA-07 soft · không block P1 |

Detect **auto Create** Draft — **không** POST `asset-candidates` riêng trên CTA P1.

## Có trên domain — **không** thuộc slug `tai-san-ai` P1 UI

| Method | Path | Owner |
|--------|------|-------|
| GET | `ai-vision/asset-candidates` · `/{id}` | `tai-san-ai-hitl` / hub |
| POST | `ai-vision/asset-candidates/{id}/confirm` | **`tai-san-ai-hitl`** |
| POST | `ai-vision/asset-candidates/{id}/dismiss` | **`tai-san-ai-hitl`** |
| POST | `ai-vision/detect` | cam-patrol / defect |
| POST | `asset/road-assets` | `tai-san-thu-thap` |
| POST | `ai-vision/detect-assets/batch` | **OUT** P1 |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/tai-san/ai` | detect-assets · uploads/init · asset-candidates · road-routes/search |
| Controllers | DetectAssets · Uploads · AssetCandidates · RoadRoutes · PatrolSessions |
| Mobile.Bff | proxy catch-all `ai-vision/*` · `integration/*` · `patrol/*` |
| DOMAIN-MAP | AiVision · Integration · Patrol · **cấm ERP.*** |
| `api/v1/asset-ai` / `tai-san-ai` | **không** — **cấm invent** |
| Step 4b | **N/A** — detect/uploads **DONE** · **cấm** data_analy migration |

## Cấm

- App biết RMMS `:5101` trực tiếp  
- Invent path / DTO fork  
- Ship hardcode proposal khi BFF live  
- Confirm/Dismiss trên slug này  
- Excel/export endpoint  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T05:10:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-bff-20261120 |
| taskId | `task_403daf85` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
