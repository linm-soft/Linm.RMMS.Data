# Control hint — van-de-moi (sheet · `/van-de/moi`)

| | |
|---|---|
| feature | `van-de-moi` |
| title | [Mobile] Ghi sự cố |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · IncidentCreate · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native greenfield · web `IncidentCreatePage` SSOT · BY-URL sheet · **≠** overwrite peer `incident-create` / `phan-anh`) |
| status | **confirmed** |
| taskId | `task_6774490f` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `INC-N` · `INC-CAP` · `DES-MOB-INC-FORM` · Design dual pending |
| ctx | `docs/context/features/van-de-moi.md` · peers `incident-create.md` · `web-rmms-incident.md` · `web-rmms-cam-incident.md` · `van-de.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentCreatePage.tsx` (+ `IncidentCaptureSheet.tsx`) |
| webRoute | `/van-de/moi` · product Incident create |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `van-de-moi` sheet |
| urlMap | `URL-MAP.md` · `IncidentCreatePage` · POST `/incident/incidents` · GET `/gis` · GET `/patrol/sessions` |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T07:35:53.000Z` |
| thisAction | **Ghi sự cố** only · pick TS → form → Tạo vấn đề · INC-CAP pin · **không** list · **không** VIS finder · **không** phan-anh chrome |
| parent | `van-de` FAB / banner · `trang-chu` quick · back → `van-de` |
| peer | `incident-create` · `phan-anh` · `field-reflect` · `web-rmms-cam-incident` · `anh-vi-tri` · `chup-hien-truong` — **không** overwrite |

**Cấm:** invent `api/v1/van-de*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · `itemsOrDemo` sessions · Excel/export toolbar · gộp `phan-anh` / `chup-hien-truong` / `van-de` list · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`van-de-moi-bff-endpoints.md`](van-de-moi-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`van-de-moi-real-data.md`](van-de-moi-real-data.md) | 6b bind §A–§F |
| [`van-de-moi-action-tree.md`](van-de-moi-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet→screen | `INC-N` · `DES-MOB-INC-FORM` | packKind=`sheet` · phone ≤430 · owns title |
| 2 | Pick gate | `screen=pick` | asset grid / unidentified |
| 3 | Form | `screen=form` | kind · chk · photos · chainage · session · GPS · severity · desc |
| 4 | Capture | `INC-CAP` | IncidentCaptureSheet · pin · Hủy/Lưu |
| — | In-page tabs | `tabs: none` | Shell tab `van-de` / incident active |
| — | Filter bar | `filter: none` | pick search ≠ filter bar |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + IncidentCreatePage) | Surface |
|----|---------|-----------------------------------|---------|
| GAP-MOB-VDM-NAV-01 | Web `/van-de/moi` · peer `incident-create` native | Native owner slug `van-de-moi` · dual Design + reviewUrl | sheet→screen |
| GAP-MOB-VDM-PICK-01 | Web pick known/unknown + asset-types | Dual pick grid + search · unidentified continue | pick |
| GAP-MOB-VDM-FORM-01 | Web form kind/chk/photos/chainage/session/GPS | Same inventory · lookup keys · **cấm** hardcode VN | form |
| GAP-MOB-VDM-SESS-01 | live session stamp | GET sessions live-only · empty+toast · **cấm** itemsOrDemo | sessionStamp |
| GAP-MOB-VDM-GIS-01 | `gis/streets/search` + `searchRoutesNear` | Same BFF · fail giữ chainage | route stamp |
| GAP-MOB-VDM-CAP-01 | IncidentCaptureSheet / photo-geo | openCapture → INC-CAP / `anh-vi-tri` · MediaIds + pins | INC-CAP |
| GAP-MOB-VDM-CREATE-01 | POST incidents + image-marks | Same Create body · HasGps · offline queue on fail | CTA |
| GAP-MOB-VDM-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-VDM-WIRE-01 | URL-MAP wire | Same BFF paths · **cấm** invent | BFF |

**Không** đổi (OUT): `van-de` list · `phan-anh` FieldReflect chrome · `chup-hien-truong` VIS · checklist admin CRUD · Excel · `#sheet-incident` quick.

**Reuse:** `IncidentCreatePage` wire · `CreateIncidentRequest` · `DES-MOB-GPS-DENY` · `DES-MOB-INC-KIND` · `DES-MOB-INC-VALIDATION` · sessions live-only peer FIELD-SESS / PA-SESS · capture `anh-vi-tri`.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | chốt · Acc warn >30 m · deny → `DES-MOB-GPS-DENY` · Create require fix · **cấm** fake |
| Camera | **yes** | PhotoRow · INC-CAP · openCapture / `anh-vi-tri` · max 10 |
| Offline | **yes** | queue Create khi mất sóng · **cấm** fake 200 |
| Map | optional | FieldImageView pin/geo · street/route near · **không** invent map CRUD |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi BFF call · write = `camIncidentAccess` |
| Sessions | **live-only** | fail/empty = empty + toast |

## § Demo dual

Cùng flow VN: pick → kind → checklist → ảnh (INC-CAP) → chainage → ca → GPS → mức → mô tả → Tạo vấn đề.  
Demo packet **N/A** → Design `specs/van-de-moi/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
Title chrome: «Ghi sự cố» · **cấm** invent icon — reuse `#i-camera` / kit camera.

## controlHint — `INC-N` (`DES-MOB-INC-FORM`)

### Pick (`screen=pick`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| sheetTitle | Chọn loại tài sản | SheetTitle / TopBar | 17 | layout | `incident.pick.title` |
| identifyKnown | Đã xác định | Radio | 13–16 | | |
| identifyUnknown | Chưa xác định | Radio | 13–16 | → UNIDENTIFIED |
| assetSearch | Tìm loại tài sản… | Text search | 13 | | debounce → GET asset-types |
| assetGrid | (cards) | AssetTypeGrid | — | AK32 pict | tap → form |
| btnContinueUnk | Tiếp tục | PrimaryButton | 16 | | unidentified |
| typesError | Không tải được loại tài sản | Banner + Retry | 13 | | |
| typesEmpty | Không có loại tài sản | Empty | 13 | | |

### Form (`screen=form`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| formTitle | Ghi sự cố | LargeTitle / TopBar | 17 | | `incident.create.title` · owns chrome |
| validationBanner | (lỗi) | Banner | 13 | `DES-MOB-INC-VALIDATION` | Pattern B |
| assetCard | TÀI SẢN ĐÃ CHỌN | WalletCard | — | | + Đổi → pick |
| kindLabel | Loại ghi nhận | SectionLabel | **13** | | |
| kindPills | Hư/Hỏng · Mất · … | PillSelect | 13–16 | `DES-MOB-INC-KIND` | by asset |
| chkLabel | Hạng mục kiểm tra… | SectionLabel | **13** | * if known | |
| checklist | TunnelCheck | Checkbox/Tunnel | 13–16 | | GET checklist |
| photoLabel | Ảnh hiện trường | SectionLabel | **13** | * | |
| photos | Ảnh | PhotoRow | — | | max 10 · mediaId |
| addPhoto | Thêm | CameraButton | — | | → INC-CAP / anh-vi-tri |
| chainage | Tuyến / Km | RouteChainageField | — | | point/span |
| sessionStamp | Ca / tuyến | ListRow RO | 13 / ≥16 | * | live sessions |
| assignee | Nhân viên | Text RO | 13 | * | actor profile |
| gpsLock | Định vị | GpsBar + Retry | 13–16 | * | Acc / deny |
| severity | Mức độ | Select | 13–16 | | low…critical · default medium |
| description | Mô tả | Textarea | 13–16 | * if no chk | |
| resolvedOnSite | Đã giải quyết / xử lý tại chỗ | Checkbox | 13 | | |
| onSiteResult | Kết quả | Textarea | 13–16 | * if resolved | |
| btnCreate | Tạo vấn đề | PrimaryButton | 16 | | POST incidents |
| toastOk | Đã tạo vấn đề | Toast | 13–16 | | |
| toastPhoto | Đã gắn ảnh | Toast | 13–16 | | |
| toastSessionsFail | Không tải được ca tuần / Không có ca đang tuần | Toast | 13–16 | | |
| gpsDeny | (reuse) | Modal | 17/13 | `DES-MOB-GPS-DENY` | |
| leaveConfirm | Rời form? | Modal | — | dirty | |

### Capture (`INC-CAP`)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| captureSheet | Chụp + pin | Sheet | RouteCapture · object pin · Hủy/Lưu |
| photoGeo | (peer) | openCapture | → `anh-vi-tri` shared_action · **không** enqueue |

## UNCLEAR

**none** — CTX created this run từ BY-URL + IncidentCreatePage + peers · demo N/A = Design dual · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| packKind | **sheet** |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `van-de-moi-real-data.md` |
| bff | **PASS** · `van-de-moi-bff-endpoints.md` |
| action-tree | **PASS** · `van-de-moi-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · **new_page** → requirement + Design prototype+reviewUrl |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | BY-URL sheet owner · peer incident-create / phan-anh keep · **cấm** invent van-de API · sessions live-only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T07:35:53.000Z |
| versionGate | first-write · CTX created this run |
| contentHash | sha256:van-de-moi-control-hint-20261120 |
| ctxHash | sha256:van-de-moi-ctx-20261120 |
| demoHash | sha256:van-de-moi-demo-NA |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
