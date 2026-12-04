# Ảnh vị trí (Chụp ảnh kèm tọa độ) — Feature Context

> **Slug:** `anh-vi-tri` · **Module:** `File` + `AiVision` (+ Incident/Patrol consumers) · **Phase:** P1 native  
> **Status:** Context · **packKind:** `sheet` (BY-URL / STATUS) · **surface:** sheet `#sheet-pgc` · `DES-MOB-PGC`  
> **Web SSOT:** `PhotoGeoPage` · route `/anh-vi-tri` · peer `web-rmms-photo-geo`  
> **Native peer:** `photo-geo-capture` — **cùng wire** · **không** overwrite pack peer · **không** gộp `chup-hien-truong` / `camera-tuan` / `patrol-pin`  
> **Entry:** host PhotoRow `openCapture('photo-geo')` từ `phan-anh` / `chup-hien-truong` / `field-reflect` — **không** row hub tuần đường  
> **BE:** `Linm.RMMS.WebService` · FileService `api/v1/files/*` · `api/v1/ai-vision/detect` · `api/v1/patrol/sessions` · domain **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/*` · **cấm** invent `api/v1/anh-vi-tri` / `api/v1/photo-geo*`  
> **Queue:** `qlbd-mobile` · **cấm** `yarn run-implement` MAIN3 · **cấm** mfeStdUrl

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Chụp still → FileService key → GPS **người đứng** + gim 1 điểm trên ảnh → tính distanceM + lat/lng **vật thể** on-device → HITL kéo pin map → trả `attachmentId` (+ object coords sidecar) cho consumer |
| Persona | Tuần đường / tuần kiểm hiện trường |
| Title UI | «Chụp ảnh kèm tọa độ» · slug URL `anh-vi-tri` |
| Khác GPS chỗ đứng | `patrol-pin` / consumer form = chỗ đứng; pack này = tọa độ **vật thể** sau HITL |
| DoD P1 | Dual iOS+Android · capture + EXIF GPS/time · FileService init→PUT→commit · gim 1 điểm · distanceM + object lat/lng on-device · HITL map · **cấm** fake lat/lng · **cấm** persist resign URL · **cấm** invent path · **cấm** ERP.* |
| Design rule | Nhãn «Vị trí đã chốt» / «Khoảng cách ước lượng» / sai số — **không** tên thuật toán (ARKit/LiDAR) trên chrome |

## 2. Design / UI

| Zone | Pattern | DES-ID | Notes |
|------|---------|--------|-------|
| Sheet | Overlay full-height capture | `DES-MOB-PGC` · `#sheet-pgc` | Ẩn tab footer khi capture |
| Capture | Camera still | `#capture-preview` · `#btn-shutter` | Live in-app · **cấm** UIImagePicker / Camera.app làm UX chính |
| Gim | Tap 1 điểm | `#gim-pin` | 1 pin · kéo lại · **cấm** multi-pin P1 |
| Meta | List rows | `#meta-card` · `#row-key` · `#row-photog` · `#row-distance` · `#row-object` | Key · GPS người · khoảng cách · tọa độ vật thể |
| Map HITL | Map sheet | `#map-confirm` · `#map-pin` · `#btn-confirm-map` | Reuse `GisClipMapView` / patrol-map · **cấm** invent map API |
| CTA | Primary / Secondary | `#btn-use` · `#btn-cancel` | Dùng ảnh / Hủy · enable sau confirm |
| Review | Optional | `#sheet-pgc-review` | Thumb host · **không** re-upload |
| Deny GPS | Modal | `DES-MOB-GPS-DENY` | Deny → không mở capture geo |

**Không** gộp: `chup-hien-truong` / `vis-capture` (detect mặt đường) · `camera-tuan` / `cam-patrol` (finder) · `patrol-pin` (GPS chỗ đứng) · `phan-anh` form · web ITS ≥2 frame.

## 3. API (mobile BFF — cấm invent)

| Method | `{BffPrefix}` path | Downstream | Status |
|--------|-------------------|------------|--------|
| POST | `files/init` | FileService · `purpose=photo-geo-capture` | Live |
| PUT | `files/{uploadId}/object` | FileService bytes JPEG+EXIF | Live |
| POST | `files/commit` | → `attachmentId` | Live |
| GET | `files/{id}/object` | Preview JWT · **cấm** resign URL img src | Live |
| POST | `ai-vision/detect` | Lat/Lng = **object HITL** · Acc>30 m → **không** detect | Optional |
| GET | `patrol/sessions` | Route/Km toast · **cấm** fake | Optional |
| POST | `incident/incidents` | Host · `MediaIds` · `HasGps` · GAP-PGC-BE-01 | Consumer |
| GPS / IMU / gim / distance / map HITL | — | Device on-device | **không** API |

App base: `{BffBase}/mobile-bff/api/v1`. **Cấm** app `:5101` · invent `api/v1/anh-vi-tri*` / `api/v1/photo-geo*` · client tự đặt `objectKey` (FILE-ATT-08).

Object key SSOT: `{tmp|data}/{appId}/{yyyy}/{companyId}/{featureId}/{uploadId}.{ext}`.

## 4. Sibling

| Slug | Quan hệ |
|------|---------|
| `photo-geo-capture` | Native peer pack · **cùng wire** · **không** overwrite |
| `web-rmms-photo-geo` | Web peer · route `/anh-vi-tri` |
| `phan-anh` / `van-de-moi` / `field-reflect` | Consumer · PhotoRow `openCapture('photo-geo')` |
| `chup-hien-truong` / `vis-capture` | Sibling OUT · detect mặt đường |
| `patrol-pin` | GPS **chỗ đứng** — khác vật thể |
| `mobile-bff-file` | Upload SSOT · reuse |
| `ban-do` / `ban-do-tuan` | HITL map reuse |

## 5. Gaps

| ID | Nội dung | Default |
|----|----------|---------|
| **GAP-PGC-BE-01** | Incident chỉ `HasGps` + `MediaIds` — không cột object lat/lng | P1 sidecar on-device + HITL · persist = **SA** · **cấm** invent cột analy |
| **GAP-PGC-DETECT-01** | Detect Lat/Lng 1 cặp | Sau HITL gửi **object** lat/lng · **cấm** thêm ObjectLat đến SA Signed |
| **GAP-PGC-COMPASS-01** | La bàn lệch gần xe | Banner «Đứng lệch xe · kéo pin» · HITL bắt buộc |
| **GAP-PGC-PLANE-01** | Giả định vật thể trên mặt đường | User kéo pin · P2 depth DEFER |
| **GAP-PGC-GEO-VN-01** | Apple geotracking ≠ SSOT VN | GPS + heading + HITL |
| FILE-ATT-08/09 | Client `objectKey` / resign img | **cấm** |

## 6. Demo checklist

- [ ] Dual proto iOS 390×844 · Android 412×915 — capture → gim → meta → map confirm  
- [ ] FileService commit trả `attachmentId` · preview `GET /object` JWT  
- [ ] EXIF GPS+UTC · Deny GPS = không gắn object coord  
- [ ] HITL kéo pin đổi lat/lng · consumer nhận key — **không** regress GPS chỗ đứng  

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T04:36:18.060Z` |
