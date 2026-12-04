# html-to-native-map — camera-tuan

**Sources:** dual `#sc-cam-patrol` · DA controlHint CP-01 · PO US-01..05 · real-data §A+§B  
**changeScope:** `new_page` · packKind **sheet** · web CamPatrolPage SSOT  
**Cấm** WebView bọc HTML · invent `camera-tuan` API · ERP.* · mfeStdUrl

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-CT-PATROL | Header | `.nav-bar` / `.top-bar` · `.nav-title` | `LinmTopBar` | same | Camera tuần đường |
| DES-MOB-CT-PATROL | Back | `.nav-btn` + `#i-chevron-left` | leading + text | `icon-btn` | pop Field / tuan-duong |
| DES-MOB-CT-GUEST | Gate | `#cpGuestGate` | EmptyState | same | !auth |
| DES-MOB-CT-EMPTY-SESSION | Gate | `#emptyNoSession` | EmptyState + Primary | same | no active session |
| DES-MOB-CT-BANNERS | Banner | `#offlineBanner` · `#validationBanner` | `LinmBanner` | same | Pattern B |
| DES-MOB-CT-MODEL | Segmented | `#cpModel` · `#btnModelIncident` · `#btnModelSign` | UISegmented | Chip/Tab | |
| DES-MOB-CT-RUN | Toggle | `#btnRun` | IconButton | same | play/stop |
| DES-MOB-CT-MINSCORE | Field | `#cpMinScore` | NumberField | same | local · ship ẩn badge giả |
| DES-MOB-CT-SOURCE | Segmented | `#sourceCamera` · `#sourceFile` | Segmented | Chip | |
| DES-MOB-CT-FINDER | Preview | `#finder` · `#cpVideo` · `.box` | AVCapture overlay | CameraX Preview | FOV `#5AC8FA` |
| DES-MOB-CT-FINDER | Frame/file | (native) | JPEG/PNG/video → base64 | ImageCapture / picker | GAP-MOB-CT-FRAME-01 |
| OverlayStamp | Route/Km/GPS | `#stamp-route` · `#stamp-gps` | Text 13 | same | live · **cấm** fake |
| DES-MOB-CT-CAPTURES | List | `#captureList` · `.cap-row` | `LinmList` | Recycler | |
| DES-MOB-CT-CONFIRM | CTA | `#btnConfirm` | `LinmPrimaryButton` | same | → formSheet / POST |
| DES-MOB-CT-SKIP | CTA | `#btnSkip` | `LinmSecondaryButton` | same | local |
| DES-MOB-CT-SHEET | Sheet | `#formSheet` | Sheet | BottomSheet | `cam.sheet.*` |
| Toast | Banner | `#toast` | `LinmToast` | same | OK / Skip / detectFail |
| DES-MOB-GPS-DENY | Modal | `#modal-gps` | feature overlay | Material dialog | |
| Leave | Modal | `#leaveModal` | Confirm | Material | dirty |
| Shell Tab 5 | Chrome | `.tabbar` · `data-tab=field` | `LinmTabBar` | NavigationBar | giữ |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `#0C84C0` | brand primary |
| `--fov` / `#5AC8FA` | FOV stroke |
| `--surface` `#F2F2F7` | page background |
| `--danger` `#FF3B30` | banner / validation |
| label 13 / 16 / 17 | Dynamic Type / M3 |
| padding 8–16 | HIG 8pt · M3 4dp |
| sheet radius 16 | system sheet |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| `?guest=1` | !auth → guestGate |
| `?empty=1` | sessions empty → emptyNoSession |
| `?offline=1` | offlineBanner + queue |
| `?deny=1` | GPS modal on Confirm |
| `?fail=1` | toast detectFail · **cấm** fake class |
| `?ship=1` | ẩn min-score % badge |
| Run toggle | start/stop scan loop / file pick |
| Model / source switch | local state · rebind detect model |
| Confirm | open formSheet · validate Pattern B · POST incident |
| Skip | clear selected capture |
| Sheet save | POST incident + /files |
| goBack dirty | leaveModal |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Stamp tuyến / type | `GET patrol/sessions?status=Đang tuần&audience=self` |
| Stamp Km | `GET patrol/sessions/{id}/check-ins` |
| Frame/file | device · local → ImageBase64 |
| Detect | `POST ai-vision/detect` |
| Edge | `POST ai-vision/edge-sync` |
| Detection | `GET ai-vision/detections/{id}` |
| Confirm | `POST incident/incidents` |
| Evidence | `/files` |

**Cấm** invent `api/v1/camera-tuan` · null-image POST khi camera granted · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| generatedAt | 2026-11-20T08:30:00.000Z |
| contentHash | sha256:camera-tuan-control-hint-20261120 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
