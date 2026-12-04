# Control hint — anh-vi-tri (sheet · `/anh-vi-tri`)

| | |
|---|---|
| feature | `anh-vi-tri` |
| title | [Mobile] Ảnh vị trí (Chụp ảnh kèm tọa độ) |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · PhotoGeo sheet · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native BY-URL owner · web `PhotoGeoPage` SSOT · **≠** overwrite peer `photo-geo-capture`) |
| status | **confirmed** |
| taskId | `task_ad656dda` |
| autoApprove | `ON` |
| demo | **N/A** · zone web/peer `#sheet-pgc` · `DES-MOB-PGC` · Design dual pending |
| ctx | `docs/context/features/anh-vi-tri.md` · peers `photo-geo-capture.md` · `web-rmms-photo-geo.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhotoGeo/PhotoGeoPage.tsx` |
| webRoute | `/anh-vi-tri` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `anh-vi-tri` sheet |
| urlMap | `URL-MAP.md` · `PhotoGeoPage` · `/files` · `POST /ai-vision/detect` · `GET /patrol/sessions` |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T04:07:23.000Z` |
| thisAction | **Ảnh vị trí / photo-geo** only · capture → gim → meta → map HITL → FileService · **không** detect mặt đường · **không** finder tuần |
| parent | host PhotoRow · `phan-anh` / `chup-hien-truong` / `field-reflect` |
| peer | `photo-geo-capture` · `web-rmms-photo-geo` — **không** overwrite |

**Cấm:** invent `api/v1/anh-vi-tri*` / `api/v1/photo-geo*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · client `objectKey` (FILE-ATT-08) · resign URL img (FILE-ATT-09) · multi-pin P1 · Excel/export toolbar · gộp `chup-hien-truong` / `camera-tuan` / `patrol-pin` / `phan-anh` · nhãn chrome ARKit/LiDAR · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`anh-vi-tri-bff-endpoints.md`](anh-vi-tri-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`anh-vi-tri-real-data.md`](anh-vi-tri-real-data.md) | 6b bind §A–§F |
| [`anh-vi-tri-action-tree.md`](anh-vi-tri-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet overlay | `#sheet-pgc` · `DES-MOB-PGC` | packKind=`sheet` · full-height capture |
| — | In-page tabs | `tabs: none` | Shell tab host active |
| — | Filter bar | `filter: none` | |
| — | Toolbar | `toolbar: none` | sheet title + close |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + PhotoGeoPage) | Surface |
|----|---------|-------------------------------|---------|
| GAP-MOB-AVT-NAV-01 | Web `/anh-vi-tri` · peer `photo-geo-capture` native | Native owner slug `anh-vi-tri` · reuse `#sheet-pgc` | sheet |
| GAP-MOB-AVT-CAP-01 | Peer capture chrome | Preview full-bleed · shutter · EXIF GPS+UTC · IMU sidecar | Capture |
| GAP-MOB-AVT-GIM-01 | Peer gim | Tap 1 điểm · 1 pin kéo lại · **cấm** multi-pin | Gim |
| GAP-MOB-AVT-GEO-01 | Peer on-device | Pinhole ∩ mặt đường → distanceM + object lat/lng · **cấm** EXIF=object | compute |
| GAP-MOB-AVT-HITL-01 | Peer map HITL | Map sheet pin đề xuất + kéo HITL bắt buộc | Map confirm |
| GAP-MOB-AVT-FILE-01 | `mobile-bff-file` live | `purpose=photo-geo-capture` · init→PUT→commit · domain `attachmentId` | files/* |
| GAP-MOB-AVT-CONF-01 | peer ≤30 m | Sai số > ngưỡng → lưu ảnh+key · **không** auto gắn object coord | Confidence |
| GAP-MOB-AVT-DENY-01 | `DES-MOB-GPS-DENY` | Deny GPS → không chụp geo | Modal |
| GAP-PGC-BE-01 | Incident `HasGps`+`MediaIds` | Persist object lat/lng = **SA** · P1 sidecar · **cấm** invent cột | BE defer |
| GAP-MOB-AVT-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-AVT-WIRE-01 | URL-MAP wire | Same BFF paths · **cấm** invent | BFF |

**Không** đổi (OUT): `chup-hien-truong` detect chrome · `camera-tuan` finder · `patrol-pin` GPS chỗ đứng · `phan-anh` form · invent map API · P2 LiDAR/ARCore depth (DEFER).

**Reuse:** FileService BFF · PhotoRow · `DES-MOB-GPS-DENY` · `ban-do` / `ban-do-tuan` HITL · DetectAiVisionRequest Lat/Lng · MediaIds · peer `photo-geo-capture` wire.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | photographerLat/Lng + accuracyM · EXIF · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera | **yes** | Still capture · preview · gim overlay · **không** continuous finder |
| Compass / IMU | **yes** | headingDeg · pitchDeg · rollDeg · hfov · sidecar on-device · **không** API |
| Offline | yes | Upload fail → queue host · **cấm** fake attachmentId · compute local OK |
| Map | **yes** | HITL kéo pin · reuse ban-do / ban-do-tuan · **cấm** invent map endpoint |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi `files/*` · preview `GET /object` |

## § Demo dual

Cùng flow VN: chụp → gim 1 điểm → meta (key · GPS người · khoảng cách · tọa độ vật thể) → map confirm kéo pin → trả `attachmentId` + object lat/lng cho host.  
Demo packet **N/A** → Design tạo `specs/anh-vi-tri/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
Copy chrome: «Vị trí đã chốt» / «Khoảng cách ước lượng» / sai số — **không** tên thuật toán.  
**Cấm** invent icon — reuse `#i-camera`.

## controlHint — `#sheet-pgc` (`DES-MOB-PGC`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| sheetTitle | Chụp ảnh kèm tọa độ | SheetTitle | 17 | `LinmSheet` | fixed |
| btnClose | Đóng | IconButton | — | close | dismiss |
| capturePreview | (ảnh) | ImagePreviewFullBleed | — | camera kit | `#capture-preview` · overlay chữ thập |
| btnShutter | Chụp | ShutterButton | — | `#i-camera` · `#btn-shutter` | require GPS ok |
| gimPin | (1 điểm) | ImageTapPin | — | `#gim-pin` | 1 pin · kéo lại · **cấm** multi |
| rowKey | Key / {shortKey} | ListRow readonly | 13 / ≥16 | `LinmListRow` · `#row-key` | `attachmentId` rút gọn sau commit |
| rowPhotogGps | Vị trí đã chốt / ±{n} m | ListRow readonly | 13 / ≥16 | `LinmListRow` · `#row-photog` | GPS **người đứng** · **không** = vật thể |
| rowDistance | Khoảng cách ước lượng / {n} m | ListRow readonly | 13 / ≥16 | `LinmListRow` · `#row-distance` | on-device · sau gim |
| rowObjectCoord | Tọa độ vật thể / lat,lng | ListRow readonly | 13 / ≥16 | `LinmListRow` · `#row-object` | proposed → HITL confirmed |
| bannerError | Sai số ước lượng cao · kéo pin | Banner | 13 | | > ngưỡng · giữ ảnh+key |
| bannerCompass | Đứng lệch xe · kéo pin trên bản đồ | Banner | 13 | | GAP-PGC-COMPASS-01 |
| validationBanner | (lỗi client) | Banner | 13 | Pattern B · `DES-MOB-PGC-VALIDATION` | GPS/photo |
| mapConfirm | (map) | MapPinSheet | — | `#map-confirm` · reuse ban-do | pin đề xuất + kéo HITL |
| btnConfirmMap | Xác nhận vị trí | PrimaryButton | 16 | `#btn-confirm-map` | chốt object lat/lng |
| btnUse | Dùng ảnh | PrimaryButton | 16 | `#btn-use` | trả host · attachmentId + coords |
| btnCancel | Hủy | SecondaryButton | 16 | `#btn-cancel` | dismiss · không fake id |
| toastFail | Không tải được ảnh | Toast | 13–16 | `LinmToast` | files fail |
| toastOk | Đã gắn tọa độ vật thể | Toast | 13–16 | | sau HITL confirm |
| gpsDeny | (reuse) | Modal | 17/13 | `DES-MOB-GPS-DENY` | deny · không geo |
| reviewSheet | (optional) | Sheet | — | `#sheet-pgc-review` | thumb · không re-upload |

### Entry (parent chrome — không control riêng slug)

| Field | VN | controlHint | Kit | Notes |
|-------|----|-------------|-----|-------|
| hostPhotoSlot | Ảnh hiện trường | PhotoRow / CameraButton | `#i-camera` | `openCapture('photo-geo')` từ phan-anh / chup-hien-truong / field-reflect |

## UNCLEAR

**none** — CTX từ BY-URL + PhotoGeoPage + peers · GAP-PGC-BE-01 / DETECT-01 defer SA · demo N/A = Design dual · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| packKind | **sheet** |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `anh-vi-tri-real-data.md` |
| bff | **PASS** · `anh-vi-tri-bff-endpoints.md` |
| action-tree | **PASS** · `anh-vi-tri-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · **new_page** → requirement + Design prototype+reviewUrl |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | Object coord on-device + HITL · FileService only · peer photo-geo-capture keep · **cấm** invent anh-vi-tri API |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:07:23.000Z |
| versionGate | first-write · CTX created this run |
| contentHash | sha256:anh-vi-tri-control-hint-20261120 |
| ctxHash | sha256:anh-vi-tri-ctx-20261120 |
| demoHash | sha256:anh-vi-tri-demo-NA |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
