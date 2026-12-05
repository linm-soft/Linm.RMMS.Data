# Harness — Chụp ảnh kèm tọa độ (`anh-vi-tri`)

> schemaVersion 2 · updatedAt 2026-12-05T03:20:59Z · status fresh · lane web

## 1. Tóm tắt
Màn web mobile «Chụp ảnh kèm tọa độ» (`/anh-vi-tri`) — overlay dùng chung cho màn khác gọi vào. Nhân viên đã đăng nhập chụp 1 ảnh still, app lấy GPS chỗ đứng, chạm gim vật thể trên ảnh → ước lượng tọa độ **vật thể**, kéo pin trên bản đồ để chỉnh (HITL); «Xác nhận vị trí» tải ảnh lên FileService; «Dùng ảnh» ghi sidecar (`attachmentId` + tọa độ vật thể / người chụp) vào `sessionStorage` rồi quay về màn gọi. «Nhận diện AI» (AI Vision P1) là tuỳ chọn.
Theo code chỉ `/chup-hien-truong` mở màn này; không có lối vào menu / hub (context ghi thêm `incident-create` · `field-reflect` nhưng chưa thấy trong code).

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/anh-vi-tri` | `PhotoGeoPage` — `src/pages/WebRmmsPhotoGeo/PhotoGeoPage.tsx:148` (route `src/index.tsx:1282`) | `WebRmmsPhotoGeoLayout` (khung phone 430, tiêu đề shell, `useFormOptions('web-rmms-photo-geo')`) — `src/pages/WebRmmsPhotoGeo/WebRmmsPhotoGeoLayout.tsx:8` · `VnClipMap` (bản đồ HITL) — `PhotoGeoPage.tsx:1130` · `MapLocateButton` — `PhotoGeoPage.tsx:1161` · `FlashButton` — `PhotoGeoPage.tsx:1037` · `LeaveConfirmModal` — `PhotoGeoPage.tsx:1278` |

Lối vào: `openPhotoGeoCapture(returnTo)` lưu return path rồi trả `/anh-vi-tri` — `src/services/photoGeo/openCapture.ts:5`; nơi gọi duy nhất: `src/pages/WebRmmsVisCapture/VisCapturePage.tsx:395`. Trang dev «Photo geo (PGC)» — `src/dev/devRoutes.ts:297`.
`PhotoGeoAliasRedirect` có export nhưng chưa thấy route nào dùng — `src/pages/WebRmmsPhotoGeo/aliasRedirects.tsx:6`.
Route nằm trong danh sách form (không là đích back) — `src/router/appBack.ts:202` · cần quyền camera — `src/shared/device/webDevicePermission.ts:62` · ẩn thanh tab (test) — `src/pages/WebRmmsShell/tabBarRules.test.ts:24`.

## 3. Luồng dữ liệu
FE gọi qua Mobile BFF (base tương đối `…/mobile-bff/api/v1`) — `src/services/photoGeo/endpoint.ts:18`.

1. Mở màn: khách → khối «Đăng nhập để dùng chụp ảnh kèm tọa độ.» + nút đi `/dang-nhap` — `PhotoGeoPage.tsx:943`. Có token → bật camera (máy tính) + đọc GPS + tải gợi ý ca — `PhotoGeoPage.tsx:464`.
2. Camera: điện thoại dùng app camera của máy qua input ẩn (`nativeCameraPreferredHere`) — `PhotoGeoPage.tsx:168`, `:1073`; máy tính dùng `openEnvironmentCamera` (webcam trong trang) — `PhotoGeoPage.tsx:376`.
3. GPS `readBrowserGeolocation` — `PhotoGeoPage.tsx:398`: lỗi → `deny` (+ thông điệp theo lý do); sai số > 30 m → `poor` (banner «Sai số ước lượng cao…») — `PhotoGeoPage.tsx:429`.
4. `GET api/v1/patrol/sessions?status=active&audience=self&page=1&pageSize=20` — `src/services/camPatrol/endpoint.ts:26` → có ca → `GET api/v1/patrol/sessions/{id}/check-ins` lấy lý trình cuối (`chainageLabel` | `planPointLabel`) — `src/services/camPatrol/endpoint.ts:38`. Banner «{tuyến} · {km} · {loại tuần}»; lỗi → bỏ qua — `PhotoGeoPage.tsx:446`.
5. «Chụp» → ảnh still, gim tự đặt giữa ảnh, tính tọa độ vật thể (`estimateObjectFromTap`) → bước `map` — `PhotoGeoPage.tsx:506`, `:482`. Chạm/kéo gim trên ảnh → tính lại — `PhotoGeoPage.tsx:600`; kéo pin vật thể trên bản đồ → `hitlFromDrag` — `PhotoGeoPage.tsx:615`.
6. «Xác nhận vị trí» → `shrinkPhoto` → `POST api/v1/files/init` (`purpose: 'photo-geo-capture'`, `product: 'rmms'`, `entityType: 'incident'`) → `PUT api/v1/files/{uploadId}/object` → `POST api/v1/files/commit`; lỗi PUT/commit → `POST api/v1/files/abort` — `PhotoGeoPage.tsx:781`, `src/services/photoGeo/endpoint.ts:111`. Thành công → `attachmentId`, bước `ready`, toast «Đã gắn tọa độ vật thể».
7. «Nhận diện AI» (tuỳ chọn) → `POST api/v1/ai-vision/detect` (`engine: 'P1'`, `imageFileId` = attachmentId, `lat/lng` = **tọa độ vật thể**, `accuracyM`) — `PhotoGeoPage.tsx:878`; BE ghi `ImageUrl` theo `ImageFileId` (URI nội bộ FileService) — `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/AiVision/Services/AiVisionDetectionService.cs:145`. Kết quả hiện banner (`defectClass` | `code` | `id`) — `PhotoGeoPage.tsx:1169`.
8. «Dùng ảnh» → ghi `PhotoGeoSidecar` (`attachmentId`, `objectLat/Lng`, `photographerLat/Lng`, `distanceM`, `accuracyM`, `tapNx/Ny`, `headingDeg`, `previewDataUrl` JPEG ≤ 240 px) vào `sessionStorage` `rmms.photoGeo.result` → `navigate(returnTo || '/trang-chu', replace)` — `PhotoGeoPage.tsx:832`, `:809`.
9. «Hủy» / Back shell → leave guard → xoá `returnTo` → `closeFormPage` — `PhotoGeoPage.tsx:819`.

State giữa màn: chỉ `sessionStorage` (`rmms.photoGeo.returnTo` · `rmms.photoGeo.result`) — `src/services/photoGeo/types.ts:51`; màn gọi đọc kết quả — `src/pages/WebRmmsVisCapture/VisCapturePage.tsx:366`. Còn lại state cục bộ (`step` live → still → map → ready) — `PhotoGeoPage.tsx:73`. Không Redux slice riêng.

## 4. Quyền & luật nghiệp vụ
- Thấy màn: FE chỉ kiểm `hasAccessToken()`, không permission code; route dưới `WebRmmsShellLayout`, không guard riêng — `PhotoGeoPage.tsx:154`, `src/index.tsx:968`.
- BE danh sách ca + check-ins: `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`, `:230`. Thiếu quyền → chỉ mất banner gợi ý ca.
- BE `ai-vision/detect`: không attribute quyền trên action (chỉ JWT) — `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs:21`.
- `files/*` do FileService qua Mobile BFF — controller chưa thấy trong workspace (`src/services/photoGeo/endpoint.ts:18`).
- Validate «Chụp»: GPS `ok`|`poor`, không deny, đang bước `live`, có camera — `PhotoGeoPage.tsx:235`. Lỗi chỉ hiện **sau khi bấm** (Pattern B banner) — `PhotoGeoPage.tsx:264`; deny do quyền → mở modal «Chưa cấp quyền vị trí» — `PhotoGeoPage.tsx:549`.
- Validate «Xác nhận vị trí»: có ảnh + gim + GPS `ok`|`poor` + online — `PhotoGeoPage.tsx:243`.
- Validate «Nhận diện AI»: đã xác nhận map + có `attachmentId` + GPS `ok` (≤ 30 m, `GPS_ACC_MAX_M`) + online — `PhotoGeoPage.tsx:238`, `:50`.
- Validate «Dùng ảnh»: đã xác nhận map + có `attachmentId` + GPS `ok`|`poor` — GPS poor vẫn dùng được, chỉ chặn nhận diện — `PhotoGeoPage.tsx:236`.
- Điện thoại: chỉ nhận ảnh chụp sau lúc mở camera (`freshShots`); ảnh cũ / thư viện → toast «Chỉ nhận ảnh chụp trực tiếp bằng camera. Vui lòng chụp lại.» — `PhotoGeoPage.tsx:533`.
- Nút «Xác nhận vị trí» chỉ hiện ở bước map/ready khi chưa xác nhận; «Nhận diện AI» chỉ hiện sau xác nhận; «Hủy» + «Dùng ảnh» luôn hiện (disabled khi đang tải) — `PhotoGeoPage.tsx:1193`, `:1206`, `:1219`.
- Đổi gim / kéo pin sau khi đã tải → xoá `attachmentId` + kết quả nhận diện, phải xác nhận lại (tải lại ảnh) — `PhotoGeoPage.tsx:498`, `:628`. Pin vật thể khoá kéo sau khi xác nhận — `PhotoGeoPage.tsx:699`.
- Đã chụp / đã xác nhận = form bẩn → chặn rời trang «Huỷ chụp?» — `PhotoGeoPage.tsx:213`.
- Upload bị từ chối hẳn (400/413/415/422) → toast text của server; lỗi khác → «Không tải được ảnh» — `src/services/photoGeo/uploadError.ts:29`, `PhotoGeoPage.tsx:802`.
- Theo code: kết quả nhận diện **không** ghi vào sidecar trả về màn gọi — `PhotoGeoPage.tsx:843`.
- Hàng «Từ ống kính» / «Khoảng cách ước lượng» ẩn vì `SHOW_OBJECT_DISTANCE = false` — `src/config/objectDistance.ts:5`, `PhotoGeoPage.tsx:1099`.
- Query giả lập QA: `?deny=1` · `conf=` · `compass=1` · `step=map` (ảnh giả + gim, không bịa GPS) · `fail=1` — `PhotoGeoPage.tsx:156`, `:573`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block `PhotoGeoPage` (sheet `#sheet-pgc`):
- Sheet header «Chụp ảnh kèm tọa độ» + nút Đóng (leave guard)
- Khách: text + nút Đăng nhập
- Banner gợi ý ca → Banner lỗi validate (list + ×) → Banner sai số cao
- Camera preview (video live / ảnh still) + tâm ngắm + nút Flash + HUD tọa độ + gim kéo được
- Nút chụp (shutter)
- Card group ListRow: Mã · Vị trí đã chốt (±m) · Tọa độ vật thể
- Bản đồ HITL: pin người chụp + pin vật thể (kéo được) + popup pin + nút định vị + dòng hướng dẫn
- Banner kết quả nhận diện · nút «Làm mới định vị»
- Action bar: Xác nhận vị trí · Nhận diện AI · Hủy · Dùng ảnh
- Dialog quyền vị trí (Làm mới định vị · Để sau) · Dialog rời trang

Native-only: camera chụp still (+ flash) · GPS độ chính xác ≤ 30 m + hướng (heading) · OS permission camera + vị trí · tải file nhiều bước (init → PUT → commit). Trả kết quả cho màn gọi = sidecar (web dùng `sessionStorage`). Peer native: `docs/context/features/photo-geo-capture.md` · `specs/photo-geo-capture/`.

## 6. Bẫy đã biết
Chưa có (`LEARNINGS.md` không có dòng `[anh-vi-tri]` / `[*]`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/PhotoGeoPage.tsx` | `754c7a4b089dfa7ed7218c51f9aa4b89341c93a9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/WebRmmsPhotoGeoLayout.tsx` | `415627cf3f97c7e12d6a8e2dc465260aedd5de68` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/paths.ts` | `ca538ac9a3e4fec57cd5a9ba2e20b68e5c0d9616` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/aliasRedirects.tsx` | `01f8ecbcb71099b05491ec8024f3d41555c8bc9b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/index.ts` | `223367606ec0295244c27736437aa97f68213013` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/lookupStatic.ts` | `c85c43456c036f933cabc3b931e7007c970ce57c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPhotoGeo/geoMath.ts` | `45a0fca6fab3d8d425c223a46834ef66a37af6fb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/openCapture.ts` | `f57cc2f8ef40552469814b4224520b83a28334a0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/endpoint.ts` (neo `photoGeoEndpoint`, span 70) | `a9f6af97a2d2493cc96c7ca94533d15c1ae6dea8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/types.ts` (neo sidecar · PGC keys, span 15) | `d10b9d50d7d07218c199b80609e41a23056180ac` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/photoGeo/uploadError.ts` (neo, span 4) | `467088b341aa7e4ee94810390cb9797f9d1743bc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/camPatrol/endpoint.ts` (neo, span 14) | `6225093e8748541a83159599091e5187f22efa14` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo `getList` · `getCheckIns`, span 8) | `5e441ef266f874af800cc3301fa7d930c4d8d03c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo route `anh-vi-tri`, span 2) | `e76c401a790896cbd3512e17e6ff51d7754bf4a4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo) | `4a167658fdf625a3069f158b04523fb254a40816` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo) | `4a167658fdf625a3069f158b04523fb254a40816` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/dev/devRoutes.ts` (neo, span 6) | `0bf4849e8419c8e8133ab85ffec7acc82901b666` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/chrome.ts` (neo `hasAccessToken`, span 3) | `439f85a828d7276cc39c695dc62d4a92937cc046` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsVisCapture/VisCapturePage.tsx` (neo nơi gọi · đọc kết quả) | `b6db4d8fdd06c036b6abeecc459ac73d5fd2b14f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/config/objectDistance.ts` (neo) | `e3469e31a710bacbe70fd7614b91f127b90f85e8` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionOpsController.cs` (neo, span 3) | `bf29fe4bfd2c38a61326b6fd547bfe5e752a94c4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Services/AiVisionDetectionService.cs` (neo `ImageFileId`) | `f896e680643610c93cf229d1f59cca48227a3451` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo, span 3) | `1a8c69bb13d0e25c9e58cbc0fb9822d3601cedcd` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsPhotoGeo` (8 file).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-photo-geo.md` |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-photo-geo` (status `done`, prototype `ui/prototype/index.html`) |
| L4 App | ✅ | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsPhotoGeo/` · `src/services/photoGeo/` |
| L5 State | ✅ | `specs/web-rmms-photo-geo/STATUS.md` · state cục bộ + `sessionStorage` photoGeo |
| L6 API | ✅ | `Linm.RMMS.WebService` `AiVisionOpsController` · `PatrolSessionsController` · FileService `files/*` (ngoài workspace) |

**Tài liệu:** `docs/context/features/web-rmms-photo-geo.md` · `docs/context/features/photo-geo-capture.md` (peer native) · `specs/web-rmms-photo-geo/` · `specs/photo-geo-capture/` · (chưa gán `hangMucCode` — chưa xác nhận khớp hạng mục).
