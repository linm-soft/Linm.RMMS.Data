# Harness — Tuần đường (hub hiện trường) (`tuan-duong`)

> schemaVersion 2 · updatedAt 2026-12-04T16:51:42Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-field` · hạng mục Hợp đồng `04` (Tuần đường / tuần kiểm) · specs `specs/web-rmms-field/` (STATUS `done`, route chuẩn cũ `/web-rmms-field`).
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

> 🆕 **2026-12-22 — Đoạn tuyến đặt tên** (`docs/plan/doan-tuyen-dat-ten/`): danh mục chung `rmms_route_segment_catalog` (BE `api/v1/integration/route-segment-catalog`, màn Integration `/integration/route-segments`). Phân công nhân sự gắn `SegmentCode`; `start-options` trả `segmentCode/segmentName` (đoạn có tên lên trước). Mở ca (`OpenPatrolPage`) + sheet điểm tuần (`CheckInSheet`, chưa có ca) có ô «Đoạn» (`src/pages/shared/segment/SegmentPickerField.tsx`) trên `RouteChainageField`; `POST sessions` gửi `segmentCode` → BE điền tuyến/Km thiếu và chụp `SegmentName` lên ca (`PatrolSessionSegment.ApplyAsync`). Luật 409 không đổi (user + tuyến + loại); ca đang chạy khác đoạn → toast «Đang có ca … — kết ca trước nếu muốn đổi đoạn». Hiển thị «{tên đoạn} — {tuyến}» (`routeWithSegment`) ở hub, chi tiết ca, bản đồ, nhật ký; offline lưu danh sách đoạn ở `FormSeed.segmentOptions`.

## 1. Tóm tắt
Hub Tuần đường `/tuan-duong` của web mobile RMMS: nhân viên tuần đường **mở ca** (tuyến + lý trình + chiều + giờ ca) hoặc **«Bắt đầu ca»** từ tuyến được giao, **ghi điểm tuần** (GPS + cột KM + thời tiết + sự cố + ảnh; offline được; Lưu tự mở ca theo tuyến khi chưa có ca), vào **«Ca đang tuần»** (tab Thao tác · Chi tiết ca), **kết ca / bàn giao / tạm dừng**. Báo cáo: Danh sách sự cố · Nhật ký tuần đường (Mẫu 2, in sổ) · Bản đồ ca. Vai Cục mở `/tuan-duong` bị chuyển sang `/cuc/bao-cao/tuan-duong`.
Cùng component `PatrolHubPage` còn chạy ở `/cuc/tuan/tuan-duong` (`src/index.tsx:1091`) và làm thân tab TĐ của `/cong-tac` (`layout="role-tab"` — xem card `cong-tac`).

## 2. Màn & route
Route khai ở `src/index.tsx:1413`–`:1436` (trong `WebRmmsMobileALayout` — `:1415`); hằng đường dẫn `src/pages/WebRmmsMobileA/paths.ts:2`–`:22`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/tuan-duong` — `src/index.tsx:1419` | `CucReportRedirect mod="road"` → `PatrolHubPage` — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:83` | `StaffSessionsPanel` (tab Nhân sự) — `PatrolHubPage.tsx:420` · `HubManagerBooks kind="road"` — `PatrolHubPage.tsx:573`, `src/pages/WebRmmsMobileA/HubManagerBooks.tsx:36`–`:45` |
| `/tuan-duong/mo-ca` — `src/index.tsx:1422` | `OpenPatrolPage` — `src/pages/WebRmmsMobileA/OpenPatrolPage.tsx:58` | `RouteChainageField mode="span"` — `:300` · `ShiftPicker` — `:353` |
| `/tuan-duong/diem-tuan` (chưa có ca) · `/tuan-duong/:sessionId/diem-tuan` — `src/index.tsx:1423`, `:1434` | `CheckInSheet` (dùng chung TK; nhánh TĐ khi path không chứa `/tuan-kiem/`) — `src/pages/WebRmmsMobileA/CheckInSheet.tsx:446`, `:454` | — |
| `/tuan-duong/:sessionId` — `src/index.tsx:1433` | `PatrolDetailPage` (dùng chung TK) — `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx:237` | tab Thao tác — `:777` · tab Chi tiết ca — `:886` · thanh Kết ca — `:1076` |
| `/tuan-duong/:sessionId/ket-ca` — `src/index.tsx:1435` | `CloseSessionPage` (dùng chung) — `src/pages/WebRmmsMobileD/CloseSessionPage.tsx:43` | — |
| `/tuan-duong/su-co` — `src/index.tsx:1420` | `RoadIncidentsPage` → `IncidentListPage` (view `/van-de`, chỉ đổi tiêu đề + khoá bộ lọc) — `src/pages/WebRmmsRoadIncidents/RoadIncidentsPage.tsx:17`–`:29` | xem card `van-de` |
| `/tuan-duong/nhat-ky-tuan` — `src/index.tsx:1421` | `RoadJournalPage` — `src/pages/WebRmmsRoadJournal/RoadJournalPage.tsx:735` | `CheckInRail` · `JournalStatTiles` · `PatrolOfficialPrintModal` — `:730` |
| `/tuan-duong/ban-do` — `src/index.tsx:1413` (ngoài layout, khai trước `:sessionId`) | `RoadMapPage` (dùng chung `/tuan-kiem/ban-do`) — `src/pages/WebRmmsRoadMap/RoadMapPage.tsx:232` | `RideReplayBar` · `RoadStopCallout` |
| `/tuan-duong/lich-su` · `/tuan-duong/ghi-nhan` — `src/index.tsx:1424`–`:1431` | `RetiredRedirect` → `/tuan-duong/nhat-ky-tuan` · `/tuan-duong/su-co` (giữ query) — `src/router/retiredRoutes.tsx:21`–`:22`, `:28` | — |

Route liên quan (không thuộc card này): sổ quản lý `/tuan-duong/so-sach/ky-tuan-duong` (`SuperviseRoadJournalPage`) — `src/index.tsx:1483`; `/tuan-duong/so-sach/so-truc` — `:1497`; alias `/field/tuan-duong` → hub — `:1359`.

### Hub — nhóm mục (`PatrolHubPage`)
- «Hoạt động tuần đường»: Mở ca — `:350` · Ghi điểm tuần (đọc GPS rồi sang `diem-tuan`) — `:312`–`:338`, `:362` · tab Ca của tôi / Nhân sự quản lý — `:395` · thẻ ca đang tuần (giờ ca, badge, `Điểm tuần n/3`, `Độ phủ %`, thanh tiến độ, Kết ca / Giữ ca qua `ShiftCardStatus`, «Vào ca») — `:434`–`:508` · thẻ «Chưa mở ca» + tín hiệu mạng + danh sách «Tuyến được giao» / «Ca tuần gần đây» với nút «Bắt đầu ca» — `:513`–`:566` · nút «Ghi nhận hư hỏng» → `/phan-anh` — `:370`–`:382`.
- Sổ quản lý (chỉ tab Nhân sự) — `:573`; mục Mẫu 2 · Mẫu 3 · Sổ đã ký · Giám sát điểm tuần · Bản đồ camera · hub Tuần kiểm — `HubManagerBooks.tsx:38`–`:45`.
- «Báo cáo»: Danh sách sự cố (ẩn ở role-tab) — `:577`–`:593` · Nhật ký tuần đường — `:594`.
- «Bản đồ»: `/tuan-duong/ban-do` — `:621`.
- «Khác»: Lưu trữ (số chờ / lỗi đồng bộ, ẩn ở role-tab) — `:636`–`:665` · Thu thập camera — `:666` · Chấm công (ẩn ở role-tab) — `:681` · Giám sát (khi `showSupervise`, ẩn ở role-tab) — `:698`.
- Dialog «Định vị bị tắt» khi GPS bị từ chối / không hỗ trợ — `:718`.

## 3. Luồng dữ liệu
Base FE `/patrol/sessions` qua mobile BFF — `src/services/patrol/endpoint.ts:67`; BE route SSOT `api/v1/patrol/sessions` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:16`.

1. Mở hub → `GET api/v1/patrol/sessions?audience=self&page=1&pageSize=50` (không lọc status/loại; hero = ca đầu tiên `isLiveActive`) — `PatrolHubPage.tsx:153`, `:189` · `endpoint.ts:244`–`:257` · BE `PatrolSessionsController.cs:30`–`:31`. Lỗi mạng → `netState.reportFail` — `PatrolHubPage.tsx:156`.
2. Sau khi tải ca → `GET api/v1/patrol/sessions/start-options` (không truyền `patrolType`; `rememberAssignedRoutes` cho offline) — `PatrolHubPage.tsx:226`–`:244` · `endpoint.ts:261` · BE `PatrolSessionsController.cs:66`.
3. «Bắt đầu ca» trên tuyến được giao → ca đang tuần cùng tuyến thì vào ca đó; không thì đọc actor + GPS → `POST api/v1/patrol/sessions` (`patrolType` Tuần đường, `note` mã hoá GPS) — `PatrolHubPage.tsx:250`–`:298` · `endpoint.ts:279` · BE `PatrolSessionsController.cs:105`–`:126` (409 khi trùng → toast + tải lại — `PatrolHubPage.tsx:301`).
4. Mở ca (form) → `GET sessions?status=Đang tuần&audience=self` để đổi nhãn «Thêm ca» — `OpenPatrolPage.tsx:111`–`:132`; prefill `start-options` khi không phải thêm ca — `:134`–`:160`; Lưu → kiểm trùng cùng người + tuyến (trùng → vào ca cũ) — `:201`–`:221`; GPS — `:225`; `POST api/v1/patrol/sessions` (`note` mã hoá chiều + GPS + km, `shiftStart/End`, `autoEndEnabled`) — `:231`–`:257`; 409 → tìm lại ca — `:268`–`:286`.
5. Ghi điểm tuần — nạp sheet: `GET api/v1/patrol/check-in-policy` — `CheckInSheet.tsx:841` · `endpoint.ts:359`–`:372` (lỗi → mặc định không bắt khớp, 50 m) · BE `PatrolSessionsController.cs:260`. Chưa có ca → `start-options` prefill tuyến + cột KM — `CheckInSheet.tsx:844`–`:862`; có ca → song song `GET sessions/{id}` · `GET sessions/{id}/plan-points` · `GET sessions/{id}/check-ins` — `:864`–`:868` · BE `PatrolSessionsController.cs:85`, `:245`, `:230`. Offline → mở sheet từ seed — `CheckInSheet.tsx:835`.
6. Có GPS fix → `GET api/v1/gis/map/km-resolve?lat=&lng=&sessionId=` gợi ý cột KM — `CheckInSheet.tsx:640` · `src/services/gis/endpoint.ts:276`–`:289` · BE `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisMapController.cs:12`, `:208`.
7. Lưu điểm tuần (online): `GET sessions/{id}` kiểm ca còn chạy — `CheckInSheet.tsx:1330`; chưa có ca / thêm ca → `ensureRoadPatrolSession` (tìm ca cùng người + tuyến, không có thì `POST sessions`) — `CheckInSheet.tsx:1351`–`:1370`, `src/services/patrol/ensureRoadSession.ts:24`–`:83`; rồi `POST api/v1/patrol/sessions/{id}/check-ins` (bỏ `capturedAt` để server đóng dấu giờ; gửi lại giữ `clientRequestId`) — `CheckInSheet.tsx:1400`–`:1401` · `endpoint.ts:375` · BE `PatrolSessionsController.cs:268`–`:269`. Body: GPS, khớp điểm KH, thời tiết, sự cố, xử lý tại chỗ, ảnh + pin, cột KM, `endSession` — `CheckInSheet.tsx:1155`–`:1180`.
8. Lưu điểm tuần (offline / ảnh còn chờ / lỗi mạng giữa chừng) → `offlineQueue.add` với `clientId` cố định; đồng bộ sau sẽ mở ca nếu cần — `CheckInSheet.tsx:1085`–`:1088`, `:1232`–`:1313`, `:1371`–`:1384`, `:1439`–`:1442`.
9. Chi tiết ca → song song `GET sessions/{id}` + `GET sessions/{id}/check-ins`; 403 → toast + quay lại; 404 → màn không tìm thấy — `PatrolDetailPage.tsx:313`–`:349`.
10. Kết ca (thẻ hub, thanh Kết ca của chi tiết) → `PUT api/v1/patrol/sessions/{id}` `status=Hoàn thành` (offline → chặn); «Giữ ca mở» → `PUT … {keepOpen:true}` — `src/pages/shared/shift/useSessionShiftActions.ts:34`–`:76` · `endpoint.ts:292` · BE `PatrolSessionsController.cs:129`–`:130`. Chi tiết ca TĐ gọi trực tiếp (không qua màn `ket-ca`) — `PatrolDetailPage.tsx:414`–`:434`.
11. Màn `ket-ca` → `GET sessions/{id}` + `GET sessions/{id}/journal-lines?open=true&pageSize=100` — `CloseSessionPage.tsx:102`–`:105` · `endpoint.ts:392`–`:401` · BE `PatrolSessionsController.cs:198`–`:199`; Lưu → `PUT sessions/{id}` theo loại (kết ca / bàn giao / tạm dừng) — `CloseSessionPage.tsx:197`–`:227`; xong về `/tuan-duong` — `:234`.
12. Nhật ký tuần đường → song song `GET api/v1/patrol/check-ins?from=&to=&patrolType=Tuần đường&sources=…&sort=asc` (≤ 20 trang × 500) và `GET api/v1/incident/incidents?fromDate=&toDate=` (≤ 20 trang × 500) — `RoadJournalPage.tsx:66`–`:111`, `:398`–`:401` · `endpoint.ts:298`–`:317` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs:13`, `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs:15`. In sổ chính thức (`officialPrintFromCheckIns('road', …)`) — `RoadJournalPage.tsx:438`–`:450`.
13. Bản đồ ca → `?sessionId=` thì `GET sessions/{id}`, không thì `GET sessions?status=Đang tuần&patrolType=Tuần đường&audience=self&pageSize=20`; rồi `GET {id}/check-ins` + `GET sessions?patrolType&fromDate=toDate=hôm nay` + điểm tuần giám sát hôm nay — `RoadMapPage.tsx:268`–`:302`.

State giữa màn: không có store. `location.state {add}` từ hub sang Mở ca — `PatrolHubPage.tsx:247`, `OpenPatrolPage.tsx:60`; `state {handoff: {lat,lng,accuracyM}}` từ hub sang sheet — `PatrolHubPage.tsx:324`–`:331`; `state {resend}` («Sửa và gửi lại» từ Lưu trữ) — `CheckInSheet.tsx:483`–`:485`; seed offline (tuyến được giao, ca đang chạy) — `PatrolHubPage.tsx:233`, `CheckInSheet.tsx:890`; bộ lọc Nhật ký lưu session scope `road-journal-report` — `RoadJournalPage.tsx:378`, `:458`.

## 4. Quyền & luật nghiệp vụ
- Vai Cục: `CucReportRedirect` quyết định **một lần** khi hồ sơ tải xong; hồ sơ rỗng → giữ hub; Cục (v1 `mode==='cuc'`, v2 `role==='cuc'`) → `/cuc/bao-cao/tuan-duong` — `src/pages/WebRmmsCuc/CucReportRedirect.tsx:22`–`:33`, `src/pages/WebRmmsCuc/moduleMenu.ts:134`–`:137`, `:145`. Chỉ bọc route hub, route con không bọc — `src/index.tsx:1418`–`:1419`.
- Giao diện Cục (back về `/cuc/tuan`): v2 luôn, v1 khi path `/cuc/` — `src/services/auth/v2Access.ts:71`–`:73`, `PatrolHubPage.tsx:94`, `:132`.
- Chỉ xem (`readOnly`): v1 path `/cuc/…`, v2 thiếu `rmms-mobile:patrol:open` — `v2Access.ts:43`–`:50`, `PatrolHubPage.tsx:96`. Trên hub, `readOnly` **chỉ** dùng để hiện hàng Giám sát (`showSupervise = readOnly || supervise:read`) — `PatrolHubPage.tsx:115`; nút Mở ca / Ghi điểm tuần **không** bị khoá theo `readOnly` (chưa thấy trong code).
- Tab «Nhân sự quản lý» khi `seesStaff(profile)` (`supervise:read` · `isManager` · `isDeclaredManager` · phạm vi xem hệ thống / tổ chức / khu / văn phòng) và không ở role-tab — `src/pages/WebRmmsCongTac/roleTabs.ts:14`–`:31`, `PatrolHubPage.tsx:97`, `:129`; vai `quan-ly` mặc định tab Nhân sự — `src/pages/WebRmmsMobileA/hubWorkTab.ts:9`–`:11`.
- Chi tiết ca `/tuan-duong/:id`: `camCheckInAccess` → `write` (UI_PERMISSION_OFF hoặc `rmms-mobile:patrol:check-in`) · `view` (`patrol:read` / `supervise:read`) · `block` — `src/pages/WebRmmsMobileA/camCheckInAccess.ts:9`–`:14`, dùng ở `PatrolDetailPage.tsx:245`. Ghi điểm / Kết ca / 2 tile hành động chỉ hiện khi `write` và ca chưa kết — `PatrolDetailPage.tsx:491`–`:492`, `:778`; tab mặc định Thao tác khi ghi được, không thì Chi tiết ca — `:490`. «Giao việc xử lý» khi UI_PERMISSION_OFF hoặc `rmms-mobile:incident:assign` — `:249`, `:865`.
- Sheet điểm tuần: cùng `camCheckInAccess`, nhưng hồ sơ chưa nhận diện + mất mạng + có token → cho ghi (không chặn offline) — `camCheckInAccess.ts:27`–`:48`, `CheckInSheet.tsx:466`–`:482`.
- Mở ca — validate: tuyến bắt buộc — `OpenPatrolPage.tsx:173`; người — `:177`; cột KM từ + đến — `:187`–`:194`; giờ ca hợp lệ — `:195`; nút khoá khi giờ ca lỗi (trừ thiếu) — `:377`. `RouteChainageField required` theo `profile.routeRequired` — `:303`–`:304`. Người = actor mặc định, chỉ đọc — `:101`–`:106`, `:339`. Nhãn «Thêm ca» khi đã có ca TĐ đang tuần — `:111`–`:132`.
- Điểm tuần — bắt buộc: tuyến, cột KM — `CheckInSheet.tsx:142`–`:143`; thời tiết, sự cố — `src/pages/WebRmmsMobileA/checkInFields.ts:16`–`:17`; sự cố `co` → ≥ 1 ảnh — `checkInFields.ts:6`–`:8`, `:18`; «xử lý tại chỗ» → nhập kết quả — `CheckInSheet.tsx:145`. Ảnh đang tải chặn Lưu — `:1091`; policy `requirePlanPointMatch` chặn khi không khớp điểm KH (trừ offline không có điểm KH) — `:1097`.
- Điểm tuần ở tuyến khác tuyến ca đang tuần → hỏi «Thêm ca» (chỉ TĐ) — `CheckInSheet.tsx:1132`–`:1140`.
- Kết ca offline bị chặn (toast) — `useSessionShiftActions.ts:36`–`:38`.
- Màn `ket-ca`: bàn giao bắt buộc người nhận + nội dung; tạm dừng bắt buộc lý do — `CloseSessionPage.tsx:130`–`:132`.
- Danh sách sự cố / Nhật ký / Bản đồ: không có token → `/dang-nhap?next=…` — `RoadIncidentsPage.tsx:26`–`:27`, `RoadJournalPage.tsx:736`, `RoadMapPage.tsx:49`, `:649`. Khoảng ngày Nhật ký ≤ 62 — `RoadJournalPage.tsx:465`–`:467`.
- BE quyền: đọc ca / check-ins / plan-points `rmms-field:patrol-sessions:read | rmms-mobile:patrol:read | supervise:read` — `PatrolSessionsController.cs:30`, `:85`, `:230`, `:245`; tạo / sửa ca và POST check-in `patrol-sessions:write | patrol:open | patrol:check-in` — `:105`, `:129`, `:268`; journal-lines `patrol-sessions:read | journal:read` — `:198`; tra cứu check-ins cùng nhóm đọc — `PatrolCheckInsController.cs:23`; danh sách sự cố `incidents:read | incident:read` — `IncidentsController.cs:25`. `start-options` và `check-in-policy` **chưa thấy** `RequirePermission` trên action — `PatrolSessionsController.cs:66`, `:260`; `km-resolve` chỉ cần JWT (FallbackPolicy) — `GisMapController.cs:10`, `:208`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block:
- `PatrolHubPage`: SectionLabel → cặp nút lớn (Mở ca · Ghi điểm tuần) → SegmentTabs (Ca của tôi · Nhân sự) → thẻ ca đang tuần (meta giờ ca + badge, tuyến · lý trình, điểm tuần / độ phủ, progress, Kết ca / Giữ ca, Vào ca) hoặc skeleton / thẻ «Chưa mở ca» + tín hiệu + danh sách tuyến (Bắt đầu ca) → nút đỏ Ghi nhận hư hỏng → Sổ quản lý (tab Nhân sự) → ListRow Báo cáo ×2 → Bản đồ → Khác (Lưu trữ + badge · Camera · Chấm công · Giám sát) → dialog GPS tắt.
- `OpenPatrolPage`: RouteChainageField (span) → Select Chiều → ô chỉ đọc Người → DatePicker → ShiftPicker (tự kết thúc) → ô chỉ đọc Loại/trạng thái → FormDock (Hủy · Mở ca/Thêm ca) + LeaveConfirm.
- `CheckInSheet`: trạng thái GPS + gợi ý cột KM → tuyến / cột KM → thời tiết → sự cố có/không + xử lý tại chỗ → chụp ảnh (pin vật thể, «có cột Km trong ảnh») → tuỳ chọn kết ca → Lưu → màn đã lưu (xem bản đồ).
- `PatrolDetailPage` (ca TĐ): đầu ca (Mã ca · tuyến · lý trình · badge) → SegmentTabs Thao tác · Chi tiết ca → [Thao tác] hero Ghi điểm tuần + 2 tile (Ghi nhận sự cố · Thu thập camera) → nhóm «Trong ca này» (Sự cố đã ghi · Hành trình bản đồ · Giao việc) → điểm tuần gần nhất; [Chi tiết] thẻ tóm tắt + độ phủ + stats → lưới thông tin → danh sách điểm tuần → thanh đáy Kết ca · Giữ ca mở.
- `CloseSessionPage`: radio Kết ca / Bàn giao / Tạm dừng → người nhận (SearchInput) + nội dung bàn giao + chọn dòng còn mở → lý do tạm dừng → banner lỗi → FormDock.
- `RoadJournalPage`: header Lọc · In → ô thống kê → nhóm theo ngày → hàng ca (rail điểm tuần) + hàng sự cố → sheet lọc → modal in sổ.
- `RoadMapPage`: segment Ca này · Mọi ca hôm nay → bản đồ (hành trình, điểm tuần, ca khác) → thanh phát lại → chú giải → sheet + nút về ca.

Native-only: GPS (Ghi điểm tuần, Bắt đầu ca, Mở ca) — `PatrolHubPage.tsx:275`, `:316`, `OpenPatrolPage.tsx:225` · quyền vị trí OS (dialog khi bị từ chối) — `PatrolHubPage.tsx:319`, `:718` · camera chụp ảnh điểm tuần · offline: hàng đợi điểm tuần + seed tuyến được giao / ca đang chạy + chỉ báo tín hiệu mạng — `CheckInSheet.tsx:1302`, `PatrolHubPage.tsx:62`–`:69` · in sổ Mẫu 2 — `RoadJournalPage.tsx:730` · bản đồ + phát lại hành trình — `RoadMapPage.tsx:232`.

## 6. Bẫy đã biết
Chưa có dòng `[tuan-duong]` trong `docs/harness/LEARNINGS.md`. Dòng chung `[*]`: chưa có. Dòng liên quan:
- [cuc] 2026-12-04 · Chặn vai Cục khỏi hub làm việc phải bọc cả hub hiện trường `/tuan-duong`, `/tuan-kiem` (không chỉ `/cuc/tuan/*`): `appBack.ts` cho màn con (`/tuan-duong/ban-do|su-co`, `/tuan-kiem/ban-do|phat-hien`) back cố định về hub hiện trường; ở v1 `UI_PERMISSION_OFF` tắt `foreignRolePath` nên không có lớp chặn khác (TK-20261203-0002).

Ghi chú từ code:
- `PatrolHubPage` dùng chung cho `/tuan-duong`, `/cuc/tuan/tuan-duong` và tab TĐ của `/cong-tac` (`layout="role-tab"` ẩn nhiều hàng) — sửa phải giữ cả 3 nhánh (`PatrolHubPage.tsx:79`–`:84`).
- `PatrolDetailPage` / `CheckInSheet` / `CloseSessionPage` / `RoadMapPage` dùng chung với Tuần kiểm; nhánh TK nhận diện bằng `pathname.includes('/tuan-kiem/')` (bản đồ: `startsWith('/tuan-kiem')`) — đổi route phải giữ chuỗi này (`PatrolDetailPage.tsx:241`, `CheckInSheet.tsx:454`, `CloseSessionPage.tsx:48`, `RoadMapPage.tsx:234`).
- Kết ca TĐ từ chi tiết gọi `PUT` trực tiếp (`PatrolDetailPage.tsx:422`–`:428`); màn `/tuan-duong/:id/ket-ca` (bàn giao / tạm dừng) được mở từ hub `/dot-tuan` (`src/pages/WebRmmsMobileD/WaveDHubPage.tsx:77`, `src/pages/WebRmmsMobileD/paths.ts:10`) — chưa thấy nút dẫn tới từ hub / chi tiết ca TĐ.
- Hub tải ca không lọc `patrolType` → ca Tuần kiểm đang chạy của cùng người cũng có thể thành hero (`PatrolHubPage.tsx:153`, `:189`).
- `features.json` vẫn liệt kê `/tuan-duong/lich-su`, `/tuan-duong/ghi-nhan` — hai route này nay chỉ redirect (`src/router/retiredRoutes.tsx:8`–`:9`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` | `c4d61db41d883e7cdaa18778d6bbcb6e26531180` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/OpenPatrolPage.tsx` | `60bcd8b9c546a28c396c87e59d0a97ed34ae9db4` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsRoadIncidents/RoadIncidentsPage.tsx` | `17c82282aaa400707a756d88abf5a2b1c15d3aeb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsRoadJournal/RoadJournalPage.tsx` | `dd5dcc61ea7cd7d3149923d3910f32a01299e6e9` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/ensureRoadSession.ts` | `dd9cca74999e29857cef7b4bc82e02a5ccf12682` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×2, 18 dòng) | `c12efe6dd6db343bf9e19d3d31fc6f87e4087c73` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/paths.ts` (neo ×1, 22 dòng) | `221c312be85209fc351fd11c283b772241951192` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/retiredRoutes.tsx` (neo ×1, 2 dòng) | `3205a6beceed991902c7c94c1612a595ba9d2554` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (neo ×5, 22 dòng) | `b09dd8eb76f86f544d8ac21a3b18ad65357b277f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/CheckInSheet.tsx` (neo ×8, 16 dòng) | `e2f0fa3f5f6ed40a66d2882911bd9a1a944bac34` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/checkInFields.ts` (neo ×2, 11 dòng) | `93befd845fdecc0d2e715fcfcf802bdccd834b6f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/camCheckInAccess.ts` (neo ×1, 6 dòng) | `9e14fe7573482655d05fed18e8c79d93355df078` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/shared/shift/useSessionShiftActions.ts` (neo ×1, 27 dòng) | `c5f2768d5f71acb2bb64605cda1c5ed8201ff552` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileD/CloseSessionPage.tsx` (neo ×3, 31 dòng) | `ce3789483c04111b26ac23e013d64d6854a430f6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsRoadMap/RoadMapPage.tsx` (neo ×2, 58 dòng) | `7869c899cb663821364099a815c5505f2d801e63` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×11, 16 dòng) | `907a5544038c99adc6b40695ae30f86647ad63bb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/gis/endpoint.ts` (neo ×2, 14 dòng) | `20f4226581ad20ed49f11d18abaca1af4af5157b` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucReportRedirect.tsx` (neo ×1, 13 dòng) | `d0bbc774415f3c42c0ed0bdb6d7fbfe3e639fd89` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` (neo ×2, 4 dòng) | `a82319a1e9bfdf7e70a60be19abf12d318e0bf4c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/v2Access.ts` (neo ×1, 9 dòng) | `dce779d26ab627b5df940c33e440d78a1e8f0657` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo ×4, 1 dòng) | `18b63ac697e26054440dafabaae99b633029bf82` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCongTac/roleTabs.ts` (neo ×1, 19 dòng) | `16259e49acc5a9e70c9a41b2e229418705b8612e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/hubWorkTab.ts` (neo ×1, 3 dòng) | `ca24f42ab47c24ff7324ab22923650e486402a22` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/HubManagerBooks.tsx` (neo ×1, 11 dòng) | `315702fcd777cb356f19af498b07a9f0549713ef` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×8, 2 dòng) | `96b5326fd10639b7965d29f99a328b925e8283c3` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs` (neo ×2, 2 dòng) | `3894c6960034bf9d3faa3e761221c558690ae888` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Gis/Controllers/GisMapController.cs` (neo ×2, 1 dòng) | `47a7721fde11a1ddddd494f864d1fb81df0ecfbe` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (neo ×2, 1 dòng) | `1f788ccc4e5f1b55999a50554f93b79a1c990e6a` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `3bf605cb8341fb6b71b5d8d8b0d631d0fd23e2bc` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsRoadJournal` (3 file) · `src/pages/WebRmmsRoadIncidents` (2 file). Màn TĐ còn lại nằm trong `src/pages/WebRmmsMobileA/` (dùng chung với Tuần kiểm) và `src/pages/WebRmmsRoadMap/` (dùng chung bản đồ TK) → không khai watchDir, chỉ băm từng file.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-field.md` |
| L2 Demo | không | — (STATUS `demo` = N/A) |
| L3 Specs | có | `specs/web-rmms-field/` (STATUS `done` · po/ui/be/task/implement/qa/review) |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` · `OpenPatrolPage.tsx` · `CheckInSheet.tsx` · `PatrolDetailPage.tsx` · `src/pages/WebRmmsMobileD/CloseSessionPage.tsx` · `src/pages/WebRmmsRoad{Incidents,Journal,Map}/` |
| L5 State | có | `specs/web-rmms-field/STATUS.md` · không có store (`location.state` + seed offline + hàng đợi + bộ lọc session) |
| L6 API | có | `Linm.RMMS.WebService` `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/` · `Domains/Gis/Controllers/GisMapController.cs` · `Domains/Incident/Controllers/IncidentsController.cs` |

**Tài liệu:** `docs/context/features/web-rmms-field.md` · `docs/tinh-nang/04-patrol/` · `ky-hop-bo/2026-11-06-trao-doi-rmms/tinh-nang/04-patrol/` · `rag_index.py feature patrol`
