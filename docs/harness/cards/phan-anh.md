# Harness — Phản ánh hiện trường (`phan-anh`)

> schemaVersion 2 · updatedAt 2026-12-05T01:46:37Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-field-reflect` (context `docs/context/features/web-rmms-field-reflect.md` · specs `specs/web-rmms-field-reflect`) · chưa có `hangMucCode` trong `features.json`.

## 1. Tóm tắt
Màn «Phản ánh hiện trường» (`/phan-anh`) cho nhân viên hiện trường ghi một sự cố từ hub Field. Layout riêng chỉ đặt tiêu đề shell và khung 430; nội dung là form **Ghi sự cố** `IncidentCreatePage`, **cùng component** với `/van-de/moi`. Bước 1 chọn loại tài sản. Bước 2 điền form: loại ghi nhận (Hư/Hỏng · Mất · BDTX) + hạng mục kiểm tra, ảnh hiện trường, tuyến + cột Km, ca đang tuần, GPS, mức độ, mô tả, «Đã xử lý tại chỗ». Bấm «Tạo vấn đề» → `POST api/v1/incident/incidents` rồi mở `/van-de/:id`. Mất mạng → lưu vào hàng đợi offline, đồng bộ sau.

## 2. Màn & route
Route `phan-anh` → `WebRmmsFieldReflectLayout` + index `IncidentCreatePage shellTitle={false}` — `src/index.tsx:1285`–`:1287` (lazy chunk `phan-anh` — `src/index.tsx:872`–`:877`). Test khoá route này phải render `IncidentCreatePage` và **không** import `WebRmmsFieldReflect/FieldReflectPage` — `src/pages/WebRmmsFieldReflect/assetTypeCard.test.ts:9`–`:16`. Hằng: `reflect: '/phan-anh'` — `src/pages/WebRmmsShell/paths.ts:31`, `src/pages/WebRmmsField/paths.ts:15`; `mail: '/phan-anh'` — `src/pages/WebRmmsCucPublic/paths.ts:12`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/phan-anh` | `IncidentCreatePage` — `src/pages/WebRmmsIncident/IncidentCreatePage.tsx:313` trong `WebRmmsFieldReflectLayout` — `src/pages/WebRmmsFieldReflect/WebRmmsFieldReflectLayout.tsx:8`–`:25` (tiêu đề «Phản ánh hiện trường» — `src/pages/WebRmmsFieldReflect/lookupStatic.ts:7`–`:9`, `useFormOptions('web-rmms-field-reflect')`) | màn chọn loại tài sản — `IncidentCreatePage.tsx:1374`–`:1489` · form — `:1509`–`:1952` · `IncidentCaptureSheet` — `:1994`–`:2001` (`src/pages/WebRmmsIncident/IncidentCaptureSheet.tsx:188`) · modal GPS từ chối — `:1954`–`:1992` · `FieldImageView` — `:2003`–`:2023` |

Lối vào: ô «Phản ánh» hub Field (`requireAuth`) — `src/pages/WebRmmsField/FieldHubPage.tsx:324`–`:333`; cửa `doorReflect` (`requireStaff`) — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:180`–`:188`; link «Gửi phản ánh, kiến nghị» trên trang đường dây nóng Cục (công khai) — `src/pages/WebRmmsCucPublic/HotlinePage.tsx:44`–`:47`. Shell thắp tab Field — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:95`; quy tắc thanh tab — `src/pages/WebRmmsShell/tabBarRules.ts:27`. Back: `closeFormPage` (qua leave guard khi có thay đổi) — `IncidentCreatePage.tsx:1303`–`:1321`. Tạo xong → `/van-de/:id`; lưu hàng đợi → `/van-de` — `IncidentCreatePage.tsx:1228`, `:1282`, `src/pages/WebRmmsIncident/paths.ts:2`.

Lưu ý: L1 context vẫn ghi `FieldReflectPage` · Pattern B. Code hiện tại dùng chung `IncidentCreatePage` với `/van-de/moi`. Sửa form ở `src/pages/WebRmmsIncident/` thì cả `/phan-anh` lẫn `/van-de/moi` cùng đổi.

## 3. Luồng dữ liệu
1. Mount (đã đăng nhập): `GET api/v1/incident/incidents/init-data` → danh mục hạng mục kiểm tra, nhớ vào `formSeed` để dùng offline — `IncidentCreatePage.tsx:666`–`:683`, `src/services/incident/endpoint.ts:314`–`:330`. Người ghi = tài khoản đăng nhập (`loadDefaultPatrolActor`); khi mất mạng thì dùng actor đã nhớ — `IncidentCreatePage.tsx:636`–`:664`.
2. Màn chọn, «Đã xác định»: gõ tìm → `GET api/v1/integration/asset-types?page=1&pageSize=200&search` — `IncidentCreatePage.tsx:685`–`:725`, `src/services/fieldReflect/endpoint.ts:29`–`:52`. Danh sách không lọc được nhớ lại. Mất mạng → dùng danh sách đã nhớ; chưa nhớ gì → chỉ còn «Chưa xác định» — `IncidentCreatePage.tsx:689`–`:701`. Chọn thẻ / «Tiếp tục» → bước form — `:806`–`:819`.
3. Vào form với loại tài sản: `GET api/v1/incident/checklist?assetTypeCode` → tab + hạng mục, nhớ theo mã; mất mạng giữ checklist đang hiện — `IncidentCreatePage.tsx:502`–`:548`, `endpoint.ts:378`–`:384`. Pill loại ghi nhận theo danh mục của loại tài sản — `IncidentCreatePage.tsx:445`–`:455`.
4. Vào form: ca đang tuần của mình `GET api/v1/patrol/sessions?status=active&audience=self&page=1&pageSize=20`, rồi Km điểm tuần mới nhất `GET api/v1/patrol/sessions/{id}/check-ins`. Tuyến + Km được điền sẵn khi người dùng chưa sửa. Request cũ bị bỏ qua (seq) — `IncidentCreatePage.tsx:737`–`:793`, `src/services/camPatrol/endpoint.ts:25`–`:48`, `src/services/patrol/endpoint.ts:67`, `:244`–`:259`, `:332`–`:335`. Có mạng trở lại → tải lại ca — `IncidentCreatePage.tsx:797`–`:804`.
5. GPS: `readFormLocation` → ok / poor (> 30 m) / deny — `IncidentCreatePage.tsx:573`–`:618`. Có toạ độ → tìm tên đường `GET api/v1/gis/streets/search?lat&lng&km` (fetch trực tiếp, lỗi thì bỏ qua) — `:861`–`:881`, `src/services/gis/endpoint.ts:341`–`:363`. Chưa xác nhận tuyến → lấy tuyến gần nhất trong `PREFER_NEAR_M` — `IncidentCreatePage.tsx:827`–`:859`.
6. «+» ảnh → `IncidentCaptureSheet` (`RouteCaptureControl` `purpose="photo-geo-capture"`), tối đa 10 ảnh — `IncidentCreatePage.tsx:1035`–`:1097`, `IncidentCaptureSheet.tsx:188`–`:191`. Upload do `RouteCaptureControl` đảm nhiệm, card này chưa đọc chi tiết.
7. «Tạo vấn đề» → dựng body: `title` = `{tài sản} · {loại}`, `checks[]`, `pins[]`, `kmStart/kmEnd`, `mediaIds` (≤10, không gồm ảnh còn trong hàng đợi), `status`, `assigneeCode`, `requestedAt` — `IncidentCreatePage.tsx:1118`–`:1186`. Online → `POST api/v1/incident/incidents` kèm `clientRequestId`, timeout `SAVE_TIMEOUT_MS` — `:1238`–`:1243`, `camPatrol/endpoint.ts:89`–`:92`.
8. Tạo xong → `POST api/v1/incident/image-marks` (kind `Pin`) cho từng ảnh có toạ độ vật thể + vị trí chạm; lỗi thì bỏ qua — `IncidentCreatePage.tsx:1252`–`:1278`, `endpoint.ts:366`–`:370`.
9. Mất mạng, ảnh còn trong hàng đợi, hoặc POST lỗi mạng → `offlineQueue.add(newIncidentItem)` + `requestSync`. Toast phân biệt «mất sóng» với «đang đồng bộ ảnh» — `IncidentCreatePage.tsx:1190`–`:1236`, `:1284`–`:1288`. Khi sync, request gọi lại `POST` — `src/services/offlineQueue/syncBind.ts:401`.

State giữa màn: trước khi rời sang chụp ảnh, form ghi vào sessionStorage `rmms.incident.createDraft` + cờ `rmms.incident.captureResume`. Quay lại thì mở thẳng bước form — `IncidentCreatePage.tsx:179`–`:180`, `:229`–`:294`, `:990`–`:1033`. Tạo xong, back hoặc «Đổi» tài sản → xoá nháp — `:1222`, `:1317`, `:1552`. Có query debug `?gps=deny`, `?acc=45|1`, `?nosession=1`, `?miss=1` — `:328`–`:331`.

## 4. Quyền & luật nghiệp vụ
- Khách (không có access token) → khối «Đăng nhập để ghi sự cố.» + nút Đăng nhập — `IncidentCreatePage.tsx:1323`–`:1340`.
- FE: `write` khi có `rmms-mobile:incident:create`, ngược lại `view` → banner «Không có quyền ghi sự cố…» + «Về danh sách» — `src/pages/WebRmmsIncident/camIncidentAccess.ts:10`–`:13`, `IncidentCreatePage.tsx:1342`–`:1372` (mã quyền — `src/services/auth/rmmsMobilePerm.ts:12`). Hiện `UI_PERMISSION_OFF = true` nên FE mở write cho mọi người — `src/services/auth/uiPermission.ts:6`.
- BE: `POST api/v1/incident/incidents` cần `rmms-mobile:incident:create` — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:79`–`:96` (`api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs:17`). `init-data` chỉ cần đăng nhập — `IncidentsController.cs:49`–`:57`. `GET api/v1/incident/checklist` và `POST api/v1/incident/image-marks` không có attribute quyền — `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentChecklistController.cs:9`–`:33`, `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs:8`, `:35`–`:50`. `GET api/v1/integration/asset-types` cần `master.asset-types.read` \| `rmms-master:asset-types:read` \| `rmms-mobile:account:read` — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs:23`–`:35`.
- Bắt buộc khi online: loại tài sản · ca đang tuần · nhân viên · tuyến + cột Km · ≥ 1 ảnh · «Sự cố trên đoạn» thì cần đến Km ≥ từ Km · GPS có fix (đang lấy / bị từ chối → chặn) — `IncidentCreatePage.tsx:937`–`:963`. Hạng mục: BDTX cần ≥ 1 hạng mục bảo dưỡng; loại khác cần ≥ 1 hạng mục, hoặc mô tả khi loại tài sản không có hạng mục; hạng mục đã chọn phải có nội dung hư hỏng — `:964`–`:978`. Chọn «xử lý tại chỗ» thì phải nhập kết quả — `:979`–`:981`.
- Bắt buộc khi offline (không cần ca, GPS, nhân viên, checklist): loại tài sản · ≥ 1 ảnh · tuyến + Km từ (đoạn: đến Km ≥ từ Km) · mô tả (ghép từ hạng mục hoặc ô mô tả) · kết quả khi xử lý tại chỗ — `IncidentCreatePage.tsx:922`–`:936`, `src/pages/WebRmmsIncident/incidentOffline.ts:23`–`:45`.
- GPS: sai số > 30 m → «poor», chỉ cảnh báo, vẫn tạo được. Bị từ chối quyền → bấm Tạo mở modal `DES-MOB-GPS-DENY` — `IncidentCreatePage.tsx:93`, `:601`–`:613`, `:889`–`:916`, `:1110`–`:1115`. Ảnh tối đa 10: chặn mở chụp + toast — `:95`, `:1035`–`:1045`.
- «Đã xử lý tại chỗ» → `status: completed`, còn lại `new` — `IncidentCreatePage.tsx:1181`; BE cũng ép `completed` — `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs:359`–`:362`.
- BE `CreateAsync`: tiêu đề + trạng thái bắt buộc — `IncidentRecordService.cs:363`, `:844`–`:850`. Loại sự cố / trạng thái / mức độ phải thuộc danh mục — `:364`, `:661`–`:672`. «Mô tả bắt buộc» — `:365`–`:366`. «Ảnh hiện trường bắt buộc» — `:367`–`:368`. `mediaIds` ≤ 10 — `:855`–`:871`. Vi phạm → 422 — `IncidentsController.cs:92`–`:95`.
- BE idempotent: cùng `ClientRequestId` trong công ty → trả lại sự cố đã lưu (khác chủ → lỗi). Giờ ghi nhận khi replay offline không được ở tương lai — `IncidentRecordService.cs:383`–`:406`.
- Rời form khi đã có thay đổi → `LeaveConfirmModal` «Rời form?» — `IncidentCreatePage.tsx:550`–`:571`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block **màn chọn loại tài sản**:
- RadioGroup Đã xác định / Chưa xác định → OfflineUnavailable (khi mất mạng mà chưa nhớ loại) → SearchField + spinner → Banner lỗi + Retry → Grid thẻ loại tài sản (icon AK32 + tên) → ActionBar «Tiếp tục» (Chưa xác định) — `IncidentCreatePage.tsx:1374`–`:1489`.

Cây block **form**:
- Banner lỗi validate (đóng được) → Card tài sản đã chọn + «Đổi» → Pills loại ghi nhận → `TunnelCheckSection` hạng mục (tab · chọn · trạng thái · ghi chú · «khác») → PhotoRow + ô «+» → `RouteChainageField` (tuyến + Km, toggle «Sự cố trên đoạn») → Card Ca / tuyến (chỉ đọc) → Nhân viên (chỉ đọc) → GPS bar + «Làm mới định vị» → Select mức độ → Textarea mô tả → Checkbox «Đã giải quyết / xử lý tại chỗ» → Textarea kết quả → ActionBar «Tạo vấn đề» — `IncidentCreatePage.tsx:1509`–`:1952`.
- Overlay: Sheet chụp ảnh `IncidentCaptureSheet` (ảnh + vị trí + ghim, hướng dẫn chụp) · Modal GPS từ chối (Để sau · Làm mới định vị) · `FieldImageView` xem ảnh (mark · pin · geo · map).

Native-only: GPS (chốt vị trí, sai số, quyền OS, giữ fix tươi 30 s — `IncidentCreatePage.tsx:94`) · camera chụp ảnh hiện trường + ghim vị trí vật thể + upload · offline (hàng đợi sự cố + ảnh; loại tài sản / checklist / người ghi đã nhớ; đồng bộ khi có mạng) · giữ nháp form khi rời sang camera (thay sessionStorage).

## 6. Bẫy đã biết
Chưa có

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFieldReflect/WebRmmsFieldReflectLayout.tsx` | `7bd146ed16ae9c5677d694bd257e7d9b6f2e2fef` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsFieldReflect/lookupStatic.ts` | `233cb5eb907677cf4b0c51a7fff38764987d05b5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentCreatePage.tsx` | `e250a2901806ea16c3654f1fc9662e222ab7310e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/incidentOffline.ts` | `249ed8da86690b3b132931df387224d9d48515ca` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/IncidentCaptureSheet.tsx` | `3f406be8dc8bcd87365861b8f96a18c646cce1f5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/fieldReflect/endpoint.ts` | `86d915f0a80e3f84fc604d65ec27bf4158cafb85` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `phan-anh` · chunk `phan-anh`, span 3) | `b56cc185f3a3ccb2704c8fa93e0e5d1e3ad587b7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/camIncidentAccess.ts` (neo `camIncidentAccess`, span 4) | `e160c77f6b059a9f3056d20d91841b2ce68d4912` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsIncident/paths.ts` (neo `INCIDENT_BASE`) | `7be9bb489704c24890f87ada11d2420708223528` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/incident/endpoint.ts` (neo `getChecklist` · `replaceImageMarks` · `getAssetChecklist` · `fetchAssetTypes` · `createIncident`, span 17) | `36f6f7302476768530bcb259227df164362d85fb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camPatrol/endpoint.ts` (neo `fetchActiveSession` · `fetchLatestKm` · `createIncident`, span 13) | `187a3a6ed86e99a9097bc5ee3e4c1a7dae71e410` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo `BASE` sessions · `getList` · `getCheckIns`, span 16) | `55f67a5f159807eb7f9e67caf15be51d767589f7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/gis/endpoint.ts` (neo `searchStreet`, span 23) | `12cefe95f92c739af522ffe02f1db297fc6167e3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/offlineQueue/syncBind.ts` (neo `camPatrolEndpoint.createIncident`) | `2a15c760783698704fc9f296fa3ed1f77e9c7981` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo `incidentCreate`) | `df90f8e81fe7070de84596e535e4a0ccf7bea080` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/uiPermission.ts` (neo `UI_PERMISSION_OFF = true`) | `212f38cc2b1091b3b9cc724808218e1ce8a8f96f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo `reflect`) | `beb767dca732a56012047d2b13322ab760c0f6aa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsField/paths.ts` (neo `reflect`) | `beb767dca732a56012047d2b13322ab760c0f6aa` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsField/FieldHubPage.tsx` (neo `tileReflect`, span 3) | `7ae714d343ac769580a8b2c00201062e95878b3f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo `doorReflect`, span 3) | `d276e48c3ae40c925dd58b6db934ab9c09820d1b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo `paths.reflect`) | `074255ef9bc43e11ce39235bd4c6b7d7531925b3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/tabBarRules.ts` (neo `/phan-anh`) | `ffa7c03a0f8a7203bc4706ee43906cf38f0deaec` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/paths.ts` (neo `mail`) | `420f866bc82d4a25298dc522d2c46508a1fe72b8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCucPublic/HotlinePage.tsx` (neo `publicCucPaths.mail`, span 3) | `74b502009be1cd7c8cb20a6c2ba8a03837763323` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo `init-data` · `IncidentCreate`, span 15) | `effa316def0a9ece7600e9d0faf091b0e5d492eb` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentChecklistController.cs` (neo route · `Get(`, span 15) | `98e153389d8e01a19049af69693faa577ac2184b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/ImageMarksController.cs` (neo route · `Replace(`, span 14) | `b77dcd1d3f7b0846ee2746a99c03bbe9e7d492ab` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs` (neo route · quyền `GetList`, span 13) | `f4b8e107df52dadc8558278e9a40b5359f5382f5` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs` (neo `CreateAsync` · `ValidateCatalog` · `SerializeMediaIds`, span 60) | `78c564902a4ce5d661cd31328c1c3dca54be5a16` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (neo `IncidentCreate`) | `adf0fb663780fcee73c17ab60a0bcd4c5815260a` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsFieldReflect` (5 file). Thư mục `src/pages/WebRmmsIncident/` dùng chung với `van-de` → không khai watchDir, chỉ băm từng file.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `c21b08dd88c07fbd3cfc634aba22fa4468b8b262` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-field-reflect.md` (còn ghi `FieldReflectPage` — lệch code) |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-field-reflect` (status `done`) · prototype `specs/web-rmms-field-reflect/ui/prototype/index.html` |
| L4 Real app | ✅ | `Linm.Web.RMMS.Mobile` — `src/pages/WebRmmsFieldReflect/` (layout) + `src/pages/WebRmmsIncident/IncidentCreatePage.tsx` (form) |
| L5 State | ✅ | `specs/web-rmms-field-reflect/STATUS.md` · state trong `IncidentCreatePage` + sessionStorage nháp + `formSeed` + `offlineQueue` |
| L6 API | ✅ | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (`api/v1/incident/incidents`) |

**Tài liệu:** `docs/context/features/web-rmms-field-reflect.md` · chưa có `hangMucCode` → chưa tra thư mục `docs/tinh-nang/{mã}-*/`.
