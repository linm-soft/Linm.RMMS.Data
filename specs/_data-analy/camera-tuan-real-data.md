# Real-data bind — camera-tuan

| | |
|---|---|
| feature | `camera-tuan` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol + AiVision + Incident + Files |
| changeScope | `new_page` |
| packKind | `sheet` |
| taskId | `task_e84b2caf` |
| generatedAt | `2026-11-20T01:25:00.000Z` |

Skill: real-data-bind · **GAP-MOB-REAL-01** · FRAME/EDGE gaps

## § Delta Current vs New

| Bind | Current | New |
|------|---------|-----|
| Native slug | stub / peer `cam-patrol` | BY-URL `/camera-tuan` · web CamPatrolPage bind |
| Frame / edge | web live | Dual: non-null evidence · fail toast · **cấm** fake class |
| Score | min-% filter local | **cấm** ship success-% chrome giả |

## §A Source / Resource

| Resource | Entity | Key |
|----------|--------|-----|
| Patrol session | `PatrolSession` / sessions | `Id` Guid · Code PAT-* |
| Check-in | check-ins | chainage / planPoint label |
| AI detection | `AiVisionDetection` | `Id` Guid · Code DET-* |
| Incident | `Incident` | `Id` · Code SC-* |
| File evidence | Files | MediaIds |
| Camera/file frame | Device / File | local → base64 / evidence |

CTX `camera-tuan.md` · BFF `camera-tuan-bff-endpoints.md` · zone `#sc-cam-patrol`.

## §B Path = BFF table

| UI zone | Bind | Method · Path |
|---------|------|----------------|
| Stamp tuyến / loại ca | session Route · PatrolType | `GET patrol/sessions` |
| Stamp Km | check-in chainage | `GET patrol/sessions/{id}/check-ins` |
| Stamp GPS | lat/lng/accuracyM | Device GPS · **cấm** fake |
| Frame / file | JPEG/PNG/video frame | Device · **không** API |
| Server detect | DefectClass · Score · Id | `POST ai-vision/detect` + ImageBase64 |
| Edge hit | assetType · confidence · Id | `POST ai-vision/edge-sync` |
| Capture list | detections local + DTO | detect/edge responses |
| Xác nhận · tạo sự cố | CreateIncident + DetectionId | `POST incident/incidents` |
| Evidence attach | MediaIds | `/files` |
| Bỏ qua | clear capture | — · **không** API |
| Toast SC-* | Incident `Code` | POST incident |
| Toast detect fail | local | capture/HTTP fail |

§B path **khớp** BFF — **không** invent `camera-tuan`.

## §C Map DTO → UI

| dtoField | UI |
|----------|-----|
| session.Route / PatrolType | stamp route · type |
| check-in.chainageLabel | stamp Km |
| GPS lat/lng/accuracyM | stamp GPS · request body |
| ImageBase64 / evidence | detect/edge request |
| DefectClass / assetType | capture row · title |
| Score / confidence | min-score filter · **ship ẩn badge giả** |
| Detection Id | Create `DetectionId` |
| Incident Code | toast confirm |
| HasGps | true khi stamp chốt Acc≤30 |

## §D Map overlay

N/A — không embed map.

## §E Progress

| Case | Behavior |
|------|----------|
| !auth | guestGate → login |
| GET sessions fail/empty | emptyNoSession · CTA mở ca · **cấm** fake stamp |
| GPS deny / Acc>30 | banner/modal on action · **cấm** fake coords |
| Camera/file deny | toast · **không** detect |
| Capture empty / model fail | toast · **không** POST null-frame |
| Detect/edge HTTP fail | toast · **cấm** fake class / demo Ổ gà |
| Detect ok | append capture list |
| POST incident fail / offline | banner/queue · **cấm** fake SC |
| Skip | clear item · toast bỏ |
| Leave dirty | leave confirm modal |

## §F Cấm

- Fake lat/lng · invent path · `mfeStdUrl`
- POST detect với null frame khi camera granted
- Fallback class giả khi fail
- Excel/export · ERP.* · gộp cam-view / camera-connect
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**

## Demo rows (prototype only · **không** ship fallback)

demo **N/A** — không bind demo SSOT trên native ship.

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
| contentHash | sha256:camera-tuan-real-data-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
