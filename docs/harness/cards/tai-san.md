# Harness — Tài sản (`tai-san`)

> schemaVersion 2 · updatedAt 2026-12-05T02:54:21Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-asset-hub` (context `docs/context/features/web-rmms-asset-hub.md` · specs `specs/web-rmms-asset-hub`) · hangMucCode: chưa khớp rõ (thư mục `docs/tinh-nang/01-asset/` có nhưng không nhắc `/tai-san`) → bỏ trống.
> Phạm vi card: `/tai-san` + 5 màn con `/tai-san/{ket-cau,danh-sach,thu-thap,ai,dieu-chinh}` + alias `/asset*`. **Ngoài card:** `/cuc/tai-san*` + `/cuc/quan-ly-tai-san` (`WebRmmsActivity` / `WebRmmsPhAssetSearch`), `/giam-sat/tai-san` → card `giam-sat`, `/ban-do` (GIS).
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

## 1. Tóm tắt
«Tài sản» là kho tài sản hiện trường của web mobile, mở từ «Quản lý tài sản» (`/cuc/quan-ly-tai-san`). Hub `/tai-san` có ô hồ sơ (tên tuyến đầu tiên + số loại tài sản), 5 ô điều hướng, hàng «Xem bản đồ» và danh sách đề xuất AI đang chờ xác nhận. Từ hub, nhân viên đã đăng nhập có thể: tra loại tài sản, xem danh sách và chi tiết (chỉ đọc), thêm tài sản thủ công, nhận diện tài sản từ ảnh rồi xác nhận / bỏ qua bản nháp, và bớt tài sản (xóa mềm).

## 2. Màn & route
Route trong `src/index.tsx:1249`–`:1267` (mỗi route có layout riêng + index page). Alias `/asset*` redirect — `src/index.tsx:1386`–`:1396`. URL công khai: memory `/tai-san` ↔ URL `/tai-san/kho` (`/m/…`, `/v2/…`) — `src/router/cucPublicPaths.ts:32`, `:45`, `src/router/viewV2Paths.ts:99`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/tai-san` | `AssetHubPage` — `src/pages/WebRmmsAssetHub/AssetHubPage.tsx:25` trong `WebRmmsAssetHubLayout` — `src/pages/WebRmmsAssetHub/WebRmmsAssetHubLayout.tsx:8` (khung 430) | khách — `:118`–`:136` · wallet AH-02..04 — `:144`–`:160` · Tra cứu (KCHT · Danh sách) — `:164`–`:202` · Thu thập (Thêm thủ công · Nhận diện ảnh) — `:204`–`:246` · Quản lý (Cập nhật / bớt) — `:248`–`:273` · «Xem bản đồ» → `/ban-do` — `:275`–`:294` · chờ xác nhận AI — `:296`–`:345` |
| `/tai-san/ket-cau` | `AssetKchtPage` — `src/pages/WebRmmsAssetKcht/AssetKchtPage.tsx:25` | tìm — `:112`–`:134` · lưới loại → `/tai-san/danh-sach?type={code}` — `:142`–`:177` (`paths.ts:16`) · empty / lỗi + Thử lại — `:179`–`:196` |
| `/tai-san/danh-sach` (`?id=` chi tiết · `?type=` · `?zone=`) | `AssetListPage` — `src/pages/WebRmmsAssetList/AssetListPage.tsx:68` | chi tiết (8 trường + «Xem trên bản đồ» → `/ban-do?focus={id}`) — `:200`–`:306` · tìm — `:332`–`:354` · danh sách — `:362`–`:396` · phân trang — `:417`–`:438` |
| `/tai-san/thu-thap` | `AssetCollectPage` — `src/pages/WebRmmsAssetCollect/AssetCollectPage.tsx:50` | tên — `:394` · loại — `:417` · `RouteChainageField` (tuyến + Km) — `:447`–`:479` · tình trạng — `:481` · GPS — `:503`–`:559` · ảnh — `:561`–`:615` · Hủy / Lưu — `:620`–`:644` |
| `/tai-san/ai` | `AssetAiDetectPage` — `src/pages/WebRmmsAssetAi/AssetAiDetectPage.tsx:53` | ảnh — `:417`–`:486` · GPS — `:488` · tuyến `SearchInput` (`ROAD_ROUTE_LOOKUP_CONFIG`) — `:544`–`:593` · chuyến tuần tra — `:595`–`:625` · cảnh báo gần đây — `:627` · Hủy / Nhận diện — `:656`–`:668` |
| `/tai-san/ai/hitl/:id` | `AssetAiHitlPage` — `src/pages/WebRmmsAssetAi/AssetAiHitlPage.tsx:48` | meta (loại · tuyến · Km · độ tin cậy) — `:252`–`:288` · bản đồ `VnClipMap` + ghim kéo — `:290`–`:319` · Bỏ qua / Xác nhận vào sổ — `:330`–`:355` |
| `/tai-san/dieu-chinh` | `AssetAdjustPage` — `src/pages/WebRmmsAssetAdjust/AssetAdjustPage.tsx:31` | tìm — `:177` · dòng + Sửa / Bớt — `:211`–`:275` · phân trang — `:300` · hộp xác nhận bớt — `:324`–`:381` |

Alias native `/asset/:id` chỉ nhận Guid → `/tai-san/danh-sach?id=`; không phải Guid → `/tai-san` — `src/pages/WebRmmsAssetList/aliasRedirects.tsx:18`–`:27`.

Lối vào:
- «Quản lý tài sản» `/cuc/quan-ly-tai-san` → hàng «Thu thập, cập nhật tài sản» `to: '/tai-san'`, badge = số đề xuất AI Draft — `src/pages/WebRmmsActivity/AssetMenuPage.tsx:17`–`:46`.
- Ô Cục / hub: `assetBridge|Tunnel|Culvert` → `/tai-san/danh-sach?type=…`, `assetAtgt|assetOther` → `/tai-san/ket-cau`, `assetSearch` (field) → `/tai-san/danh-sach` — `src/pages/WebRmmsActivity/cellTargetMap.ts:27`–`:43`.
- `/giam-sat/tai-san` bấm loại → `/tai-san/danh-sach?type=` (card `giam-sat`).

Shell: `/tai-san*` thắp tab trang chủ Cục — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:82`. Back: `/tai-san` → `/cuc/quan-ly-tai-san`; `/tai-san/:page` → `/tai-san`; HITL → `/tai-san/ai` — `src/router/appBack.ts:158`–`:161`.

## 3. Luồng dữ liệu
Endpoint FE tương đối `VITE_MOBILE_API_URL` (`…/mobile-bff/api/v1`) — vd `src/services/assetHub/endpoint.ts:10`.

1. **Hub** (có token): song song `GET api/v1/integration/road-routes/search?page=1&pageSize=1` (tên tuyến đầu tiên → `walletTitle`) + `GET api/v1/integration/asset-types?page=1&pageSize=1` (`totalCount` → «{count} loại tài sản») — `AssetHubPage.tsx:48`–`:60`, `src/services/assetHub/endpoint.ts:46`–`:70`. Lỗi → «Không tải được hồ sơ» + toast.
2. Hub tải tiếp `GET api/v1/ai-vision/asset-candidates?status=Draft&page=1&pageSize=20`, lọc lại status draft ở FE; rỗng → ẩn khối AH-07; bấm dòng → `/tai-san/ai/hitl/{id}`, «Xem danh sách chờ» → `/tai-san/ai` — `AssetHubPage.tsx:77`–`:102`, `endpoint.ts:73`–`:85`. `AssetMenuPage` gọi cùng hàm để lấy badge — `AssetMenuPage.tsx:20`–`:23`.
3. **KCHT**: `GET api/v1/integration/asset-types?page=1&pageSize=200`, bỏ dòng không có `code`; lọc theo tên/mã ở client (`foldSearchText`) — `AssetKchtPage.tsx:47`, `:69`–`:77`, `src/services/assetKcht/endpoint.ts:31`–`:43`.
4. **Danh sách**: `GET api/v1/asset/road-assets?page&pageSize=50[&search][&type][&zoneOrgCode]` (tìm debounce 320 ms, đổi tìm → trang 1) — `AssetListPage.tsx:92`–`:135`, `src/services/assetList/endpoint.ts:43`–`:63`. Bấm dòng → thêm `?id=` (push history) — `:173`–`:177`.
5. **Chi tiết** (`?id=`): `GET api/v1/asset/road-assets/{id}` → tên · loại · mã · trạng thái · cập nhật (ICT) · Km · định vị · tuyến — `AssetListPage.tsx:137`–`:163`, `:254`–`:285`, `endpoint.ts:66`–`:75`. «Xem trên bản đồ» bật khi có lat/lng → `/ban-do?focus={id}` — `:286`–`:300`, `src/pages/WebRmmsAssetList/paths.ts:16`.
6. **Thêm thủ công** mở: song song `GET api/v1/asset/road-assets/init-data` (tình trạng, lỗi → `STATUS_FALLBACK`) + `GET api/v1/integration/asset-types?page=1&pageSize=200` + `GET api/v1/patrol/sessions?status=open&audience=self&page=1&pageSize=5` (prefill tuyến của ca đang mở) — `AssetCollectPage.tsx:133`–`:172`, `src/services/assetCollect/endpoint.ts:62`–`:128`. Đọc GPS ngay khi mở — `:174`–`:177`.
7. Bấm «Lưu» → `POST api/v1/asset/road-assets` `{name, type, route, kmFrom, kmTo, status, lat, lng, source: 'manual'}` → toast «Đã tạo {code}» → `/tai-san` (replace). **Ảnh không gửi** — `AssetCollectPage.tsx:278`–`:326`, `assetCollect/endpoint.ts:131`–`:141`.
8. **Nhận diện** mở: `GET api/v1/patrol/sessions?status=open&audience=self&page=1&pageSize=20` (chuyến + prefill tuyến chuyến đầu) + GPS; GPS ok → `GET api/v1/ai-vision/asset-candidates/nearby?lat&lng` → «Cảnh báo gần đây» — `AssetAiDetectPage.tsx:136`–`:192`, `src/services/assetAi/endpoint.ts:123`–`:155`.
9. Chọn ảnh → `prepareFieldPhoto` → `POST api/v1/ai-vision/uploads/init` → `PUT …/uploads/{uploadId}/object?token=` qua Mobile BFF → `POST …/uploads/complete`; PUT lỗi → `POST …/uploads/abort` — `AssetAiDetectPage.tsx:258`–`:296`, `assetAi/endpoint.ts:62`–`:107`, `:157`–`:185`.
10. «Nhận diện» → `POST api/v1/ai-vision/detect-assets` `{imageUrl, lat, lng, routeId, routeLabel, patrolTripId, hasImage, imageFileName}` → bản nháp đầu tiên → `/tai-san/ai/hitl/{id}` (replace) — `AssetAiDetectPage.tsx:298`–`:338`.
11. **HITL**: `GET api/v1/ai-vision/asset-candidates/{id}` — `AssetAiHitlPage.tsx:86`–`:111`. «Xác nhận vào sổ» → `POST …/{id}/confirm` `{assetTypeCode: assetClass, note: 'pinLocal=lat,lng'}` → `/tai-san` — `:165`–`:200`. «Bỏ qua nhận diện sai» → `POST …/{id}/dismiss` — `:202`–`:228`.
12. **Điều chỉnh**: `GET api/v1/asset/road-assets` (tìm + trang như bước 4, không type/zone) — `AssetAdjustPage.tsx:58`–`:95`. «Bớt» → hộp xác nhận → `DELETE api/v1/asset/road-assets/{id}` → toast «Đã bớt tài sản» → tải lại — `:102`–`:129`, `src/services/assetAdjust/endpoint.ts:62`–`:68`. «Sửa» → `/tai-san/danh-sach?id=` — `:243`, `src/pages/WebRmmsAssetAdjust/paths.ts:14`.

State giữa màn: không có store riêng; chi tiết dùng query `?id=`, lọc dùng `?type=` / `?zone=`; mỗi page giữ state cục bộ.

## 4. Quyền & luật nghiệp vụ
- FE: mọi màn chỉ kiểm `hasAccessToken()`; khách thấy «Đăng nhập để …» + nút «Đăng nhập» điều hướng `/trang-chu` (không mở trang đăng nhập) — `AssetHubPage.tsx:118`–`:136`, `src/pages/WebRmmsAssetHub/paths.ts:3`. HITL khách chỉ có câu chữ, không nút — `AssetAiHitlPage.tsx:230`–`:238`. Không kiểm permission code.
- BE `road-assets`: list / chi tiết / summary cần `rmms-asset:road-assets:read` \| `rmms-mobile:asset:read`; `init-data` chỉ cần đăng nhập; tạo / sửa / xóa cần `rmms-asset:road-assets:write` (**không** có mã `rmms-mobile` thay thế → nhân viên chỉ có mã mobile sẽ bị chặn khi Lưu / Bớt) — `api/src/RMMS.Service.Api/Domains/Asset/Controllers/RoadAssetsController.cs:23`, `:45`–`:46`, `:85`, `:127`. Xóa là soft delete, id không tồn tại → 404 — `:131`–`:136`. Tạo lỗi `ArgumentException` → 422 — `:98`–`:100`.
- BE `integration/asset-types` list cần `master.asset-types.read` \| `rmms-master:asset-types:read` \| `rmms-mobile:account:read` — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs:23`. `road-routes/search` không có attribute quyền (chỉ đăng nhập) — `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs:37`–`:38`.
- BE AI: `asset-candidates` list / nearby / chi tiết cần `rmms-ai-vision:asset-candidates:read`; dismiss cần `:write`; confirm cần `:confirm` \| `:write` — `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionAssetCandidatesController.cs:23`, `:52`, `:67`, `:149`, `:179`. `detect-assets` cần `:write` — `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionDetectAssetsController.cs:23`. `uploads/*` không có attribute quyền — `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionUploadsController.cs:18`, `:35`, `:60`, `:77`.
- Thêm thủ công — bắt buộc: tên · loại · tuyến · Km từ · GPS đọc được · ≥ 1 ảnh. Ảnh tối đa 8, chỉ `image/*`. Bấm Lưu thiếu → banner lỗi + cuộn tới ô lỗi đầu tiên — `AssetCollectPage.tsx:187`–`:251`, `:253`–`:267`, `:278`–`:288`. `RouteChainageField` `required` / `requireEnd` theo `profile.routeRequired` — `:456`–`:457`. GPS chỉ đọc, không gõ tay — `:532`–`:538`.
- Nhận diện — bắt buộc: ảnh đã upload (`imageUrl`, không phải URL giả scheme `mock`) · tuyến (label khác `--`) · GPS sai số ≤ 30 m (lớn hơn → trạng thái `poor`) — `AssetAiDetectPage.tsx:36`, `:117`–`:131`, `:204`–`:231`, `:279`–`:281`. Nút «+» ảnh tắt khi đang upload — `:452`. Không có bản nháp trả về → toast «Nhận diện không trả bản nháp.» — `:321`–`:331`.
- HITL: Confirm cần `assetClass` của bản nháp, thiếu → toast lỗi, không gọi API — `AssetAiHitlPage.tsx:167`–`:174`. Kéo ghim chỉ ghi vào `note`, không đổi tọa độ bản nháp — `:151`–`:156`, `:179`–`:181`. Độ tin cậy chỉ hiển thị, không chặn nút — `:274`–`:287`. Hai nút tắt khi `busy` — `:337`, `:349`.
- Điều chỉnh: «Sửa» chỉ mở chi tiết chỉ đọc (web chưa gọi PUT) — `src/pages/WebRmmsAssetAdjust/paths.ts:13`–`:15`. Nút Sửa / Bớt / phân trang tắt khi đang xóa — `AssetAdjustPage.tsx:242`, `:261`, `:306`.
- Form thu thập / nhận diện / HITL có leave guard khi dirty (`useFormLeaveGuard` + nút back shell) — `AssetCollectPage.tsx:85`–`:106`, `AssetAiDetectPage.tsx:79`–`:100`, `AssetAiHitlPage.tsx:65`–`:84`; ba route này thuộc `FORM_PATTERNS` (không làm đích back) — `src/router/appBack.ts:198`–`:200`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block **AssetHubPage**: Header «Tài sản» + Làm mới → (khách) EmptyState + Đăng nhập → Wallet card (eyebrow · tên tuyến · N loại) → Section «Tra cứu» 2 tile → Section «Thu thập» 2 tile → Section «Quản lý» 1 tile → Row nav «Xem bản đồ» → (có Draft) list chờ xác nhận + CTA — `AssetHubPage.tsx:114`–`:349`.

Cây block **AssetKchtPage**: Search → Grid tile (icon SVG + tên) → Empty / Error + Thử lại — `AssetKchtPage.tsx:88`–`:198`.

Cây block **AssetListPage**: Search → List row (tên · loại · mã · tuyến · Km) → Pager; chi tiết: Field list 8 dòng → nút «Xem trên bản đồ» — `AssetListPage.tsx:200`–`:441`.

Cây block **AssetCollectPage**: Banner lỗi → Text tên → Select loại → RouteChainageField → Select tình trạng → GPS card + «Làm mới định vị» → Photo row + «+» → Action bar Hủy / Lưu → LeaveConfirmModal — `AssetCollectPage.tsx:346`–`:660`.

Cây block **AssetAiDetectPage**: Banner lỗi → Ảnh 1 tấm → GPS card → SearchInput tuyến → Select chuyến → Cảnh báo gần đây → Action bar Hủy / Nhận diện.

Cây block **AssetAiHitlPage**: Meta (loại · tuyến · Km · độ tin cậy) → Map + ghim kéo + nút vị trí → Action bar Bỏ qua / Xác nhận vào sổ.

Cây block **AssetAdjustPage**: Search → List row + Sửa / Bớt → Pager → Dialog xác nhận bớt.

Native-only: GPS (thu thập: bắt buộc; nhận diện: sai số ≤ 30 m) · camera / thư viện ảnh (`capture="environment"` — `AssetCollectPage.tsx:595`) · upload ảnh nhận diện (web phải PUT qua BFF vì iPhone không PUT thẳng presign R2 — `assetAi/endpoint.ts:62`) · OS permission camera: `/tai-san/ai` nằm trong `CAMERA_ROUTE_PREFIXES` — `src/shared/device/webDevicePermission.ts:57`–`:65` · bản đồ kéo ghim (HITL). Chưa có offline cho các màn này.

## 6. Bẫy đã biết
Chưa có

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/AssetHubPage.tsx` | `9245a6416ddac28125cf89215cdfd271c7843d59` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/WebRmmsAssetHubLayout.tsx` | `7a249d7de4c8f486d7ddd4a95021fd49f1ebfcbe` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/paths.ts` | `adfbbf22745cd4c4ff263f220df49c50af81bc2f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetHub/lookupStatic.ts` | `b1687d2689855c0221304e930571437ce4f77c3d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetKcht/AssetKchtPage.tsx` | `8f06cfafd589ed6b53445e48940a9d98b3a8200e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetKcht/paths.ts` | `583f9015f0d8945585696ecc73a63a38bde2d856` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetList/AssetListPage.tsx` | `c876dbc3b71421451a1baf011f1f94c60b2ff9e5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetList/paths.ts` | `315f723d14614a5f3bdc8da4ec7273d8dfc62e52` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetList/aliasRedirects.tsx` | `f80129c2a7d56275205d2d2c2b769265697efd9a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetCollect/AssetCollectPage.tsx` | `c43c99acc722143a71cdc3e1c69c8500e16e185d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetCollect/paths.ts` | `252deb2655071520c1f3fdf9d2785c1c030fd1e9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetCollect/aliasRedirects.tsx` | `1686951cd9aa23eccec8d81aca91f0ac0e778296` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAi/AssetAiDetectPage.tsx` | `afeb51fb5c99feec850b3ac09375a02d1c8cd812` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAi/AssetAiHitlPage.tsx` | `e1c9f9349eecc3e0ba4a2d713644667b75fb7020` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAi/paths.ts` | `1f706f5eeb34aa669aff12614b825d7c5799783f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAi/aliasRedirects.tsx` | `17bb88c8a8c5e7e47f5b99f36019142531051a33` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAdjust/AssetAdjustPage.tsx` | `93be7532c21dcb113184bcb080e6878aeebe9add` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAssetAdjust/paths.ts` | `3fedea5ed8cef87196c8c0e023963de57687fff8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetHub/endpoint.ts` | `e89d1b4993244f6b9643a42a919eadc2d3411bd2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetKcht/endpoint.ts` | `28ef71cad86729f139c78bdedd988f8ec86424c8` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetCollect/endpoint.ts` | `897c0aa718777d37439afb0aa8cebbb0a86e68a5` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetAi/endpoint.ts` | `73001217ee983d6e257addfe2b8e3f8565728cf6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetAdjust/endpoint.ts` | `b88c6d53a5e1c626ea9260ea0b95ada5587cdaf2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/assetList/endpoint.ts` (neo `fetchList` · `fetchById`, span 21) | `e48112818a7e38a804f8a2f0150c21df0594862d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo 6 route `tai-san*` · 4 redirect `asset*`, span 3) | `de0ed0f90c70767e98471a61f8d153c430fb1842` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/AssetMenuPage.tsx` (neo `to: '/tai-san'` · `fetchDraftCandidates`) | `827617f6ce5bcb2f8c92c795b98792a1da0f2a5e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsActivity/cellTargetMap.ts` (neo `ASSET_LIST` · `assetAtgt`, span 2) | `ca2985627dd3903b046cbb8762f3e62ba68f31ba` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo back `/tai-san` · form `/tai-san/thu-thap`, span 3) | `43f209e6224a04082ad07d55256fccaeb082e9c2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/cucPublicPaths.ts` (neo `/tai-san` ↔ `/tai-san/kho`) | `ea4298d9d35adc66600ab0486503ba6d4b14b2ad` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo `'/tai-san/ai',`) | `f61a9ee30a08a1e3ea0014cea7249e676e24177f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo `pathname.startsWith('/tai-san')`) | `568f4a4616e4fba9011eed4be6546a8047779853` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Asset/Controllers/RoadAssetsController.cs` | `00e6a69f20555d4fde1a1d9cd3454e5d6078d097` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionAssetCandidatesController.cs` | `e38b1581e9d848079d6d8af6298fcde36cefe061` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionDetectAssetsController.cs` | `df93f1770f527735af09208224a0eb7158c7d445` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/AiVision/Controllers/AiVisionUploadsController.cs` | `1fde11c5ec43a7b2b611b210030a81818a9fafdc` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AssetTypesController.cs` (neo class, span 24) | `b17dbe15f2460fa1390ddefd6722e19172ee35fd` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Integration/Controllers/RoadRoutesController.cs` (neo class, span 33) | `8fd6e9eaa6bd57fdb9306b1f1b1af2a2f0bd2cca` |

watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsAssetHub` (6 file) · `WebRmmsAssetKcht` (9) · `WebRmmsAssetList` (6) · `WebRmmsAssetCollect` (7) · `WebRmmsAssetAi` (8) · `WebRmmsAssetAdjust` (6).

sourceCommit: `Linm.Web.RMMS.Mobile` @ `05f52c85fc38087eb69ee09e3169cc4eae406172` · `Linm.RMMS.WebService` @ `766fc2d7e438d4f7ed143ce6e046b0021f945aba`

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | ✅ | `docs/context/features/web-rmms-asset-hub.md` (màn con có context riêng: `web-rmms-asset-kcht.md` · `web-rmms-asset-list.md` · `web-rmms-asset-collect.md` · `web-rmms-asset-ai.md` · `web-rmms-asset-adjust.md`) |
| L2 Demo | ❌ | — (STATUS: demo N/A) |
| L3 Specs | ✅ | `specs/web-rmms-asset-hub` (status `done`) · prototype `specs/web-rmms-asset-hub/ui/prototype/index.html` · màn con: `specs/web-rmms-asset-{kcht,list,collect,ai,adjust}` |
| L4 Real app | ✅ | `Linm.Web.RMMS.Mobile` — `src/pages/WebRmmsAsset{Hub,Kcht,List,Collect,Ai,Adjust}/` + `src/services/asset{Hub,Kcht,List,Collect,Ai,Adjust}/` |
| L5 State | ✅ | `specs/web-rmms-asset-hub/STATUS.md` · state cục bộ từng page · query `?id=` / `?type=` / `?zone=` |
| L6 API | ✅ | `RoadAssetsController.cs` (`api/v1/asset/road-assets`) · `AssetTypesController.cs` · `RoadRoutesController.cs` (`api/v1/integration/*`) · `AiVisionAssetCandidatesController.cs` · `AiVisionDetectAssetsController.cs` · `AiVisionUploadsController.cs` (`api/v1/ai-vision/*`) |

**Tài liệu:** `docs/context/features/web-rmms-asset-hub.md` · hangMucCode chưa gán (có `docs/tinh-nang/01-asset/` nhưng chưa khớp rõ).
