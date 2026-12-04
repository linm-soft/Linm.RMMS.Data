# Harness — Camera tuần đường (`camera-tuan`)

> schemaVersion 2 · updatedAt 2026-12-02T15:02:44Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-cam-patrol` · hạng mục Hợp đồng: chưa gán trong `features.json` (không đoán).

## 1. Tóm tắt
Camera tuần đường trên web mobile RMMS: trong **ca tuần đang chạy**, nhận diện biển báo / hư hỏng mặt đường **ngay trên máy** (mô hình ONNX) từ camera sau hoặc từ ảnh / video chọn tay, gom các khung nhận diện được thành danh sách. Mỗi khung: **Xác nhận** → mở form Ghi sự cố nhúng (ảnh đã upload + đánh dấu toạ độ / khung) hoặc **Bỏ qua**.
Nhân viên đã đăng nhập dùng; lưu sự cố cần quyền `rmms-mobile:incident:create`.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/camera-tuan` (`paths.ts` `camPatrol`) — `src/pages/WebRmmsShell/paths.ts:32` · `src/index.tsx:1271` | `CamPatrolPage` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:129`, bọc bởi `WebRmmsCamPatrolLayout` (khung `CP-01`) — `src/pages/WebRmmsCamPatrol/WebRmmsCamPatrolLayout.tsx:8` | hook nhận diện `useTrafficAiAgent` — `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts:174` · form nhúng `IncidentCreatePage` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1745` · trình xem ảnh `FieldImageView` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1759` |
| `/field/cam` — `src/index.tsx:1363` | `CamPatrolAliasRedirect` → `/camera-tuan` (replace) — `src/pages/WebRmmsCamPatrol/aliasRedirects.tsx:6` | — |

Lối vào:
- Cửa «Camera tuần đường» ở tab Tuần đường — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:194`.
- Hub tuần đường — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:635`; chi tiết ca tuần — `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx:820`.

Màn không đọc query string.

## 3. Luồng dữ liệu
Base FE: mobile BFF (`…/mobile-bff/api/v1`) — `src/services/camPatrol/endpoint.ts:17`. Controller mobile BFF chưa thấy trong repo `Linm.RMMS.WebService`; dưới đây ghi controller API cùng route.

1. Mở màn (có token) → `GET api/v1/patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=20` — `src/services/camPatrol/endpoint.ts:26` (qua `src/services/patrol/endpoint.ts:244`), gọi ở `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:311`. Lấy dòng đầu có `isActive !== false` — `src/services/camPatrol/endpoint.ts:32`. **Không** gọi lại khi rỗng. BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`.
2. Có ca → `GET …/{id}/check-ins` — `src/services/camPatrol/endpoint.ts:38`, gọi ở `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:314`; lấy `chainageLabel` / `planPointLabel` của check-in cuối làm lý trình cho stamp, lỗi thì bỏ qua — `src/services/camPatrol/endpoint.ts:40`. BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:230`.
3. Cùng lúc mở: đọc GPS một lần — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:333` (`readGps` `:269`); hook theo dõi vị trí liên tục `watchPosition` — `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts:606`; nạp mô hình ONNX tĩnh `/ai-model/traffic-sign-yolo11s.onnx` (Biển báo, mặc định) hoặc `/ai-model/mat-duong-model.onnx` (Sự cố) — `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts:24`, `:25`, lưu Cache API `rmms-cam-onnx-v1` — `:29`, `:132`. Không phải API nghiệp vụ.
4. Chạy: camera sau qua `getUserMedia` — `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts:381`; hoặc file video / ảnh — `:408`, `:439`. Mỗi 500 ms suy luận một khung 640×640 — `:30`, `:279`. Có kết quả (đổi chữ ký + cách ≥ 1 s cùng lớp) → thêm khung vào danh sách (tối đa 30) kèm toạ độ GPS lúc đó — `:308`, `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:230`. **Không** gọi API.
5. «Xác nhận» một khung → `openIncidentSheet` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:881`, `:741`:
   - upload ảnh gốc (không vẽ khung): `POST api/v1/files/init` → `PUT api/v1/files/{uploadId}/object` → `POST api/v1/files/commit` — `src/services/photoGeo/endpoint.ts:123`, `:129`, `:137`, gọi ở `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:753`. Controller `files` chưa thấy trong `Linm.RMMS.WebService`.
   - có toạ độ / khung → `POST api/v1/incident/image-marks` (mark `Geo` + `Detect`) — `src/services/incident/endpoint.ts:366`, gọi ở `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:778`. BE `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs:35`.
   - tra loại tài sản `TRAFFIC_SIGN` (biển báo) hoặc `PAVEMENT` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:780` → `GET api/v1/integration/asset-types?page=1&pageSize=200` — `src/pages/WebRmmsIncident/camCreatePrefill.ts:41`, `src/services/fieldReflect/endpoint.ts:29`; không thấy thì dùng mã làm tên — `src/pages/WebRmmsIncident/camCreatePrefill.ts:47`. BE `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs:23`.
   - mở bottom sheet form Ghi sự cố với prefill (asset, ảnh, ghi chú «lớp · %», ghim giữa ảnh khi có toạ độ) — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:786`, `:807`.
6. Lưu form nhúng → `POST api/v1/incident/incidents` — `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:1241` (→ `src/services/camPatrol/endpoint.ts:89`); sau đó form tự ghi mark `Pin` cho ảnh có ghim — `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:1262`. Mất sóng / ảnh còn trong hàng đợi → xếp hàng offline, trả client id `queued` — `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:1226`. BE `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:80`.
7. Tạo xong (không phải bản xếp hàng) → `POST api/v1/incident/image-marks/link` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:815`, `src/services/incident/endpoint.ts:372`; đánh dấu khung `created` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:817`. BE `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs:52`.

Mã chết (có trong file nhưng không có đường chạy):
- `submitDetect` (gọi `POST api/v1/ai-vision/detect`) không được gọi ở đâu — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:692`; `frame` chỉ từng được đặt `null` — `:572`. Vì vậy thẻ kết quả `detectCard` + nút «Xác nhận · tạo sự cố» / «Bỏ qua» (`:1650`), `submitConfirm` (`:829`) và leave-guard (`dirty = Boolean(detection)` — `:244`) không bao giờ bật. BE vẫn có `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs:21`.
- `onEdgeHit` để trống — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:204`; `syncEdge` (`POST ai-vision/edge-sync`, `src/services/camPatrol/endpoint.ts:67`) không được gọi.
- L1 context còn mô tả luồng «finder → `POST ai-vision/detect` → card phát hiện» (bản cũ) — lệch code hiện tại.

State giữa màn: không có store; toàn bộ là state component (`session`, `gps`, `captures`, `modelChoice`, `sourceMode`, `minPercent`, …) — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:140`–`:171`. Form sự cố nhận dữ liệu qua prop `embed.prefill`, không qua `location.state` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1748`.

## 4. Quyền & luật nghiệp vụ
- Chưa có access token → chỉ hiện «Đăng nhập để dùng Camera tuần đường.»; nút «Đăng nhập» lại đi `/trang-chu` (`paths.home`) — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1044`, `:1053`, `src/pages/WebRmmsCamPatrol/paths.ts:4`. Token đọc ở `src/services/shell/chrome.ts:26`.
- Cửa vào ở tab Tuần đường yêu cầu phiên nhân viên; chưa có thì mở hộp đăng nhập — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:53`, `:194`.
- Form Ghi sự cố nhúng: ghi được khi giữ quyền `incidentCreate` (bỏ qua khi `UI_PERMISSION_OFF`) — `src/pages/WebRmmsIncident/camIncidentAccess.ts:10`, dùng ở `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:325`.
- BE: tạo sự cố gắn `[RequirePermission(rmms-mobile:incident:create)]` — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:83`, `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs:17`.
- BE: `patrol.sessions.read` và `master.asset-types.read` mới là ghi chú TODO — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:29`, `:229`; `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs:22`. `ImageMarksController` không có attribute quyền — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs:8`.
- Không có ca đang tuần → màn trống «Không có ca đang tuần. Mở ca tuần đường trước.» + nút «Mở ca tuần» sang `/tuan-duong` — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1113`, `:1130`. Phần camera chỉ hiện khi có ca — `:1137`.
- GPS: sai số > 30 m → trạng thái «poor» (vẫn giữ toạ độ, chip ẩn) — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:76`, `:190`, `:288`; bị chặn quyền vị trí → hộp «Định vị bị tắt» (Thử lại / Để sau) — `:283`, `:1773`. Nút định vị chỉ đọc lại khi đang tắt — `:1358`.
- Mô hình mặc định «Biển báo» — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:154`. Đổi mô hình → dừng quét, xoá danh sách, nạp lại (chạy lại file nếu có) — `:679`. Đổi nguồn Camera / file → dừng, xoá file và danh sách, báo «Đã dừng…» — `:666`.
- Nút chạy khoá khi ở chế độ file mà chưa chọn file — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1182`. Mô hình chưa nạp / lỗi → không chạy, hiện «Tải lại» — `:636`, `:1373`. Camera bị từ chối → thông báo «Trình duyệt chưa cho phép camera.» — `:647`.
- Ảnh tĩnh: khung nhận diện đầu tiên dừng nhận diện — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:231`. Đang quét mà cuộn xuống danh sách hoặc bấm vào danh sách / thumb → dừng nhận diện «để tránh lag» — `:936`, `:981`, `:1552`.
- File không có toạ độ từng khung — copy ở `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1449`; khung từ file vẫn lấy fix GPS hiện tại nếu hook có — `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts:274`.
- Độ nhận diện tối thiểu: số nguyên 0–100, rỗng → 0, mặc định 50 — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:161`, `:1212`; truyền xuống hook dạng 0–1 — `:236`.
- File chọn phải là ảnh hoặc video theo MIME / đuôi — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:50`, `:597`.
- Khung đã tạo sự cố → ẩn «Xác nhận» / «Bỏ qua», hiện «Đã tạo sự cố» — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:1607`. Đang mở form của một khung → các khung khác không mở được — `:882`. «Bỏ qua» chỉ xoá khung khỏi danh sách trên máy — `:915`.
- Route nằm trong danh sách màn cần quyền camera của shell — `src/shared/device/webDevicePermission.ts:55`.
- Nhãn lấy qua `useFormOptions('web-rmms-cam-patrol')` + bảng dự phòng — `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx:130`, `src/pages/WebRmmsCamPatrol/lookupStatic.ts`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `CamPatrolPage`:
- Banner mất sóng / lỗi (đóng được) → thanh chế độ: Segmented «Sự cố · Biển báo» + nút tròn Chạy/Dừng → ô số «Độ nhận diện /%» → Finder camera (preview video, thanh thời gian khi phát video file, ảnh khung đóng băng, badge số khung + gợi ý, nút định vị, stamp: tuyến/lý trình · trạng thái mô hình + «Tải lại» · GPS + chip) → Segmented nguồn «Camera · Nhận diện file» → nút chọn file / cụm Đổi file + tua trái · phát/tạm dừng · tua phải → danh sách «Sự kiện đã nhận diện» (thumb, nhóm, lớp, %, toạ độ, sai số, Xác nhận / Bỏ qua) → dock «Dừng quét».
- Overlay: bottom sheet form Ghi sự cố (dùng chung màn Vấn đề) · trình xem ảnh (bật/tắt khung, toạ độ, bản đồ) · Dialog «Định vị bị tắt» · Dialog rời trang.
- Trạng thái khách: lời mời + nút Đăng nhập. Trạng thái không có ca: lời mời + «Mở ca tuần».

Native-only: camera sau (stream liên tục) · GPS theo dõi liên tục + xin quyền vị trí / camera của hệ điều hành · suy luận ML trên máy (ONNX YOLO 640×640, webgl → wasm) · hàng đợi offline của form sự cố.

## 6. Bẫy đã biết
Chưa có (`docs/harness/LEARNINGS.md` chưa tồn tại).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `ec1b1b8dea4a863d0a1f18993fbc40c0c251be45` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×2, 2 dòng) | `1a03e885fb985d8e19ca9995c1c8387588d7833d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/CamPatrolPage.tsx` | `a37c2de7e8f38730cd28cb55ee1e3f389f6fd7df` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/WebRmmsCamPatrolLayout.tsx` | `859c8a8ac7b7332fe3414ca74752d24350a079bf` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/aliasRedirects.tsx` | `5d186cf5ca414772efa3787d0ec4edde53009d3e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/paths.ts` | `ab20e5615761fc7cc5ef87e3b83da6ef2abfea93` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/lookupStatic.ts` | `131f0f00586044c72033c22e69a63753f278f5c7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCamPatrol/useTrafficAiAgent.ts` | `e60a15f1fdc97b4eac8dfd61b9c6cf12c99267dd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/camCreatePrefill.ts` | `5e940c1725e6d48fbf49a0f6e18aa4b004133e81` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/camIncidentAccess.ts` (neo ×1, 3 dòng) | `bdde44a754f728b74c6fa94ceb5f34e03a15f73b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentCreatePage.tsx` (neo ×4, 3 dòng) | `4147a650f34f126040f8d46547328a938f73a897` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camPatrol/endpoint.ts` (neo ×5, 14 dòng) | `591ddd1f1bd5510c538c844812e3ca005d360843` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×2, 16 dòng) | `932b677cc232d99ddd3ecfca1c633dd7c7bb2d94` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/endpoint.ts` (neo ×2, 43 dòng) | `aae179518bde27b50d02b8766700fdf963247942` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo ×3, 4 dòng) | `488a93b3841f883ebf4fef59c674650c0f73b9fd` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/fieldReflect/endpoint.ts` (neo ×2, 10 dòng) | `4531a0839881a5ecf2e61f053716fadd52a3b7ed` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo ×2, 7 dòng) | `dfd5926b7cf177086034e90ab2f3968afc4073ef` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` (neo ×1, 1 dòng) | `8a647ae59a412920c192c5ca085d2de5d749e030` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (neo ×1, 1 dòng) | `0ec9f3010a9fc3861a5937e69b314f70ec86d630` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/chrome.ts` (neo ×1, 3 dòng) | `439f85a828d7276cc39c695dc62d4a92937cc046` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo ×2, 30 dòng) | `bd16ae8976eb3f163b46355fe181d399a82ff7d8` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×3, 4 dòng) | `27771bd8cef09ead7f1c433c273a038249d859ce` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo ×2, 2 dòng) | `b011321a64f266313d3dfbe2c690f4103393a62a` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs` (neo ×3, 3 dòng) | `fa09d9ed176127f7973bd42fa6bb7f33c0574e7f` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs` (neo ×2, 2 dòng) | `82adce1a47a555e8db36726f795159acc127ff6a` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs` (neo ×3, 4 dòng) | `38eef5f1c620f1446d7b58e8fa98b5f708c73fd4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (neo ×1, 1 dòng) | `adf0fb663780fcee73c17ab60a0bcd4c5815260a` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `ef711a262715d922e378e6576d75bc2100dd42bf` · `Linm.RMMS.WebService` @ `adec011d8bcc6e087307733021f156b48c29476c`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCamPatrol` (12 file)

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-cam-patrol.md` (mô tả luồng detect cũ — xem mục 3 «Mã chết») |
| L2 Demo | không | — (STATUS ghi `demo` N/A) |
| L3 Specs | có | `specs/web-rmms-cam-patrol` (status `done`) · prototype `specs/web-rmms-cam-patrol/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsCamPatrol/` |
| L5 State | có | `specs/web-rmms-cam-patrol/STATUS.md` · không có store riêng |
| L6 API | có | `Linm.RMMS.WebService` Patrol `PatrolSessionsController` · Incident `IncidentsController` + `ImageMarksController` · Integration `AssetTypesController` (controller `files` chưa thấy trong repo) |

**Tài liệu:** `docs/context/features/web-rmms-cam-patrol.md`
