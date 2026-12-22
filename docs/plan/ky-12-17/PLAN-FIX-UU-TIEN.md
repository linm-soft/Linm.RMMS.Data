# Plan fix ưu tiên — 13 điều kiện Giai đoạn 1 (rà soát 18/12/2026)

> Thuộc plan tổng: [`PLAN-VAN-HANH-3-GIAI-DOAN.md`](PLAN-VAN-HANH-3-GIAI-DOAN.md). File này chỉ gồm các việc phải sửa trước: đợt A (lỗi đã rõ nguyên nhân) và đợt B (lỗi chặn vận hành 01/01/2027).
> Bản Word đối chiếu, tô màu đạt / chưa đạt theo từng ý của báo cáo: `Linm.RMMS.Data/ky-hop-bo/noi-dung-trao-doi/Bao cao van hanh RMMS - ra soat hien trang 2026-12-18 (ban 2).docx`.
> Viết tắt: `M` = `MFE-Source/Linm.Web.RMMS.Mobile/src` · `WS` = `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains` · `T` = `Linm.RMMS.WebService/api/tests/RMMS.Service.Api.Tests`.

## Kết quả rà soát lỗi

Mức xác nhận: **Đã đọc code** = tôi mở đúng dòng và thấy lỗi · **Theo rà tự động** = lượt rà code báo, chưa mở lại từng dòng.

| # | Lỗi | Mục báo cáo | Mức xác nhận | Đợt |
|---|-----|-------------|--------------|-----|
| L1 | Bộ lọc và số đếm «Quá hạn» tính cả việc chưa đến hạn | II.4 | Đã đọc code | A |
| L2 | «Biểu đồ, phân tích» → bấm một Khu ra 404; hai nút «Vận hành», «Hạ tầng» trong trang Khu hỏng cùng kiểu | II.12 | Đã đọc code | A |
| L3 | 21 dòng menu hiện «Tính năng đang phát triển» | II.12 | Theo rà tự động | A |
| L4 | Không có sao lưu định kỳ, không có quy trình khôi phục trong các repo | II.13 | Theo rà tự động | A |
| L5 | Đóng tồn tại không cần ảnh sau xử lý, không cần tuần kiểm xác nhận; quyền đóng chỉ là quyền xem | II.3 | Đã đọc code | B |
| L6 | `POST work-orders/{id}/complete` đưa việc về «xong» bỏ qua ảnh và bước duyệt | II.3 | Đã đọc code (controller) | B |
| L7 | Hai API giao việc kiểm hai bộ quyền khác nhau; tuần kiểm không giao được | II.3 | Theo rà tự động | B |
| L8 | Phạm vi dữ liệu lọc theo người, không theo nhà thầu và đoạn tuyến | II.2 | Theo rà tự động | B |
| L9 | Cờ `UI_PERMISSION_OFF = true` mở mọi nút trên giao diện (14 file dùng) | II.2 | Đã đọc code | B |
| L10 | Hộp thư thông báo liệt kê chung cả công ty, API để ẩn danh | II.4 | Đã đọc code (attribute) | B |
| L11 | Dòng nhật ký, phiếu tuần kiểm và form đang gõ mất khi đóng trình duyệt | II.1 | Theo rà tự động | B |
| L12 | Dòng nhật ký, phiếu tuần kiểm không ghi được khi mất sóng | II.5 | Theo rà tự động | B |
| L13 | Điểm tuần ghi lúc mất sóng sau 0 giờ có thể bị mở thành ca mới | II.5, II.8 | Theo rà tự động | B |

### Lỗi theo «Báo cáo kiểm tra RMMS» (bản 1.178.0, bản dựng 12/12/2026) và báo cáo Khu IV

Nguồn: `ky-hop-bo/noi-dung-trao-doi/Báo cáo kiểm tra RMMS.docx` · `khu iv -Báo cáo Cục RMMS.docx` · `khu II - Sơn góp ý về giao diện RMMS.docx`. Loại: **Code** = lỗi phần mềm · **Dữ liệu** · **Thiết kế** = đúng như code định, cách gọi gây hiểu nhầm.

| # | Lỗi được nêu | Nguyên nhân | Loại | Mức xác nhận | Đợt |
|---|--------------|-------------|------|--------------|-----|
| K1 | Mã ca mang ngày hôm trước khi mở trong 0 – 7 giờ sáng | `PatrolSessionService.NextCodeAsync` (`:1829`) lấy `DateTime.UtcNow.ToString("yyyyMMdd")`. Cùng mẫu ở 21 chỗ sinh mã trong 20 service; ngày kế hoạch ca (`:698`), ngày mở sổ (`:1059`), `PatrolFrequencyPlanService.cs:46`, `ReportService.DemoLive.cs:184-190` cũng cắt ngày theo UTC | Code | Đã đọc code | A5 |
| K2 | Ca 07:45 – 16:00 hiện «mở 00:30» | Hiển thị đi qua `shared/datetime/formatIctDisplay.ts`, đổi đúng sang giờ Việt Nam. Chưa thấy lỗi trong code; có thể là giờ mở thật | Cần xem dữ liệu | Theo rà tự động | Kiểm tra |
| K3 | Ca khung 00:00 – 23:59 | `PatrolShiftRules.cs:54-61` và `ShiftPicker.tsx:19` chỉ kiểm bắt đầu ≠ kết thúc | Code | Theo rà tự động | B10 |
| K4 | Tuần kiểm mang mã «TD-», nhãn «Mã ca» | Tiền tố đặt cứng trong `NextCodeAsync`; nhãn ở `WebRmmsMobileA/lookupStatic.ts` | Code | Đã đọc code (tiền tố) | B10 |
| K5 | Hub «0 vấn đề đang mở», sổ phát hiện 57 tồn | Hai bảng khác nhau: hub đếm `Incidents`, sổ đếm `PatrolFindings`. Bản 1.178 chỉ đếm trong ngày; phần cộng việc tồn (`IssueHub/CarryOverRules.cs`) commit 17/12, chưa phát hành | Thiết kế + Code | Theo rà tự động | A (phát hành) · B8 |
| K6 | «Việc đang xử lý» 1, Thống kê 9 | Hub dùng `VisibleQueryAsync` + ngày; `ReportService.DemoLive.cs:178-193` không lọc phạm vi, không lọc ngày | Code | Theo rà tự động | B8 |
| K7 | Tổng 510, cộng trạng thái 405 | `ReportService.cs:1134-1143` chỉ đếm new / in_progress / done / cancelled; thiếu `awaiting_review`. FE `ReportStatListPage.tsx:160-165` không có thẻ | Code | Theo rà tự động (con số 105: suy đoán) | A6 |
| K8 | Cùng việc, tên trạng thái khác nhau | 6 bảng tên riêng: `WebRmmsPhPlanInfo` (thiếu awaiting_review → «Chưa phân loại»), `WebRmmsWork/workFacts.tsx`, `WebRmmsWork/lookupStatic.ts`, `WebRmmsMntProgress`, `WebRmmsMntLog`, `WebRmmsMntChat`; BE `MapWorkStatus` dùng bộ tên khác | Code | Theo rà tự động | A6 |
| K9 | Nghiệm thu «Đạt» nhưng «Đang nghiệm thu» | `NghiemThuService.cs:413` trạng thái = tiến độ ký; kết quả đặt riêng | Thiết kế | Theo rà tự động | C |
| K10 | Phát hiện quá hạn 68 ngày không nhắc | Không có job nhắc quá hạn cho phát hiện và công việc | Thiếu chức năng | Theo rà tự động | B9 |
| K11 | Kế hoạch tần suất: 50/50 «Thiếu», không cấp đường, nhãn xanh | `RoadRoutes.RoadClass` trống → không tra được định mức → mặc định «thieu» (`PatrolFrequencyPlanService.cs:184-196`). FE gọi `pageSize: 50` không phân trang; nhãn một màu | Dữ liệu + Code | Theo rà tự động | C |
| K12 | Độ phủ (%) không ổn định (Khu IV) | Chưa tính: FE gửi `coveragePercent: 0` khi mở ca (`OpenPatrolPage.tsx:250`), BE chỉ lưu | Code | Theo rà tự động | B11 |
| K13 | Hạt trưởng không xem lại lịch sử ca (Khu IV) | Phạm vi theo tuyến quản lý kèm khoảng thời gian hiệu lực (`PatrolDataScope.cs:172-200`); ca ngoài khoảng bị ẩn | Dữ liệu (suy đoán) | Theo rà tự động | B3 |
| K14 | Giao diện gọi «localhost» | Nhiều địa chỉ dự phòng là localhost. (1) Shell `MFE-CORE/Linm.Web.Navigation/src/hooks/useUserPermissions.ts:585` nối SignalR tới `VITE_AUTH_HUB_URL ?? 'http://localhost:5001'` + `/hubs/permission`, chạy mọi trang sau đăng nhập, lỗi bị nuốt; guard build chỉ kiểm `VITE_API_URL` — **nghi phạm chính, suy đoán** vì chưa xem được biến CI. (2) `M/config/runtimeApiUrl.ts:9, 53` lùi về `localhost:5202`; `.env` có `LINM_RUN_DEV_LOCAL_BUNDLE=1` tắt guard của webpack. (3) Thư viện common bake `localhost:5000/api`, `localhost:9001` vào bundle Mobile vì webpack Mobile không define `VITE_API_URL` / `VITE_PAGE_URL`. (4) BE `appsettings.json:63-64` `Camera:Gateway:PublicHlsBase/PublicWebrtcBase` = localhost, `appsettings.Production.json` không ghi đè; tương tự `AiVision PublicBaseUrl` | Code + cấu hình | (2) đã đọc code · còn lại theo rà tự động | A7 |
| K15 | 14 mục «Chưa có màn hình» | 9 dòng cố định + 3 dòng kế hoạch mỗi Khu đang mở, không có đích (`PlanHubPage.tsx:95,238`, `AcceptHubPage.tsx:50`, `StormHubPage.tsx`, `SafetyHubPage.tsx`, `ReportHubPage.tsx`). Commit `0dc5773` (17/12) mới đổi chữ thành «Tính năng đang phát triển.» | Code | Đã đọc code | A3 |
| K16 | Tuyến trống đầu danh sách · thẻ «Hồ sơ tài sản» hiện «- — -» | Một nguyên nhân: `data-import/Sau-sat-nhap/gov/sets/gov-vn/road_routes.csv:222` có dòng mã «-», tên «-» (bản sao ở `api/src/RMMS.Service.Api/data/import/sets/gov-vn/`). Thẻ lấy dòng tuyến đầu làm tiêu đề (`M/services/assetHub/endpoint.ts:15-20,46-55`) | Dữ liệu | Theo rà tự động | A8 |
| K17 | Bản ghi «test», «mặt đuòng», «Dãi phân cách» | Không có trong code và tệp dữ liệu của các repo → dữ liệu người dùng nhập hoặc danh mục trong DB | Dữ liệu | Đã grep | A8 |
| K18 | Mã nội bộ thay tên | `WebRmmsCucPublic/NetListPage.tsx:244-245`, `NetDetailPage.tsx:111` in thẳng `routeKind` dù có lookup ở `WebRmmsGis/lookupStatic.ts:34-37`. `NghiemThuListPage.tsx:188`, `AcceptDetailPage.tsx:91,133`, `AcceptListPage.tsx:167` in mã tuyến | Code | Theo rà tự động | A9 |
| K19 | Lý trình nhiều kiểu | 6 hàm định dạng (`listChainage.ts`, `kmSpan.ts`, `segmentFormat.ts`, `nghiemThuRules.ts`, `chainageLabel.ts`, `qlData.ts`). Sổ phát hiện `InspectFindingsPage.tsx:85-90` ghép «Km » trước nhãn đã có tên tuyến. Sổ BDTX `MaintenanceBookPage.tsx:18-20` in `KmStart` thô, BE `WorkOrderService.cs:1747` trả số thập phân | Code | Theo rà tự động | A9 · C |
| K20 | Ngày ba kiểu | `<input type="date">` 38 lần / 21 file (hiển thị theo ngôn ngữ máy); `CucInspectListPage.tsx:92` in ISO thô. Có `formatIctDisplay`, chưa có ô ngày dùng chung | Code | Theo rà tự động | C |
| K21 | Màn tài sản: thiếu biểu tượng, ô mở sai đích | `shared/asset/ak32TypeIcon.ts` 36 loại, danh mục BE 45 → 9 loại trống. `cellTargetMap.ts:36` `assetRoad → /mang-luoi`; `:41-42` `assetAtgt`, `assetOther` cùng `/tai-san/ket-cau` không lọc nhóm | Code | Theo rà tự động | C |
| K22 | Tổng tài sản 331.294 / 652.876 · cầu 2, hầm 0 | `GisService.cs:184-221` đếm pin có tọa độ hợp lệ (`GisCoordGate.WhereSurveyed`), loại tài sản thiếu tọa độ. Seed gov-vn 640.124, không có BRIDGE / TUNNEL / CULVERT_X / PAVEMENT. Cầu 3.716 + hầm 35 ở set `cuc-12-2026`, **không nằm trong `DataImport:ImportSets`**. Không tìm thấy nguồn số 652.876 | Dữ liệu + cấu hình | Theo rà tự động | B12 |
| K23 | Gương cầu 83.995 | `Sau-sat-nhap/gov/table-type-map.json:12` gán cả bảng `road_sphere_mirror` (187.378 dòng: giá long môn, cột cần vươn, gương cầu) thành CONVEX_MIRROR | Dữ liệu (map sai) | Theo rà tự động | B12 |
| K24 | Camera 9 / 1 | 9 = `road_assets` loại ITS_CAMERA; bản đồ đọc bảng thiết bị camera, chỉ có CAM-QL1-12 demo | Dữ liệu | Theo rà tự động | C |
| K25 | Nét tuyến đè nhãn địa danh | `GisMapPage.tsx:3611 ensureOverlayLayers`: lớp corridor `:3684` và các lớp sau `addLayer` không có `beforeId` | Code | Theo rà tự động | A9 |
| K26 | «Biểu đồ, phân tích» không biểu đồ · tên Khu hai kiểu · thiếu VP II.1 | `CucZoneBoardPage.tsx:89-99` chỉ liệt kê; lưới 2 cột. «Khu … 1» đặt cứng ở `PlanHubPage.tsx:9-14`, `Activity/lookupStatic.ts:40-43`. VP-II.1 có trong `drvn-org/org_units.csv:31` với `is_legacy_extra=true`, bị lọc ở `CucOfficeCodes.cs:34` | Code + dữ liệu | Theo rà tự động | C |
| K27 | Chưa có giao diện máy tính | Mobile khung cố định 430px. Các MFE desktop (Field, Report, Asset, Gis…) có trong manifest nhưng rmms.vn không có lối dẫn | Thiết kế | Theo rà tự động | Trao đổi |

Lưu ý khi bắt tay sửa: hai repo đang có thay đổi chưa commit đúng vùng này — `WS/Incident/Services/IncidentRecordService.cs`, `T/IncidentCloseReopenTests.cs`, `T/WorkOrderAssignTests.cs`, và `M/pages/WebRmmsWork/{AssignDueBox,AssignFormPage,AssignPartyFields,WorkListPage,lookupStatic,paths}`. Sửa trên nền đó, không reset, không stash.

---

## Đợt A — sửa ngay

### A1 Bộ lọc «Quá hạn» (L1)

- **Nguyên nhân:** `WorkOrderService.cs:137-147` (danh sách) và `:1167-1172` (số đếm) lọc `DueAt < end`, trong đó `end` do `CucDashboardRules.TryListOverdueEnd` trả về là 0 giờ ICT của ngày sau ngày «đến». Bộ lọc mặc định (`WorkListPage.tsx:50-53`) và ô ở hub (`WebRmmsIssueHub/paths.ts` `workOverdue`) đều đặt từ = đến = hôm nay. Kết quả: việc hạn 17:00 hôm nay bị đếm quá hạn từ 0 giờ. Nhãn trên từng thẻ so với giờ hiện tại nên lệch với bộ lọc.
- **Sửa:** mốc so sánh = giá trị nhỏ hơn giữa giờ hiện tại và `end`. Áp cho cả hai chỗ trong `WorkOrderService` và cho `CucDashboardRules.IsOverdue` (cùng cách tính, hiện chưa có nơi gọi ngoài test).
- **Test:** thêm ca vào `T/CucDashboardRulesTests.cs`: việc hạn sau giờ hiện tại, trong ngày «đến» → không quá hạn. Sửa biểu thức soi gương ở `T/CarryOverRulesTests.cs:153`.
- **Không đụng:** FE; cột DB; `PatrolFindingService` (đã so với giờ hiện tại).
- **Xong khi:** lúc 10:00, việc hạn 17:00 hôm nay không nằm trong «Quá hạn» và không cộng vào số đếm; lúc 17:01 thì có. Số đếm ở hub bằng số dòng trong danh sách.

### A2 Lỗi 404 «Biểu đồ, phân tích» (L2)

- **Nguyên nhân:** `M/pages/WebRmmsCuc/paths.ts:7-10` — `cucPaths.khu`, `ops`, `infra` còn ghép tiền tố `CUC_HOME = '/cuc'`. Route `/cuc/*` đã gỡ ngày 05/12; route đang chạy là `/khu/:khuKey`, `/khu/:khuKey/van-hanh`, `/khu/:khuKey/ha-tang/:topic` (`M/index.tsx:837-839`).
- **Sửa:** ba hàm trên dựng đường dẫn `/khu/...`. Nơi gọi không đổi: `CucZoneBoardPage.tsx:87`, `CucKhuPage.tsx:119-120`.
- **Test:** unit test cho ba hàm dựng đường dẫn; bấm tay Báo cáo → Biểu đồ, phân tích → từng Khu → Vận hành → Hạ tầng.
- **Xong khi:** đi hết chuỗi trên bằng tài khoản có quyền xem Khu, không gặp trang «không tìm thấy».

### A3 Ẩn mục chưa có màn hình (L3)

- **Ẩn:** 12 dòng Khu × BDTX/SCĐK/SCĐX ở `/ke-hoach` (`PlanHubPage`) · «Thanh toán» ở `/nghiem-thu` (`AcceptHubPage.tsx:52`) · 4 dòng `/thien-tai` (`StormHubPage.tsx:42-74`) · 2 dòng `/atgt` (`SafetyHubPage.tsx:40,52`) · «Báo cáo định kỳ», «Báo cáo đột xuất» ở `/bao-cao` (`ReportHubPage.tsx:51,60`).
- **Cách:** một cờ cấu hình ẩn dòng không có đích, để bật lại theo giai đoạn. Hub nào ẩn hết dòng (Phòng chống thiên tai, An toàn giao thông) thì ẩn luôn ô ở `/dbvn`.
- **Xong khi:** đi hết các ô từ trang chủ, không còn chữ «Tính năng đang phát triển».

### A4 Sao lưu và khôi phục thử (L4)

- **Bước 0:** xác định DB và kho file production đang chạy ở đâu (`api/railway.toml` cho thấy API chạy Railway; `docs/context/29-ONPREM-SERVER-STT66.md` là máy chủ tại chỗ) và nơi đó đã có sao lưu tự động chưa. Việc tôi chưa kiểm được từ repo.
- **Làm:** job sao lưu hằng ngày DB + kho file, giữ bản ở nơi khác máy chủ chính, có số ngày lưu. Script đặt ở `local-script/`. Viết quy trình khôi phục, khôi phục thử một lần sang DB tạm, ghi thời gian và số bản ghi đối chiếu.
- **Xong khi:** có bản sao lưu của ngày hôm trước và một biên bản khôi phục thử.

### A5 Ngày và mã theo giờ Việt Nam (K1)

- **Sửa:** một hàm dùng chung trả «hôm nay theo ICT» (UTC + 7), thay cho `DateTime.UtcNow` ở mọi chỗ sinh mã có ngày (21 chỗ, 20 service) và ở ngày kế hoạch ca, ngày mở sổ, kế hoạch tần suất, khoảng ngày báo cáo. `CucBoardService.cs:234` đã làm đúng, lấy làm mẫu.
- **Không đụng:** thời điểm lưu DB vẫn UTC (Top 17 #3). Mã đã cấp giữ nguyên.
- **Test:** thời điểm 23:30 UTC ngày 16 (= 06:30 ICT ngày 17) phải ra mã ngày 17 và ngày kế hoạch 17.
- **Xong khi:** mở ca lúc 06:39 giờ Việt Nam, mã ca, ngày trên sổ và mục «hôm nay» đều là ngày hiện tại.

### A6 Một bảng trạng thái công việc, tổng khớp (K7, K8)

- **Sửa:** một lookup trạng thái công việc dùng chung cho 6 màn (5 mã: new, in_progress, awaiting_review, done, cancelled), BE `MapWorkStatus` trả cùng bộ tên. Thống kê thêm thẻ «Chờ đánh giá» và thẻ «Khác» cho giá trị cũ; BE trả thêm hai số đếm.
- **Trước khi sửa:** đếm trên DB 105 lệnh ngoài 4 trạng thái đang hiện là trạng thái gì.
- **Xong khi:** một lệnh hiện cùng một tên trạng thái ở Kế hoạch, Công việc, Thống kê; tổng các thẻ bằng tổng số lệnh.

### A7 Gỡ địa chỉ localhost khỏi bản chính thức (K14)

- **Bước 0:** mở rmms.vn bản chính thức, tab Network lọc «localhost», ghi lại từng lời gọi — hoặc xin Phòng QLBT ảnh. Chưa có bước này thì chưa biết chỗ nào trong bốn chỗ ở K14 là chỗ họ thấy.
- **Cấu hình production:** đặt `VITE_AUTH_HUB_URL` (shell Navigation), `VITE_API_URL` / `VITE_PAGE_URL` cho các MFE của shell (Notification, Home, Dashboard, Admin, Tasks), `Camera__Gateway__PublicHlsBase`, `Camera__Gateway__PublicWebrtcBase`, `AiVision` `PublicBaseUrl`.
- **Code:** `runtimeApiUrl.ts` bản production không lùi về `DEFAULT_MOBILE_BFF`, thiếu cấu hình thì báo lỗi. Webpack Mobile define `VITE_API_URL` / `VITE_PAGE_URL` để thư viện common không bake localhost. Build production dừng khi còn giá trị mặc định localhost.
- **Phạm vi repo:** phần shell nằm ở `D:\MFE-CORE` — repo khác, cần người giữ repo đó sửa. Thư viện common chỉ sửa ở repo common rồi đợi bản registry (Top 17 #10).
- **Xong khi:** mở mọi trang của bản chính thức, tab Network không có lời gọi nào tới localhost.

### A8 Dọn dữ liệu (K16, K17)

- **Tuyến trống:** gỡ dòng mã «-» ở `road_routes.csv:222` (cả bản sao trong API), nhập lại danh mục tuyến (`ReImportCatalogs`). Trước khi gỡ, kiểm 29.458 tài sản đang gắn mã tuyến `CT.DANANG-QUANGNGAI` của dòng đó không bị mồ côi. Thẻ «Hồ sơ tài sản» đổi sang hiện số liệu thật.
- **«test» và chính tả:** truy vấn DB production liệt kê bản ghi «test», chuỗi «đuòng», «Dãi phân cách». Gửi danh sách cho Phòng QLBT xác nhận. Gỡ mềm (`IsActive = false`), sửa chính tả bằng script ở `local-script/`.
- **Không làm:** xóa cứng; gỡ khi chưa có xác nhận.
- **Xong khi:** danh sách tuyến không còn dòng trống, thẻ «Hồ sơ tài sản» không hiện «- — -», sổ phát hiện không còn dòng «test».

### A9 Hiển thị: tên thay mã, lý trình hai sổ, nhãn bản đồ (K18, K19, K25)

- **Tên thay mã:** `NetListPage`, `NetDetailPage` dùng lookup `routeKind.*` đã có. API nghiệm thu trả thêm tên tuyến; ba màn danh sách, chi tiết in tên.
- **Lý trình:** `InspectFindingsPage.tsx:85-90` bỏ tiền tố «Km » khi nhãn đã có; `MaintenanceBookPage.tsx:18-20` dùng `chainageSpanText`. Gộp 6 hàm định dạng về một là việc đợt C.
- **Bản đồ:** các lớp tuyến `addLayer` với `beforeId` là lớp nhãn (symbol) đầu tiên của bản đồ nền.
- **Xong khi:** danh sách tuyến, phiếu nghiệm thu không còn mã dạng `QUOC_LO`, `CT.…`; hai sổ in «Km 123 + 600m»; nhãn Đà Nẵng, TP. Hồ Chí Minh đọc được trên bản đồ mạng lưới.

---

## Đợt B — chặn vận hành 01/01/2027

### B1 Chặn đóng khi chưa đủ ảnh và xác nhận (L5, L6)

- **Hiện tại:** `IncidentRecordService.CloseAsync` chỉ kiểm không còn việc mở. Tồn tại không có việc nào vẫn đóng được. `IncidentsController.cs:209-210` cho đóng và `:232-233` cho mở lại chỉ với quyền `incident:read`. `WorkOrdersController.cs:233-234` `POST /complete` đặt «xong» không qua `finish` (bắt ảnh) và `review` (tuần kiểm Đạt).
- **Sửa:**
  1. `CloseAsync`: chỉ đóng khi có ít nhất một việc đã qua `review` = Đạt và việc đó có ảnh sau xử lý. Thông báo từ chối nêu thiếu gì.
  2. Đóng và mở lại cần mã quyền riêng, không dùng quyền xem.
  3. `POST /complete`: bỏ khỏi luồng tồn tại BDTX (việc có `IncidentId` phải đi `finish` → `review`).
  4. App: nút «Đóng» chỉ hiện khi đủ điều kiện; chưa đủ thì hiện bước còn thiếu.
- **Cần chốt:** tồn tại xử lý ngay tại chỗ, không giao việc (ví dụ tuần đường tự dọn chướng ngại) thì đóng thế nào. Đề xuất: người ghi bổ sung ảnh sau xử lý, tuần kiểm xác nhận trên chính phiếu.
- **Test:** mở rộng `T/IncidentCloseReopenTests.cs` (file đang có thay đổi dở).
- **Xong khi:** đóng trước bước tuần kiểm xác nhận bị từ chối; đủ ảnh + xác nhận thì đóng được và lịch sử ghi ai xác nhận.

### B2 Quyền giao việc một cửa (L7)

- **Hiện tại:** `incidents/{id}/assign` cần `incident:assign` (chỉ MANAGER-RMMS, ADMIN). `work-orders … assign` cần `work-orders:write` | `work:complete` | `work:book`. Tuần đường qua được cổng sau, quản lý có thể không; tuần kiểm không qua cổng nào.
- **Sửa:** cả hai API dùng `incident:assign`. Gói quyền `API-CORE/Linm.Platform.Authentication/data/navigation/sets/rmms-mobile/package_permissions.csv`: cấp `incident:assign` và `supervise:read` cho RMMS-TUAN-KIEM; giữ cho MANAGER-RMMS (lãnh đạo Văn phòng, Khu).
- **Xong khi:** tài khoản tuần kiểm, lãnh đạo Văn phòng, Khu giao được việc từ một tồn tại; tài khoản tuần đường không giao được.

### B3 Phạm vi theo đơn vị và đoạn tuyến (L8)

- **Hiện tại:** `WS/Patrol/Services/PatrolDataScope.cs` (`WhereVisibleIncidents` `:213-238`, bộ lọc `:1188-1235`) và `WorkOrderService.cs:1291-1400` lọc theo danh sách người. Quan hệ nhà thầu → Văn phòng (`PartnerUnit.VpOrgCode`) và đoạn tuyến giao cho đối tác (`OrgRouteScopeSegment`) có trong danh mục nhưng code phạm vi không đọc.
- **Sửa:** thêm điều kiện đơn vị + đoạn tuyến cho ca tuần, tồn tại/sự cố, công việc khi người gọi không thuộc diện xem toàn hệ thống. Văn phòng thấy nhà thầu qua `VpOrgCode`. Trưởng nhóm thôi thấy việc chưa giao ngoài đơn vị mình.
- **Dữ liệu đi kèm:** rà `VpOrgCode` của nhà thầu và đoạn tuyến đã giao cho 04 Khu trước khi bật.
- **Chưa gồm:** cấp Hạt (đợt D, cần danh sách Hạt từ các Khu).
- **Xong khi:** nhà thầu A không mở được ca, tồn tại, việc của nhà thầu B cùng Khu; Văn phòng phụ trách cả hai thấy cả hai.

### B4 Tắt cờ mở quyền giao diện (L9) — sau B2, B3

- **Hiện tại:** `M/services/auth/uiPermission.ts:6` `UI_PERMISSION_OFF = true`, 14 file đọc cờ này.
- **Sửa:** đặt `false`. Trước đó chạy từng vai (tuần đường, tuần kiểm, quản lý, quản trị) qua các màn để bổ sung mã quyền còn thiếu trong gói; nếu không người dùng mất màn đang dùng.
- **Xong khi:** mỗi vai chỉ thấy nút mình được làm, và mọi nút thấy được đều bấm không bị API từ chối.

### B5 Hộp thư thông báo theo người nhận (L10)

- **Hiện tại:** `WS/Notification/Services/NotificationInboxService.cs` liệt kê theo công ty; cờ đã đọc dùng chung; `NotificationInboxController.cs:25` và `NotificationOverviewController.cs:25` để `[AllowAnonymous]`.
- **Sửa:** lọc theo người nhận, đã đọc theo từng người, bỏ ẩn danh. Cần migration `Schema_*` nếu thêm cột người nhận / bảng đã đọc.
- **Xong khi:** hai tài khoản khác đơn vị không thấy thông báo của nhau; một người đánh dấu đã đọc không ảnh hưởng người khác.

### B6 Lưu nháp form (L11)

- **Hiện tại:** chỉ `IncidentCreatePage.tsx:231-301` ghi nháp vào `sessionStorage` để quay về từ màn chụp.
- **Sửa:** một tiện ích nháp dùng chung, khóa theo user + form + bản ghi, ghi `localStorage` khi gõ, hỏi khôi phục khi mở lại, xóa khi lưu xong. Áp cho phiếu tồn tại/sự cố, dòng nhật ký, giao việc, phiếu tuần kiểm. Ảnh đã chụp giữ ở IndexedDB như hàng đợi đang làm.
- **Xong khi:** gõ dở từng form, tắt hẳn trình duyệt, mở lại, nội dung và ảnh còn.

### B7 Hàng đợi mất sóng cho nhật ký và phiếu tuần kiểm (L12, L13)

- **Hiện tại:** `M/services/offlineQueue/types.ts:42` chỉ có điểm tuần và tồn tại/sự cố. `InspectDutyPage.tsx:185`, `InspectJournalLinePage.tsx:150`, `JournalFormPage` gọi thẳng API. `syncBind.ts:317-328` gom điểm tuần theo ngày.
- **Sửa:** thêm hai loại mục vào hàng đợi, có `clientRequestId` chống trùng phía server như điểm tuần. Gom theo ca đang mở thay vì theo ngày. Lưu giờ chụp của từng ảnh. Trước khi xóa hàng đợi của user trước trên cùng máy (`ownerCleanup.ts`), báo số bản ghi chưa gửi.
- **Xong khi:** tắt mạng, ghi 1 điểm tuần, 1 tồn tại, 1 dòng nhật ký, 1 phiếu tuần kiểm kèm ảnh trong một ca qua 0 giờ; bật mạng, cả bốn lên server một lần, cùng một ca, giờ và tọa độ là lúc ghi.

### B8 Số liệu giữa các màn hình khớp nhau (K5, K6)

- **Sửa:** `ReportService` (thống kê bảo trì) dùng cùng `VisibleQueryAsync` và cùng quy ước ngày với danh sách công việc. Hub «Vấn đề và công việc» thêm ô «Phát hiện tuần kiểm chưa xử lý» đọc sổ phát hiện, để người dùng không so số vấn đề với số phát hiện.
- **Xong khi:** cùng một tài khoản, cùng khoảng ngày: số «đang làm» ở hub, danh sách công việc và Thống kê bằng nhau.

### B9 Nhắc việc quá hạn (K10)

- **Sửa:** job hằng ngày quét phát hiện và công việc có `DueAt` đã qua: báo người được giao; quá ngưỡng ngày thì báo cấp quản lý. Dùng kênh thông báo theo người đã có (`PlatformChatHooks`). Ngưỡng là cấu hình.
- **Xong khi:** một việc quá hạn sinh thông báo cho người được giao ngay ngày đầu, và cho quản lý sau ngưỡng.

### B10 Luật ca và mã đợt tuần kiểm (K3, K4)

- **Sửa:** `PatrolShiftRules.ValidateForCreate` và `ShiftPicker` thêm độ dài ca tối đa (đề xuất 12 giờ, cần Phòng QLBT chốt). Đợt tuần kiểm dùng tiền tố `TK-`, nhãn «Mã đợt».
- **Xong khi:** tạo ca 00:00 – 23:59 bị từ chối; đợt tuần kiểm mới có mã `TK-…`.

### B11 Độ phủ tuần đường (K12)

- **Sửa:** tính trên máy chủ từ lý trình các điểm tuần so với đoạn được giao; bỏ việc nhận số từ ứng dụng. Chưa xong thì ẩn chỉ số, không hiện số 0.
- **Xong khi:** ca có điểm tuần rải hết đoạn ra 100%, ca chỉ có điểm đầu ra gần 0%, mở lại ca số không đổi.

### B12 Số liệu tài sản (K22, K23)

- **Cầu, hầm:** thêm set `cuc-12-2026` (3.716 cầu, 35 hầm) vào `DataImport:ImportSets` ở `appsettings.json:71` và `appsettings.Production.json:31`, chạy import. Kiểm trước vì sao set này chưa bật — có thể là chủ ý.
- **Gương cầu:** tách bảng `road_sphere_mirror` theo cột loại tài sản trong `table-type-map.json` (giá long môn, cột cần vươn, gương cầu), nhập lại. Số gương cầu sau khi tách phải được đối chiếu với một Khu.
- **Tổng số:** màn tổng hợp hiện thêm «chưa có tọa độ: N» để tổng khớp với số bản ghi đã nạp.
- **Gửi Cục:** bản giải trình: 331.294 là tài sản có tọa độ hợp lệ; đã nạp 640.124 + 3.751; con số 652.876 trong Công văn chưa tìm thấy nguồn trong hồ sơ dữ liệu — cần người lập Công văn xác nhận cách tính trước khi trả lời.
- **Xong khi:** danh mục cầu, hầm có dữ liệu; số gương cầu không còn gần bằng số biển báo; tổng trên thẻ = có tọa độ + chưa có tọa độ.

---

## Thứ tự và phụ thuộc

```
A1, A2, A3, A5, A6, A9 ► phát hành ngay · ghi vào danh mục lỗi đã sửa gửi Cục
A7 (bước 0: ghi lời gọi lỗi)  A8 (chờ Phòng QLBT xác nhận danh sách)
B8 ─► B9      B10      B11      B12
A4 (bước 0 trước)
B1 ─┐
B2 ─┼─► B4 tắt UI_PERMISSION_OFF
B3 ─┘
B5
B6 ─► B7   (chung vùng lưu trữ trên máy)
```

Kiểm chứng trước khi báo xong: `dotnet build` + test của `RMMS.Service.Api.Tests` cho phần API; `yarn build` cho MFE. Thay đổi bảng theo `dotnet ef migrations add Schema_*`. Không rebuild docker trừ khi có migration.

## Không nằm trong file này

Đợt C và D của plan tổng: tách Tồn tại / Sự cố, cây chức năng 2.0, vị trí trái/phải, mẫu in và ký khi kết ca, cấp Hạt, Km354A, thông báo đẩy, ảnh thư viện, danh mục BDTX trong DB. Các việc không phải code (cấu hình thiết bị tối thiểu, tài liệu, tập huấn, đầu mối, hồ sơ cấp độ) cũng ở plan tổng.
