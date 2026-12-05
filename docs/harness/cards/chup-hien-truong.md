# Harness — Nhận diện sự cố (`chup-hien-truong`)

> schemaVersion 2 · updatedAt 2026-12-05T03:12:44Z · status fresh · lane web

## 1. Tóm tắt
Màn web mobile «Nhận diện sự cố» (`/chup-hien-truong`, alias native `/incident/vis`). Nhân viên đã đăng nhập chụp 1 ảnh hiện trường (qua màn chụp ảnh kèm tọa độ `/anh-vi-tri`), app chốt GPS (sai số ≤ 30 m), «Nhận diện» gửi ảnh + tọa độ sang AI Vision (engine P1) → hiện Phân loại + Mức; «Gắn sự cố» tạo sự cố `Open` rồi về `/van-de`; «Bỏ qua» bỏ kết quả.
Có ca tuần đang chạy → đóng dấu vị trí theo ca (lý trình gần nhất + loại tuần); không có ca → chỉ ghi GPS. Chưa thấy lối vào từ menu / hub trong code.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/chup-hien-truong` | `VisCapturePage` — `src/pages/WebRmmsVisCapture/VisCapturePage.tsx:72` (route `src/index.tsx:1279`) | `WebRmmsVisCaptureLayout` (tiêu đề shell, `useFormOptions('web-rmms-vis-capture')`) — `src/pages/WebRmmsVisCapture/WebRmmsVisCaptureLayout.tsx:8` · `FieldImageView` — `VisCapturePage.tsx:614` · `LeaveConfirmModal` — `VisCapturePage.tsx:791` |
| `/incident/vis` | `VisCaptureAliasRedirect` → `/chup-hien-truong` — `src/pages/WebRmmsVisCapture/aliasRedirects.tsx:6` (route `src/index.tsx:1402`) | — |

Lối vào: chưa thấy trong code — hằng `VIS_CAPTURE` ở `src/pages/WebRmmsIncident/paths.ts:9` (`visCapture` · `peerVis`) và `src/pages/WebRmmsPhotoGeo/paths.ts` không được `navigate`; chỉ trang dev «VIS capture» — `src/dev/devRoutes.ts:287`.
Route nằm trong danh sách form (không là đích back) — `src/router/appBack.ts:201` · cần quyền camera — `src/shared/device/webDevicePermission.ts:60`.

## 3. Luồng dữ liệu
FE gọi qua Mobile BFF (base tương đối `…/mobile-bff/api/v1`), wrapper `visCaptureEndpoint` chỉ chuyển tiếp sang `camPatrolEndpoint` — `src/services/visCapture/endpoint.ts:15`.

1. Mở màn: khách → khối «Đăng nhập để dùng Nhận diện sự cố» — `VisCapturePage.tsx:531`; có token → tải ca + đọc GPS song song — `VisCapturePage.tsx:242`.
2. `GET api/v1/patrol/sessions?status=active&audience=self&page=1&pageSize=20` — `src/services/camPatrol/endpoint.ts:26` (gọi ở `VisCapturePage.tsx:212`). Không có ca → toast «Không có ca đang tuần. Chỉ ghi vị trí.» — `VisCapturePage.tsx:217`.
3. Có ca → `GET api/v1/patrol/sessions/{id}/check-ins` → lý trình từ check-in cuối (`chainageLabel` | `planPointLabel`) — `src/services/camPatrol/endpoint.ts:36`; dấu «— · {km} · {patrolType}» — `VisCapturePage.tsx:54`.
4. GPS trình duyệt `readBrowserGeolocation` — `VisCapturePage.tsx:154`: lỗi quyền → modal «Chưa cấp quyền vị trí»; sai số > 30 m → `poor` (banner + «Làm mới định vị») — `VisCapturePage.tsx:173`.
5. `GET api/v1/incident/incidents/init-data` (nhãn mức độ) — `src/pages/WebRmmsIncident/useIncidentSeverities.ts:11`.
6. Ô camera → `openPhotoGeoCapture('/chup-hien-truong')` lưu return path rồi sang `/anh-vi-tri` — `VisCapturePage.tsx:389`, `src/services/photoGeo/openCapture.ts:5`. Quay về: đọc `sessionStorage` `rmms.photoGeo.result` → `attachmentId` làm `mediaId`, toast «Đã gắn ảnh» — `VisCapturePage.tsx:364`.
7. «Nhận diện» → `POST api/v1/ai-vision/detect` (`engine: 'P1'`, `imageFileId`, `lat/lng/accuracyM`, `note` = mã ca) — `VisCapturePage.tsx:423` → `GET api/v1/ai-vision/detections/{id}` (lỗi thì giữ kết quả detect) — `VisCapturePage.tsx:437`. Hiện Phân loại (`defectClass`) + Mức (`severity`, badge) — `VisCapturePage.tsx:357`.
8. «Gắn sự cố» → `POST api/v1/incident/incidents` (title = incidentType = `defectClass`, `routeName` = `routeLabel`, `detectionId`, `hasGps: true`, `severity`, `mediaIds`, `status: 'Open'`, `requestedAt`) — `VisCapturePage.tsx:484` → toast + `/van-de` — `VisCapturePage.tsx:507`.
9. «Bỏ qua» → xóa kết quả, không gọi API — `VisCapturePage.tsx:521`.

State giữa màn: chỉ `sessionStorage` (`rmms.photoGeo.returnTo` · `rmms.photoGeo.result`) — `src/services/photoGeo/types.ts:51`; còn lại state cục bộ. Không Redux slice riêng.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: FE chỉ kiểm `hasAccessToken()`, không permission code; route dưới `WebRmmsShellLayout`, không guard riêng — `VisCapturePage.tsx:78`, `src/index.tsx:968`.
- BE tạo sự cố: `rmms-mobile:incident:create` — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:82`.
- BE danh sách ca + check-ins: `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`, `:230`.
- BE `ai-vision/detect` · `ai-vision/detections/{id}`: không attribute quyền (chỉ JWT) — `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs:21`, `AiVisionDetectionsController.cs:39`; `incidents/init-data` chỉ cần đăng nhập — `IncidentsController.cs:49`.
- Validate «Nhận diện»: online + GPS `ok` (≤ 30 m, `GPS_ACC_MAX_M`) + có ảnh; lỗi chỉ hiện **sau khi bấm** (Pattern B banner) — `VisCapturePage.tsx:38`, `:273`, `:398`.
- Validate «Gắn sự cố»: có `detection.id` + online + GPS `ok` — `VisCapturePage.tsx:466`.
- Nút «Nhận diện» chỉ hiện khi chưa có kết quả; «Bỏ qua» / «Gắn sự cố» luôn hiện, disabled khi đang gắn — `VisCapturePage.tsx:711`, `:731`.
- Ô camera bị chặn khi GPS deny / poor (deny do quyền → mở modal) — `VisCapturePage.tsx:390`.
- Có kết quả chưa gắn = form bẩn → chặn rời trang «Huỷ kết quả?» — `VisCapturePage.tsx:115`.
- Theo code: ảnh từ `/anh-vi-tri` gán `previewUrl: ''` (sidecar có `previewDataUrl` nhưng không dùng) → ô ảnh có thể trống hình — `VisCapturePage.tsx:371`, `src/services/photoGeo/types.ts:16`.
- Theo code: nút «Đăng nhập» khối khách đi `/trang-chu` (`paths.home`), không phải `/dang-nhap` — `VisCapturePage.tsx:540`.
- `visCaptureEndpoint.uploadPhoto` có nhưng màn không gọi (ảnh upload ở `/anh-vi-tri`) — `src/services/visCapture/endpoint.ts:24`.
- Query giả lập QA: `?gps=deny` · `deny=1` · `acc=` · `nophoto=1` · `nosession=1` · `error=1` · `banner=1` — `VisCapturePage.tsx:81`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `VisCapturePage`:
- Header shell «Nhận diện sự cố» + Back (leave guard)
- Khách: khối text + nút Đăng nhập
- Banner offline → Banner lỗi validate (list + ×) → Status «Đang tải…»
- Section «Ảnh hiện trường» → PhotoRow (thumb ảnh đã gắn + ô camera)
- Banner GPS deny / poor + nút «Làm mới định vị»
- Card group 4 ListRow: Vị trí đã chốt · Sai số định vị · Phân loại · Mức (+ badge)
- Action bar: Nhận diện · Bỏ qua · Gắn sự cố
- Dialog quyền vị trí (Làm mới định vị · Để sau) · Trình xem ảnh (geo · map) · Dialog rời trang

Native-only: camera chụp ảnh kèm tọa độ (web dùng màn `/anh-vi-tri`) · GPS độ chính xác ≤ 30 m · OS permission vị trí + camera · deep link `/incident/vis` → `/chup-hien-truong`. Peer native: `docs/context/features/vis-capture.md`.

## 6. Bẫy đã biết
Chưa có (`LEARNINGS.md` không có dòng `[chup-hien-truong]` / `[*]`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/VisCapturePage.tsx` | `06908289a29499db343a7876863f9563e0c21189` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/WebRmmsVisCaptureLayout.tsx` | `e626f7a5f5db87b78e36e98b86fccc40ad4326f1` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/paths.ts` | `79d98a14dd2f1ad525bb15300035629bdcfb88f3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/aliasRedirects.tsx` | `f6c6510f48dfc7612bf57752355c4200769f60af` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/lookupStatic.ts` | `50f5e93dcaee4b5830bd8b6675e164427a2e5e8a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/visCapture/endpoint.ts` | `1f96c6e42d9ab09657738dd9e6a5043988905261` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `chup-hien-truong` · `incident/vis`, span 2) | `d282c0f25a110320836cf1a062e79d5c42a65b22` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camPatrol/endpoint.ts` (neo, span 14) | `eee5b7d54ecf1dda6a38cd16718801fe80b4f873` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo `getList` · `getCheckIns`, span 16) | `932b677cc232d99ddd3ecfca1c633dd7c7bb2d94` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/openCapture.ts` (neo, span 12) | `15abba6be437cda2102037f32778888cc3c8f13a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/types.ts` (neo) | `b70640263c2d78fb3d5899fbe942af0a9ec7cc94` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/paths.ts` (neo) | `eb475d0610614a7e60cc1a10519dad7fa09a8f30` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo `getInitData`, span 4) | `7245796273aee55e95abdcd13173da587101e7b8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/useIncidentSeverities.ts` (neo, span 19) | `596c1a4049ca2add984c10ed2d809a893412929f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/paths.ts` (neo `VIS_CAPTURE`) | `f916c653f863fd17ccebb14b7c7b81770c287642` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo, span 30) | `2f88fbdb9569b7de56c8359835254a594ff5c6e6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo) | `9dce7975c8403073a6353f8191625cdbdf4bf0ad` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/chrome.ts` (neo `hasAccessToken`, span 3) | `439f85a828d7276cc39c695dc62d4a92937cc046` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo, span 8) | `6924158fc897a51f7483e6b45d1a874090373e3b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs` (neo, span 4) | `23d1d025d1acc5915189c2c8e281624e10f7012d` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionDetectionsController.cs` (neo, span 4) | `6bb4bbb22460f2d040d4e5c77b39ef00b06c74ba` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo, span 2) | `c8192a85a3dc0dadf400ef911554065eb4a6784f` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo) | `912ad19c0c20b1aa71fa1180ba78001470bb24ae` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (neo) | `adf0fb663780fcee73c17ab60a0bcd4c5815260a` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsVisCapture` (7 file).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-vis-capture.md` |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-vis-capture` (status `done`, prototype `ui/prototype/index.html`) |
| L4 App | ✅ | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsVisCapture/` |
| L5 State | ✅ | `specs/web-rmms-vis-capture/STATUS.md` · state cục bộ + `sessionStorage` photoGeo |
| L6 API | ✅ | `Linm.RMMS.WebService` `AiVisionOpsController` · `AiVisionDetectionsController` · `IncidentsController` · `PatrolSessionsController` |

**Tài liệu:** `docs/context/features/web-rmms-vis-capture.md` · `docs/context/features/vis-capture.md` (peer native) · `specs/web-rmms-vis-capture/` · (chưa gán `hangMucCode` — xem `docs/tinh-nang/03-ai-vision/` nếu cần, chưa xác nhận khớp hạng mục).
