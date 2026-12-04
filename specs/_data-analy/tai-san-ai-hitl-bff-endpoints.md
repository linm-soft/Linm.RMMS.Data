# BFF endpoints — tai-san-ai-hitl (HITL `/tai-san/ai/hitl/:id`)

| | |
|---|---|
| feature | `tai-san-ai-hitl` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · AiVision AssetCandidates |
| source | BY-URL `/tai-san/ai/hitl/:id` · `AssetAiHitlPage` · peer `tai-san-ai-bff-endpoints.md` · DTO `AssetCandidateDtos` |
| **cấm** | invent `api/v1/tai-san-ai-hitl` · Finance create ngoài confirm · ERP.* · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào

| Tầng | Repo / package | App biết? |
|------|----------------|-----------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | AiVision AssetCandidates | **Không** — proxy rewrite |
| Dedicated HitlController | **không** | **cấm invent** |

## Table — form AA-10…14 · `#sc-tai-san-ai-hitl`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load Draft | GET | `ai-vision/asset-candidates/{id}` | proxy | AssetCandidates.GetById | bind AA-11 | LOAD-01 |
| Confirm → sổ | POST | `ai-vision/asset-candidates/{id}/confirm` | proxy | ConfirmAsync | AA-13 | CFM-01 |
| Dismiss | POST | `ai-vision/asset-candidates/{id}/dismiss` | proxy | DismissAsync | AA-14 | DIS-01 |
| Pin drag | — | — | — | local map | AA-12 · note pinLocal | PIN-01 · **không** API |
| Nav back / leave | — | — | — | local nav | → `tai-san` | **không** API |
| Init lookup (optional) | GET | `ai-vision/asset-candidates/init-data` | proxy | InitData | class labels | optional |

## DTO bind

### GET → `AssetCandidateDto` (AA-11)

| Wire | UI |
|------|-----|
| `Id` | route `:id` |
| `Code` | optional caption |
| `AssetClass` | Loại đề xuất · → confirm `AssetTypeCode` |
| `Score` | Độ tin cậy % · SCORE-01 |
| `RouteLabel` · `RouteId` | Tuyến |
| `SectionId` | Km row (web) |
| `Lat` · `Lng` | seed pin |
| `ImageUrl` | optional image |
| `Status` | expect Draft · Design |

### POST confirm — `ConfirmAssetCandidateRequest`

| Wire | Required | UI / nguồn |
|------|----------|------------|
| `AssetTypeCode` | **yes** | = `AssetClass` trim · empty → toast block |
| `Name` | no | — P1 |
| `Note` | no | `pinLocal={lat},{lng}` nếu pin |

### POST dismiss — `DismissAssetCandidateRequest`

| Wire | Required | UI / nguồn |
|------|----------|------------|
| `Note` | no | `dismiss pinLocal=…` optional |

### Response

| Call | Result UI |
|------|-----------|
| confirm 200 | toast «Đã xác nhận vào sổ» · hub replace · `ConfirmAssetCandidateResult` |
| dismiss 200 | toast «Đã bỏ qua ứng viên» · hub replace |
| 4xx/5xx | toast err · giữ sheet · **cấm** fake ok |

## Có trên domain — **không** thuộc slug P1 UI

| Method | Path | Owner |
|--------|------|-------|
| POST | `ai-vision/detect-assets` | `tai-san-ai` |
| POST | `ai-vision/uploads/*` | `tai-san-ai` |
| GET | `ai-vision/asset-candidates` (list) | hub / optional |
| POST | `ai-vision/asset-candidates/{id}/miss` | **OUT** P1 |
| POST | `asset/road-assets` | `tai-san-thu-thap` |
| POST | invent hitl path | **cấm** |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| BY-URL `tai-san-ai-hitl` | sheet · `/tai-san/ai/hitl/:id` |
| Controllers | `AiVisionAssetCandidatesBffController` confirm/dismiss |
| Mobile.Bff | proxy catch-all `ai-vision/*` |
| DOMAIN-MAP | AiVision · **cấm ERP.*** |
| `api/v1/tai-san-ai-hitl` | **không** — **cấm invent** |
| Step 4b | **N/A** — candidates confirm/dismiss **DONE** · **cấm** data_analy migration |

## Cấm

- App biết RMMS `:5101` trực tiếp  
- Invent path / DTO fork  
- Ship hardcode Draft khi BFF live  
- Detect/upload trên slug này  
- Excel/export endpoint  
- Map pin → invent GPS write API  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | `2026-11-20T00:25:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-hitl-bff-endpoints-20261120 |
| taskId | `task_bb90ba95` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
