# PO — Requirement — phan-anh

| | |
|--|--|
| Feature | `phan-anh` |
| Title | [Mobile] Phản ánh hiện trường |
| packKind | `sheet` |
| changeScope | `new_page` (native BY-URL owner · web FieldReflect+IncidentCreate `/phan-anh` SSOT · **≠** overwrite peer `field-reflect` / `van-de-moi`) |
| lane | `mobile` · iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / ERP.* |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| taskId | `task_9933d542` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| writtenAt | `2026-11-20T06:10:00.000Z` |

## 1. Goal (1 action = 1 feature)

Người dùng mở sheet **Phản ánh hiện trường** từ Field hub (`/phan-anh`) → pick tài sản (đã/chưa xác định) → form (loại ghi nhận · checklist · ảnh · tuyến/Km · ca · GPS · mức · mô tả · xử lý tại chỗ) → **Tạo vấn đề** (POST `incident/incidents` + image-marks · offline queue khi fail).

**Không** gộp VIS detect / finder tuần / `van-de-moi` / feedback · **không** overwrite peer `field-reflect`.

## 2. Screens / zones

| Zone id | Label / role | controlHint | Notes |
|---------|--------------|-------------|-------|
| `#FR-REFLECT` / `FR-00` | Sheet owner | `DES-MOB-FIELD-REFLECT` | phone ≤430 · dual Design |
| sheetTitle | Phản ánh hiện trường | SheetTitle / TopBar | `reflect.title` |
| pick | Gate Đã/Chưa xác định | Radio · AssetTypeGrid | GET asset-types |
| identifyKnown / identifyUnknown | Đã / Chưa xác định | Radio | → UNIDENTIFIED |
| assetSearch | Tìm loại tài sản… | Text search | debounce |
| assetGrid | Cards loại TS | AssetTypeGrid | tap → form |
| btnContinueUnk | Tiếp tục | PrimaryButton | unidentified |
| typesError / typesEmpty | Lỗi / empty types | Banner+Retry / Empty | **cấm** fake types |
| form | Form ghi nhận | screen=form | sau pick |
| validationBanner | Lỗi client | Banner · `DES-MOB-INC-VALIDATION` | Pattern B |
| assetCard | TÀI SẢN ĐÃ CHỌN | WalletCard | + Đổi → pick |
| kindLabel / kindPills | Loại ghi nhận | SectionLabel · PillSelect · `DES-MOB-INC-KIND` | by asset |
| chkLabel / checklist | Hạng mục kiểm tra | TunnelCheck | GET checklist · * if known |
| photoLabel / photos / addPhoto | Ảnh hiện trường | PhotoRow · CameraButton | max 10 · → `anh-vi-tri` |
| chainage | Tuyến / Km | RouteChainageField | point/span + GIS assist |
| sessionStamp | Ca / tuyến | ListRow RO | live sessions only |
| assignee | Nhân viên | Text RO | actor profile |
| gpsLock | Định vị | GpsBar + Retry | Acc warn >30 m |
| severity | Mức độ | Select | low…critical |
| description | Mô tả | Textarea | * if no chk |
| resolvedOnSite / onSiteResult | Đã giải quyết… / Kết quả | Checkbox · Textarea | * if resolved |
| btnCreate | Tạo vấn đề | PrimaryButton | POST incidents |
| toastOk / toastPhoto / toastSessionsFail | Toasts | Toast | copy §4 |
| gpsDeny | Deny GPS | Modal · `DES-MOB-GPS-DENY` | **cấm** fake |
| leaveConfirm | Rời form? | Modal | dirty |

**filter / export / toolbar / tabs:** none (pack sheet · title + back/close).

**Entry (parent):** Field hub / home / patrol-home → `/phan-anh`.

## 3. Action tree (owner)

```
field-hub / home / patrol-home
└── phan-anh (sheet · BY-URL owner · this feature)
    ├── pick asset (known / unidentified)
    ├── form (kind · chk · photos · chainage · session · GPS · severity · desc · resolved)
    ├── anh-vi-tri ← shared_action openCapture · MediaIds + pins · **không** enqueue
    ├── Tạo vấn đề → POST incident/incidents (+ image-marks)
    └── offline queue (fail path · **không** enqueue)
```

| feature | share | enqueue |
|---------|-------|---------|
| `phan-anh` | unique owner BY-URL | **this turn** |
| `field-reflect` | peer keep · cùng DES | **không** overwrite |
| `anh-vi-tri` | shared_action openCapture | **không** |
| `van-de-moi` / `chup-hien-truong` / `camera-tuan` | peer OUT | **không** gộp |
| `van-de` | list sau tạo | **không** enqueue |

## 4. UX copy (VN · Design SSOT)

| id | Copy |
|----|------|
| sheetTitle | Phản ánh hiện trường |
| identifyKnown / Unknown | Đã xác định / Chưa xác định |
| assetSearch | Tìm loại tài sản… |
| btnContinueUnk | Tiếp tục |
| typesError | Không tải được loại tài sản |
| typesEmpty | Không có loại tài sản |
| assetCard | TÀI SẢN ĐÃ CHỌN |
| kindLabel | Loại ghi nhận |
| chkLabel | Hạng mục kiểm tra… |
| photoLabel | Ảnh hiện trường |
| addPhoto | Thêm |
| chainage | Tuyến / Km |
| sessionStamp | Ca / tuyến |
| assignee | Nhân viên |
| gpsLock | Định vị |
| severity | Mức độ |
| description | Mô tả |
| resolvedOnSite | Đã giải quyết / xử lý tại chỗ |
| onSiteResult | Kết quả |
| btnCreate | Tạo vấn đề |
| toastOk | Đã tạo vấn đề |
| toastPhoto | Đã gắn ảnh |
| toastSessionsFail | Không tải được ca tuần / Không có ca đang tuần |
| leaveConfirm | Rời form? |

**Cấm** invent icon · watermark · hardcode VN kind ngoài lookup fallback.

## 5. Device AC (HARD)

| Factor | AC |
|--------|-----|
| GPS | Chốt Lat/Lng · Acc warn >30 m · deny → `DES-MOB-GPS-DENY` · **cấm** fake |
| Camera | PhotoRow max 10 · openCapture → `anh-vi-tri` · MediaIds + pins |
| Offline | Create fail / mất sóng → queue local · toast nháp · **cấm** fake 200 |
| Map | none trên form · GIS street assist only · pin-geo = peer capture |
| Sessions | GET live-only · empty/fail = empty stamp + toast · **cấm** `itemsOrDemo` |
| JWT | Mọi BFF call · **cấm** ERP.* / invent `phan-anh` path |
| Dual | iOS + Android cùng flow · Design dual proto + reviewUrl trước Approve |

## 6. Bind / API (same Mobile.Bff · **cấm invent**)

| uiField | Source | Write |
|---------|--------|-------|
| assetSearch/grid | GET `integration/asset-types` | AssetLabel / pick |
| identify | local Radio | UNIDENTIFIED |
| kindPills | lookup `incident.kind.*` | `IncidentType` / `Kind` |
| checklist | GET `incident/checklist?assetTypeCode=` | `Checks` · Description |
| photos | files/uploads · capture peer | `MediaIds` · `Pins` |
| chainage | local + GET `gis/streets/search` | `RouteName` · `KmStart/End` |
| sessionStamp | GET `patrol/sessions` live-only | Route/PatrolType stamp |
| assignee | profile actor | `AssigneeCode/Name` |
| gpsLock | Device GPS | `HasGps` · Lat/Lng |
| severity | lookup | `Severity` |
| description | local | `Description` |
| resolvedOnSite / onSiteResult | local | `ResolvedOnSite` · `OnSiteResult` · Status |
| btnCreate | POST `incident/incidents` | CreateIncidentRequest |
| imageMarks | POST `incident/image-marks` | Pin marks (non-blocking) |

**OUT path invent:** `api/v1/phan-anh*` · ERP.* · Domains/Master · Excel/export · `itemsOrDemo` sessions.

## 7. Acceptance criteria (DoD)

1. Entry Field hub → slug owner `/phan-anh` · title «Phản ánh hiện trường» · peer `field-reflect` không bị overwrite.
2. Pick known → asset grid từ live asset-types · unidentified → continue · error/empty có Retry/Empty · **cấm** fake types.
3. Form đủ inventory: kind · checklist (known) · photos · chainage · session · assignee · GPS · severity · desc · resolved.
4. PhotoRow → openCapture `anh-vi-tri` · MediaIds gắn form · max 10.
5. Sessions live-only · fail/empty → toastSessionsFail · **cấm** demo rows.
6. GPS deny → modal · không fake lat/lng · Acc >30 m warn.
7. CTA Tạo vấn đề → POST incidents (+ image-marks) · toastOk · fail → offline queue · **cấm** fake 200.
8. filter/export/toolbar = none · **cấm** gộp van-de-moi / chup-hien-truong / camera-tuan / feedback.
9. Dual iOS/Android · Design prototype + reviewUrl · QA Maestro queued.
10. GAP-MOB-PA-SESS-01 / CHK-01 / GIS-01 / MEDIA-01 → Dev/SA · **không** block PO DoR.

## 8. Out of scope

- Overwrite `field-reflect` · gộp `van-de-moi` / `chup-hien-truong` / `camera-tuan` / feedback
- Checklist admin CRUD · Excel/export · typed Kind A–G · invent `phan-anh` API
- Step 4b / MIG / e2e / start:std ở role này
- Re-scan demo / crawl CTX (hash skip analy)

## 9. Open questions

| ID | Owner | Note |
|----|-------|------|
| GAP-MOB-PA-SESS-01 | Dev | live-only sessions · empty+toast |
| GAP-MOB-PA-CHK-01 | SA/Dev | checklist bind by assetTypeCode |
| GAP-MOB-PA-GIS-01 | Dev | street search fail giữ chainage |
| GAP-MOB-PA-MEDIA-01 | Dev | capture MediaIds + image-marks |
| GAP-MOB-PA-DUAL-01 | Design | Dual proto + reviewUrl |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | FR-REFLECT · FR-00 · pick · form · inventory §2 |
| kit | DES-MOB-FIELD-REFLECT · DES-MOB-INC-KIND · DES-MOB-INC-VALIDATION · DES-MOB-GPS-DENY |
| demo | N/A · Design dual SSOT only |
| reviewUrl | Design next (dual) |
| autoApprove | ON |
| compact | `handoff/po-compact.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:10:00.000Z |
| priorHash | sha256:phan-anh-control-hint-20261120 |
| contentHash | sha256:phan-anh-po-requirement-20261120 |
| ctxHash | sha256:phan-anh-ctx-20261120 |
| demoHash | sha256:phan-anh-demo-NA |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
