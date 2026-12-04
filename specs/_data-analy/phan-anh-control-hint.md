# Control hint — phan-anh (sheet · `/phan-anh`)

| | |
|---|---|
| feature | `phan-anh` |
| title | [Mobile] Phản ánh hiện trường |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · FieldReflect + IncidentCreate · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native BY-URL owner · web `/phan-anh` SSOT · **≠** overwrite peer `field-reflect` / `van-de-moi`) |
| status | **confirmed** |
| taskId | `task_f567cb26` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `#FR-REFLECT` · `FR-00` · `DES-MOB-FIELD-REFLECT` · Design dual pending |
| ctx | `docs/context/features/phan-anh.md` · peers `field-reflect.md` · `web-rmms-field-reflect.md` · `incident-create.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsFieldReflect/WebRmmsFieldReflectLayout.tsx` + `WebRmmsIncident/IncidentCreatePage.tsx` |
| webRoute | `/phan-anh` · product Field reflect |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `phan-anh` sheet |
| urlMap | `URL-MAP.md` · `IncidentCreatePage` · POST `/incident/incidents` · GET `/gis` · GET `/patrol/sessions` |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T06:01:00.000Z` |
| thisAction | **Phản ánh hiện trường** only · pick TS → form → Tạo vấn đề · PhotoRow → anh-vi-tri · **không** VIS finder · **không** van-de list |
| parent | Field hub / home · peers tuần đường |
| peer | `field-reflect` · `web-rmms-field-reflect` · `incident-create` · `van-de-moi` — **không** overwrite |

**Cấm:** invent `api/v1/phan-anh*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · `itemsOrDemo` sessions · Excel/export toolbar · gộp `chup-hien-truong` / `camera-tuan` / `van-de-moi` / feedback · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`phan-anh-bff-endpoints.md`](phan-anh-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`phan-anh-real-data.md`](phan-anh-real-data.md) | 6b bind §A–§F |
| [`phan-anh-action-tree.md`](phan-anh-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet→screen | `#FR-REFLECT` · `FR-00` · `DES-MOB-FIELD-REFLECT` | packKind=`sheet` · phone ≤430 |
| 2 | Pick gate | `screen=pick` | asset grid / unidentified |
| 3 | Form | `screen=form` | kind · chk · photos · chainage · session · GPS · severity · desc |
| — | In-page tabs | `tabs: none` | Shell Field host |
| — | Filter bar | `filter: none` | pick search ≠ filter bar |
| — | Toolbar | `toolbar: none` | title + back/close |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + FieldReflect/IncidentCreate) | Surface |
|----|---------|--------------------------------------------|---------|
| GAP-MOB-PA-NAV-01 | Web `/phan-anh` · peer `field-reflect` native | Native owner slug `phan-anh` · dual Design + reviewUrl | sheet |
| GAP-MOB-PA-PICK-01 | Web pick known/unknown + asset-types | Dual pick grid + search · unidentified continue | pick |
| GAP-MOB-PA-FORM-01 | Web form kind/chk/photos/chainage/session/GPS | Same inventory · lookup keys · **cấm** hardcode VN | form |
| GAP-MOB-PA-SESS-01 | live session stamp | GET sessions live-only · empty+toast · **cấm** itemsOrDemo | sessionStamp |
| GAP-MOB-PA-GIS-01 | `gis/streets/search` near GPS | Same BFF · fail giữ chainage | route stamp |
| GAP-MOB-PA-CAP-01 | IncidentCaptureSheet / photo-geo | openCapture → `anh-vi-tri` · MediaIds + pins | photos |
| GAP-MOB-PA-CREATE-01 | POST incidents + image-marks | Same Create body · HasGps · offline queue on fail | CTA |
| GAP-MOB-PA-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-PA-WIRE-01 | URL-MAP wire | Same BFF · **cấm** invent | BFF |

**Không** đổi (OUT): `field-reflect` peer screen · `van-de-moi` · `chup-hien-truong` · `camera-tuan` · checklist admin CRUD · Excel.

**Reuse:** IncidentCreate wire · FieldReflect layout · `anh-vi-tri` capture · `DES-MOB-GPS-DENY` · sessions live-only peer FIELD-SESS-01.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | chốt · Acc warn >30 m · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera | **yes** | PhotoRow · capture sheet / `anh-vi-tri` · max 10 |
| Offline | **yes** | queue Create khi mất sóng · **cấm** fake 200 |
| Map | optional | FieldImageView pin/geo · street search · **không** invent map CRUD |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi BFF call |
| Sessions | **live-only** | fail/empty = empty + toast |

## § Demo dual

Cùng flow VN: pick → kind → checklist → ảnh → chainage → ca → GPS → mức → mô tả → Tạo vấn đề.  
Demo packet **N/A** → Design `specs/phan-anh/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
Title chrome: «Phản ánh hiện trường» · **cấm** invent icon — reuse camera kit.

## controlHint — `#FR-REFLECT` (`DES-MOB-FIELD-REFLECT`)

### Pick (`screen=pick`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| sheetTitle | Phản ánh hiện trường | SheetTitle / TopBar | 17 | layout | `reflect.title` |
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
| validationBanner | (lỗi) | Banner | 13 | `DES-MOB-INC-VALIDATION` | Pattern B |
| assetCard | TÀI SẢN ĐÃ CHỌN | WalletCard | — | | + Đổi → pick |
| kindLabel | Loại ghi nhận | SectionLabel | **13** | | |
| kindPills | Hư/Hỏng · Mất · … | PillSelect | 13–16 | `DES-MOB-INC-KIND` | by asset |
| chkLabel | Hạng mục kiểm tra… | SectionLabel | **13** | * if known | |
| checklist | TunnelCheck | Checkbox/Tunnel | 13–16 | | GET checklist |
| photoLabel | Ảnh hiện trường | SectionLabel | **13** | * | |
| photos | Ảnh | PhotoRow | — | | max 10 · mediaId |
| addPhoto | Thêm | CameraButton | — | | → capture / anh-vi-tri |
| chainage | Tuyến / Km | RouteChainageField | — | | point/span |
| sessionStamp | Ca / tuyến | ListRow RO | 13 / ≥16 | * | live sessions |
| assignee | Nhân viên | Text RO | 13 | * | actor profile |
| gpsLock | Định vị | GpsBar + Retry | 13–16 | * | Acc / deny |
| severity | Mức độ | Select | 13–16 | | low…critical |
| description | Mô tả | Textarea | 13–16 | * if no chk | |
| resolvedOnSite | Đã giải quyết / xử lý tại chỗ | Checkbox | 13 | | |
| onSiteResult | Kết quả | Textarea | 13–16 | * if resolved | |
| btnCreate | Tạo vấn đề | PrimaryButton | 16 | | POST incidents |
| toastOk | Đã tạo vấn đề | Toast | 13–16 | | |
| toastPhoto | Đã gắn ảnh | Toast | 13–16 | | |
| toastSessionsFail | Không tải được ca tuần / Không có ca đang tuần | Toast | 13–16 | | |
| gpsDeny | (reuse) | Modal | 17/13 | `DES-MOB-GPS-DENY` | |
| leaveConfirm | Rời form? | Modal | — | dirty | |

## UNCLEAR

**none** — CTX từ BY-URL + FieldReflect/IncidentCreate + peers · demo N/A = Design dual · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `phan-anh` |
| packKind | **sheet** |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `phan-anh-real-data.md` |
| bff | **PASS** · `phan-anh-bff-endpoints.md` |
| action-tree | **PASS** · `phan-anh-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · **new_page** → requirement + Design prototype+reviewUrl |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | BY-URL sheet owner · peer field-reflect keep · **cấm** invent phan-anh API · sessions live-only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:01:00.000Z |
| versionGate | first-write · CTX created this run |
| contentHash | sha256:phan-anh-control-hint-20261120 |
| ctxHash | sha256:phan-anh-ctx-20261120 |
| demoHash | sha256:phan-anh-demo-NA |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
