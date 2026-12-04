# Camera tuần đường — Feature Context (native · BY-URL)

> **Slug:** `camera-tuan` · **Title:** Camera tuần đường  
> **Status:** data_analy · **packKind:** `sheet` (BY-URL / STATUS) · **changeScope:** `new_page`  
> **Demo:** **N/A** · zone web `#sc-cam-patrol` · `data-form-surface=full` · **cấm** ship demo SSOT / fake GPS  
> **Web SSOT:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx` · route `/camera-tuan` · product `/field/cam`  
> **Peers:** `web-rmms-cam-patrol.md` (web done) · `cam-patrol.md` (P1 DES-MOB screen — **không** overwrite) · hub `tuan-duong`  
> **BE:** `Linm.RMMS.WebService` · Patrol + AiVision + Incident · **cấm ERP.*** / Domains/Master  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · **cấm** invent `api/v1/camera-tuan` · **cấm** mfeStdUrl

## 1. Mục tiêu

Trong ca Field `Đang tuần`: **finder camera / file** + GPS Acc≤30 → edge/ONNX hoặc `POST ai-vision/detect` → danh sách capture → user **Xác nhận** tạo sự cố (sheet form) hoặc **Bỏ qua**. Entry từ hub tuần đường / Field · **không** gộp `cam-view` · `phan-anh` · `chup-hien-truong` · web `camera-connect`.

## 2. Màn / zones (ids)

| Id | Việc |
|----|------|
| `sc-cam-patrol` | Surface chính · full form |
| `cpGuestGate` / `cpGuestLogin` | Guest → login |
| `offlineBanner` | Mất sóng |
| `validationBanner` | Pattern B submit/validate |
| `cpLoading` · `emptyNoSession` · `cpOpenSession` | Session gate |
| `mainCam` · `finder` · `cpVideo` | Finder + stamp |
| `cpModel` · `btnModelIncident` · `btnModelSign` · `btnRun` | Model + start/stop |
| `cpMinScore` | Ngưỡng độ nhận diện (local filter) |
| Capture list · sheet `cam.sheet.*` | Confirm → tạo sự cố |

## 3. API (Mobile.Bff — cấm invent)

| Method | `{BffPrefix}` path | Live |
|--------|-------------------|------|
| GET | `patrol/sessions` (`status=Đang tuần` · `audience=self`) | yes |
| GET | `patrol/sessions/{id}/check-ins` | yes · km stamp optional |
| POST | `ai-vision/detect` · Engine=P1 · ImageBase64* · Lat/Lng/AccuracyM* | yes |
| POST | `ai-vision/edge-sync` · Engine=P2 edge hit | yes · web ONNX path |
| GET | `ai-vision/detections/{id}` | yes optional |
| POST | `incident/incidents` · DetectionId · HasGps | yes |
| | `/files` (upload evidence) | yes · URL-MAP |

App base: `{BffBase}/mobile-bff/api/v1`.

## 4. HARD

| Rule | |
|------|--|
| GPS | Acc ≤ 30 m · deny/poor → banner on action · **cấm** fake lat/lng |
| Frame | ImageBase64 / edge evidence bắt buộc · fail = toast · **cấm** class giả |
| Score chrome | Min-% filter local · **cấm** ship % tin cậy như badge thành công giả |
| Pack | sheet · **toolbar/export: none** |
| Align | Dual SwiftUI+Compose · same BFF · **cấm** WebView · **cấm** mfeStdUrl |

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-CT-CTX-01 | CTX tạo tại analy · peer web + CamPatrolPage SSOT |
| GAP-MOB-CT-PEER-01 | Peer `cam-patrol` screen giữ — slug `camera-tuan` = BY-URL native |
| GAP-MOB-CAM-FRAME-01/02 | Frame thật · fail toast · **cấm** heuristic fake UI |
| GAP-MOB-CAM-SCORE-01 | Ẩn score chrome thành công giả |
| GAP-MOB-CT-EDGE-01 | edge-sync + on-device model · SA/Dev confirm dual parity |

## Version meta

| Field | Value |
|-------|-------|
| schemaVersion | `1` |
| packKind | `sheet` |
| changeScope | `new_page` |
| analyzedAt | `2026-11-20T01:25:00.000Z` |
| byUrl | `/camera-tuan` · `CamPatrolPage` |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `team_lead` | `pending` | `2026-11-20T01:32:20.841Z` |
