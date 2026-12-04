# PO — Requirement — van-de-moi

| | |
|--|--|
| Feature | `van-de-moi` |
| Title | [Mobile] Ghi sự cố |
| packKind | `sheet` |
| changeScope | `new_page` (native BY-URL owner `/van-de/moi` · web `IncidentCreatePage` SSOT · **≠** overwrite peer `incident-create` / `phan-anh`) |
| lane | `mobile` · iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / ERP.* |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| taskId | `task_4d4039b5` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| writtenAt | `2026-11-20T07:50:00.000Z` |

## 1. Goal (1 action = 1 feature)

Người dùng mở sheet **Ghi sự cố** từ `van-de` FAB/banner hoặc `trang-chu` quick → pick loại tài sản (đã/chưa xác định) → form (loại ghi nhận · checklist · ảnh INC-CAP · tuyến/Km · ca · GPS · mức · mô tả · xử lý tại chỗ) → **Tạo vấn đề** (POST `incident/incidents` + image-marks · offline queue khi fail).

**Không** gộp list `van-de` / VIS `chup-hien-truong` / chrome `phan-anh` · **không** overwrite peer `incident-create`.

## 2. Screens / zones

| Zone id | Label / role | controlHint | Notes |
|---------|--------------|-------------|-------|
| `INC-N` / `DES-MOB-INC-FORM` | Sheet owner | LargeTitle / form | phone ≤430 · dual Design · owns chrome «Ghi sự cố» |
| `screen=pick` | Gate chọn loại TS | SheetTitle | title «Chọn loại tài sản» |
| pickTitle | Chọn loại tài sản | SheetTitle / TopBar | `incident.pick.title` |
| identifyKnown / identifyUnknown | Đã / Chưa xác định | Radio | → UNIDENTIFIED |
| assetSearch | Tìm loại tài sản… | Text search | debounce → GET asset-types |
| assetGrid | Cards loại TS | AssetTypeGrid | tap → form |
| btnContinueUnk | Tiếp tục | PrimaryButton | unidentified |
| typesError / typesEmpty | Lỗi / empty types | Banner+Retry / Empty | **cấm** fake types |
| `screen=form` | Form ghi sự cố | form | sau pick |
| formTitle | Ghi sự cố | LargeTitle / TopBar | `incident.create.title` |
| validationBanner | Lỗi client | Banner · `DES-MOB-INC-VALIDATION` | Pattern B |
| assetCard | TÀI SẢN ĐÃ CHỌN | WalletCard | + Đổi → pick |
| kindLabel / kindPills | Loại ghi nhận | SectionLabel · PillSelect · `DES-MOB-INC-KIND` | by asset |
| chkLabel / checklist | Hạng mục kiểm tra | TunnelCheck | GET checklist · * if known |
| photoLabel / photos / addPhoto | Ảnh hiện trường | PhotoRow · CameraButton | max 10 · → INC-CAP / `anh-vi-tri` |
| `INC-CAP` | Chụp + pin | Capture Sheet | Hủy/Lưu · MediaIds + pins |
| chainage | Tuyến / Km | RouteChainageField | point/span + GIS assist |
| sessionStamp | Ca / tuyến | ListRow RO | live sessions only |
| assignee | Nhân viên | Text RO | actor profile |
| gpsLock | Định vị | GpsBar + Retry | Acc warn >30 m |
| severity | Mức độ | Select | low…critical · default medium |
| description | Mô tả | Textarea | * if no chk |
| resolvedOnSite / onSiteResult | Đã giải quyết… / Kết quả | Checkbox · Textarea | * if resolved |
| btnCreate | Tạo vấn đề | PrimaryButton | POST incidents |
| toastOk / toastPhoto / toastSessionsFail | Toasts | Toast | copy §4 |
| gpsDeny | Deny GPS | Modal · `DES-MOB-GPS-DENY` | **cấm** fake |
| leaveConfirm | Rời form? | Modal | dirty |

**filter / export / toolbar / tabs:** none (pack sheet · title + back).

**Entry (parent):** `van-de` FAB/banner · `trang-chu` quick · back → `van-de`.

## 3. Action tree (owner)

```
trang-chu / van-de
└── van-de-moi (sheet · BY-URL owner · this feature)
    ├── pick asset (known / unidentified)
    ├── form (kind · chk · photos · chainage · session · GPS · severity · desc · resolved)
    ├── INC-CAP (capture sheet cùng route)
    ├── anh-vi-tri ← shared_action openCapture · MediaIds + pins · **không** enqueue
    ├── Tạo vấn đề → POST incident/incidents (+ image-marks)
    └── offline queue (fail path · **không** enqueue)
```

| feature | share | enqueue |
|---------|-------|---------|
| `van-de-moi` | unique owner BY-URL | **this turn** |
| `incident-create` / `phan-anh` | peer keep | **không** overwrite |
| `anh-vi-tri` | shared_action openCapture | **không** |
| `chup-hien-truong` / `van-de-checklist` / `van-de-trao-doi` | peer OUT | **không** gộp |
| `van-de` / `van-de-detail` | list / after-create nav | **không** enqueue |

## 4. UX copy (VN · Design SSOT)

| id | Copy |
|----|------|
| pickTitle | Chọn loại tài sản |
| formTitle | Ghi sự cố |
| identifyKnown / Unknown | Đã xác định / Chưa xác định |
| assetSearch | Tìm loại tài sản… |
| btnContinueUnk | Tiếp tục |
| typesError | Không tải được loại tài sản |
| typesEmpty | Không có loại tài sản |
| assetCard | TÀI SẢN ĐÃ CHỌN |
| kindLabel | Loại ghi nhận |
| kindPills | Hư/Hỏng · Mất · … (lookup) |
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

**Cấm** invent icon · watermark · hardcode VN kind ngoài lookup fallback · reuse `#i-camera` / kit camera.

## 5. Device AC (HARD)

| Factor | AC |
|--------|-----|
| GPS | Chốt Lat/Lng · Acc warn >30 m · deny → `DES-MOB-GPS-DENY` · Create require fix · **cấm** fake |
| Camera | PhotoRow max 10 · INC-CAP / openCapture → `anh-vi-tri` · MediaIds + pins |
| Offline | Create fail / mất sóng → queue local · toast nháp · **cấm** fake 200 |
| Map | none trên form · GIS street/route assist · pin-geo = peer INC-CAP / `anh-vi-tri` |
| Sessions | GET live-only · empty/fail = empty stamp + toast · **cấm** `itemsOrDemo` |
| JWT | Mọi BFF call · write = `camIncidentAccess` · **cấm** ERP.* / invent `van-de*` path |
| Dual | iOS + Android cùng flow · Design dual proto + reviewUrl trước Approve |

## 6. Bind / API (same Mobile.Bff · **cấm invent**)

| uiField | Source | Write |
|---------|--------|-------|
| assetSearch/grid | GET `integration/asset-types` | AssetLabel / pick |
| identify | local Radio | UNIDENTIFIED |
| kindPills | lookup `incident.kind.*` / init-data | `IncidentType` / `Kind` |
| checklist | GET `incident/checklist?assetTypeCode=` | `Checks` · Description |
| photos | files/uploads · INC-CAP / capture peer | `MediaIds` · `Pins` |
| chainage | local + GET `gis/streets/search` | `RouteName` · `KmStart/End` |
| sessionStamp | GET `patrol/sessions` live-only | Route/PatrolType stamp |
| assignee | profile actor | `AssigneeCode/Name` |
| gpsLock | Device GPS | `HasGps` · Lat/Lng |
| severity | lookup / init-data | `Severity` (default medium) |
| description | local | `Description` |
| resolvedOnSite / onSiteResult | local | Status / note sidecar |
| btnCreate | POST `incident/incidents` | CreateIncidentRequest |
| imageMarks | POST `incident/image-marks` | Pin marks (non-blocking) |
| init-data (optional) | GET `incident/incidents/init-data` | catalogs fallback |

**OUT path invent:** `api/v1/van-de*` · ERP.* · Domains/Master · Excel/export · `itemsOrDemo` sessions · checklist admin CRUD.

## 7. Acceptance criteria (DoD)

1. Entry `van-de` / `trang-chu` → slug owner `/van-de/moi` · title chrome «Ghi sự cố» · peer `incident-create` / `phan-anh` không bị overwrite.
2. Pick known → asset grid từ live asset-types · unidentified → continue · error/empty có Retry/Empty · **cấm** fake types.
3. Form đủ inventory: kind · checklist (known) · photos · chainage · session · assignee · GPS · severity · desc · resolved.
4. PhotoRow → INC-CAP / openCapture `anh-vi-tri` · MediaIds gắn form · max 10 · pins via image-marks.
5. Sessions live-only · fail/empty → toastSessionsFail · **cấm** demo rows.
6. GPS deny → modal · không fake lat/lng · Acc >30 m warn · Create require fix.
7. CTA Tạo vấn đề → POST incidents (+ image-marks) · toastOk · fail → offline queue · **cấm** fake 200.
8. filter/export/toolbar = none · **cấm** gộp `phan-anh` / `chup-hien-truong` / list `van-de` / VIS finder.
9. Dual iOS/Android · Design prototype + reviewUrl · QA Maestro queued.
10. GAP-MOB-VDM-SESS-01 / DUAL-01 / CHK-01 → Dev/SA/Design · **không** block PO DoR.

## 8. Out of scope

- Overwrite `incident-create` / `phan-anh` · gộp `chup-hien-truong` / `van-de` list / checklist CRUD / trao-doi
- Excel/export · typed Kind A–G · invent `van-de` / `van-de-moi` API
- Step 4b / MIG / e2e / start:std / yarn build ở role này
- Re-scan demo / crawl CTX (hash skip analy)

## 9. Open questions

| ID | Owner | Note |
|----|-------|------|
| GAP-MOB-VDM-SESS-01 | Dev | live-only sessions · empty+toast |
| GAP-MOB-VDM-DUAL-01 | Design | Dual iOS/Android proto + reviewUrl |
| GAP-MOB-VDM-CHK-01 | SA/Dev | checklist GET only by assetTypeCode |
| GAP-MOB-VDM-GIS-01 | Dev | street search fail giữ chainage |
| GAP-MOB-VDM-CAP-01 | Dev | INC-CAP / anh-vi-tri MediaIds + pins |
| GAP-MOB-VDM-CREATE-01 | Dev | POST Create + offline queue |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | INC-N · INC-CAP · screen=pick · screen=form · inventory §2 |
| kit | DES-MOB-INC-FORM · DES-MOB-INC-KIND · DES-MOB-INC-VALIDATION · DES-MOB-GPS-DENY |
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
| generatedAt | `2026-11-20T07:50:00.000Z` |
| priorHash | sha256:van-de-moi-control-hint-20261120 |
| contentHash | sha256:van-de-moi-po-requirement-20261120 |
| ctxHash | sha256:van-de-moi-ctx-20261120 |
| demoHash | sha256:van-de-moi-demo-NA |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
