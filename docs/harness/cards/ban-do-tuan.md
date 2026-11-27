# Harness — Bản đồ tuần (`ban-do-tuan`)

> schemaVersion 2 · updatedAt 2026-11-27T21:27:41Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`main`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-patrol-map` · hạng mục Hợp đồng `04` (Tuần đường / tuần kiểm).

## 1. Tóm tắt
Bản đồ **ca tuần đang chạy** trên web mobile RMMS: ghim các điểm tuần đã ghi và điểm kế tiếp của ca, vẽ hành trình giữa các điểm, và mở màn ghi điểm tuần (kèm vị trí GPS khi bấm «Ghim vị trí hiện tại»).
Người đã đăng nhập dùng; khách chỉ thấy lời mời đăng nhập.

## 2. Màn & route
| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/ban-do-tuan` (`paths.ts` `patrolMap`) — `src/pages/WebRmmsShell/paths.ts:33` · `src/index.tsx:1302` | `PatrolMapPage` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:170`, bọc bởi `WebRmmsPatrolMapLayout` — `src/pages/WebRmmsPatrolMap/WebRmmsPatrolMapLayout.tsx:8` | `VnClipMap` (thư viện map, re-export ở `src/map/gisClipStack.ts:18`) — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:497` · `MapLocateButton` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:505` |
| `/patrol-map` · `/field/map` — `src/index.tsx:1413` · `src/index.tsx:1396` | `PatrolMapAliasRedirect` → chuyển về `/ban-do-tuan`, giữ nguyên query — `src/pages/WebRmmsPatrolMap/aliasRedirects.tsx:6` | — |

Lối vào:
- Cửa «Bản đồ tuần» ở tab Tuần đường — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:203`.
- Chi tiết ca tuần → mở bản đồ kèm `?sessionId=` — `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx:394`.
- Chi tiết giám sát → mở kèm `?lat=&lng=&sessionId=&attId=` — `src/pages/WebRmmsSupervise/SuperviseDetailPage.tsx:127`.

Query màn đọc: **chỉ** `sessionId` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:175`. `lat` · `lng` · `attId` từ màn giám sát chưa thấy được đọc trong `PatrolMapPage.tsx`.

## 3. Luồng dữ liệu
Base FE: `/patrol/sessions` trên mobile BFF (`…/mobile-bff/api/v1`) — `src/services/patrol/endpoint.ts:59`, `:60`. BE route SSOT `api/v1/patrol/sessions` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:15`. Controller mobile BFF chưa thấy trong repo `Linm.RMMS.WebService` (chỉ thấy `web-bff`).

1. Mở màn, **không** có `sessionId` → `GET api/v1/patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=20` — `src/services/patrol/endpoint.ts:237`, gọi ở `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:245`. BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:30`.
2. Lần 1 không có dòng nào → gọi lại `GET …?audience=self&page=1&pageSize=50` (bỏ lọc status) — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:253`. Chọn ca đầu tiên thoả `isLiveActive` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:69`, luật ở `src/pages/WebRmmsMobileA/sessionView.ts:37`.
3. Mở màn **có** `?sessionId=` → `GET api/v1/patrol/sessions/{id}` — `src/services/patrol/endpoint.ts:267`, gọi ở `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:235`. BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:85`. Ca này được dùng luôn, không kiểm `isLiveActive` lúc tải.
4. Có ca → song song `GET …/{id}/check-ins` (`src/services/patrol/endpoint.ts:316`, gọi ở `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:268`, BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:230`) và `GET …/{id}/plan-points` (`src/services/patrol/endpoint.ts:325`, gọi ở `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:269`, BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:245`). Một trong hai lỗi → coi như danh sách rỗng, không báo lỗi — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:268`.
5. Ghép ghim (`buildStops`) — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:96`: đi theo thứ tự `sequence` của điểm kế hoạch; điểm đã có check-in (trùng nhãn hoặc cách < 0.0004 độ) lấy toạ độ check-in và thành «đã ghi»; check-in không khớp điểm nào xếp cuối theo `createdAt`. Số trên ghim theo thứ tự này.
6. Vẽ: ghim số theo trạng thái — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:340`; đường nối các điểm qua `routeAlongRoads` (thư viện map; lời gọi API bên trong chưa thấy trong repo MFE) — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:362`; biểu tượng di chuyển chạy dọc đoạn dài nhất của các điểm đã ghi — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:367`.
7. Lỗi tải ca → xoá ghim, hiện nút «Thử lại», toast — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:273`. Lỗi bản đồ → «Thử lại» tải lại cả trang — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:514`.

State giữa màn: không có store; mọi thứ là state của component (`liveSession`, `pins`, `legend`, `basemap`) — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:182`–`:194`. Sang màn ghi điểm tuần truyền vị trí qua `location.state.handoff` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:220`.

## 4. Quyền & luật nghiệp vụ
- Chưa có access token → không gọi API, hiện lời mời đăng nhập và nút sang `/dang-nhap` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:226`, `:488`. Token đọc ở `src/services/shell/chrome.ts:26`.
- Cửa vào ở tab Tuần đường yêu cầu phiên nhân viên; chưa có thì mở hộp đăng nhập — `src/pages/WebRmmsShell/FieldDoorsPage.tsx:53`, `:203`.
- BE: `audience=self` chỉ giữ ca của chính người gọi (theo user id / mã nhân viên / tên) — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs:2463`. Không nhận diện được người gọi → trả rỗng — `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs:2477`.
- BE: mã quyền `patrol.sessions.read` mới là ghi chú TODO, chưa gắn attribute lên action — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:29`, `:84`, `:229`, `:244`.
- «Ghi điểm tuần» (nút header, nút trên thẻ điểm tiếp theo): chỉ đi tiếp khi có ca và `isLiveActive`; không thì toast «Chưa có ca đang chạy» — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:213`. Nút header khai ở `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:476`.
- Ca **tuần kiểm** (`patrolType` = `Tuần kiểm`) → `/tuan-kiem/{id}/diem-tuan`; còn lại → `/tuan-duong/{id}/diem-tuan` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:217`, đường dẫn ở `src/pages/WebRmmsMobileA/paths.ts:16`, `:26`; hằng số ở `src/services/patrol/types.ts:795`.
- «Ghim vị trí hiện tại»: lấy GPS một lần — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:434`, hàm ở `src/shared/device/webDevicePermission.ts:394`. Có ca đang chạy → sang ghi điểm tuần kèm vị trí; không có ca → sang `/tuan-duong/diem-tuan` (bản nháp) kèm vị trí — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:445`–`:449`, `src/pages/WebRmmsMobileA/paths.ts:18`.
- Bị từ chối quyền vị trí hoặc trình duyệt không hỗ trợ → hộp «Định vị bị tắt»; lỗi khác / hết giờ → toast — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:436`, `:612`. Nút khoá khi đang lấy vị trí — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:547`.
- Toạ độ ngoài khung Việt Nam bị bỏ; nếu đảo lat/lng mà vào khung thì tự đổi lại — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:78`, `:84`.
- Chú giải (Tất cả · Hành trình · Đã ghi điểm tuần · Điểm kế tiếp) lọc ghim và đường; đổi chú giải thì bỏ chọn ghim và căn lại khung nhìn — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:285`, `:598`.
- Nhãn lấy qua `useFormOptions('web-rmms-patrol-map')` + bảng dự phòng — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:172`, `src/pages/WebRmmsPatrolMap/lookupStatic.ts:9`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy). File gốc ghi SSOT native là `PatrolMapScreen.kt` — `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx:2`.

Cây block `PatrolMapPage`:
- TopBar (tiêu đề «Ca đang chạy» + action «Ghi điểm tuần») → Map toàn màn + nút định vị → dock đáy: PinPopup (khi chọn ghim) → thẻ «Điểm tiếp theo» + nút «Ghi điểm tuần» → PrimaryButton «Ghim vị trí hiện tại» (có trạng thái đang tìm) → hàng Chip nền bản đồ (Tiêu chuẩn · Vệ tinh · Toàn tuyến) → hàng Chip chú giải (4 chế độ) → Dialog «Định vị bị tắt».
- Trạng thái khách: lời mời + nút Đăng nhập. Trạng thái lỗi: thanh «Thử lại».

Native-only: GPS một lần + xin quyền vị trí của hệ điều hành (kèm lối mở Cài đặt khi bị từ chối). Camera, offline: chưa thấy trong code màn này.

## 6. Bẫy đã biết
Chưa có (`docs/harness/LEARNINGS.md` chưa tồn tại).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `52f26f415cccd11d938e32017672e367c9e81eea` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×2, 3 dòng) | `47a0ef745bd7a74e359a48795b03755c471e9bb6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPatrolMap/PatrolMapPage.tsx` | `9d037f16f8e26194a85b946e2643c963ae890747` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPatrolMap/WebRmmsPatrolMapLayout.tsx` | `106d4b63c9bfec728006beb94aed6d7905fc7438` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPatrolMap/aliasRedirects.tsx` | `4b38e69e34f16c3683c6931c0a0bbfdec25cf6b2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPatrolMap/paths.ts` | `2a090c7110a0a9ffa3b1a1737d8d4629e8af48d3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsPatrolMap/lookupStatic.ts` | `d437e808eec7c51a2243f3b1e22568b3c72e23e7` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×6, 16 dòng) | `61e02c1b1264685851651991c08bc6c7fdae14af` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/types.ts` (neo ×2, 1 dòng) | `e8411f0e2655f388796600408d061f2488cb9b6d` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/sessionView.ts` (neo ×3, 10 dòng) | `f1fe0283d813274aa89c6811b83b68d8c71bac7b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/paths.ts` (neo ×3, 1 dòng) | `53867d31824a0af46bd67e95c35c33ba6fa7ec03` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/FieldDoorsPage.tsx` (neo ×2, 7 dòng) | `a7f17a04002e2067b59eb55b927c586993599e44` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (neo ×2, 2 dòng) | `d76840465cd33ca3a9e6344c1db9e8bf8556ba52` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsSupervise/SuperviseDetailPage.tsx` (neo ×2, 1 dòng) | `4e4c23021de7fce8872eecc3c52fe1f9a0841d90` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/shell/chrome.ts` (neo ×1, 3 dòng) | `439f85a828d7276cc39c695dc62d4a92937cc046` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo ×1, 30 dòng) | `39a16dc1bace1aafe6cce08dcf0803138ac35170` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/map/gisClipStack.ts` (neo ×3, 1 dòng) | `2e2db843e8d80cd432f418f95513041183211aa0` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×6, 4 dòng) | `ca5fd8fff2730f5fa02d49d66996b1301a98e7ff` |
| `Linm.RMMS.WebService` | `main` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs` (neo ×1, 30 dòng) | `d76ecac6f9c4c0ed3bd034fe9352f896c55db960` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `95c9981db8e6e6d31f9994aa9d43136cf1b1a931` · `Linm.RMMS.WebService` @ `26a7465ea5709c338ac496ee2cb70822912bb285`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsPatrolMap` (7 file)

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-patrol-map.md` |
| L2 Demo | không | — (file gốc ghi `demo_ref=no_demo`) |
| L3 Specs | có | `specs/web-rmms-patrol-map` (status `done`) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsPatrolMap/` |
| L5 State | có | `specs/web-rmms-patrol-map/STATUS.md` · không có store riêng |
| L6 API | có | `Linm.RMMS.WebService` `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-patrol-map.md` · `docs/tinh-nang/04-patrol/` · `ky-hop-bo/2026-11-06-trao-doi-rmms/tinh-nang/04-patrol/` · `rag_index.py feature patrol`
