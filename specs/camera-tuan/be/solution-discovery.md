# SA — Solution — camera-tuan

> Status: **confirmed** · autoApprove ON · 2026-11-20T08:35:00.000Z · task `task_d7773d74`  
> Role: `/agent-sa-mobile` · packKind=`sheet` · **cấm** invent API / ERP.* / mfeStdUrl / Write native

| | |
|--|--|
| Feature | `camera-tuan` |
| Title | [Mobile] Camera tuần đường |
| changeScope | `new_page` · sheet · BY-URL `/camera-tuan` · web CamPatrolPage SSOT |
| Lane | mobile · iOS + Android · same BFF |
| Peer | `cam-patrol` keep · share API domain only · **không** overwrite |
| Design | confirmed · DES-MOB-CT-* · dual prototype |
| solution_confirm | **approve** (autoApprove ON) |

## 1. Architecture

```
[iOS / Android] → ApiClient.base = {BffBase}/mobile-bff/api/v1
       ↓
[Linm.RMMS.Mobile.Bff] MobileApiProxyController (catch-all · **không** CameraTuanController)
       ↓
[Linm.RMMS.WebService / RMMS.Service.Api] Patrol · AiVision · Incident · Files
```

| Tầng | Repo | Notes |
|------|------|-------|
| UI | Mobile.iOS · Mobile.Android | zones `sc-cam-patrol` · Pattern B banners |
| BFF | Mobile.Bff | proxy rewrite only · App **không** biết domain controller |
| BE | WebService | live DTO · Step 4b **SKIP** (roleOnly=sa · DTO live) |
| Device | CameraFinder · CoreLocation/Fused · local AI ONNX | GPS Acc≤30 · offline queue local |

## 2. API bind (SSOT · từ data_analy BFF table)

Prefix app: `{BffPrefix}` = `mobile-bff/api/v1`.

| Zone / action | Method | Path | Downstream | Contract notes |
|---------------|--------|------|------------|----------------|
| Prefill ca / tuyến stamp | GET | `patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=20` | Patrol | first `isActive≠false` |
| Km stamp (optional) | GET | `patrol/sessions/{id}/check-ins` | Patrol | optional |
| Detect server | POST | `ai-vision/detect` | AiVisionOps.Detect | `DetectAiVisionRequest`: Engine=`P1` · **ImageBase64 non-null** · Lat/Lng/AccuracyM · Note=route |
| Edge ONNX sync | POST | `ai-vision/edge-sync` | edge-sync | `EdgeTrafficAssetRequest`: eventId · assetType · confidence · lat/lng · evidence · detectedAt |
| Detection by id | GET | `ai-vision/detections/{id}` | GetById | optional refresh |
| Confirm tạo sự cố | POST | `incident/incidents` | Incidents.Create | Title←DefectClass · RouteName←stamp · KmStart · DetectionId · HasGps · Status/Severity |
| Upload evidence | POST/PUT | `files` (init/commit) | Files | when formSheet attach |
| Skip / dismiss | — | — | local | **không** API |
| GPS / Camera frame | — | — | Device | **không** API · local→base64 |

### DTO map (confirm)

| Detect / UI | → CreateIncidentRequest |
|-------------|-------------------------|
| DefectClass / class | `Title` · `IncidentType` |
| RouteLabel / stamp | `RouteName` |
| Km stamp | `KmStart` |
| Detection `Id` | `DetectionId` |
| GPS chốt Acc≤30 | `HasGps=true` · Lat/Lng on detect |

**Cấm** app fork DTO khác BFF table.

## 3. Device / offline / GPS (HARD)

| Concern | Rule |
|---------|------|
| Camera | AVCapture (iOS) / CameraX (Android) · kit_missing approved · no new package |
| GPS | Acc≤30m trước stamp/detect · deny → `modal-gps` · **cấm** fake GPS |
| Offline | Pattern B `offlineBanner` · local queue detect/confirm · **cấm** invent offline API |
| On-device AI | edge hit → `edge-sync` khi online · server detect khi cần frame evidence |
| Guest | `cpGuestGate` → login · **không** call domain |
| Empty session | `emptyNoSession` → CTA mở ca (peer tuan-duong) · **không** invent open-session path ở slug này |

## 4. Screen → flow

1. Entry Field hub / tuan-duong → `#sc-cam-patrol`
2. Auth gate → session gate (GET sessions)
3. Model segmented `cpModel` (Sự cố / Biển báo) · source Camera/File
4. `btnRun` start → finder preview + GPS stamp · minScore `cpMinScore`
5. Frame → detect (server **or** edge) → `captureList`
6. Confirm → optional `formSheet` → POST incident (+ files) · Skip → dismiss local
7. Leave → `leaveModal` · stop scan · flush queue when online

## 5. Tasks (handoff TL)

| Id | Title | Deps | Notes |
|----|-------|------|-------|
| T-CT-01 | Shell `#sc-cam-patrol` · NavTitle · gates guest/empty | Design DES-MOB-CT-PATROL · GUEST · EMPTY-SESSION | iOS+Android |
| T-CT-02 | CameraFinder + GPS Acc≤30 · source Camera/File · modal-gps | DES-MOB-CT-FINDER · GPS-DENY | Device AC |
| T-CT-03 | Scan toggle · model/minScore · detect + edge-sync · captureList | DES-MOB-CT-CAPTURES | BFF detect/edge |
| T-CT-04 | Confirm/Skip · formSheet · POST incident + files | DES-MOB-CT-CONFIRM · SHEET · SKIP | DTO bind |
| T-CT-05 | Pattern B validation/offline banners · leaveModal · queue flush | DES-MOB-CT-BANNERS | local queue |
| T-CT-06 | Wire ApiClient paths · session prefill · stamp Km | BFF table | **reuse** paths only |

## 6. OUT (cấm)

- invent `api/v1/camera-tuan` · `cameras*` CRUD · `detect-assets`
- ERP.* · mfeStdUrl · overwrite `cam-patrol`
- cam-view / camera-connect / phan-anh / export
- Dedicated BFF controller · DbContext trên BFF · Step 4b / migration ở role này
- Fake GPS / fake class / empty ImageBase64 khi server detect

## 7. Risks

| Risk | Mitigation |
|------|------------|
| Acc>30 stall scan | modal-gps + banner · block detect until Acc≤30 |
| Offline mid-scan | queue + offlineBanner · flush on reconnect |
| Peer cam-patrol drift | share DOMAIN only · separate screen code |
| Frame null | DoD fail toast · **cấm** silent skip evidence |

## 8. Confirm gate

| Gate | Result |
|------|--------|
| Design confirmed | yes · design-compact |
| data_analy BFF live | yes · no invent |
| solution_confirm | **approve** (autoApprove ON) |
| next | `/agent-team-lead-mobile` · e2eQa queued QA |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T08:35:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:camera-tuan-sa-20261120 |
| bffContentHash | sha256:camera-tuan-bff-20261120 |
| priorDesign | design-compact · confirmed |
| priorPo | po-compact · confirmed |
| priorDa | data_analy-compact · confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
