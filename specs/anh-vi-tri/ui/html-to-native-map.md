# html-to-native-map — anh-vi-tri

**Sources:** dual `#sheet-pgc` · DA controlHint · PO · `/mobile-ui-ux-analy`  
**Cấm** WebView bọc HTML · invent `anh-vi-tri` / `photo-geo` API · ERP.* · client objectKey / resign URL

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| Host | PhotoRow | `.photo-slot` · `#i-camera` | PhotoRow | same | `openCapture('photo-geo')` |
| DES-MOB-PGC | Sheet | `#sheet-pgc` · grabber · title | `LinmSheet` | Material bottom sheet | BY-URL owner `anh-vi-tri` |
| Title | Header | `.sheet-title` | Text 17 | Text ~20 | Chụp ảnh kèm tọa độ |
| capturePreview | Preview | `#capture-preview` | ImagePreviewFullBleed | same | chữ thập · still after shutter |
| btnShutter | CTA | `#btn-shutter` | ShutterButton | same | GPS ok |
| gimPin | Overlay | `#gim-pin` | ImageTapPin | same | 1 pin · cấm multi |
| rowKey | List | `#row-key` | `LinmListRow` | same | after commit |
| rowPhotogGps | List | `#row-photog` | `LinmListRow` | same | photographer |
| rowDistance | List | `#row-distance` | `LinmListRow` | same | `distanceM` |
| rowObjectCoord | List | `#row-object` | `LinmListRow` | same | after HITL |
| bannerError | Banner | `#banner` conf | Banner | same | >30 m |
| bannerCompass | Banner | `#banner` compass | Banner | same | GAP-PGC-COMPASS-01 |
| mapConfirm | Map | `#map-confirm` | MapPinSheet | same | reuse ban-do / ban-do-tuan |
| btnConfirmMap | CTA | `#btn-confirm-map` | `LinmPrimaryButton` | same | chốt object |
| btnUse | CTA | `#btn-use` | `LinmPrimaryButton` | same | return host |
| btnCancel | CTA | `#btn-cancel` | `LinmSecondaryButton` | same | dismiss |
| Toast | Banner | `#toast` | `LinmToast` | same | OK / fail |
| DES-MOB-GPS-DENY | Modal | `#modal-gps` | feature overlay | Material dialog | deny → no geo |
| Shell Tab 5 | Chrome | `.tabbar` | `LinmTabBar` | NavigationBar | giữ host tab |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `#0C84C0` | brand primary |
| `--surface` `#F2F2F7` | host background |
| `--card` `#fff` | sheet / rows |
| `.row-sub` 13 / `.row-title` 16 | Dynamic Type / M3 |
| sheet radius 16 top | HIG sheet · M3 sheet |
| pin `#FF3B30` | object pin accent |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| `openCapture('photo-geo')` | present sheet · require GPS |
| `?deny=1` | CoreLocation / Fused deny → modal · no shutter geo |
| shutter | still + EXIF GPS + IMU sidecar |
| gim tap/drag | tapNx/Ny · 1 pin only |
| on-device geo | pinhole ∩ mặt đường → `distanceM` + object proposed |
| `?conf=45` | banner · **không** auto-attach object/detect |
| map drag + confirm | HITL objectLat/Lng SSOT |
| Use | files init→PUT→commit · return attachmentId+coords |
| `?fail=1` | toastFail · **cấm** fake attachmentId |
| Cancel | dismiss sheet · no id |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Upload | `POST files/init` · `PUT files/{id}/object` · `POST files/commit` · purpose=`photo-geo-capture` |
| Preview host | `GET files/{id}/object` JWT |
| Detect optional | `POST ai-vision/detect` · Lat/Lng=object HITL |
| Sessions optional | `GET patrol/sessions` |
| Host | `POST incident/incidents` MediaIds |
| Object geo | device + HITL — **no** anh-vi-tri / photo-geo endpoint |

**Cấm** invent `api/v1/anh-vi-tri*` · `api/v1/photo-geo*` · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| generatedAt | 2026-11-20T04:12:16.000Z |
| contentHash | sha256:anh-vi-tri-control-hint-20261120 |
| taskId | `task_4a28c2c9` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
