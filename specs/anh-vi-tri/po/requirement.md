# PO — Requirement — anh-vi-tri

| | |
|--|--|
| Feature | `anh-vi-tri` |
| Title | [Mobile] Ảnh vị trí (Chụp ảnh kèm tọa độ) |
| packKind | `sheet` |
| changeScope | `new_page` (native BY-URL owner · web `PhotoGeoPage` SSOT · `/anh-vi-tri`) |
| lane | `mobile` · iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / ERP.* |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| taskId | `task_13d3c69f` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| writtenAt | `2026-11-20T04:09:51.000Z` |

## 1. Goal (1 action = 1 feature)

Người dùng mở sheet **Ảnh vị trí** từ host PhotoRow (`openCapture('photo-geo')`) → chụp still + EXIF GPS/UTC + IMU → gim **1 pin** → meta (key · vị trí người · khoảng cách · tọa độ vật thể) → map HITL kéo pin → FileService `purpose=photo-geo-capture` → trả host `attachmentId` + object lat/lng.

**Không** gộp detect mặt đường / finder tuần / GPS chỗ đứng / form phản ánh.

## 2. Screens / zones

| Zone id | Label / role | controlHint | Notes |
|---------|--------------|-------------|-------|
| `#sheet-pgc` | Sheet overlay | `DES-MOB-PGC` · LinmSheet | full-height capture |
| `#capture-preview` | Preview ảnh | ImagePreviewFullBleed | chữ thập overlay |
| `#btn-shutter` | Chụp | ShutterButton · `#i-camera` | require GPS ok |
| `#gim-pin` | Gim 1 điểm | ImageTapPin | **cấm** multi-pin |
| `#meta-card` | Meta rows | ListCard | sau gim |
| `#row-key` | Key | ListRow RO | short `attachmentId` sau commit |
| `#row-photog` | Vị trí đã chốt | ListRow RO | GPS **người** · ≠ object |
| `#row-distance` | Khoảng cách ước lượng | ListRow RO | on-device `distanceM` |
| `#row-object` | Tọa độ vật thể | ListRow RO | proposed → HITL confirmed |
| `#map-confirm` / `#map-pin` | Map HITL | MapPinSheet | reuse ban-do / ban-do-tuan |
| `#btn-confirm-map` | Xác nhận vị trí | Primary | chốt object lat/lng |
| `#btn-use` / `#btn-cancel` | Dùng ảnh / Hủy | Primary / Secondary | return / dismiss |
| `#sheet-pgc-review` | Review optional | Sheet | thumb · không re-upload |
| `#validation-banner` | Lỗi client | Banner · `DES-MOB-PGC-VALIDATION` | GPS/photo |
| gpsDeny | Deny GPS | Modal · `DES-MOB-GPS-DENY` | **không** chụp geo |
| banners / toasts | Sai số · compass · ok/fail | Banner/Toast | copy UX §4 |

**filter / export / toolbar / tabs:** none (pack sheet).

**Entry (parent — không zone riêng slug):** PhotoRow / CameraButton · `phan-anh` · `chup-hien-truong` · `field-reflect` · `openCapture('photo-geo')`.

## 3. Action tree (owner)

```
host PhotoRow openCapture('photo-geo')
└── anh-vi-tri (sheet · BY-URL owner · this feature)
    ├── capture + EXIF GPS/UTC + IMU sidecar
    ├── gim 1 pin (tapNx/Ny · kéo lại)
    ├── on-device distanceM + object lat/lng proposed
    ├── map HITL confirm (reuse ban-do*)
    ├── files/* purpose=photo-geo-capture → attachmentId
    └── optional POST ai-vision/detect (Lat/Lng = object HITL)
```

| feature | share | enqueue |
|---------|-------|---------|
| `anh-vi-tri` | unique owner | **this turn** |
| `photo-geo-capture` | peer keep · cùng wire | **không** overwrite |
| `mobile-bff-file` | shared_action files/* | **không** |
| `phan-anh` / `field-reflect` / `chup-hien-truong` | consumers openCapture | **không** enqueue |
| `patrol-pin` / `camera-tuan` | peer OUT | **không** gộp |

## 4. UX copy (VN · Design SSOT)

| id | Copy |
|----|------|
| sheetTitle | Chụp ảnh kèm tọa độ |
| rowPhotog | Vị trí đã chốt / ±{n} m |
| rowDistance | Khoảng cách ước lượng / {n} m |
| rowObject | Tọa độ vật thể / lat,lng |
| btnConfirmMap | Xác nhận vị trí |
| btnUse / btnCancel | Dùng ảnh / Hủy |
| bannerError | Sai số ước lượng cao · kéo pin |
| bannerCompass | Đứng lệch xe · kéo pin trên bản đồ |
| toastOk | Đã gắn tọa độ vật thể |
| toastFail | Không tải được ảnh |

**Cấm** chrome ARKit/LiDAR · watermark · tên thuật toán.

## 5. Device AC (HARD)

| Factor | AC |
|--------|-----|
| GPS | photographerLat/Lng + accuracyM · EXIF · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera | Still only · preview · gim · **không** continuous finder |
| IMU | headingDeg · pitchDeg · rollDeg · hfov · cameraHeightM default 1.5 (SA) · sidecar on-device |
| Map HITL | Pin đề xuất + kéo bắt buộc · confirmed = SSOT object · **cấm** skip P1 |
| Offline | Compute local OK · upload fail → queue host · **cấm** fake attachmentId |
| JWT | Mọi `files/*` + preview GET object · **cấm** resign URL · **cấm** client objectKey |
| Dual | iOS + Android cùng flow · Design dual proto + reviewUrl trước Approve |

## 6. Bind / API (same Mobile.Bff · **cấm invent**)

| uiField | Source | Write |
|---------|--------|-------|
| capturePreview | device camera + EXIF | local JPEG |
| gimPin | tapNx/Ny | sidecar |
| rowPhotogGps | Device GPS | photographerLat/Lng · accuracyM |
| rowDistance | derived | distanceM |
| rowObjectCoord | derived → HITL | objectLat/Lng |
| mapConfirm | HITL drag | confirmed objectLat/Lng |
| rowKey / upload | FileService | `POST files/init` → `PUT files/{id}/object` → `POST files/commit` · purpose=`photo-geo-capture` |
| preview | GET `files/{id}/object` | bytes JWT |
| detectOpt | POST `ai-vision/detect` | Lat/Lng = object HITL |
| hostMedia | host Create | MediaIds · HasGps |
| sessionsOpt | GET `patrol/sessions` | RouteLabel toast optional |

Confidence threshold default **30 m** (SA Signed) · sai số cao → giữ ảnh+key · **không** auto gắn object.

**OUT path invent:** `api/v1/anh-vi-tri*` · `api/v1/photo-geo*` · ERP.* · Domains/Master · Excel/export.

## 7. Acceptance criteria (DoD)

1. Host mở sheet từ PhotoRow `openCapture('photo-geo')` · slug owner `anh-vi-tri` · peer `photo-geo-capture` không bị overwrite.
2. GPS deny → modal · không chụp geo · không fake lat/lng.
3. Shutter → preview → gim đúng **1** pin · multi-pin fail AC.
4. Meta: photographer GPS ≠ object coords · distanceM hiển thị sau gim.
5. Map HITL bắt buộc trước khi gắn object · Confirm → toastOk.
6. Upload lifecycle files/* · purpose=`photo-geo-capture` · `#row-key` = short attachmentId · Use trả host attachmentId + object lat/lng.
7. Upload fail → toastFail · không fake id · offline queue host.
8. Optional detect dùng object HITL Lat/Lng · không invent ObjectLat.
9. Dual iOS/Android · Design prototype + reviewUrl · QA Maestro queued.
10. GAP-PGC-BE-01 / DETECT-01 → SA (persist object cols) · **không** block PO DoR.

## 8. Out of scope

- Detect mặt đường (`chup-hien-truong`) · finder tuần (`camera-tuan`) · GPS chỗ đứng (`patrol-pin`) · form `phan-anh`
- P2 LiDAR/ARCore depth · typed CRUD Kind A–G · Step 4b / MIG ở role này
- Re-scan demo / crawl CTX (hash skip analy)

## 9. Open questions

| ID | Owner | Note |
|----|-------|------|
| GAP-PGC-BE-01 | SA | Persist object lat/lng trên Incident · P1 sidecar OK |
| DETECT-01 | SA | Reuse detect Lat/Lng = object HITL |
| GAP-MOB-AVT-DUAL-01 | Design | Dual proto + reviewUrl |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` · reviewUrl |
| zones | §2 ids · copy §4 · `DES-MOB-PGC` · `DES-MOB-GPS-DENY` |
| demo | N/A → Design tạo dual proto |
| compact | `handoff/po-compact.md` |
| autoApprove | ON |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:09:51.000Z |
| priorSkillVersion | 2026.11.18.1 (data_analy) |
| contentHash | sha256:anh-vi-tri-po-requirement-20261120 |
| analyContentHash | sha256:anh-vi-tri-control-hint-20261120 |
| ctxHash | sha256:anh-vi-tri-ctx-20261120 |
| demoHash | sha256:anh-vi-tri-demo-NA |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
