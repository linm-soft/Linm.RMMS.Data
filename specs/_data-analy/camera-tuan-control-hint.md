# Control hint — camera-tuan (sheet · `/camera-tuan`)

| | |
|---|---|
| feature | `camera-tuan` |
| title | Camera tuần đường |
| kind | `sheet` |
| packKind đề xuất | `sheet` (finder + capture list + confirm sheet · **cấm** typed Kind A–G / erp-form-context / Excel) |
| changeScope | `new_page` (native greenfield · web `CamPatrolPage` SSOT · BY-URL sheet · **≠** overwrite peer `cam-patrol`) |
| status | **done** |
| taskId | `task_e84b2caf` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `#sc-cam-patrol` · `data-form-surface=full` |
| ctx | `docs/context/features/camera-tuan.md` · peer `web-rmms-cam-patrol.md` · `cam-patrol.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx` |
| webRoute | `/camera-tuan` · product `/field/cam` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `camera-tuan` sheet |
| urlMap | `URL-MAP.md` · `CamPatrolPage` · sessions · detect · detections · incidents · `/files` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T01:25:00.000Z` |
| thisAction | **Camera tuần** only · session stamp · finder/file · AI detect/edge · capture list · confirm/skip · **không** cam-view / camera-connect / phan-anh CRUD |
| parent | `tuan-duong` / Field hub · entry quick cam |
| peer | `cam-patrol` · `web-rmms-cam-patrol` · `phan-anh` · `chup-hien-truong` — **không** overwrite |

**Cấm:** invent `api/v1/camera-tuan` · ERP.* · Domains/Master · mfeStdUrl · fake GPS · class giả khi fail · Excel/export toolbar · ship mock capture · gộp `cam-view` / HW connect · raw system alert.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`camera-tuan-bff-endpoints.md`](camera-tuan-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`camera-tuan-real-data.md`](camera-tuan-real-data.md) | 6b bind §A–§F |
| [`camera-tuan-action-tree.md`](camera-tuan-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet/full | `#sc-cam-patrol` · `data-form-surface=full` | CP-01 Camera tuần |
| — | In-page tabs | `tabs: none` | model segmented ≠ tabs |
| — | Filter bar | `filter: none` | min-score local only |
| — | Toolbar | `toolbar: none` | shell title · back |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + CamPatrolPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-CT-NAV-01 | native stub / peer `cam-patrol` screen | Dual route `/camera-tuan` · packKind **sheet** | entry |
| GAP-MOB-CT-SCR-01 | Web CP-01 full cam | Dual Design pack + reviewUrl | screen |
| GAP-MOB-CT-API-01 | Web Mobile.Bff paths | Native same proxy · **cấm** invent | data |
| GAP-MOB-CT-FRAME-01 | Peer FRAME gaps | Capture/frame/edge evidence required · fail toast | detect |
| GAP-MOB-CT-VAL-01 | Pattern B web banner | Submit always-on · validate on click · banner | CTA |
| GAP-MOB-CT-EXPORT-01 | — | **export: none** | pack |
| GAP-MOB-CT-PEER-01 | `cam-patrol` DES-MOB | **reuse** API domain · **không** fork slug/overwrite | share |

**OUT:** invent CamPatrolController · ERP.* · mfeStdUrl · RTSP live · camera-connect HW form · Excel.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Camera | **yes** | Finder continuous + file image/video |
| GPS | **yes** | Acc ≤ 30 m · deny/poor banner · **cấm** fake |
| Offline | yes | banner + queue · **cấm** fake 200 |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| On-device AI | yes | road/sign model · edge-sync |
| token | Keychain / Encrypted | Bearer |

## § Demo dual

demo **N/A**. Dual chrome theo web CamPatrolPage + lookup `cam.*`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | Quay lại / hub | icon back | pop Field / tuan-duong |
| Title | Camera tuần đường | **same** | lookup `cam.title` |
| Model | Sự cố · Biển báo | **same** | segmented |
| Run | Bắt đầu / Dừng quét | **same** | |
| Source | Camera · Nhận diện file | **same** | |
| Finder | video/preview + stamp | **same** | |
| Captures | list + confirm/skip | **same** | |
| Sheet | Tạo sự cố | **same** | child form overlay |

## controlHint — `#sc-cam-patrol` (CP-01)

| Field | VN (lookup) | controlHint | Size | Kit | Notes |
|-------|-------------|-------------|------|-----|-------|
| navBack | Quay lại | BackButton | 13/16 | TopBar leading | closeForm / hub |
| title | Camera tuần đường | NavTitle | 17 | TopBar | `cam.title` |
| guestGate | Đăng nhập để dùng… | Empty + Primary | 16 | EmptyState | `cpGuestGate` |
| offlineBanner | Mất sóng… | Banner | 13 | Banner danger | `offlineBanner` |
| validationBanner | (errors) | Banner | 13 | Banner danger | Pattern B · `validationBanner` |
| loading | Đang tải… | Status | 13 | Text | `cpLoading` |
| emptyNoSession | Không có ca đang tuần… | Empty + Primary | 16 | EmptyState | `emptyNoSession` |
| btnOpenSession | Mở ca tuần | PrimaryButton | 16 | Primary | → Field hub |
| modelIncident | Sự cố | Segmented | 13 | Chip/Tab | `btnModelIncident` |
| modelSign | Biển báo | Segmented | 13 | Chip/Tab | `btnModelSign` |
| btnRun | Bắt đầu / Dừng quét | IconButton | 16 | Run toggle | `btnRun` |
| minScore | Độ nhận diện · % | NumberField | 13 | Inline | `cpMinScore` · local |
| sourceCamera | Camera | Segmented | 13 | Chip | |
| sourceFile | Nhận diện file | Segmented | 13 | Chip | |
| finder | (preview) | CameraFinder / Media | full | native layer | `finder` · `cpVideo` |
| stampRoute | Tuyến · Km · loại ca | OverlayStamp | 13 | on finder | session + check-ins |
| stampGps | lat,lng · ±m · đã chốt | OverlayStamp | 13 | on finder | GPS · **cấm** fake |
| captureList | Sự kiện đã nhận diện | List | 13/16 | List | captures |
| rowCapture | class · group · score | ListRow press | 13/16 | ListRow | → sheet / view |
| btnConfirm | Xác nhận | PrimaryButton | 16 | Primary | POST incident / sheet |
| btnSkip | Bỏ qua | SecondaryButton | 16 | Secondary | dismiss · toast |
| formSheet | Tạo sự cố | Sheet | — | Form sheet | `cam.sheet.*` |
| leaveModal | Huỷ kết quả? | Modal | 17/13 | Confirm | dirty leave |
| gpsDeny | Chưa cấp quyền vị trí | Modal | 17/13 | GPS deny | refresh locate |
| toastOk | Đã tạo sự cố · định vị đã chốt | Toast | 13–16 | Toast | |
| toastSkip | Đã bỏ · nhận nhầm | Toast | 13–16 | Toast | |
| toastFail | Không nhận diện được… | Toast | 13–16 | Toast | **cấm** fake class |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| hubCam | Camera tuần / Thu thập camera | HubTile / ListRow | → `/camera-tuan` · enqueue from `tuan-duong` |

## UNCLEAR

**none** — CTX written · web SSOT live · Step 4b **skip** (DTO ImageBase64 / edge-sync live).

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `camera-tuan-real-data.md` |
| bff | **PASS** · `camera-tuan-bff-endpoints.md` |
| action-tree | **PASS** · `camera-tuan-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · new_page requirement |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |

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
| contentHash | sha256:camera-tuan-control-hint-20261120 |
| ctxHash | sha256:camera-tuan-ctx-20261120 |
| demoHash | n/a |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
