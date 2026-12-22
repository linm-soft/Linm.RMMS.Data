# Plan Tuần đường – Tuần kiểm: sửa hết phản ánh trước, rồi làm đủ tính năng

Ngày lập: 2026-12-20 · Trạng thái: **chờ duyệt** · Phạm vi: web mobile `Linm.Web.RMMS.Mobile` + API `Linm.RMMS.WebService`.
Phần giao diện (phân tích màn, bảng luồng trạng thái, danh sách khung prototype): [`ux-design.md`](ux-design.md).

Viết tắt: `M` = `MFE-Source/Linm.Web.RMMS.Mobile/src` · `WS` = `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains` · TĐ = tuần đường · TK = tuần kiểm · «Lỗi n» = số thứ tự trong «Danh mục lỗi cần khắc phục RMMS» (56 lỗi).

## 1. Nguồn

| Nguồn | Dùng làm gì |
|---|---|
| `ky-hop-bo/yeu-cau-khac-phuc/Danh muc loi can khac phuc RMMS.docx` (56 lỗi) + `887. Phụ lục Báo cáo kiểm tra RMMS.docx` | Danh sách phải sửa. 45/56 lỗi chạm TĐ – TK (bảng §3). |
| `yc-chi-tiet/` — Khu I (VIDIFI, cao tốc Km351 – Km387), Khu II (góp ý giao diện), Khu IV | Yêu cầu chi tiết: nhóm nội dung, sự cố TCCS 16, mẫu in nhật ký, bảng 4 cấp, chuông báo. |
| `new-lay-out-2.0/app-khu-2/HDSD_QLBTK2_Tap4_…v20_2.docx` (app riêng của Khu II, khuqldb2.vn) | Tham chiếu luồng đã chạy thật ở một Khu (§2). Không phải yêu cầu của Cục. |
| `new-lay-out-2.0/PLAN.md` (L1–L10, N0–N12) · `docs/plan/ky-12-17/PLAN-FIX-UU-TIEN.md` (A1–A9, B1–B12) | Plan đã có. File này gom phần TĐ – TK của hai plan đó, thêm yêu cầu chi tiết của các Khu. Mã B* giữ nguyên để khỏi lệch. |
| Code hai repo, HEAD mobile `36d554b`, API `9e5d775` (18/12) | Nguyên nhân từng lỗi. Số dòng lấy ở HEAD này. |

**Mức tin cậy.** Phần lớn nguyên nhân lấy từ lượt rà code tự động 19/12; tôi chỉ tự mở lại code cho: cảnh báo rời màn, cảnh báo đăng xuất, màn Lưu trữ, trạng thái phát hiện (`PatrolFindingService.cs:424,544,582,608`), và việc chưa có gia hạn / đôn đốc / cờ khẩn cấp / ca nhiều đoạn (grep 20/12, không có kết quả). Mỗi task có bước đầu là mở lại đúng dòng trước khi sửa. Chưa chạy build hay test nào cho plan này.

**Đang có thay đổi chưa commit** ở cả hai repo (API 37 file, mobile 58 file), gồm migration `Schema_ChainagePostSuffix` (lý trình có chữ, Lỗi 31) và ô ngày dùng chung `shared/datetime/DateInput.tsx`. Mọi task làm trên nền đó; không reset, không stash, không tách nhánh.

## 2. Tham chiếu app Khu II — lấy gì, chưa lấy gì

| Điểm của app Khu II | RMMS hiện có | Đề xuất |
|---|---|---|
| Một loại bản ghi «tồn tại» có số hiệu, 10 trạng thái do máy chủ giữ | Hai bảng: `Incidents` (new / in_progress / completed) và `PatrolFindings` (phat-hien / da-giao / cho-kiem-tra / xong), cộng `WorkOrders` 5 trạng thái | Pha 2, N4. Cần quyết định D2. |
| Hạn khắc phục theo hạng mục Mẫu số 05 PL III TT 72/2025, tách nhóm A (quốc lộ) / B (cao tốc), có mùa mưa | Hạn do người giao chọn | Pha 2, N4. Cần Cục xác nhận danh mục (D3). |
| Khẩn cấp → cảnh báo ngay 4 cấp, hạn ≤ 24 giờ; nút BÁO KHẨN trong ca | Không có cờ khẩn cấp, không leo thang | Pha 2, N3. |
| Ba cấp xử lý: nhà thầu / Văn phòng / Phòng QLBT – Khu; quá hạn > 24 giờ báo cấp trên | 3 hook thông báo, không có job nhắc | Nhắc quá hạn làm ở pha 1 (F3.8); leo thang theo cấp ở N4. |
| Xin gia hạn (bắt chọn nhóm lý do), duyệt gia hạn, đôn đốc, chỉ đạo | Chưa có | Pha 2, N4. |
| Gỡ tồn tại quá hạn kèm ghi lỗi, cộng vào chấm điểm tháng | Chưa có | **Chưa lấy.** Quy định trừ điểm là của Khu II (quyết định 19/11/2026). Cần Cục quyết (D5). |
| Ghi trong ca theo 13 nhóm nội dung, mỗi nhóm có danh sách quan sát gắn sẵn hạng mục | Điểm tuần + phiếu «sự cố» chọn trong 45 loại tài sản | Pha 2, N2. Khu I đề nghị 6 nhóm khác (D1). |
| Một ca nhiều đoạn (tối đa 50), mỗi dòng tự nhận đoạn theo lý trình | Một ca một tuyến; tuyến khác phải «Thêm ca» | Pha 2, N13. |
| Kết thúc ca → Chốt nhật ký → lãnh đạo Hạt ghi ý kiến và ký; ghi bổ sung trong 7 ngày có lý do | Kết ca; ký sổ làm ở màn giám sát riêng | Pha 2, N2. |
| Chỉ vai thật mở ca / phiên; cấp Khu, Phòng chỉ xem, có khung giải thích | Hub không khóa «Mở ca» theo quyền (`PatrolHubPage.tsx:115`) | Pha 1, F2.7. |
| Ca thử, phiên thử: nhãn THỬ, không tính số liệu, tự xóa được | Không có; dữ liệu «test» lẫn vào sổ thật (K17) | Pha 2, N14. |
| Nhãn «Ngoại tuyến – n chờ gửi» ngay đầu màn | Số chờ gửi nằm trong Khác › Lưu trữ | Pha 1, F1.6. |
| Sổ BDTX Mẫu 08 nhập tay + kế hoạch BDTX tuần / tháng / quý | Sổ tự dựng từ việc xong của tồn tại BDTX | Pha 1 F5.5 (lấy từ Công việc), pha 2 N16 (kế hoạch). |
| Tổng hợp tuần đường theo đoạn, theo người, ngày thiếu ca, xuất xlsx | Giám sát theo ca, không có bảng tổng hợp kỳ | Pha 2, N1. |
| Nhập bằng giọng nói, tối đa 12 ảnh, ghi vết GPS 30 giây | 4 ảnh, không giọng nói | Chưa đưa vào plan; ghi ở §7. |

## 3. 56 lỗi — lỗi nào thuộc plan này

| Nhóm | Lỗi | Task |
|---|---|---|
| Mất dữ liệu, đồng bộ | 1, 2, 36 | F1.1 – F1.7 |
| | 3 (mất dữ liệu Sổ BDTX) | F1.8 — chưa rõ nguyên nhân, cần Khu I cho tài khoản và ngày |
| Không thấy dữ liệu | 4, 5, 6, 10, 13, 45 | F2.1, F2.2, F2.8, F3.9 |
| | 7 (ghi trùng) · 8 (ca không tự kết) | F4.8 · F4.7 |
| Phân quyền | 11, 12, 16 | F2.3, F2.4, F2.5, F2.6 |
| | 15 (một máy nhiều tài khoản) | N17 |
| Giao việc, thông báo | 17, 18, 19, 22 | F3.1 – F3.4 |
| | 20 (chậm, không ổn định) · 34 | F3.10 — cần đo trước |
| | 21, 53 · 23 · 24 | F3.7, F3.8 · F0.1 (đã sửa 12/12) · F3.5 |
| Định vị, lý trình, ảnh | 25, 26, 28, 29, 30, 31, 32, 33 | F4.1, F1.4, F4.6, F4.5, F4.4, F0.2, F4.2, F4.3 |
| Sổ sách | 37, 38, 39, 41 | F5.1 – F5.6 |
| | 40 (sổ tuần hầm) | N5 — chờ mẫu sổ |
| Thiếu chức năng | 46 (TCCS 16) · 47 (khai báo nghỉ) | N3 · N15 |
| Danh mục, thuật ngữ | 49 · 50 · 51 | N2 + N18 · F6.1 · L4 – L7 |
| Kiểm tra trực tiếp | 55 | F0.1 (đã sửa, chưa phát hành) |

Ngoài plan này (đã có ở `PLAN-FIX-UU-TIEN.md` hoặc là dữ liệu): 9, 14, 54 (tài khoản, tổ chức — nhưng là điều kiện của F2, xem F0.3), 27, 35, 42, 43, 44, 48, 52, 56.

---

## 4. Pha 1 — sửa phản ánh trên tính năng đang có

Không đổi mô hình dữ liệu lớn, không thêm khái niệm mới. Thứ tự đợt = thứ tự làm.

### F0 — Phát hành cái đã sửa, dọn điều kiện

| # | Việc | Ghi chú |
|---|---|---|
| F0.1 | Phát hành bản đã có trong code từ 12 – 18/12: bộ lọc «Quá hạn» (Lỗi 55), 404 trang Khu (52), ngày và mã ca theo giờ Việt Nam, một bảng trạng thái công việc, cộng việc tồn sang ngày mới, «Sửa hạn» khi giao việc (23) | Chưa có bản nào trong số này lên rmms.vn. Trước khi phát hành: `dotnet build` + test API, `yarn build`. |
| F0.2 | Hoàn tất phần đang dở trong working tree: lý trình có chữ Km354A (31), ô ngày dùng chung | Có migration → lần này phải rebuild docker. |
| F0.3 | Dữ liệu tài khoản: VECS về VP QLĐB I.2 (9); thêm chức danh «Lãnh đạo Khu» (54); thông tin đơn vị Khu IV (14); VP II.1, II.6 đang bị cờ `is_legacy_extra` | Không sửa thì F2 đúng code vẫn sai kết quả. Cần danh sách từ 4 Khu (§8). |

### F1 — Không mất dữ liệu (Lỗi 1, 2, 3, 26, 29, 36)

Phân loại đã chốt 20/12: chưa bấm Lưu mà đã có cảnh báo, hoặc đổi tài khoản sau cảnh báo → không tính lỗi phần mềm; trả lời kèm link HDSD. Các việc dưới đây là phần còn lại.

| # | Việc | Hiện trạng | Xong khi |
|---|---|---|---|
| F1.1 | Thêm hỏi «rời màn?» cho 3 màn tuần kiểm còn thiếu | `InspectDutyPage`, `InspectJournalLinePage`, `InspectBookPage` không có `useLeaveConfirm`; các màn TĐ đã có. Cùng thiếu: `MaintenanceBookPage`, `MntProgressPage` | Gõ dở, bấm Back ở 5 màn đều được hỏi. |
| F1.2 | Nháp form dùng chung (B6) | Chỉ `IncidentCreatePage` giữ nháp, và ở `sessionStorage` | Gõ dở phiếu tồn tại, dòng nhật ký, việc tuần kiểm, dòng sổ, giao việc → tắt hẳn trình duyệt → mở lại còn chữ và ảnh. |
| F1.3 | Hàng đợi mất sóng cho dòng nhật ký TĐ, việc tuần kiểm, dòng sổ TK (B7) | `M/services/offlineQueue/types.ts:42` chỉ có điểm tuần và tồn tại. `syncBind.ts:317-326` gom theo ngày → ca qua 0 giờ bị tách | Tắt mạng, ghi đủ 4 loại trong một ca qua 0 giờ; có mạng lại, tất cả lên đúng ca đó. |
| F1.4 | Thay «API request failed» bằng thông báo tiếng Việt nói rõ lý do (26) | 19 màn in thẳng `err.message`, trong đó `OpenPatrolPage:267`, `OpenInspectPage:271`, `InspectDutyPage:207`, `InspectJournalLinePage:105,174`, `InspectBookPage:195`, `InspectHubPage:132` | Bốn trường hợp có câu riêng: mất mạng (đã lưu vào máy), hết phiên, không có quyền, lỗi máy chủ (kèm «Thử lại»). |
| F1.5 | Cấp quyền camera không làm mất form | `M/shared/device/webDevicePermission.ts:158-162,269-272` tải lại trang sau khi cấp quyền | Cấp quyền giữa lúc ghi, nội dung đã gõ còn nguyên (dựa F1.2). |
| F1.6 | Nhãn «n bản ghi chờ gửi» ở đầu hub TĐ, hub TK và trong ca | Số này chỉ hiện ở Khác › Lưu trữ (`PatrolHubPage.tsx:636-665`) | Mất sóng ghi 1 điểm tuần → nhãn hiện ở cả ba chỗ, bấm vào mở Lưu trữ. |
| F1.7 | HDSD mục «Lưu, đồng bộ, đổi tài khoản»; gắn link ở màn Lưu trữ và hộp cảnh báo đăng xuất | HDSD hiện chưa có mục này | Văn bản trả lời lỗi thao tác trỏ được tới một link cụ thể. |
| F1.8 | Điều tra Lỗi 3 | Chưa tái hiện được, chưa tìm thấy đường mất dữ liệu trong code | Có kết luận: lỗi phần mềm, phạm vi xem (F2.2) hay thao tác. |

### F2 — Thấy đúng dữ liệu, đúng quyền (Lỗi 4, 5, 10, 11, 12, 13, 16, 45)

| # | Việc | Hiện trạng | Xong khi |
|---|---|---|---|
| F2.1 | Cờ quản lý không bị import ghi đè | Quản lý chỉ thấy cấp dưới khi `IsDeclaredManager` + chữ phạm vi khớp (`DataScopeRules.cs:52-58`, `PatrolDataScope.cs:436-438,553-575`). `AppUserCatalogHandler.cs:250-273` không đặt cờ và ghi đè chỉnh tay mỗi lần tăng `importVersion` | Hạt trưởng, lãnh đạo công ty, lãnh đạo VP thấy check-in và lịch sử ca của người thuộc đơn vị mình sau một lần import lại. |
| F2.2 | Phạm vi theo đơn vị + đoạn tuyến thay cho theo người (B3) | `PatrolDataScope.cs:213`, `WorkOrderService.cs:1374-1411` | Nhà thầu A không mở được ca, tồn tại, việc của nhà thầu B; VP phụ trách cả hai thấy cả hai; VP II.5 không còn thấy «Ký nhật ký», «Yêu cầu tuần kiểm» của địa bàn khác. |
| F2.3 | Ký sổ giới hạn theo tuyến quản lý (11) | `PatrolSignBookService.CanTouch:557-567` không xét tuyến | Hạt trưởng mở sổ của tuyến khác: không có nút ký, API từ chối. |
| F2.4 | Tuần kiểm đánh giá được việc nhà thầu báo xong (12) | Tuần kiểm có `finding:confirm` nhưng không thấy việc của nhà thầu; quản lý thấy nhưng không có quyền | Nhà thầu báo xong → việc vào «Chờ đánh giá» của tuần kiểm phụ trách đoạn → Đạt / Chưa đạt lưu được. |
| F2.5 | Giao việc một cửa, tuần kiểm – VP – Khu giao được từ kết quả tuần đường (B2, Lỗi 16) | `IncidentsController.cs:186-190` và `WorkOrdersController.cs:157-158` kiểm hai bộ quyền; gói `RMMS-TUAN-KIEM` thiếu `incident:assign`, `supervise:read` | Sửa gói quyền ở `API-CORE/…/rmms-mobile/package_permissions.csv`. Tuần kiểm, lãnh đạo VP, Khu giao được từ một tồn tại và từ chi tiết ca; tuần đường thì không. |
| F2.6 | Tắt `UI_PERMISSION_OFF` (B4) — sau F2.1 – F2.5 | `M/services/auth/uiPermission.ts:6 = true`, 14 file đọc | Chạy đủ 4 vai qua các màn TĐ – TK: nút nào thấy thì bấm không bị API từ chối. |
| F2.7 | Chỉ vai thật mở ca / mở đợt | Hub không khóa «Mở ca», «Ghi điểm tuần» theo quyền | Tài khoản cấp Khu, Phòng mở hub thấy khung «Tài khoản của bạn xem, ghi ý kiến, đánh giá theo phân quyền», không có nút mở ca. |
| F2.8 | Giám sát tuần đường ra «0 điểm tuần, 0 người» (5); thống kê lượt check-in (45) | Nghi cùng gốc F2.1 – F2.2, chưa kiểm bằng tài khoản thật | Kiểm lại bằng tài khoản VP II.4 sau F2.2; thêm số lượt check-in theo người, đoạn, ngày. |

### F3 — Giao việc và thông báo (Lỗi 6, 17, 18, 19, 20, 21, 22, 24, 53)

| # | Việc | Hiện trạng | Xong khi |
|---|---|---|---|
| F3.1 | Tồn tại / phát hiện mới tự đến Hạt trưởng phụ trách đoạn, kèm thông báo | `PatrolFindingService.cs:169-193,369-434` không định tuyến theo đoạn, không báo khi tạo | Tuần kiểm ghi phát hiện tại Km x → Hạt trưởng của đoạn chứa Km x thấy trong «Việc cần giao» và nhận thông báo. |
| F3.2 | Giao việc ngay từ bản ghi | `InspectRequestPage.tsx:179-184` mở form giao trống; hàm nối phát hiện ↔ việc có sẵn (`M/services/patrol/endpoint.ts:585`) chưa ai gọi | Bấm «Giao việc» trên phiếu: form đã có tuyến, lý trình, mô tả, ảnh; việc tạo ra gắn ngược lại phiếu. |
| F3.3 | Cột «Người giao»; «Chuyển cho Hạt / đội»; Hạt trưởng tự nhận việc | `WorkOrderEntity` không có người giao; API đổi người nhận có (`WorkOrderService.cs:647-675`) nhưng app không gọi; API cấm tự giao (`:390-391`) | Công ty giao → Hạt trưởng thấy, chuyển tiếp cho tổ / người; thẻ việc ghi ai giao. Cần migration `Schema_*`. |
| F3.4 | Kết quả xử lý lên cấp trên | Báo xong không sinh thông báo | Người làm báo xong → người giao và tuần kiểm nhận thông báo, việc hiện ở «Chờ đánh giá». |
| F3.5 | Kết quả hậu kiểm hiện trên chính phiếu (24) | Đánh giá lưu ở việc / phát hiện, phiếu tồn tại không hiện | Mở phiếu thấy: ai đánh giá, lúc nào, Đạt / Chưa đạt, nhận xét, ảnh trước – sau. |
| F3.6 | Không đóng được khi thiếu ảnh sau xử lý và xác nhận của tuần kiểm (B1) | `IncidentRecordService.cs:620-644`, `IncidentsController.cs:209-210,232-233`, `WorkOrderService.CompleteAsync:1017-1031` | Đóng sớm bị từ chối, thông báo nêu còn thiếu gì. |
| F3.7 | Thông báo chạy được: bật chuông, hộp thư theo người nhận (B5), sửa lỗi kết nối thời gian thực (53) | Chuông tắt mặc định (`VITE_ENABLE_NOTIFICATION`); `/thong-bao` không được nạp; chỉ 3 hook (`PlatformChatHooks.cs:14-16`); hộp thư liệt kê cả công ty, API ẩn danh; shell nối hub về localhost khi thiếu `VITE_AUTH_HUB_URL` (repo `MFE-CORE`) | 6 sự kiện có thông báo: tồn tại mới, được giao, báo xong, kết quả đánh giá, yêu cầu của tuần kiểm, ý kiến trên nhật ký. Hai tài khoản khác đơn vị không thấy thông báo của nhau. Cần migration. |
| F3.8 | Nhắc quá hạn (B9) | Không có job | Quá hạn ngày đầu báo người được giao; quá ngưỡng báo cấp quản lý. Ngưỡng là cấu hình. |
| F3.9 | «Danh sách công việc» không hiện việc được giao (6) | Nghi do phạm vi | Kiểm bằng tài khoản VP II.4 sau F2.2. |
| F3.10 | Gửi, đánh giá, giao việc chậm (20, 34) | Chưa có số đo | Ghi thời gian 3 API giao / đánh giá / tải ảnh trong một tuần chạy thật, rồi mới chọn cách sửa. Không cam kết mốc trước khi có số. |

### F4 — Định vị, lý trình, ảnh, ca (Lỗi 7, 8, 25, 28, 29, 30, 32, 33)

| # | Việc | Hiện trạng | Xong khi |
|---|---|---|---|
| F4.1 | Quy đổi GPS → lý trình (25) | `Gis:MapServiceBaseUrl` trống ở `appsettings.Production.json:90`; câu báo ở `M/shared/chainage/RouteChainageField.tsx:56,371`, còn chữ tiếng Anh «input manual» ở `:369` | Bước 0: xem log production để biết lỗi do cấu hình hay do thiếu cột Km của tuyến. Không quy đổi được thì ô nhập tay mở sẵn, câu báo tiếng Việt. |
| F4.2 | Vị trí trên mặt cắt cho phiếu tồn tại và điểm tuần (32) | Chỉ phát hiện tuần kiểm có Trái / Phải / Giữa / Hai bên | Thêm cùng bộ chọn; nhãn «Giữa» thành «Dải phân cách giữa». Cần migration. |
| F4.3 | Hư hỏng tại một điểm không bắt nhập đoạn (33) | Form phát hiện, giao việc ép Từ Km – Đến Km | Ô tích «Đoạn lý trình» dùng chung cho mọi form có lý trình (bỏ tích = một điểm, tiêu đề «Lý trình»; tích = tiêu đề «Đoạn lý trình», hiện Từ km – Đến km); loại tài sản dạng điểm (biển báo, cột Km) mặc định một điểm. |
| F4.4 | Dùng ảnh đã chụp có GPS và thời gian (30) | Chặn có chủ ý ở `nativeCapture.ts:48-52,69-78` | Chờ quyết định D4. |
| F4.5 | Lỗi tải ảnh, ảnh chụp dọc (29) | Chưa tái hiện | Tái hiện trên 2 máy Khu IV nêu; xoay theo EXIF, nén trước khi tải, thử lại từng ảnh, ảnh lỗi không chặn lưu phiếu (vào hàng đợi). |
| F4.6 | Độ phủ (28, B11) | App gửi số 0 (`OpenPatrolPage.tsx:250`, `OpenInspectPage.tsx:252`, `PatrolHubPage.tsx:288`), hiện ở `PatrolHubPage.tsx:198`, `PatrolDetailPage.tsx:530` | Ẩn chỉ số ngay; hiện lại khi máy chủ tự tính từ lý trình điểm tuần. Cách tính cần Cục chốt (D7). |
| F4.7 | Ca tự kết thúc (8) | Job có (`PatrolShiftAutoEndRunner.cs:27-36`) nhưng chỉ chạy khi người mở ca tích chọn và có giờ ca; không áp cho ca mở lúc mất sóng, không áp cho đợt tuần kiểm | Mặc định bật cho mọi ca; ca quá giờ kết thúc + ngưỡng thì tự kết, sổ ghi «tự kết thúc lúc …». |
| F4.8 | Cảnh báo ghi trùng (7) | Không kiểm | Cùng tuyến, cách dưới 50 m, cùng hạng mục, còn mở → hỏi «Đã có tồn tại … ghi ngày …. Ghi thêm vào đó hay tạo mới?». |
| F4.9 | Ca tối đa 12 giờ; đợt tuần kiểm mang mã riêng (B10) | `PatrolSessionService.cs:1830` đặt cứng `TD-`; `TK-` đã dùng cho phát hiện | Cần chọn tiền tố khác cho đợt (đề xuất `DK-`). |

### F5 — Sổ và bản in (Lỗi 37, 38, 39, 41)

| # | Việc | Hiện trạng | Xong khi |
|---|---|---|---|
| F5.1 | In nhật ký tuần đường theo ca | Máy chủ lọc theo giờ check-in, không theo ca (`PatrolSessionService.cs:1149-1159`) → ca 22h – 06h bị tách. Bản in ở `M/print/official/PatrolOfficialForm.tsx:62-63,139-144`, `checkInOfficialPrint.ts:64,169-188,253-264` | Mỗi ca một khối, có dòng «Ca 06h00 – 14h00 ngày 11/12/2026»; ca qua đêm nằm trọn một khối. |
| F5.2 | Gọn nội dung: tên tuyến ghi một lần ở đầu ca; «Tồn tại BDTX: mô tả»; giao việc và nhận xét vào cột 5; cột Ghi chú có ô nhập; chữ ký dưới cột nội dung của từng ca | Cột Ghi chú luôn trống; tên tuyến lặp mỗi dòng | Bản in mẫu của ca Khu I gửi khớp cách trình bày họ đề nghị. Khác Mẫu 2 QĐ 1072 ở dòng tiêu đề ca → D8. |
| F5.3 | Lọc khi in: theo hạng mục hoặc theo thời gian; chọn giờ bắt đầu ngày in | `RoadJournalPage.tsx:119-141,171-196,259-295` | Chọn 06:00 làm giờ bắt đầu → ngày in chạy 06:00 – 06:00. |
| F5.4 | Thời tiết ở điểm tuần đủ 6 giá trị như dòng nhật ký | `PatrolCheckInFieldRules.cs:5-8` có 3 giá trị | Một danh mục dùng chung. |
| F5.5 | Tuần kiểm xem và in lại nhật ký sau khi kết ca (38) | Màn `/tuan-kiem/nhat-ky` có, giới hạn 50 đợt, 62 ngày (`InspectJournalPage.tsx:126-149`); nghi người dùng không tìm thấy lối vào hoặc bị phạm vi chặn | Từ thẻ đợt đã kết có nút «Xem sổ»; kiểm lại bằng tài khoản Khu II sau F2.2. |
| F5.6 | Sổ BDTX lấy từ «Công việc», in Mẫu 8, có khối lượng (39) | `BdtxBookRules.cs:14-37` chỉ lấy việc xong của tồn tại BDTX; chưa có bản in Mẫu 8 | Việc xong không gắn tồn tại cũng vào sổ; không cần mở đợt nghiệm thu; in đúng Mẫu 8. Cần migration nếu thêm cột khối lượng. |

### F6 — Thuật ngữ, nhãn (Lỗi 50, 51)

| # | Việc | Ghi chú |
|---|---|---|
| F6.1 | «Sự cố» (đang chỉ tồn tại BDTX) → «Tồn tại BDTX»; «Ghi nhận hư hỏng» → «Ghi nhận vấn đề»; «Danh sách sự cố» → «Danh sách tồn tại» | Chỉ đổi giá trị lookup, giữ key và route. Từ «Sự cố» để dành cho sự cố theo TCCS 16 (N3). |
| F6.2 | Hub dễ nhận biết (51) | Làm cùng layout 2.0: L4 (hub 3 thẻ), L5 (hub tuần đường), L6 (hub tuần kiểm), L7 (sổ nhật ký). Phải qua prototype — xem `ux-design.md`. |

### Thứ tự pha 1

```
F0.1 phát hành ─► F0.2 ─► F0.3 (chờ danh sách từ các Khu)
F1.1  F1.4  F1.6  F6.1  F4.6(ẩn)  F5.4          ► việc nhỏ, làm ngay
F1.2 ─► F1.3 ─► F1.5
F2.1 ─► F2.2 ─► F2.3, F2.4, F2.5 ─► F2.6 ─► F2.7, F2.8, F3.9, F5.5
F3.7 ─► F3.1, F3.4, F3.8        F3.2 ─► F3.3 ─► F3.5 ─► F3.6
F4.1  F4.2  F4.3  F4.7  F4.8  F4.9        F4.4 (chờ D4)
F5.1 ─► F5.2 (chờ D8) ─► F5.3      F5.6
```

Ước lượng thô (chưa có số đo thực tế): F1 ≈ 10 – 13 ngày công · F2 ≈ 10 – 14 · F3 ≈ 12 – 16 · F4 ≈ 8 – 11 · F5 ≈ 7 – 9 · F6.1 ≈ 1. Tổng ≈ 48 – 64 ngày công, chưa kể kiểm thử hiện trường. Migration: F0.2, F3.3, F3.7, F4.2, F5.6 — gom thành ít lần rebuild docker nhất.

---

## 5. Pha 2 — tính năng mới để đủ Tuần đường – Tuần kiểm

Các mục dưới thay cho N2 – N5 trong `new-lay-out-2.0/PLAN.md` (đã chi tiết hơn theo yêu cầu các Khu). Heading giữ dạng `### N…` để chạy được bằng `yarn run-implement --pack plan --plan <file này>`. Mỗi mục phải qua prototype và được chốt trước khi code.

### N0. Cây đơn vị 4 cấp và phạm vi xem
Giữ như plan layout: Cục › Khu › Văn phòng › Hạt, cấp trên xem cấp dưới. Thêm theo Khu I và Khu II: cấp Tổ / Đội dưới Hạt (Lỗi 22); đoạn tuyến gồm tuyến chính và nút giao, tuyến nhánh — khi ghi chọn «Tuyến chính / Nút giao …»; quyền nhà thầu với đoạn đổi theo ngày hiệu lực của lần giao. **Nền của mọi mục dưới.** Chờ Q4, danh sách Hạt và đoạn phụ trách từ 4 Khu.

### N4. Tồn tại: một vòng đời, hạn, ba cấp xử lý
- **Vòng đời:** Mới phát hiện → Đã giao → Đang xử lý → Chờ kiểm tra → Đạt / Không đạt (về Đang xử lý, giữ hạn cũ). Nhánh: Chờ duyệt gia hạn · Ngoài hợp đồng (chuyển kế hoạch sửa chữa) · Đã hủy (trùng, nhập sai, bắt ghi lý do). Trạng thái do máy chủ đổi, không ai sửa tay. Bảng mốc và bằng chứng: `ux-design.md` §3.
- **Hạn:** mặc định theo hạng mục (nếu Cục duyệt danh mục, D3), người giao rút ngắn được, kéo dài phải qua gia hạn. Chưa có danh mục thì người giao chọn như hiện nay.
- **Gia hạn:** người được giao hoặc lãnh đạo nhà thầu xin, bắt chọn nhóm lý do (thiên tai · mưa bão kéo dài · chờ vật tư, thiết bị · chờ cấp có thẩm quyền · khác) + hạn mới; tuần kiểm hoặc lãnh đạo VP duyệt.
- **Đôn đốc, chỉ đạo:** tuần kiểm, VP, Phòng QLBT, lãnh đạo Khu gửi trên chính tồn tại; lưu vào lịch sử, kèm thông báo (trả lời Lỗi 16 đầy đủ).
- **Leo thang:** tồn tại mới báo Hạt trưởng và tuần kiểm của đoạn; quá hạn báo VP; quá hạn trên 24 giờ báo Phòng QLBT.
- **Hậu kiểm:** ảnh trước – sau cạnh nhau, dòng thời gian, Đạt / Yêu cầu làm lại (bắt ghi lý do). Chỉ tuần kiểm xác nhận mới đóng.
- **Yêu cầu xử lý ngay** của tuần kiểm: mức Khẩn / Trong ngày / Thường, gửi Hạt trưởng, lãnh đạo công ty, lãnh đạo VP; theo dõi Đã gửi → Đã nhận → Đang xử lý.
- **Nhắc lại đầu kỳ:** đầu tháng, đầu quý liệt kê tồn tại chưa xử lý của đoạn cho tuần đường và Hạt trưởng (Khu I).
- **BE:** D2 quyết định gộp hay giữ hai bảng. Nền: `PatrolFindingService` (đã có da-giao / cho-kiem-tra / xong + dat / chua-dat), `WorkOrderStatusRules`, `IssueHub/CarryOverRules`.
- **Chưa đưa vào:** gỡ tồn tại quá hạn kèm ghi lỗi, trừ điểm (D5).

### N2. Tuần đường: ghi trong ca theo nhóm nội dung, kết ca là ký
- **Màn trong ca:** lưới nút nhóm nội dung thay cho «Ghi điểm tuần + Ghi nhận sự cố». Phương án nhóm theo D1. Đề nghị của Khu I: «Tình trạng công trình» 6 nhóm (phần đường · phần cầu · thoát nước · mốc lộ giới và GPMB · thiết bị, công trình khác · hệ thống ATGT), chỉ nhập mô tả, không tích chọn; cạnh đó «Sự cố» (N3), «Công tác quản lý» (hành lang, dự án đang thi công, mất tài sản), «Hư hỏng đột xuất» (ngoài BDTX).
- **Mỗi dòng ghi:** lý trình từ GPS (sửa được, nhận chữ), phía, «Đến Km» khi kéo dài, mô tả, khối lượng ước tính, ảnh, ô «Đã xử lý tại chỗ» (có kết quả thì không sinh tồn tại theo dõi).
- **Điểm tuần** giữ làm bằng chứng có mặt (GPS + cột Km + ảnh), tách khỏi nội dung kiểm tra để hết trùng (Lỗi 49).
- **Kết ca:** tóm tắt (thời gian, phạm vi, số điểm tuần, số tồn tại, sự cố); đoạn không ghi nhận tự ghi «Không phát sinh»; người tuần đường ký bằng chữ ký đã đăng ký rồi ca mới kết (D6). Nhật ký sau đó chỉ «Ghi bổ sung», có nhãn và lý do; ghi bù cho ngày cũ tối đa 7 ngày.
- **Ý kiến cuối ngày của Hạt trưởng:** danh sách «Nhật ký chờ ý kiến», ghi ý kiến và ký; người tuần đường nhận thông báo.
- **Hub:** «Việc được giao cho tôi» kèm hạn; «Ca gần đây».
- **Nền:** `CheckInSheet`, `JournalFormPage` (đã có trường TNGT, hành lang ở `M/services/patrol/lookupStatic.ts:23-33`), `CloseSessionPage`, `PatrolSignBookService`.

### N3. Sự cố theo TCCS 16, báo khẩn, vi phạm hành lang
- **Phiếu sự cố** (theo Khu I). Bắt buộc: loại (hỏng xe · cháy xe · TNGT · chướng ngại vật · sạt lở, ngập · khác), thời điểm tiếp cận, lý trình, hướng tuyến, làn 1 / 2 / 3 (chọn nhiều), mô tả. Không bắt buộc: phương tiện (loại xe, biển số, rơ moóc), tài sản đường bộ hư hỏng, số người bị nạn, thời điểm kết thúc. Ô «Xử lý ngay».
- **Báo khẩn:** nút đỏ trong ca; gửi ngay Hạt trưởng, tuần kiểm và lãnh đạo VP, Phòng QLBT, lãnh đạo Khu; hạn xử lý ≤ 24 giờ. Màn «Cảnh báo, chỉ đạo»: ai đã nhận, ai đã xem, chỉ đạo (hạn chế giao thông · đóng đường · phân luồng · khác), «Đã xử lý xong».
- **Vi phạm hành lang, đấu nối:** loại, khoảng cách tới mép đường, ảnh; 4 bước Phát hiện → Thông báo → Phối hợp xử lý → Đã giải tỏa; ghi mới trùng vị trí đã giải tỏa tự gắn «Tái vi phạm».
- **BE:** thêm loại vào `IncidentRecordService` (hiện Damage / Lost / Broken / Bdtx) hoặc bảng riêng; entity vi phạm + lịch sử bước; TNGT chuyển số liệu sang ATGT (N9).
- **Chờ:** toàn văn TCCS 16; 4 bước xử lý vi phạm (Q5); văn bản 2864/KQLĐBI-QLBT về tổ chức giao thông.

### N19. Tuần kiểm: dòng Mẫu 01 đủ trường, tự sinh việc, ý kiến cuối tuần
- **Dòng tuần kiểm** đúng cột Mẫu 01: hạng mục; ý kiến đề xuất của đơn vị BDTX; Từ Km – Đến Km hoặc một điểm, vị trí; mô tả thực trạng; khối lượng ước tính; mức độ; ý kiến người tuần kiểm (yêu cầu sửa chữa · xử lý vi phạm · báo cáo cấp thẩm quyền); thời gian hoàn thành.
- Dòng có yêu cầu sửa chữa tự thành tồn tại nguồn «Tuần kiểm» giao nhà thầu của đoạn; kết quả (khối lượng, chất lượng, thời gian, ảnh) tự đổ về cột kết quả khi in Mẫu 01.
- **Hub:** thẻ Đợt đang ghi · Chờ kiểm tra kết quả · Đề nghị gia hạn · Lịch sử, in Mẫu 01; đầu trang nhắc đoạn chưa tuần kiểm trong tuần.
- Tuần kiểm chỉ duyệt hạng mục do tuần kiểm hoặc lãnh đạo quản lý nhà nước phát hiện; việc BDTX thường xuyên vào sổ không qua nghiệm thu (Khu I).
- **Ý kiến cuối tuần** của lãnh đạo VP: giữ luật ký hiện có (`PatrolSessionService.cs:891-908`), thêm danh sách chờ ý kiến.
- **Nền:** 6 ô việc tuần kiểm (`inspectGroups.ts`), `InspectBookPage`, `InspectJournalLinePage`, `/tan-suat`.

### N13. Một ca nhiều đoạn, nút giao và tuyến nhánh
Mở ca chọn một hoặc nhiều đoạn được giao; mỗi dòng tự nhận đoạn theo lý trình, sửa được; in sổ ghi đủ các đoạn. Bỏ kiểu «Thêm ca» khi sang tuyến khác. Phụ thuộc N0.

### N14. Ca thử, đợt thử
Quyền riêng do quản trị cấp. Ca thử và mọi bản ghi sinh ra mang nhãn THỬ, không vào thống kê, sổ, thông báo; người tạo tự xóa được. Dùng cho tập huấn — Khu III, Khu IV đề nghị có hướng dẫn và video theo vai.

### N15. Khai báo nghỉ, bàn giao lý trình (Lỗi 47)
Chọn ngày / ca nghỉ và người thay; người thay nhận ca; Hạt trưởng duyệt; ca của người nghỉ không tính «thiếu check-in». Nền: bàn giao trong `CloseSessionPage`.

### N16. Sổ BDTX Mẫu 08 nhập trực tiếp, kế hoạch BDTX tuần / tháng / quý
Thêm ghi chép tay (ngày, đoạn, công việc theo danh mục, lý trình, giải pháp, kết quả, khối lượng, giờ, ảnh, tồn tại liên quan); kế hoạch theo kỳ, đánh dấu xong; tuần kiểm và VP ghi chỉ đạo, không sửa nội dung của nhà thầu. Sau F5.6.

### N5. Sổ tuần hầm (Lỗi 40)
Chưa định nghĩa được trường. Chờ mẫu sổ do đơn vị quản lý hầm cung cấp.

### N1. Bảng điều hành 4 cấp, chuông báo, tổng hợp tuần đường
- **Theo Khu II:** Cục → Khu → Văn phòng → Hạt, 5 khối thông tin, bấm xuống cấp dưới và quay lên; mỗi thẻ xuất Excel / Word.
- **Chuông báo:** không mở ca sau 30 phút so với lịch · tốc độ di chuyển bất thường · đoạn không có cập nhật trong ngày · tồn tại quá hạn. Đơn vị bị báo ghi giải trình; VP hoặc Khu xem rồi tắt.
- **Tổng hợp tuần đường** theo đoạn và theo người: số ca, ngày có ca / số ngày của kỳ, số dòng theo nhóm, tồn tại phát sinh / đã khắc phục / còn mở / quá hạn, ngày thiếu ca.
- **Thống kê theo tuần** tồn tại và vi phạm hành lang dạng cây đơn vị.
- Phụ thuộc N0, N4. Lịch ca để so «30 phút» cần nguồn: giờ ca khai khi mở (đã có) hay lịch phân công (chưa có).

### N17. Gắn thiết bị với tài khoản (Lỗi 15)
Ghi mã thiết bị trên mỗi điểm tuần; cảnh báo cho quản lý khi một máy ghi điểm tuần cho hai tài khoản trong cùng ngày. Chỉ cảnh báo, không chặn (máy dùng chung là thực tế ở các Hạt) — cần Phòng QLBT xác nhận.

### N18. Danh mục hạng mục BDTX trong cơ sở dữ liệu, tài sản theo phân đoạn tuần đường (Lỗi 49)
Chuyển danh mục đặt cứng (`IncidentChecklistRules.cs:233-257`, 45 loại tài sản) vào bảng, có nhập / xuất; gom tên trùng nghĩa (cắt cỏ, phát quang, bạt lề); lọc tài sản theo đoạn của người đang tuần. Chờ danh mục chuẩn từ Cục.

### Thứ tự pha 2

| Đợt | Nội dung | Vì sao |
|---|---|---|
| 2.1 | N0 → N4 | Phạm vi và vòng đời tồn tại là nền của mọi mục. |
| 2.2 | N2 → N19 → N3 | Lõi hiện trường. N3 cần TCCS 16. |
| 2.3 | N13 → N15 → N14 | Thay cách mở ca. |
| 2.4 | N16 → N1 → N17 → N18 | Sổ, điều hành, danh mục. |
| Chờ mẫu | N5 | |

Ước lượng thô: N0 + N4 ≈ 25 – 35 ngày công · N2 + N19 + N3 ≈ 35 – 45 · N13 – N15 ≈ 15 – 20 · N16, N1, N17, N18 ≈ 30 – 40. Tổng ≈ 105 – 140, chưa kể prototype và kiểm thử.

---

## 6. Việc cần bạn quyết

| # | Câu hỏi | Đề xuất |
|---|---|---|
| D1 | Nhóm nội dung ghi trong ca: 6 nhóm «Tình trạng công trình» của Khu I, 13 nhóm của app Khu II, hay giữ 45 loại tài sản? | **Đã chốt 20/12: 13 nhóm kiểu Khu II** (P2-B). |
| D2 | Tồn tại: gộp `Incidents` (BDTX) và `PatrolFindings` thành một bản ghi, hay giữ hai bảng dùng chung vòng đời? (= Q3 plan layout) | Giữ hai bảng, chung vòng đời và một API danh sách. Gộp bảng động tới dữ liệu đã có và quy tắc 16. |
| D3 | Hạn xử lý: theo hạng mục Mẫu số 05 PL III TT 72/2025 (tách cao tốc / quốc lộ) hay người giao tự chọn (Lỗi 23)? | Mặc định theo hạng mục, người giao rút ngắn được. Cần Cục duyệt danh mục và thời hạn. |
| D4 | Ảnh đã chụp sẵn (Lỗi 30): cho phép không? Luật hiện tại của sản phẩm là mốc Bắt đầu / Kết thúc phải chụp tại chỗ. | Cho phép với phiếu tồn tại và sự cố nếu ảnh còn GPS + giờ chụp, lệch giờ và khoảng cách trong ngưỡng, ảnh gắn nhãn «ảnh tải lên». Không cho ở điểm tuần, mở ca, kết ca, báo xong. |
| D5 | Gỡ tồn tại quá hạn kèm ghi lỗi, trừ điểm như Khu II? | Chưa làm; hỏi Cục. |
| D6 | Kết ca = ký sổ bằng chữ ký đã đăng ký (Khu I)? | **Đã chốt 20/12: có** (P5). |
| D7 | Cách tính độ phủ; ca tối đa 12 giờ? | Hỏi Phòng QLBT. Trước đó ẩn độ phủ. |
| D8 | Bản in nhật ký khác Mẫu 2 QĐ 1072 (dòng tiêu đề ca, chữ ký theo ca, bỏ lặp tên tuyến) | **Đã chốt 20/12: giữ đúng Mẫu 2** (P9-A). F5.2 chỉ còn phần không đổi trình bày của mẫu. |
| D9 | Mốc thời gian. Các mốc đã ghi trong hai văn bản trả lời (24/12, 31/12, 15/01, 31/01, trước 01/3, trước 15/4) là tôi đề xuất, chưa đối chiếu nhân lực. | Pha 1 ≈ 48 – 64 ngày công: một người không kịp 31/01. |

## 7. Chưa đưa vào plan

Nhập bằng giọng nói · ghi vết hành trình 30 giây · 12 ảnh mỗi dòng · phát sự cố công khai lên bản đồ · API trạm đếm xe, Trung tâm CNTT (Khu II) · hậu kiểm kỳ chấm điểm (thuộc nghiệm thu, N8) · lập kế hoạch bảo trì (N7) · web desktop.

## 8. Tài liệu cần Cục và các Khu cung cấp

| Tài liệu | Cho task |
|---|---|
| Danh sách Hạt / Đội, đoạn phụ trách, người phụ trách; nhà thầu ↔ Văn phòng (4 Khu) | F0.3, F2.1, F2.2, N0 |
| Tài khoản và ngày cụ thể của các lỗi 1, 3, 5, 6, 10, 29 | F1.8, F2.8, F3.9, F4.5 |
| Toàn văn TCCS 16; văn bản 2864/KQLĐBI-QLBT | N3 |
| Danh mục hạng mục và thời gian cho phép khắc phục (Mẫu số 05 PL III TT 72/2025) do Cục xác nhận | N4, N18 |
| Mẫu sổ tuần hầm | N5 |
| Chấp thuận cách in nhật ký tuần đường khác Mẫu 2 | F5.2 |
| Danh mục hạng mục BDTX chuẩn (hiện chỉ có bản nội bộ `docs/tai-lieu/02-so-sach-bieu-mau/BDTX-danh-sach-hang-muc.docx`) | N2, N18 |

## 9. Cách chạy

- **Pha 1:** làm trực tiếp theo từng đợt F. Task chỉ đổi luật, quyền, dữ liệu không cần prototype; task đổi bố cục (F1.6, F4.2, F4.3, F5.1 – F5.3, F6.2) vẽ prototype trước.
- **Pha 2:** `yarn run-implement --pack plan --plan "D:/AI-QLBD/Linm.RMMS.Data/docs/plan/tuan-duong-tuan-kiem/PLAN.md" --features n0,n4 --target web` (chạy trong `AI-AutoCode`); duyệt bước design trên board trước khi code.
- **Kiểm chứng mỗi task:** `dotnet build` + `RMMS.Service.Api.Tests`; `yarn typecheck` + `yarn build`; bảng thay đổi bằng `dotnet ef migrations add Schema_*`; docker chỉ rebuild khi có migration. Không commit, không tag, không đổi version khi chưa được yêu cầu.
