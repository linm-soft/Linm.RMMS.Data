# Real-data bind — tai-san-ai

| | |
|---|---|
| feature | `tai-san-ai` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy AiVision detect-assets + uploads + Patrol/Integration |
| taskId | `task_403daf85` |
| demo | **N/A** · web AA-* + peer `asset-ai` SSOT |

Skill: real-data-bind · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `AiVisionDetectAssetsController` · `DetectAssetsRequest` · `AssetCandidateDto` | không đề xuất → toast · giữ form | Toast/banner 422/mạng · **cấm** fake 200 |
| `api` | `AiVisionUploadsController` · ImageUrl | upload fail → block detect | toast |
| `api` | `patrol/sessions` · `road-routes/search` | thiếu RouteId → báo lúc submit | toast/banner |
| `api` | optional `asset-candidates/nearby` | empty = ok | soft banner |
| `device` | GPS · Camera | deny/Acc>30 → báo lúc submit (Pattern B) | — |
| `demo` | N/A · peer `#sc-asset-ai` UI-only | **không** SSOT ship khi live OK | — |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| photos `AA-03` | (ảnh) | PhotoRow | — | local → uploads | `ImageUrl` | yes | yes |
| gps `AA-04` | Vị trí định vị | Text RO | — | device GPS | `Lat` · `Lng` | yes | yes |
| route `AA-05` | Tuyến đường | SearchInput | road-route | GET search | `RouteId` · `RouteLabel` | yes | yes |
| patrolTrip `AA-06` | Ca tuần | Text | patrol | GET sessions | `PatrolTripId` | yes | yes |
| nearbyWarn `AA-07` | Cảnh báo gần | Banner | — | GET nearby | display | yes | yes |
| btnSend `AA-08` | Gửi nhận diện | PrimaryButton | — | POST detect-assets | full Detect body | yes | yes |
| btnCancel `AA-09` | Hủy | SecondaryButton | — | local nav hub | — | — | yes |
| toastOk | Đã gửi… | Toast | — | after 200 | display `Code` | yes | yes |
| toastErr | (lỗi) | Toast | — | after fail | — | — | yes |
| errBanner | validate | Banner | — | Pattern B | string[] | yes | yes |

§B path **khớp** `tai-san-ai-bff-endpoints.md` — **không** invent `asset-ai` / `tai-san-ai` controller.

## §C — Catalog

| catalogKind | search/list API | seed/import | Cấm |
|-------------|-----------------|-------------|------|
| road-route | GET `integration/road-routes/search` · sessions | DB RoadRoutes | Fake `QL.1` / ROAD_ROUTE_SEED |
| asset-class AI | detect response | `ai_vision.asset_candidates` | Hardcode «Cống» khi API OK |
| — | Draft sau detect | — | Demo rows làm nguồn khi BFF OK |

## §D — Map / vẽ

`map: none` embed trên detect. Vị trí = GPS text + route · HITL pin = peer slug.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Form open | nav hub | user tile | GET sessions optional | start GPS |
| GPS fix / deny | device | OS | — | AA-04 · validate on submit |
| Photo local | camera | user | — | AA-03 |
| Upload | frame | user/auto | POST uploads | `ImageUrl` |
| Detect | CTA | user | POST detect-assets | toast Code · push HITL |
| 422 validate | server | ImageUrl/Route/GPS | POST | banner · giữ form |
| Handoff HITL | after ok | nav | — | `tai-san-ai-hitl` + Id |
| Confirm Asset | — | — | confirm | **OUT** — hitl |
| Manual create | — | — | POST road-assets | **OUT** — thu-thap |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD hub→AI·GPS·upload·detect·HITL · GAP CTX/SCORE |
| Design | dual AA-* · Pattern B · SCORE chrome |
| SA | giữ detect+uploads · **cấm** ERP.* · Step 4b N/A |
| Dev iOS+Android | cùng §B · prefix mobile-bff · BY-URL sheet |

## § Delta Current vs New (real-data)

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-TSAI-NAV-01 | stub | Nav + sheet |
| GAP-MOB-TSAI-DET-01 | — | POST detect + toast + HITL |
| GAP-MOB-TSAI-MEDIA-01 | — | uploads → ImageUrl |
| GAP-MOB-TSAI-GPS-01 | — | Lat/Lng · Pattern B on submit |
| GAP-MOB-TSAI-ROUTE-01 | — | SearchInput live |
| GAP-MOB-TSAI-HITL-01 | — | enqueue hitl · không confirm |

## § Cấm

- Fake lat/lng / mock:// ImageUrl  
- Invent mobile-only path  
- Bind `mfeStdUrl`  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Confirm vào sổ trên slug → **GAP-MOB-ACT-02**  
- Excel/export · gộp collect / cam-patrol  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T05:10:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-real-data-20261120 |
| taskId | `task_403daf85` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
