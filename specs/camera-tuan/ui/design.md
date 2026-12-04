# Design — camera-tuan

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| title | [Mobile] Camera tuần đường |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON · `design_confirm` **approve**) |
| packKind | **`sheet`** · finder + capture list + confirm `formSheet` · **cấm** typed Kind A–G / Excel |
| changeScope | `new_page` · BY-URL `/camera-tuan` · web `CamPatrolPage` SSOT · **≠** overwrite peer `cam-patrol` |
| taskId | `task_97fd34cb` |
| priorPo | `handoff/po-compact.md` · `po/requirement.md` **confirmed** |
| priorDa | `_data-analy/camera-tuan-control-hint.md` + `camera-tuan-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:camera-tuan-control-hint-20261120` |
| realDataHash | `sha256:camera-tuan-real-data-20261120` |
| updatedAt | `2026-11-20T08:30:00.000Z` |

## § Delta Current vs New (`new_page`)

| ID | Design DoD | Surface |
|----|------------|---------|
| GAP-MOB-CT-NAV-01 | Dual route `/camera-tuan` · entry tuan-duong / Field hub · packKind **sheet** | entry + TopBar |
| GAP-MOB-CT-SCR-01 | Dual Design pack + reviewUrl · zones `#sc-cam-patrol` parity web CamPatrolPage | screen |
| GAP-MOB-CT-API-01 | Bind note BFF paths · **cấm** invent `camera-tuan` / ERP.* | data |
| GAP-MOB-CT-FRAME-01 | Finder/file → non-null evidence trước detect/edge · fail toast · **cấm** fake class | finder + toast |
| GAP-MOB-CT-VAL-01 | Pattern B · submit always-on · validate on click · `validationBanner` | CTA + banner |
| GAP-MOB-CT-EXPORT-01 | **export: none** · filter/toolbar/tabs **none** | pack |
| GAP-MOB-CT-PEER-01 | Peer `cam-patrol` keep · share API domain only · **không** fork overwrite | share |

**OUT:** invent CamPatrolController · ERP.* · mfeStdUrl · RTSP · camera-connect HW · Excel · gộp cam-view.

## reviewUrl (dual — REQUIRED)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html` |
| iOS ship | same + `?ship=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?ship=1` |
| iOS guest | same + `?guest=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?guest=1` |
| iOS empty session | same + `?empty=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?empty=1` |
| iOS GPS deny | same + `?deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?deny=1` |
| iOS offline | same + `?offline=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?offline=1` |
| iOS frame fail | same + `?fail=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html?fail=1` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/android/index.html` |
| Android ship / guest / empty / deny / offline / fail | same query flags | parity dual |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301.

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + **Tuần đường** | icon-btn chevron only |
| Title | **Camera tuần đường** 17 | TopAppBar ~20 |
| Shell | Tab 5 · tab **`field`** active | NavigationBar 5 |
| pack tabs | **none** (model segmented ≠ tabs) | same |
| Surface | full `#sc-cam-patrol` · child `formSheet` | same |
| filter / export / toolbar | **none** | same |

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-CT-PATROL` | Screen owner `#sc-cam-patrol` | push từ Field / tuan-duong | same | `data-tab="field"` · `data-form-surface=full` |
| `DES-MOB-CT-GUEST` | `#cpGuestGate` | Empty + Primary login | same | !auth |
| `DES-MOB-CT-EMPTY-SESSION` | `#emptyNoSession` | Empty + CTA mở ca | same | GET sessions empty/fail · **cấm** fake stamp |
| `DES-MOB-CT-BANNERS` | `#validationBanner` · `#offlineBanner` | Banner danger | same | Pattern B · offline queue |
| `DES-MOB-CT-MODEL` | `#cpModel` · `#btnModelIncident` / `#btnModelSign` | Segmented | Chip/Tab | Sự cố / Biển báo |
| `DES-MOB-CT-RUN` | `#btnRun` | IconButton toggle | same | Bắt đầu / Dừng quét |
| `DES-MOB-CT-MINSCORE` | `#cpMinScore` | NumberField inline | same | local % · **ship ẩn badge giả** |
| `DES-MOB-CT-SOURCE` | source Camera / File | Segmented | same | |
| `DES-MOB-CT-FINDER` | `#finder` · `#cpVideo` | AVCapture + FOV + stamp | CameraX + FOV + stamp | JPEG/PNG/video frame → evidence |
| OverlayStamp route/Km | `#stamp-route` | Text 13 | same | session + check-ins |
| OverlayStamp GPS | `#stamp-gps` | Text 13 | same | Acc≤30 · **cấm** fake |
| `DES-MOB-CT-CAPTURES` | `#captureList` | List | same | detections local |
| `DES-MOB-CT-CONFIRM` | `#btnConfirm` | `LinmPrimaryButton` | same | open `formSheet` / POST incident |
| `DES-MOB-CT-SKIP` | `#btnSkip` | `LinmSecondaryButton` | same | dismiss · toast |
| `DES-MOB-CT-SHEET` | `#formSheet` | Sheet form `cam.sheet.*` | BottomSheet | Tạo sự cố |
| `DES-MOB-CT-LEAVE` | `#leaveModal` | Confirm modal | Material | dirty leave |
| `DES-MOB-GPS-DENY` | `#modal-gps` | in-app modal | Material dialog | deny / Acc>30 on action |
| Toast OK / Skip / Fail | `#toast` | `LinmToast` | same | **cấm** fake SC / class |

## SF ↔ Material icon

| `#i-*` | Motif | SF Symbol | Material |
|--------|-------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-play` | triangle play | `play.fill` | `PlayArrow` |
| `#i-stop` | square | `stop.fill` | `Stop` |
| `#i-mappin` | pin + circle | `mappin` | `Place` |
| `#i-home` | house | `house` | `Home` |
| `#i-warning` | triangle | `exclamationmark.triangle` | `Warning` |
| `#i-wrench` | wrench | `wrench` | `Build` |
| `#i-person` | person | `person` | `Person` |
| `#i-camera` | camera | `camera` | `PhotoCamera` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual.

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Title | **Camera tuần đường** |
| Back (iOS) | **Tuần đường** |
| Guest | **Đăng nhập để dùng Camera tuần đường** |
| Guest CTA | **Đăng nhập** |
| Empty session | **Không có ca đang tuần. Mở ca để bắt đầu.** |
| Empty CTA | **Mở ca tuần** |
| Model | **Sự cố** · **Biển báo** |
| Run start / stop | **Bắt đầu quét** · **Dừng quét** |
| Min score | **Độ nhận diện (%)** |
| Source | **Camera** · **Nhận diện file** |
| Stamp route (demo) | **QL.1 · Km 1556+040 · Tuần thường** |
| Stamp GPS (demo) | **11.5308, 109.0082 · ±4 m · đã chốt** |
| Capture header | **Sự kiện đã nhận diện** |
| Row capture (demo) | **Ổ gà · Mặt đường · 0.91** |
| Confirm | **Xác nhận** |
| Skip | **Bỏ qua** |
| Sheet title | **Tạo sự cố** |
| Sheet save | **Lưu sự cố** |
| Sheet cancel | **Huỷ** |
| Offline banner | **Mất sóng. Kết quả sẽ xếp hàng gửi lại.** |
| Validation (GPS) | **Cần định vị Acc ≤ 30 m trước khi xác nhận.** |
| Toast OK | **Đã tạo sự cố SC-2411 · định vị đã chốt** |
| Toast Skip | **Đã bỏ · nhận nhầm** |
| Toast detectFail | **Không nhận diện được. Thử lại.** |
| Modal GPS title | **Chưa cấp quyền vị trí** |
| Modal GPS body | **Cần vị trí Acc ≤ 30 m để gắn sự kiện tuần. Mở Cài đặt → Quyền vị trí cho RMMS.** |
| Modal GPS primary | **Mở Cài đặt** |
| Modal GPS secondary | **Để sau** |
| Leave title | **Huỷ kết quả?** |
| Leave body | **Có sự kiện chưa xác nhận. Rời màn sẽ mất danh sách tạm.** |
| Tabs | Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi |

**Cấm ship:** watermark Gói · device label · «Có mạng» · score % badge giả · fake lat/lng · class giả khi fail · Excel.

## Kit map

| Demo | Kit iOS+Android | Notes |
|------|-----------------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | leading chevron |
| `#cpGuestGate` / `#emptyNoSession` | EmptyState + Primary | gates |
| banners | `LinmBanner` | Pattern B |
| `#cpModel` / source | Segmented / Chip | |
| `#btnRun` | IconButton | toggle |
| `#cpMinScore` | NumberField | local |
| `#finder` | native camera/file preview | `kit_missing_confirm` **approve** |
| `.stamp` | overlay Text | live session + GPS |
| `#captureList` | `LinmList` / ListRow | |
| `#btnConfirm` / `#btnSkip` | Primary / Secondary | |
| `#formSheet` | Sheet / BottomSheet | `cam.sheet.*` |
| toast / modals | `LinmToast` + feature modal | **cấm** system alert |
| Tab 5 | `LinmTabBar` | shell |

### kit_missing_confirm (CameraFinder)

**approve** · autoApprove=ON · Finder = AVCapture / CameraX + FOV + stamp + **frame/file capture** · **không** tạo `LinmCameraFinder` package mới P1.

## controlHint ↔ DES

Khớp DA controlHint CP-01 + PO US-01..05 — UNCLEAR=**none**. Confirm → sheet/POST · Skip local · detect **chỉ** sau real frame/file · fail → toast · Pattern B validate on click · offline queue · **không** auto-POST trước confirm.

## BFF (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Stamp tuyến / loại ca | `GET patrol/sessions?status=Đang tuần&audience=self` |
| Stamp Km | `GET patrol/sessions/{id}/check-ins` |
| Frame / file | device · local → ImageBase64 / evidence |
| Detect | `POST ai-vision/detect` + ImageBase64 |
| Edge | `POST ai-vision/edge-sync` |
| Detection detail | `GET ai-vision/detections/{id}` |
| Confirm create | `POST incident/incidents` + DetectionId |
| Evidence | `/files` |
| GPS / Skip / Fail toast | device · local |

**Cấm** invent `api/v1/camera-tuan` · ERP.* · `mfeStdUrl` · POST detect null-frame khi camera granted · fake SC.

## Out of pack

| Item | Owner |
|------|-------|
| `cam-patrol` / `cam-view` / `camera-connect` / `phan-anh` CRUD | peer/sibling · **cấm** gộp |
| Score % ship badge | **cấm** |
| Capture encode / ViewModel | Dev dual |
| Step 4b / MIG | **SKIP** (DTO ImageBase64 / edge-sync live) |
| Excel / export toolbar | **cấm** |

## Gates

| Gate | Artifact | Result |
|------|----------|--------|
| `/mobile-ui-ux-analy` | `ui/ux-analy.md` §1–§9 | **PASS** |
| html-to-native-map | `ui/html-to-native-map.md` | **PASS** |
| `/review-demo-design-mobile` | dual zones · query flags | Must=**0** |
| `kit_missing_confirm` | Finder + frame/file | **approve** |
| `design_confirm` | autoApprove=ON | **approve** |

## design_confirm

**approve** · autoApprove=ON · dual ios/android · packKind=`sheet` · hash skip (no re-scan) · Pattern B · Device AC Camera+GPS Acc≤30 · handoff SA.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T08:30:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:camera-tuan-control-hint-20261120 |
| realDataHash | sha256:camera-tuan-real-data-20261120 |
| demoHash | n/a |
| ctxHash | sha256:camera-tuan-ctx-20261120 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
